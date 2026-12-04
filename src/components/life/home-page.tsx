import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Coffee, Moon, Pencil, Sun, Trash2 } from "lucide-react";
import { countdown, faDigits, formatDue, jformat, readAmount, rialEq, sameJalaliMonth, timeFa, toman } from "@/lib/format";
import { jparts } from "@/lib/jalali";
import { accountSnapshots } from "@/lib/life-data";
import { currentPeriod } from "@/lib/shift";
import { useLife } from "./life-context";
import { Btn, Card, Empty, Field, Row, Sheet, fieldClass } from "./ui";

export function HomePage() {
  const { data, hydrated, now, setPage, setAccountBalance, removeAccount } = useLife();
  const ready = hydrated && now != null;
  const period = ready ? currentPeriod(data.shift, now) : null;
  const parts = ready ? jparts(new Date(now)) : null;
  const monthTx = parts ? data.txs.filter((tx) => sameJalaliMonth(tx.date, parts.jy, parts.jm)) : [];
  const income = monthTx.filter((tx) => tx.type === "income").reduce((s, tx) => s + tx.amount, 0);
  const expense = monthTx.filter((tx) => tx.type === "expense").reduce((s, tx) => s + tx.amount, 0);
  const accounts = hydrated ? accountSnapshots(data.txs, data.accountBalances) : [];
  const accountSum = accounts.reduce((s, a) => s + a.balance, 0);
  const tasks = data.notes.filter((n) => n.kind === "todo" && !n.done && n.dueAt).sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0)).slice(0, 5);
  let due: { title: string; amount: number; due: string } | null = null;
  for (const plan of data.plans) {
    const pay = plan.payments.find((item) => !item.paid);
    if (pay && (!due || pay.dueDate < due.due)) due = { title: plan.title, amount: plan.amount, due: pay.dueDate };
  }
  const [open, setOpen] = useState(false);
  const [editKey, setEditKey] = useState<string | null>(null);
  const [editBalance, setEditBalance] = useState("");
  const editing = accounts.find((a) => a.key === editKey) ?? null;
  const title = !period ? "—" : period.type === "work" ? (period.kind === "night" ? "شیفت شب" : "شیفت روز") : "استراحت";
  const Icon = !period || period.type === "rest" ? Coffee : period.kind === "night" ? Moon : Sun;
  const remaining = period && now != null ? period.end - now : 0;
  const pct = period ? Math.min(100, Math.max(0, ((period.total - remaining) / period.total) * 100)) : 0;

  return (
    <div>
      <p className="text-sm text-muted">سلام</p>
      <h1 className="mb-4 text-2xl font-extrabold">{parts ? jformat(new Date(now as number)) : "—"}</h1>
      <section className="hero mb-3 p-4">
        <div className="mb-2 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-xl bg-white/10"><Icon className="size-5" /></span>
          <div>
            <p className="text-xs text-muted">وضعیت شیفت</p>
            <p className="text-2xl font-extrabold">{title}</p>
          </div>
        </div>
        <p className="text-sm text-muted">{period ? `تا ${timeFa(period.end)}` : "چرخه را یک بار تنظیم کن"}</p>
        <p dir="ltr" className="mt-2 text-left text-[22px] font-extrabold tabular-nums">{period ? countdown(remaining) : "--:--:--"}</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className={`h-full rounded-full ${period?.type === "rest" ? "bg-ok" : "bg-gradient-to-l from-accent to-accent-2"}`} style={{ width: `${pct}%` }} />
        </div>
      </section>
      <button type="button" onClick={() => setOpen(true)} className="pop-in mb-3 w-full rounded-[18px] border border-border bg-surface p-4 text-start">
        <p className="text-xs text-muted">موجودی کل حساب‌ها</p>
        <p className="mt-1 text-2xl font-extrabold tabular-nums">{hydrated ? `${toman(accountSum)} تومان` : "—"}</p>
        <p className="mt-1 text-xs text-accent-2">بزن تا ماندهٔ هر حساب را ببینی</p>
      </button>
      <div className="mb-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-border bg-surface p-3.5"><p className="text-xs text-muted">درآمد ماه</p><p className="mt-1 text-lg font-extrabold text-ok tabular-nums">{toman(income)}</p></div>
        <div className="rounded-2xl border border-border bg-surface p-3.5"><p className="text-xs text-muted">هزینه ماه</p><p className="mt-1 text-lg font-extrabold text-danger tabular-nums">{toman(expense)}</p></div>
      </div>
      <Card>
        <div className="mb-1 flex items-center justify-between">
          <p className="text-sm font-bold">قسط بعدی</p>
          <button type="button" className="text-xs font-bold text-accent-2" onClick={() => setPage("installments")}>اقساط</button>
        </div>
        <p className="text-sm text-muted">{due ? `${due.title} · ${toman(due.amount)} تومان · ${formatDue(due.due)}` : "قسطی ثبت نشده"}</p>
      </Card>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-bold">کارهای پیش‌رو</p>
        <button type="button" className="text-xs font-bold text-accent-2" onClick={() => setPage("notes")}>همه</button>
      </div>
      {tasks.length === 0 ? <p className="mb-3 text-sm text-muted">کار پیش‌رویی نیست.</p> : (
        <Card>
          {tasks.map((task) => (
            <div key={task.id} className="row-in border-b border-border py-3 last:border-b-0">
              <p className="text-sm font-semibold">{task.text}</p>
              <p className="text-xs text-muted">{task.dueAt ? `${jformat(new Date(task.dueAt))} · ${timeFa(task.dueAt)}` : ""}</p>
            </div>
          ))}
        </Card>
      )}
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-bold">آخرین تراکنش‌ها</p>
        <button type="button" className="text-xs font-bold text-accent-2" onClick={() => setPage("money")}>دفتر</button>
      </div>
      <Card>
        {data.txs.length === 0 ? <Empty title="دفتر خالی است" body="دسترسی روت اعلان بانکی را با فرستنده و مبلغ خودش این‌جا می‌گذارد. خرید نقدی از بخش پول است." /> : data.txs.slice(0, 4).map((tx) => (
          <Row key={tx.id} icon={tx.type === "income" ? <ArrowDownLeft className="size-5 text-ok" /> : <ArrowUpRight className="size-5 text-danger" />} title={tx.title} sub={jformat(new Date(tx.date))} end={<span className={tx.type === "income" ? "text-ok" : "text-danger"}>{tx.type === "income" ? "+" : "−"}{toman(tx.amount)}</span>} />
        ))}
      </Card>
      <Sheet open={open} title="ماندهٔ حساب‌ها" onClose={() => setOpen(false)}>
        <p className="mb-3 text-sm text-muted">جمع همین عدد بالای خانه است.</p>
        {accounts.length === 0 ? <p className="pb-4 text-sm text-muted">هنوز حسابی از اعلان‌ها شناخته نشده.</p> : accounts.map((account) => (
          <div key={account.key} className="row-in flex items-center gap-2 border-b border-border py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{account.bank}</p>
              <p className="truncate text-xs text-muted" dir="ltr">{account.tail === "اصلی" ? "اصلی" : faDigits(account.tail)}</p>
              <p className="text-sm font-semibold">{rialEq(account.balance, account.rawBalance, account.rawUnit)}</p>
            </div>
            <button type="button" aria-label="ویرایش مانده" className="grid size-11 place-items-center rounded-xl bg-bg" onClick={() => { setEditKey(account.key); setEditBalance(String(account.balance)); }}><Pencil className="size-4" /></button>
            <button type="button" aria-label="حذف حساب" className="grid size-11 place-items-center rounded-xl bg-bg text-danger" onClick={() => removeAccount(account.key)}><Trash2 className="size-4" /></button>
          </div>
        ))}
        <p className="py-3 text-sm font-bold">جمع: {toman(accountSum)} تومان</p>
      </Sheet>
      <Sheet open={Boolean(editing)} title="اصلاح مانده" onClose={() => setEditKey(null)}>
        {editing ? (
          <>
            <p className="mb-3 text-sm text-muted">{editing.bank} · {editing.tail === "اصلی" ? "اصلی" : faDigits(editing.tail)}</p>
            <Field label="مانده به تومان"><input className={fieldClass} inputMode="numeric" value={editBalance} onChange={(e) => setEditBalance(e.target.value)} /></Field>
            <Btn className="mb-3 w-full" onClick={() => { setAccountBalance(editing.key, readAmount(editBalance)); setEditKey(null); }}>ذخیره</Btn>
          </>
        ) : null}
      </Sheet>
    </div>
  );
}
