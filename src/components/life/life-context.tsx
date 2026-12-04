import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { faNum } from "@/lib/format";
import type { NoteItem, Payment, Plan, Purchase, Tx } from "@/lib/life-data";
import { buildPayments, emptyLife, loadLife, saveLife, uid, type LifeData } from "@/lib/life-data";
import { collectReminders, dueNotifications } from "@/lib/reminders";
import { accountKey, isBankSms, parseSms, splitSms, type SmsUnit } from "@/lib/sms";
import type { ShiftSettings } from "@/lib/shift";

function capturedTxs(text: string, sender: string, current: LifeData): Tx[] {
  const chunks = splitSms(text);
  const parts = chunks.length ? chunks : text.trim() ? [text] : [];
  const made: Tx[] = [];
  for (const part of parts) {
    const parsed = parseSms(part, { unit: current.smsUnit, banks: current.banks, sender });
    if (!isBankSms(parsed) || parsed.amountToman == null) continue;
    if (current.txs.some((tx) => tx.smsHash === parsed.hash) || made.some((tx) => tx.smsHash === parsed.hash)) continue;
    const type = parsed.direction === "income" ? "income" : "expense";
    made.push({
      id: uid(),
      type,
      amount: parsed.amountToman,
      title: parsed.title,
      smsTitle: parsed.title,
      category: parsed.category,
      date: parsed.when ?? new Date().toISOString(),
      source: "root",
      sender: sender.trim() || parsed.bankLabel || "اعلان گوشی",
      smsHash: parsed.hash,
      bank: parsed.bankLabel ?? undefined,
      accountKey: accountKey(parsed.bankLabel, parsed.accountId),
      balanceAfter: parsed.balanceToman,
      rawAmount: parsed.rawAmount,
      rawBalance: parsed.rawBalance,
      rawUnit: parsed.amountUnit,
      needsReason: type === "expense" && current.spendAlertToman > 0 && parsed.amountToman >= current.spendAlertToman,
    });
  }
  return made;
}

export type PageName =
  | "home"
  | "money"
  | "shift"
  | "notes"
  | "more"
  | "listen"
  | "installments"
  | "purchases"
  | "banks"
  | "reminders";

type LifeApi = {
  data: LifeData;
  hydrated: boolean;
  now: number | null;
  page: PageName;
  setPage: (page: PageName) => void;
  reminders: ReturnType<typeof collectReminders>;
  explainId: string | null;
  addTx: (tx: Omit<Tx, "id">) => void;
  updateTx: (id: string, patch: Partial<Pick<Tx, "title" | "amount" | "category" | "type">>) => void;
  removeTx: (id: string) => void;
  addPlan: (input: { title: string; amount: number; total: number; startY: number; startM: number; startD: number; remindDays: number }) => void;
  togglePayment: (planId: string, index: number) => void;
  updatePlan: (id: string, input: { title: string; amount: number; remindDays: number }) => void;
  removePlan: (id: string) => void;
  addPurchase: (input: Omit<Purchase, "id" | "txId">, alsoExpense: boolean) => void;
  updatePurchase: (id: string, input: { title: string; amount: number; place: string; note: string }) => void;
  removePurchase: (id: string) => void;
  addNote: (input: { kind: NoteItem["kind"]; text: string; dueAt: number | null }) => void;
  updateNote: (id: string, input: { text: string; dueAt: number | null }) => void;
  toggleNote: (id: string) => void;
  removeNote: (id: string) => void;
  saveShift: (shift: ShiftSettings) => void;
  toggleBank: (id: string, enabled: boolean) => void;
  addBank: (label: string, match: string) => void;
  updateBank: (id: string, label: string, match: string) => void;
  removeBank: (id: string) => void;
  setSmsUnit: (unit: SmsUnit) => void;
  setSpendAlert: (amount: number) => void;
  setWatchBank: (on: boolean) => void;
  setAccountBalance: (key: string, balance: number) => void;
  removeAccount: (key: string) => void;
  setRemindAt: (time: string) => void;
  askReason: (id: string) => void;
  skipReason: () => void;
  setTxReason: (id: string, reason: string, category: string) => void;
  replaceData: (data: LifeData) => void;
  captureNotice: (text: string, sender?: string) => number;
  requestNotify: () => Promise<boolean>;
};

const LifeContext = createContext<LifeApi | null>(null);

function pushNote(title: string, body: string, tag: string) {
  try {
    if (typeof Notification === "undefined" || Notification.permission !== "granted") return false;
    new Notification(title, { body, tag, lang: "fa" });
    return true;
  } catch {
    return false;
  }
}

export function LifeProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<LifeData>(emptyLife);
  const [hydrated, setHydrated] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  const [page, setPage] = useState<PageName>("home");
  const [explainId, setExplainId] = useState<string | null>(null);
  const dataRef = useRef(data);
  dataRef.current = data;
  const captureRef = useRef<(text: string, sender?: string) => number>(() => 0);

  useEffect(() => {
    setData(loadLife());
    setHydrated(true);
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (hydrated) saveLife(data);
  }, [data, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    const tick = () => {
      const current = dataRef.current;
      const fresh = dueNotifications(current, Date.now()).filter((item) => !current.notified.includes(item.id)).slice(0, 3);
      if (!fresh.length || !pushNote(fresh[0].title, fresh[0].body, fresh[0].id)) return;
      for (const item of fresh.slice(1)) pushNote(item.title, item.body, item.id);
      const ids = fresh.map((item) => item.id);
      setData((prev) => ({ ...prev, notified: [...prev.notified, ...ids].slice(-400) }));
    };
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, [hydrated, data.notes, data.plans, data.remindAt, data.notified]);

  useEffect(() => {
    if (!hydrated) return;
    let last = "";
    const ingest = (text: string, sender = "", force = false) => {
      const current = dataRef.current;
      if (!force && !current.watchBank) return 0;
      const made = capturedTxs(text, sender, current);
      if (!made.length) return 0;
      setData((prev) => ({ ...prev, txs: [...made, ...prev.txs] }));
      const ask = made.find((tx) => tx.needsReason);
      if (ask) setExplainId(ask.id);
      toast(made.length === 1 ? "اعلان با دسترسی روت ثبت شد" : `${faNum(made.length)} اعلان با دسترسی روت ثبت شد`);
      return made.length;
    };
    captureRef.current = (text, sender) => ingest(text, sender ?? "", true);
    const params = new URLSearchParams(window.location.search);
    const shared = params.get("text") || params.get("body") || "";
    const sharedSender = params.get("title") || params.get("sender") || "";
    if (shared.trim().length > 8) ingest(shared, sharedSender, true);
    const onPaste = (event: ClipboardEvent) => {
      const text = event.clipboardData?.getData("text") ?? "";
      if (text.trim().length > 8) ingest(text);
    };
    const pull = () => {
      if (!dataRef.current.watchBank || !navigator.clipboard?.readText) return;
      void navigator.clipboard
        .readText()
        .then((text) => {
          if (!text || text === last || text.trim().length < 8) return;
          last = text;
          ingest(text);
        })
        .catch(() => undefined);
    };
    document.addEventListener("paste", onPaste);
    window.addEventListener("focus", pull);
    const id = window.setInterval(pull, 4000);
    return () => {
      document.removeEventListener("paste", onPaste);
      window.removeEventListener("focus", pull);
      window.clearInterval(id);
    };
  }, [hydrated]);

  const reminders = now == null ? [] : collectReminders(data, now);

  const api: LifeApi = {
    data,
    hydrated,
    now,
    page,
    setPage,
    reminders,
    explainId,
    addTx: (tx) => {
      setData((prev) => ({ ...prev, txs: [{ ...tx, id: uid() }, ...prev.txs] }));
      toast("ثبت شد");
    },
    updateTx: (id, patch) => {
      setData((prev) => ({
        ...prev,
        txs: prev.txs.map((tx) => (tx.id === id ? { ...tx, ...patch, needsReason: false } : tx)),
      }));
      toast("تراکنش ویرایش شد");
    },
    removeTx: (id) => {
      setExplainId((current) => (current === id ? null : current));
      setData((prev) => ({ ...prev, txs: prev.txs.filter((tx) => tx.id !== id) }));
      toast("حذف شد");
    },
    addPlan: (input) => {
      const plan: Plan = {
        id: uid(),
        title: input.title,
        amount: input.amount,
        total: input.total,
        startDate: `${input.startY}/${input.startM}/${input.startD}`,
        remindDays: input.remindDays,
        payments: buildPayments(input.startY, input.startM, input.startD, input.total),
        createdAt: new Date().toISOString(),
      };
      setData((prev) => ({ ...prev, plans: [plan, ...prev.plans] }));
      toast("اقساط ساخته شد");
    },
    togglePayment: (planId, index) => {
      setData((prev) => {
        const plan = prev.plans.find((item) => item.id === planId);
        const before = plan?.payments.find((pay) => pay.index === index);
        if (!plan || !before) return prev;
        let txs = prev.txs;
        let nextPay: Payment;
        if (before.paid) {
          txs = before.txId ? txs.filter((tx) => tx.id !== before.txId) : txs;
          nextPay = { ...before, paid: false, paidAt: null, txId: undefined };
        } else {
          const txId = uid();
          nextPay = { ...before, paid: true, paidAt: new Date().toISOString(), txId };
          txs = [
            {
              id: txId,
              type: "expense",
              amount: plan.amount,
              title: `قسط ${plan.title}`,
              category: "installment",
              date: new Date().toISOString(),
              source: "installment",
              linkId: plan.id,
            },
            ...txs,
          ];
        }
        return {
          ...prev,
          txs,
          plans: prev.plans.map((item) =>
            item.id === planId ? { ...item, payments: item.payments.map((pay) => (pay.index === index ? nextPay : pay)) } : item,
          ),
        };
      });
    },
    updatePlan: (id, input) => {
      setData((prev) => ({ ...prev, plans: prev.plans.map((plan) => (plan.id === id ? { ...plan, ...input } : plan)) }));
      toast("قسط ویرایش شد");
    },
    removePlan: (id) => {
      setData((prev) => {
        const plan = prev.plans.find((item) => item.id === id);
        const linked = new Set((plan?.payments ?? []).map((pay) => pay.txId).filter(Boolean));
        return { ...prev, plans: prev.plans.filter((item) => item.id !== id), txs: prev.txs.filter((tx) => !linked.has(tx.id)) };
      });
      toast("برنامه حذف شد");
    },
    addPurchase: (input, alsoExpense) => {
      const id = uid();
      const txId = alsoExpense ? uid() : undefined;
      setData((prev) => ({
        ...prev,
        purchases: [{ ...input, id, txId }, ...prev.purchases],
        txs: txId
          ? [{ id: txId, type: "expense", amount: input.amount, title: input.title, category: "shopping", date: input.date, source: "purchase", linkId: id }, ...prev.txs]
          : prev.txs,
      }));
      toast("خرید ثبت شد");
    },
    updatePurchase: (id, input) => {
      setData((prev) => {
        const purchase = prev.purchases.find((item) => item.id === id);
        return {
          ...prev,
          purchases: prev.purchases.map((item) => (item.id === id ? { ...item, ...input } : item)),
          txs: purchase?.txId ? prev.txs.map((tx) => (tx.id === purchase.txId ? { ...tx, title: input.title, amount: input.amount } : tx)) : prev.txs,
        };
      });
      toast("خرید ویرایش شد");
    },
    removePurchase: (id) => {
      setData((prev) => {
        const purchase = prev.purchases.find((item) => item.id === id);
        return {
          ...prev,
          purchases: prev.purchases.filter((item) => item.id !== id),
          txs: purchase?.txId ? prev.txs.filter((tx) => tx.id !== purchase.txId) : prev.txs,
        };
      });
      toast("خرید حذف شد");
    },
    addNote: (input) => {
      setData((prev) => ({
        ...prev,
        notes: [{ id: uid(), kind: input.kind, text: input.text, done: false, createdAt: new Date().toISOString(), dueAt: input.kind === "note" ? null : input.dueAt }, ...prev.notes],
      }));
      toast(input.kind === "todo" ? "کار ثبت شد" : "یادداشت ثبت شد");
    },
    updateNote: (id, input) => {
      setData((prev) => ({
        ...prev,
        notes: prev.notes.map((note) => (note.id === id ? { ...note, text: input.text, dueAt: note.kind === "note" ? null : input.dueAt } : note)),
      }));
      toast("ویرایش شد");
    },
    toggleNote: (id) => setData((prev) => ({ ...prev, notes: prev.notes.map((note) => (note.id === id ? { ...note, done: !note.done } : note)) })),
    removeNote: (id) => {
      setData((prev) => ({ ...prev, notes: prev.notes.filter((note) => note.id !== id) }));
      toast("حذف شد");
    },
    saveShift: (shift) => {
      setData((prev) => ({ ...prev, shift }));
      toast("چرخه شیفت ثبت شد");
    },
    toggleBank: (id, enabled) => setData((prev) => ({ ...prev, banks: prev.banks.map((bank) => (bank.id === id ? { ...bank, enabled } : bank)) })),
    addBank: (label, match) => {
      setData((prev) => ({ ...prev, banks: [...prev.banks, { id: uid(), label, match, enabled: true, custom: true }] }));
      toast("بانک اضافه شد");
    },
    updateBank: (id, label, match) => {
      setData((prev) => ({ ...prev, banks: prev.banks.map((bank) => (bank.id === id ? { ...bank, label, match } : bank)) }));
      toast("بانک ویرایش شد");
    },
    removeBank: (id) => setData((prev) => ({ ...prev, banks: prev.banks.filter((bank) => bank.id !== id) })),
    setSmsUnit: (smsUnit) => setData((prev) => ({ ...prev, smsUnit, parseRev: 3 })),
    setSpendAlert: (amount) => setData((prev) => ({ ...prev, spendAlertToman: Math.max(0, Math.round(amount) || 0) })),
    setWatchBank: (watchBank) => setData((prev) => ({ ...prev, watchBank })),
    setAccountBalance: (key, balance) => setData((prev) => ({ ...prev, accountBalances: { ...prev.accountBalances, [key]: Math.round(balance) } })),
    removeAccount: (key) => {
      setData((prev) => {
        const accountBalances = { ...prev.accountBalances };
        delete accountBalances[key];
        return { ...prev, accountBalances, txs: prev.txs.filter((tx) => tx.accountKey !== key) };
      });
      toast("حساب حذف شد");
    },
    setRemindAt: (remindAt) => setData((prev) => ({ ...prev, remindAt })),
    askReason: (id) => setExplainId(id),
    skipReason: () => setExplainId(null),
    setTxReason: (id, reason, category) => {
      setData((prev) => ({
        ...prev,
        txs: prev.txs.map((tx) => (tx.id === id ? { ...tx, reason, category, title: reason, needsReason: false } : tx)),
      }));
      setExplainId(null);
      toast("دلیل ثبت شد");
    },
    replaceData: (next) => {
      setData(next);
      toast("بازیابی شد");
    },
    captureNotice: (text, sender) => captureRef.current(text, sender),
    requestNotify: async () => {
      try {
        if (typeof Notification === "undefined") return false;
        if (Notification.permission === "granted") return true;
        return (await Notification.requestPermission()) === "granted";
      } catch {
        return false;
      }
    },
  };

  return <LifeContext.Provider value={api}>{children}</LifeContext.Provider>;
}

export function useLife() {
  const ctx = useContext(LifeContext);
  if (!ctx) throw new Error("useLife خارج از برنامه صدا زده شد");
  return ctx;
}
