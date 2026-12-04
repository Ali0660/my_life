import { jDate, jparts } from "./jalali.ts";

export type SmsUnit = "rial" | "toman";
export type SmsDirection = "income" | "expense" | "unknown";

export type BankFilter = {
  id: string;
  label: string;
  match: string;
  enabled: boolean;
  custom?: boolean;
};

export type ParsedSms = {
  raw: string;
  direction: SmsDirection;
  amountToman: number | null;
  balanceToman: number | null;
  rawAmount: number | null;
  rawBalance: number | null;
  amountUnit: SmsUnit;
  bankLabel: string | null;
  accountId: string | null;
  accountTail: string | null;
  matched: boolean;
  title: string;
  category: string;
  when: string | null;
  confidence: "high" | "low";
  hash: string;
};

export const BANK_PRESETS: Omit<BankFilter, "enabled" | "custom">[] = [
  { id: "mellat", label: "ملت", match: "ملت|mellat" },
  { id: "melli", label: "ملی", match: "ملی|melli|bmi" },
  { id: "saderat", label: "صادرات", match: "صادرات|saderat" },
  { id: "tejarat", label: "تجارت", match: "تجارت|tejarat" },
  { id: "parsian", label: "پارسیان", match: "پارسیان|parsian" },
  { id: "pasargad", label: "پاسارگاد", match: "پاسارگاد|pasargad" },
  { id: "saman", label: "سامان", match: "سامان|saman" },
  { id: "ayandeh", label: "آینده", match: "آینده|ayandeh" },
  { id: "resalat", label: "رسالت", match: "رسالت|resalat" },
  { id: "sepah", label: "سپه", match: "سپه|sepah" },
  { id: "keshavarzi", label: "کشاورزی", match: "کشاورزی|keshavarzi" },
  { id: "blu", label: "بلو", match: "بلو|blu" },
  { id: "shahr", label: "شهر", match: "بانک شهر|shahr" },
  { id: "eghtesad", label: "اقتصاد نوین", match: "اقتصاد نوین|enbank" },
  { id: "maskan", label: "مسکن", match: "بانک مسکن|maskan" },
  { id: "refah", label: "رفاه", match: "رفاه کارگران|refah" },
  { id: "dey", label: "دی", match: "بانک دی|bank dey" },
  { id: "sina", label: "سینا", match: "بانک سینا|sina" },
  { id: "post", label: "پست بانک", match: "پست بانک|post bank" },
  { id: "karafarin", label: "کارآفرین", match: "کارآفرین|karafarin" },
];

export function foldFa(input: string) {
  return input
    .replace(/[\u202a\u202b\u202c\u202d\u202e\u200e\u200f\u2066\u2067\u2068\u2069]/g, "")
    .replace(/[\u00a0\u202f]/g, " ")
    .replace(/\u200c/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

function parseAmountToken(raw: string) {
  let s = raw.replace(/[٬،,\s]/g, "");
  const dots = s.split(".").length - 1;
  if (dots > 1) s = s.replace(/\./g, "");
  else if (dots === 1) {
    const [a, b] = s.split(".");
    if (b && b.length === 3) s = `${a}${b}`;
  }
  const v = Number(s);
  return Number.isFinite(v) ? v : NaN;
}

function toToman(value: number, unit: SmsUnit) {
  return unit === "rial" ? Math.round(value / 10) : Math.round(value);
}

function includesTerm(blob: string, term: string) {
  if (/^\d+$/.test(term)) return blob.includes(term);
  let from = 0;
  while (from < blob.length) {
    const i = blob.indexOf(term, from);
    if (i < 0) return false;
    const after = blob[i + term.length] ?? " ";
    if (!/[\u0600-\u06FFa-z]/i.test(after)) return true;
    from = i + 1;
  }
  return false;
}

export function bankHits(bank: BankFilter, text: string, sender: string) {
  const blob = foldFa(`${sender}\n${text}`).toLowerCase();
  return bank.match.split("|").some((part) => {
    const term = foldFa(part).trim().toLowerCase();
    return term.length > 1 && includesTerm(blob, term);
  });
}

export type AccountHit = { id: string; tail: string; bankHint: string | null };

export function accountOf(text: string): AccountHit | null {
  const cleaned = foldFa(text);
  const resalat = cleaned.match(/(?:^|[^\d])(\d{1,4}\.\d{4,12}\.\d{1,4})(?:[^\d]|$)/);
  if (resalat?.[1]) {
    const id = resalat[1];
    return { id, tail: id.split(".").pop() ?? id, bankHint: "رسالت" };
  }
  const labeled = cleaned.match(/(?:شماره\s*)?(?:کارت|حساب|سپرده)\s*[:：\-]?\s*(\d{4,20})/);
  if (labeled?.[1]) return { id: labeled[1], tail: labeled[1].slice(-4), bankHint: null };
  const both = cleaned.match(/(\d{4})\s*\*+\s*[-–]?\s*(\d{4})(?!\d)/);
  if (both?.[2]) return { id: `${both[1]}****${both[2]}`, tail: both[2], bankHint: null };
  const masked = cleaned.match(/\*+\s*[-–]?\s*(\d{4})(?!\d)/);
  if (masked?.[1]) return { id: `****${masked[1]}`, tail: masked[1], bankHint: null };
  return null;
}

export function accountTailOf(text: string) {
  return accountOf(text)?.tail ?? null;
}

export function accountKey(bank: string | null, tail: string | null) {
  return `${(bank ?? "حساب").replaceAll("|", " ")}|${tail ?? "اصلی"}`;
}

export function splitAccountKey(key: string) {
  const cut = key.indexOf("|");
  if (cut < 0) return { bank: key, tail: "اصلی" };
  return { bank: key.slice(0, cut), tail: key.slice(cut + 1) };
}

function messageUnit(text: string, fallback: SmsUnit): SmsUnit {
  const rial = text.includes("ریال");
  const toman = text.includes("تومان") || text.includes("تومن");
  if (rial && !toman) return "rial";
  if (toman && !rial) return "toman";
  if (rial) return "rial";
  return fallback;
}

function whenOf(text: string, now = new Date()) {
  const clock = text.match(/(?:^|[^\d])(\d{1,2}):(\d{2})/);
  const hh = clock ? Number(clock[1]) : 0;
  const mm = clock ? Number(clock[2]) : 0;
  const apply = (y: number, mo: number, d: number, h = hh, min = mm) => {
    if (!y || mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || min > 59) return null;
    const dt = jDate(y, mo, d);
    if (Number.isNaN(dt.getTime())) return null;
    dt.setHours(h, min, 0, 0);
    return dt.toISOString();
  };
  const full = text.match(/(1[34]\d{2})[/\-.](\d{1,2})[/\-.](\d{1,2})/);
  if (full) return apply(Number(full[1]), Number(full[2]), Number(full[3]));
  const ymd = text.match(/(?:^|[^\d])(\d{2})[/\-.](\d{1,2})[/\-.](\d{1,2})(?:[-_\s](\d{1,2}):(\d{2}))?/);
  if (ymd) {
    const yy = Number(ymd[1]);
    const year = yy >= 50 ? 1300 + yy : 1400 + yy;
    return apply(year, Number(ymd[2]), Number(ymd[3]), ymd[4] ? Number(ymd[4]) : hh, ymd[5] ? Number(ymd[5]) : mm);
  }
  const md = text.match(/(?:^|[^\d])(\d{1,2})[/\-.](\d{1,2})[-_](\d{1,2}):(\d{2})/);
  if (md) {
    let year = jparts(now).jy;
    const mo = Number(md[1]);
    const day = Number(md[2]);
    const probe = jDate(year, mo, day);
    probe.setHours(Number(md[3]), Number(md[4]), 0, 0);
    if (probe.getTime() - now.getTime() > 20 * 86_400_000) year -= 1;
    return apply(year, mo, day, Number(md[3]), Number(md[4]));
  }
  return null;
}

function quietText(text: string) {
  return text
    .replace(/(?:کد\s*)?(?:پیگیری|ارجاع|رهگیری)\s*[:：]?\s*\d{8,}/g, " ")
    .replace(/(?:مانده|موجودی)\s*[:：]?\s*-?\d[\d٬،,.]*/g, " ")
    .replace(/(?:حساب|کارت|سپرده)\s*[:：\-]?\s*\d{4,}/g, " ")
    .replace(/\d{1,4}\.\d{4,12}\.\d{1,4}/g, " ")
    .replace(/\d{15,}/g, " ")
    .replace(/(?:1[34]\d{2}|\d{2})[/\-.]\d{1,2}[/\-.]\d{1,2}(?:[-_\s]\d{1,2}:\d{2})?/g, " ")
    .replace(/(?:^|[^\d])\d{1,2}[/\-.]\d{1,2}[-_]\d{1,2}:\d{2}/g, " ");
}

function findAmount(quiet: string): { value: number; sign: -1 | 0 | 1 } | null {
  const labeled = quiet.match(/مبلغ\s*[:：]?\s*(\d[\d٬،,.]*)/);
  if (labeled?.[1]) {
    const value = parseAmountToken(labeled[1]);
    if (value > 0) return { value, sign: 0 };
  }
  const verb = quiet.match(/(?:برداشت|واریز|واریزی|پرداخت)(?:\s+پول)?\s*[:：]?\s*(\d[\d٬،,.]*)/);
  if (verb?.[1]) {
    const value = parseAmountToken(verb[1]);
    if (value > 0) return { value, sign: 0 };
  }
  const glued = quiet.match(/(\d[\d٬،,.]*)\s*(?:ریال|تومان|تومن)/);
  if (glued?.[1]) {
    const value = parseAmountToken(glued[1]);
    if (value > 0) return { value, sign: 0 };
  }
  const signed = quiet.match(/(?:^|\n)\s*([+-])\s*(\d[\d٬،,.]*)/);
  if (signed?.[2]) {
    const value = parseAmountToken(signed[2]);
    if (value > 0) return { value, sign: signed[1] === "-" ? -1 : 1 };
  }
  return null;
}

function directionOf(text: string, sign: number): SmsDirection {
  const expenseAt = text.search(/برداشت|پرید|خرید|پرداخت|کارمزد|بدهکار|کسر|انتقال/);
  const incomeAt = text.search(/واریز|واریزی|بستانکار|حقوق|نشست|برگشت|استرداد/);
  if (expenseAt >= 0 && incomeAt >= 0) return incomeAt < expenseAt ? "income" : "expense";
  if (expenseAt >= 0) return "expense";
  if (incomeAt >= 0) return "income";
  if (sign < 0) return "expense";
  if (sign > 0) return "income";
  return "unknown";
}

function merchantOf(text: string) {
  const m = text.match(/(?:خرید از|پذیرنده|فروشگاه)\s*[:：]?\s*([^\n]{2,40})/);
  if (!m?.[1]) return null;
  const cleaned = m[1].replace(/[0-9].*$/, "").replace(/ریال|تومان/g, "").trim();
  return cleaned.slice(0, 28) || null;
}

function titleOf(text: string, direction: SmsDirection, bank: string | null) {
  const shop = merchantOf(text);
  let base = "تراکنش";
  if (text.includes("حقوق")) base = "واریز حقوق";
  else if (text.includes("کارمزد")) base = "کارمزد";
  else if (text.includes("خرید")) base = shop ? `خرید از ${shop}` : "خرید";
  else if (text.includes("پل") || text.includes("پایا") || text.includes("ساتنا")) {
    const rail = text.includes("پایا") ? "پایا" : text.includes("ساتنا") ? "ساتنا" : "پل";
    base = direction === "income" ? `واریز ${rail}` : `برداشت ${rail}`;
  }
  else if (direction === "income") base = "واریز";
  else if (direction === "expense") base = "برداشت";
  return bank ? `${base} · ${bank}` : base;
}

function categoryOf(text: string, direction: SmsDirection) {
  if (text.includes("حقوق")) return "salary";
  if (text.includes("قسط")) return "installment";
  if (text.includes("قبض") || text.includes("کارمزد")) return "bill";
  if (text.includes("خرید")) return "shopping";
  if (direction === "income") return "other";
  return "other";
}

function bankish(text: string, sign: number, account: AccountHit | null) {
  return sign !== 0 || account != null || /برداشت|واریز|مانده|موجودی|پرید|حساب|سپه|رسالت|بلو|ملت|ملی|صادرات|تجارت/.test(text);
}

export function smsHash(direction: string, amount: number | null, account: string | null, raw: string) {
  const base = foldFa(raw).replace(/\s+/g, " ").trim().slice(0, 180);
  return `${direction}|${amount ?? "x"}|${account ?? ""}|${base}`;
}

export function parseSms(
  raw: string,
  opts: { unit: SmsUnit; banks: BankFilter[]; sender?: string; now?: Date },
): ParsedSms {
  const folded = foldFa(raw);
  const sender = opts.sender ?? "";
  const now = opts.now ?? new Date();
  const enabled = opts.banks.filter((b) => b.enabled);
  const known = opts.banks.find((b) => bankHits(b, folded, sender));
  const enabledHit = enabled.find((b) => bankHits(b, folded, sender));
  const account = accountOf(folded);
  const hinted = account?.bankHint ? opts.banks.find((b) => b.label === account.bankHint || b.id === "resalat") : undefined;
  const bankLabel = (enabledHit ?? known ?? hinted)?.label ?? account?.bankHint ?? null;
  const matched = enabled.length === 0 || Boolean(enabledHit) || Boolean(enabled.find((b) => b.label === bankLabel));
  const balanceSrc = folded.match(/(?:مانده|موجودی)\s*[:：]?\s*(-?\d[\d٬،,.]*)/);
  const balanceValue = balanceSrc ? parseAmountToken(balanceSrc[1] ?? "") : NaN;
  const unit = messageUnit(folded, opts.unit);
  const rawBalance = Number.isFinite(balanceValue) ? Math.abs(balanceValue) : null;
  const balanceToman = rawBalance && rawBalance > 0 ? toToman(rawBalance, unit) : null;
  const hit = findAmount(quietText(folded));
  const rawAmount = hit && hit.value > 0 ? hit.value : null;
  const amountToman = rawAmount ? toToman(rawAmount, unit) : null;
  let direction = directionOf(folded, hit?.sign ?? 0);
  if (direction === "unknown" && hit?.sign === -1) direction = "expense";
  if (direction === "unknown" && hit?.sign === 1) direction = "income";
  const confident =
    amountToman != null &&
    direction !== "unknown" &&
    bankish(folded, hit?.sign ?? 0, account) &&
    (rawBalance != null || bankLabel != null || account != null || hit?.sign !== 0 || /برداشت|واریز|پرید|مبلغ/.test(folded));
  return {
    raw: raw.trim(),
    direction,
    amountToman,
    balanceToman,
    rawAmount,
    rawBalance,
    amountUnit: unit,
    bankLabel,
    accountId: account?.id ?? null,
    accountTail: account?.tail ?? null,
    matched,
    title: titleOf(folded, direction, bankLabel),
    category: categoryOf(folded, direction),
    when: whenOf(folded, now),
    confidence: confident ? "high" : "low",
    hash: smsHash(direction, rawAmount, account?.id ?? null, raw),
  };
}

export function isBankSms(parsed: ParsedSms) {
  return parsed.confidence === "high" && parsed.amountToman != null && parsed.direction !== "unknown" && parsed.matched;
}

export function splitSms(blob: string) {
  return blob
    .split(/\n(?:\s*[-–—]{3,}\s*)\n|\n{2,}/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 6);
}

export type NoticeSample = { app: string; title: string; body: string };

export const BANK_NOTIFICATIONS: NoticeSample[] = [
  { app: "بانک", title: "برداشت", body: "حساب7516991432\nبرداشت2,800\nمانده136,154\n05/09/10-12:18" },
  {
    app: "بلو",
    title: "برداشت پول",
    body: "بلو\nبرداشت پول\nعلیرضا عزیز، 600,000ریال از حساب شما پرید.\nموجودی: 8,899,188 ریال\n۱۰:۲۹\n۱۴۰۵.۰۹.۱۰",
  },
  {
    app: "بانک سپه",
    title: "برداشت",
    body: "بانک سپه\nبرداشت:8,000,000\nحساب :\u202a189820500796975\u202c\nمانده:331,100\n9/9-12:43\nدستورپرداخت صادره پل کدپيگيري 140509090153139214006",
  },
  { app: "رسالت", title: "برداشت", body: "10.13621378.1\n-10,000,000 \n09/09_12:45\nمانده: 37,636,744" },
];
