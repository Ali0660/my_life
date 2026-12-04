import { addJalaliMonths, jDate, jparts } from "./jalali.ts";
import { BANK_PRESETS, splitAccountKey, type BankFilter, type SmsUnit } from "./sms.ts";
import type { ShiftSettings } from "./shift";

export type Tx = {
  id: string;
  type: "income" | "expense";
  amount: number;
  title: string;
  category: string;
  date: string;
  source: "manual" | "sms" | "root" | "installment" | "purchase" | "cash";
  smsHash?: string;
  bank?: string;
  sender?: string;
  accountKey?: string;
  balanceAfter?: number | null;
  rawAmount?: number | null;
  rawBalance?: number | null;
  rawUnit?: SmsUnit | null;
  reason?: string;
  smsTitle?: string;
  needsReason?: boolean;
  linkId?: string;
};

export type Payment = { index: number; dueDate: string; paid: boolean; paidAt: string | null; txId?: string };
export type Plan = {
  id: string;
  title: string;
  amount: number;
  total: number;
  startDate: string;
  remindDays: number;
  payments: Payment[];
  createdAt: string;
};
export type Purchase = { id: string; title: string; amount: number; place: string; note: string; date: string; txId?: string };
export type NoteItem = { id: string; kind: "todo" | "note"; text: string; done: boolean; createdAt: string; dueAt: number | null };

export type LifeData = {
  txs: Tx[];
  plans: Plan[];
  purchases: Purchase[];
  notes: NoteItem[];
  banks: BankFilter[];
  shift: ShiftSettings;
  smsUnit: SmsUnit;
  spendAlertToman: number;
  remindAt: string;
  notified: string[];
  accountBalances: Record<string, number>;
  watchBank: boolean;
  unitMigrated: boolean;
  parseRev: number;
};

export const STORAGE_KEY = "zendegi-man-v2";
export const CATEGORIES = [
  { id: "food", label: "خوراک" },
  { id: "transport", label: "حمل‌ونقل" },
  { id: "bill", label: "قبوض" },
  { id: "shopping", label: "خرید" },
  { id: "salary", label: "حقوق" },
  { id: "installment", label: "قسط" },
  { id: "other", label: "سایر" },
];

export function categoryLabel(id: string) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? "سایر";
}

const SHIFT_FALLBACK: ShiftSettings = { jy: 1404, jm: 1, jd: 1, startAt: "20:00", workH: 12, restH: 24, anchorNight: true };

export function presetBanks(): BankFilter[] {
  return BANK_PRESETS.map((b) => ({ ...b, enabled: false, custom: false }));
}

export function emptyLife(): LifeData {
  return {
    txs: [],
    plans: [],
    purchases: [],
    notes: [],
    banks: presetBanks(),
    shift: { ...SHIFT_FALLBACK },
    smsUnit: "rial",
    spendAlertToman: 500_000,
    remindAt: "08:00",
    notified: [],
    accountBalances: {},
    watchBank: true,
    unitMigrated: true,
    parseRev: 3,
  };
}

export function createInitial(now = new Date()): LifeData {
  const p = jparts(now);
  return { ...emptyLife(), shift: { ...SHIFT_FALLBACK, jy: p.jy, jm: p.jm, jd: p.jd } };
}

export function uid() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function isoFromJalali(y: number, m: number, d: number) {
  const dt = jDate(y, m, d);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}`;
}

export function stampAt(y: number, m: number, d: number, time: string) {
  const dt = jDate(y, m, d);
  const [h, min] = time.split(":").map(Number);
  dt.setHours(h || 0, min || 0, 0, 0);
  return dt.getTime();
}

function asNumber(v: unknown, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function mergeBanks(incoming: BankFilter[] | undefined): BankFilter[] {
  const base = presetBanks();
  if (!Array.isArray(incoming)) return base;
  const byId = new Map(incoming.filter((b) => b && typeof b.id === "string").map((b) => [b.id, b]));
  const presets = base.map((b) => {
    const found = byId.get(b.id);
    return found ? { ...b, enabled: Boolean(found.enabled), match: found.match || b.match } : b;
  });
  const custom = incoming.filter((b) => b?.custom && b.id && b.label && b.match);
  return [...presets, ...custom];
}

export function normalizeLife(raw: unknown): LifeData {
  const base = emptyLife();
  if (!raw || typeof raw !== "object") return base;
  const o = raw as Partial<LifeData>;
  const shift = { ...base.shift, ...(o.shift ?? {}) };
  const notes = Array.isArray(o.notes) ? o.notes.filter((note) => note && typeof note.text === "string") : [];
  return {
    txs: Array.isArray(o.txs) ? o.txs : [],
    plans: Array.isArray(o.plans) ? o.plans : [],
    purchases: Array.isArray(o.purchases) ? o.purchases : [],
    notes: notes.map((note) => (note.kind === "note" ? { ...note, dueAt: null } : note)),
    banks: mergeBanks(o.banks),
    shift: {
      jy: asNumber(shift.jy, base.shift.jy),
      jm: asNumber(shift.jm, 1),
      jd: asNumber(shift.jd, 1),
      startAt: typeof shift.startAt === "string" ? shift.startAt : "20:00",
      workH: asNumber(shift.workH, 12),
      restH: asNumber(shift.restH, 24),
      anchorNight: Boolean(shift.anchorNight),
    },
    smsUnit: o.parseRev === 3 ? (o.smsUnit === "toman" ? "toman" : "rial") : "rial",
    spendAlertToman: Math.max(0, asNumber(o.spendAlertToman, 500_000)),
    remindAt: typeof o.remindAt === "string" ? o.remindAt : "08:00",
    notified: Array.isArray(o.notified) ? o.notified.filter((x) => typeof x === "string") : [],
    accountBalances: o.accountBalances && typeof o.accountBalances === "object" ? o.accountBalances : {},
    watchBank: o.watchBank !== false,
    unitMigrated: true,
    parseRev: 3,
  };
}

export function parseBackup(raw: unknown): LifeData | null {
  if (!raw || typeof raw !== "object") return null;
  const o = raw as Record<string, unknown>;
  if (o.version === 2 && o.data) return normalizeLife(o.data);
  if (!("tx" in o || "ins" in o || "shift" in o || "todos" in o || "notes" in o || "pur" in o)) return null;
  const next = createInitial(new Date());
  try {
    if (typeof o.shift === "string") {
      const s = JSON.parse(o.shift) as Partial<ShiftSettings>;
      next.shift = normalizeLife({ ...next, shift: { ...next.shift, ...s } }).shift;
    }
    return next;
  } catch {
    return null;
  }
}

export function loadLife(): LifeData {
  if (typeof localStorage === "undefined") return emptyLife();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitial(new Date());
    return normalizeLife(JSON.parse(raw));
  } catch {
    return createInitial(new Date());
  }
}

export function saveLife(data: LifeData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export type AccountSnap = {
  key: string;
  bank: string;
  tail: string;
  balance: number;
  estimated: boolean;
  lastDate: string;
  txCount: number;
  rawBalance: number | null;
  rawUnit: SmsUnit | null;
};

export function accountSnapshots(txs: Tx[], overrides: Record<string, number> = {}): AccountSnap[] {
  const groups = new Map<string, Tx[]>();
  for (const tx of txs) {
    if (!tx.accountKey) continue;
    const list = groups.get(tx.accountKey) ?? [];
    list.push(tx);
    groups.set(tx.accountKey, list);
  }
  const snaps: AccountSnap[] = [];
  for (const [key, list] of groups) {
    const sorted = [...list].sort((a, b) => +new Date(a.date) - +new Date(b.date) || (a.id < b.id ? -1 : 1));
    let running = 0;
    let seenBalance = false;
    for (const tx of sorted) {
      if (typeof tx.balanceAfter === "number") {
        running = tx.balanceAfter;
        seenBalance = true;
      } else running += tx.type === "income" ? tx.amount : -tx.amount;
    }
    const parts = splitAccountKey(key);
    const last = sorted[sorted.length - 1];
    const withRaw = [...sorted].reverse().find((tx) => typeof tx.rawBalance === "number");
    const override = overrides[key];
    snaps.push({
      key,
      bank: parts.bank,
      tail: parts.tail,
      balance: typeof override === "number" ? override : running,
      estimated: typeof override === "number" ? false : !seenBalance,
      lastDate: last?.date ?? "",
      txCount: list.length,
      rawBalance: withRaw?.rawBalance ?? null,
      rawUnit: withRaw?.rawUnit ?? null,
    });
  }
  return snaps.sort((a, b) => +new Date(b.lastDate) - +new Date(a.lastDate));
}

export function buildPayments(startY: number, startM: number, startD: number, total: number) {
  const payments: Payment[] = [];
  for (let i = 0; i < total; i++) {
    const p = addJalaliMonths(startY, startM, startD, i);
    payments.push({ index: i + 1, dueDate: isoFromJalali(p.jy, p.jm, p.jd), paid: false, paidAt: null });
  }
  return payments;
}
