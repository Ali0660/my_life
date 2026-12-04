import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { jformat, readAmount, rialEq, sameJalaliMonth, toman } from "@/lib/format";
import { MONTHS, jparts } from "@/lib/jalali";
import { CATEGORIES, categoryLabel, type Tx } from "@/lib/life-data";
import { useLife } from "./life-context";
import { Btn, Card, Empty, Field, Row, Seg, Sheet, fieldClass } from "./ui";

function sourceLabel(source: Tx["source"]) {
  if (source === "sms" || source === "root") return "روت";
  if (source === "cash") return "نقد";
  if (source === "installment") return "قسط";
  if (source === "purchase") return "خرید";
  return "دستی";
}

export function MoneyPage() {
  const { data, now, addTx, updateTx, removeTx } = useLife();
  const today = now == null ? null : jparts(new Date(now));
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const month = view ?? (today ? { y: today.jy, m: today.jm } : null);
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("shopping");
  const [filter, setFilter] = useState("all");
  const [editId, setEditId] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<string | null>(null);
  const editing = data.txs.find((tx) => tx.id === editId) ?? null;
  const [eAmount, setEAmount] = useState("");
  const [eTitle, setETitle] = useState("");
  const [eCategory, setECategory] = useState("other");
  const [eType, setEType] = useState("expense");
  const rows = month ? data.txs.filter((tx) => sameJalaliMonth(tx.date, month.y, month.m)) : [];
  const income = rows.filter((tx) => tx.type === "income").reduce((s, tx) => s + tx.amount, 0);
  const expense = rows.filter((tx) => tx.type === "expense").reduce((s, tx) => s + tx.amount, 0);
  const shown = data.txs.filter((tx) => filter === "all" || tx.type === filter);

  function shiftMonth(dir: number) {
    if (!month) return;
    let m = month.m + dir;
    let y = month.y;
    if (m < 1) { m = 12; y -= 1; }
    if (m > 12) { m = 1; y += 1; }
    setView({ y, m });
  }

  function openEdit(tx: Tx) {
    setEditId(tx.id);
    setEAmount(String(tx.amount));
    setETitle(tx.title);
    setECategory(tx.category);
    setEType(tx.type);
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <button type="button" className="min-h-11 px-3 text-sm text-muted" onClick={() => shiftMonth(-1)}>ماه قبل</button>
        <p className="text-sm font-bold">{month ? `${MONTHS[month.m - 1]} ${month.y}` : "—"}</p>
        <button type="button" className="min-h-11 px-3 text-sm text-muted" onClick={() => shiftMonth(1)}>ماه بعد</button>
      </div>
      <div className="mb-3 grid grid-cols-3 gap-2">
        <Card className="mb-0 p-3 text-center"><p className="text-xs text-muted">درآمد</p><p className="text-xs font-bold text-ok">{toman(income)}</p></Card>
        <Card className="mb-0 p-3 text-center"><p className="text-xs text-muted">هزینه</p><p className="text-xs font-bold text-danger">{toman(expense)}</p></Card>
        <Card className="mb-0 p-3 text-center"><p className="text-xs text-muted">خالص</p><p className="text-xs font-bold">{toman(income - expense)}</p></Card>
      </div>
      <Btn className="mb-2 w-full" onClick={() => setOpen(true)}>خرید نقدی</Btn>
      <p className="mb-3 text-xs text-muted">واریز و برداشت با دسترسی روت از روی اعلان گوشی، خودکار تحلیل و ثبت می‌شود. تنها کار دستی همین خرید نقدی است.</p>
      <Seg value={filter} options={[{ id: "all", label: "همه" }, { id: "expense", label: "هزینه" }, { id: "income", label: "درآمد" }]} onChange={setFilter} />
      <Card>
        {shown.length === 0 ? <Empty title="تراکنشی نیست" body="با دسترسی روت، اعلان بانکی خودش این‌جا می‌آید. خرید نقدی را هم می‌توانی دستی بگذاری." /> : shown.slice(0, 80).map((tx) => (
          <Row
            key={tx.id}
            className={leaving === tx.id ? "row-out" : undefined}
            icon={tx.type === "income" ? <ArrowDownLeft className="size-5 text-ok" /> : <ArrowUpRight className="size-5 text-danger" />}
            title={tx.title}
            sub={`${categoryLabel(tx.category)} · ${sourceLabel(tx.source)} · ${jformat(new Date(tx.date))}`}
            end={
              <span className="inline-flex items-center">
                <span className={tx.type === "income" ? "text-ok" : "text-danger"}>{tx.type === "income" ? "+" : "−"}{toman(tx.amount)}</span>
                <button type="button" aria-label="ویرایش" className="grid size-10 place-items-center" onClick={() => openEdit(tx)}><Pencil className="size-4 text-muted" /></button>
                <button type="button" aria-label="حذف" className="grid size-10 place-items-center" onClick={() => { setLeaving(tx.id); window.setTimeout(() => { removeTx(tx.id); setLeaving(null); }, 180); }}><Trash2 className="size-4 text-muted" /></button>
              </span>
            }
          />
        ))}
      </Card>
      <Sheet open={open} title="خرید نقدی" onClose={() => setOpen(false)}>
        <Field label="مبلغ به تومان"><input className={fieldClass} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} /></Field>
        <Field label="بابت چیست"><input className={fieldClass} value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <Field label="دسته">
          <select className={fieldClass} value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((cat) => <option key={cat.id} value={cat.id}>{cat.label}</option>)}
          </select>
        </Field>
        <Btn className="mb-2 w-full" onClick={() => {
          const value = readAmount(amount);
          if (!value || !title.trim()) { toast("مبلغ و عنوان را وارد کن"); return; }
          addTx({ type: "expense", amount: value, title: title.trim(), category, date: new Date().toISOString(), source: "cash" });
          setOpen(false); setAmount(""); setTitle("");
        }}>ثبت خرید</Btn>
      </Sheet>
      <Sheet open={Boolean(editing)} title="ویرایش تراکنش" onClose={() => setEditId(null)}>
        {editing ? (
          <>
            {editing.rawUnit === "rial" && editing.rawAmount ? <p className="mb-3 text-sm text-muted">{rialEq(editing.amount, editing.rawAmount, editing.rawUnit)}</p> : null}
            <Seg value={eType} options={[{ id: "expense", label: "برداشت" }, { id: "income", label: "واریز" }]} onChange={setEType} />
            <Field label="مبلغ به تومان"><input className={fieldClass} inputMode="numeric" value={eAmount} onChange={(e) => setEAmount(e.target.value)} /></Field>
            <Field label="عنوان"><input className={fieldClass} value={eTitle} onChange={(e) => setETitle(e.target.value)} /></Field>
            <Field label="دسته">
              <select className={fieldClass} value={eCategory} onChange={(e) => setECategory(e.target.value)}>
                {CATEGORIES.map((cat) => <option key={cat.id} value={cat.id}>{cat.label}</option>)}
              </select>
            </Field>
            <Btn className="mb-2 w-full" onClick={() => {
              const value = readAmount(eAmount);
              if (!value || !eTitle.trim()) { toast("مبلغ و عنوان لازم است"); return; }
              updateTx(editing.id, { amount: value, title: eTitle.trim(), category: eCategory, type: eType === "income" ? "income" : "expense" });
              setEditId(null);
            }}>ذخیره</Btn>
          </>
        ) : null}
      </Sheet>
    </div>
  );
}
