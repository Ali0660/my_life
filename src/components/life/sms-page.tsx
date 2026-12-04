import { useEffect, useState } from "react";
import { toast } from "sonner";
import { toman } from "@/lib/format";
import { CATEGORIES } from "@/lib/life-data";
import { useLife } from "./life-context";
import { Btn, Field, Sheet, fieldClass } from "./ui";

export function SpendReasonSheet() {
  const { data, explainId, skipReason, setTxReason } = useLife();
  const tx = data.txs.find((item) => item.id === explainId) ?? null;
  const [reason, setReason] = useState("");
  const [category, setCategory] = useState("other");
  useEffect(() => {
    if (!tx) return;
    setReason(tx.reason ?? "");
    setCategory(tx.category || "other");
  }, [tx]);
  return (
    <Sheet open={Boolean(tx)} title="این برداشت بابت چیست؟" onClose={skipReason}>
      {tx ? (
        <>
          <p className="mb-3 text-sm text-muted">{toman(tx.amount)} تومان{tx.bank ? ` · ${tx.bank}` : ""}</p>
          <Field label="دلیل"><input className={fieldClass} value={reason} placeholder="مثلاً خرید ماهانه" onChange={(e) => setReason(e.target.value)} /></Field>
          <Field label="دسته">
            <select className={fieldClass} value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((cat) => <option key={cat.id} value={cat.id}>{cat.label}</option>)}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-2 pb-2">
            <Btn variant="ghost" onClick={skipReason}>بعداً</Btn>
            <Btn onClick={() => { if (!reason.trim()) { toast("دلیل را بنویس"); return; } setTxReason(tx.id, reason.trim(), category); }}>ثبت دلیل</Btn>
          </div>
        </>
      ) : null}
    </Sheet>
  );
}
