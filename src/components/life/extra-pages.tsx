import { useEffect, useRef, useState } from "react";
import { CalendarClock, Check, Landmark, ListTodo, Pencil, Shield, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { faDigits, formatDue, jformat, readAmount, remindState, rialEq, timeFa, toman } from "@/lib/format";
import { jparts } from "@/lib/jalali";
import { parseBackup, stampAt } from "@/lib/life-data";
import { BANK_NOTIFICATIONS } from "@/lib/sms";
import { validJalali } from "@/lib/shift";
import { useLife } from "./life-context";
import { Btn, Card, Empty, Field, JalaliFields, Row, Seg, Sheet, fieldClass } from "./ui";

function draftDate(now: number | null) {
  const base = new Date(now ?? Date.now());
  base.setDate(base.getDate() + 1);
  const p = jparts(base);
  return { y: String(p.jy), m: String(p.jm), d: String(p.jd) };
}

export function MorePage() {
  const { data, setPage, setRemindAt, replaceData } = useLife();
  const fileRef = useRef<HTMLInputElement>(null);

  function exportData() {
    const payload = JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), data }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "zendegi-man-backup.json";
    link.click();
    URL.revokeObjectURL(url);
    toast("فایل پشتیبان ساخته شد");
  }

  async function onFile(file: File | undefined) {
    if (!file) return;
    try {
      const parsed = parseBackup(JSON.parse(await file.text()));
      if (!parsed) {
        toast("این فایل پشتیبان زندگی‌من نیست");
        return;
      }
      replaceData(parsed);
    } catch {
      toast("فایل خوانده نشد");
    }
  }

  return (
    <div>
      <Card>
        <Row
          icon={<Shield className="size-5 text-accent-2" />}
          title="دسترسی روت"
          sub={data.watchBank ? "فعال است؛ اعلان، فرستنده و مبلغ خودکار تحلیل می‌شود" : "داده نشده"}
          onClick={() => setPage("listen")}
        />
        <Row icon={<CalendarClock className="size-5" />} title="اقساط" sub="ویرایش، پرداخت، یادآوری" onClick={() => setPage("installments")} />
        <Row icon={<ShoppingBag className="size-5" />} title="خریدها" sub="فهرست خرید، جدا از دفتر" onClick={() => setPage("purchases")} />
        <Row icon={<Landmark className="size-5" />} title="بانک‌ها" sub="کدام اعلان‌ها خوانده شوند" onClick={() => setPage("banks")} />
      </Card>
      <Card>
        <Field label="ساعت یادآوری اقساط">
          <input className={fieldClass} dir="ltr" type="time" value={data.remindAt} onChange={(e) => setRemindAt(e.target.value)} />
        </Field>
        <p className="text-xs text-muted">کارهای پیش‌رو سر ساعت خودشان اعلان می‌شوند. قسط هم از چند روز قبل تا وقتی پرداخت نشود یادآوری می‌ماند.</p>
      </Card>
      <Card>
        <p className="mb-3 text-sm font-bold">پشتیبان</p>
        <div className="grid grid-cols-2 gap-2">
          <Btn variant="ghost" onClick={exportData}>خروجی</Btn>
          <Btn variant="ghost" onClick={() => fileRef.current?.click()}>بازیابی</Btn>
        </div>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
        <p className="mt-3 text-xs text-muted">خروجی نسخهٔ قبلی HTML هم پذیرفته می‌شود. داده‌ها روی همین گوشی می‌ماند.</p>
      </Card>
    </div>
  );
}

export function InstallmentsPage() {
  const { data, addPlan, togglePayment, updatePlan, removePlan, now } = useLife();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [total, setTotal] = useState("12");
  const [remindDays, setRemindDays] = useState("1");
  const seed = now == null ? null : jparts(new Date(now));
  const [y, setY] = useState(seed ? String(seed.jy) : "");
  const [m, setM] = useState(seed ? String(seed.jm) : "");
  const [d, setD] = useState(seed ? String(seed.jd) : "");
  const [active, setActive] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [eTitle, setETitle] = useState("");
  const [eAmount, setEAmount] = useState("");
  const [eRemind, setERemind] = useState("1");
  const plan = data.plans.find((item) => item.id === active) ?? null;
  const editPlan = data.plans.find((item) => item.id === editing) ?? null;

  function save() {
    const value = readAmount(amount);
    const count = Number(total);
    if (!title.trim() || !value || !count) {
      toast("عنوان، مبلغ و تعداد را پر کن");
      return;
    }
    if (!validJalali(Number(y), Number(m), Number(d))) {
      toast("تاریخ اولین قسط درست نیست");
      return;
    }
    addPlan({
      title: title.trim(),
      amount: value,
      total: Math.min(120, Math.max(1, count)),
      startY: Number(y),
      startM: Number(m),
      startD: Number(d),
      remindDays: Number(remindDays) || 0,
    });
    setOpen(false);
    setTitle("");
    setAmount("");
  }

  function openEdit(id: string) {
    const item = data.plans.find((plan) => plan.id === id);
    if (!item) return;
    setEditing(id);
    setETitle(item.title);
    setEAmount(String(item.amount));
    setERemind(String(item.remindDays));
  }

  return (
    <div>
      <Btn className="mb-3 w-full" onClick={() => setOpen(true)}>برنامه اقساط جدید</Btn>
      <Card>
        {data.plans.length === 0 ? (
          <Empty title="قسطی نیست" body="برای وام یا خرید قسطی یک برنامه بساز." />
        ) : (
          data.plans.map((item) => {
            const paid = item.payments.filter((pay) => pay.paid).length;
            const next = item.payments.find((pay) => !pay.paid);
            const state = next ? remindState(next.dueDate, item.remindDays, false) : "paid";
            const sub = !next
              ? "تمام شده"
              : state === "overdue"
                ? `عقب‌افتاده · ${formatDue(next.dueDate)}`
                : state === "soon"
                  ? `نزدیک است · ${formatDue(next.dueDate)}`
                  : `قسط بعد · ${formatDue(next.dueDate)}`;
            return (
              <div key={item.id} className="row-in flex w-full items-center gap-3 border-b border-border py-3 last:border-b-0">
                <button type="button" className="flex min-w-0 flex-1 items-center gap-3 text-start" onClick={() => setActive(item.id)}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-bg text-muted">
                    <CalendarClock className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">{item.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted">{paid} از {item.total} · {sub}</span>
                  </span>
                </button>
                <span className="text-sm font-bold text-warn tabular-nums">{toman(item.amount)}</span>
                <button type="button" aria-label="ویرایش قسط" className="grid size-10 place-items-center" onClick={() => openEdit(item.id)}>
                  <Pencil className="size-4 text-muted" />
                </button>
              </div>
            );
          })
        )}
      </Card>

      <Sheet open={open} title="قسط جدید" onClose={() => setOpen(false)}>
        <Field label="عنوان"><input className={fieldClass} value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <Field label="مبلغ هر قسط، تومان">
          <input className={fieldClass} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Field>
        <Field label="تعداد قسط">
          <input className={fieldClass} inputMode="numeric" value={total} onChange={(e) => setTotal(e.target.value)} />
        </Field>
        <Field label="تاریخ اولین قسط">
          <JalaliFields y={y} m={m} d={d} onChange={(next) => { setY(next.y); setM(next.m); setD(next.d); }} />
        </Field>
        <Field label="یادآوری">
          <select className={fieldClass} value={remindDays} onChange={(e) => setRemindDays(e.target.value)}>
            <option value="0">همان روز</option>
            <option value="1">یک روز قبل</option>
            <option value="2">دو روز قبل</option>
            <option value="3">سه روز قبل</option>
            <option value="7">یک هفته قبل</option>
          </select>
        </Field>
        <Btn className="mb-2 w-full" onClick={save}>ساخت اقساط</Btn>
      </Sheet>

      <Sheet open={Boolean(plan)} title={plan?.title ?? "اقساط"} onClose={() => setActive(null)}>
        {plan ? (
          <>
            <div className="mb-3 flex gap-2">
              <Btn variant="ghost" className="flex-1" onClick={() => openEdit(plan.id)}>ویرایش</Btn>
              <Btn
                variant="danger"
                className="flex-1"
                onClick={() => {
                  removePlan(plan.id);
                  setActive(null);
                }}
              >
                حذف
              </Btn>
            </div>
            <p className="mb-3 text-sm text-muted">هر قسط {toman(plan.amount)} تومان. با پرداخت، هزینه در دفتر هم می‌نشیند.</p>
            {plan.payments.map((pay) => (
              <button key={pay.index} type="button" onClick={() => togglePayment(plan.id, pay.index)} className="flex w-full items-center gap-3 border-b border-border py-3 text-start">
                <span className="grid size-11 place-items-center rounded-xl bg-bg">
                  {pay.paid ? <Check className="size-5 text-ok" /> : <span className="text-sm">{pay.index}</span>}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">قسط {pay.index}</span>
                  <span className="block text-xs text-muted">{formatDue(pay.dueDate)}</span>
                </span>
                <span className={`text-sm font-bold ${pay.paid ? "text-ok" : "text-warn"}`}>{toman(plan.amount)}</span>
              </button>
            ))}
          </>
        ) : null}
      </Sheet>

      <Sheet open={Boolean(editPlan)} title="ویرایش اقساط" onClose={() => setEditing(null)}>
        {editPlan ? (
          <>
            <Field label="عنوان"><input className={fieldClass} value={eTitle} onChange={(e) => setETitle(e.target.value)} /></Field>
            <Field label="مبلغ هر قسط، تومان">
              <input className={fieldClass} inputMode="numeric" value={eAmount} onChange={(e) => setEAmount(e.target.value)} />
            </Field>
            <Field label="یادآوری">
              <select className={fieldClass} value={eRemind} onChange={(e) => setERemind(e.target.value)}>
                <option value="0">همان روز</option>
                <option value="1">یک روز قبل</option>
                <option value="2">دو روز قبل</option>
                <option value="3">سه روز قبل</option>
                <option value="7">یک هفته قبل</option>
              </select>
            </Field>
            <Btn
              className="mb-2 w-full"
              onClick={() => {
                const value = readAmount(eAmount);
                if (!eTitle.trim() || !value) {
                  toast("عنوان و مبلغ را پر کن");
                  return;
                }
                updatePlan(editPlan.id, { title: eTitle.trim(), amount: value, remindDays: Number(eRemind) || 0 });
                setEditing(null);
              }}
            >
              ذخیره
            </Btn>
          </>
        ) : null}
      </Sheet>
    </div>
  );
}

export function PurchasesPage() {
  const { data, addPurchase, updatePurchase, removePurchase } = useLife();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [place, setPlace] = useState("");
  const [note, setNote] = useState("");
  const [also, setAlso] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const editing = data.purchases.find((item) => item.id === editId) ?? null;

  function save() {
    const value = readAmount(amount);
    if (!title.trim() || !value) {
      toast("عنوان و مبلغ را وارد کن");
      return;
    }
    if (editing) {
      updatePurchase(editing.id, { title: title.trim(), amount: value, place: place.trim(), note: note.trim() });
    } else {
      addPurchase(
        { title: title.trim(), amount: value, place: place.trim(), note: note.trim(), date: new Date().toISOString() },
        also,
      );
    }
    setOpen(false);
    setEditId(null);
    setTitle("");
    setAmount("");
    setPlace("");
    setNote("");
  }

  function openEdit(id: string) {
    const item = data.purchases.find((purchase) => purchase.id === id);
    if (!item) return;
    setEditId(id);
    setTitle(item.title);
    setAmount(String(item.amount));
    setPlace(item.place);
    setNote(item.note);
    setOpen(true);
  }

  return (
    <div>
      <Btn className="mb-3 w-full" onClick={() => { setEditId(null); setTitle(""); setAmount(""); setPlace(""); setNote(""); setOpen(true); }}>
        خرید جدید
      </Btn>
      <Card>
        {data.purchases.length === 0 ? (
          <Empty title="خریدی ثبت نشده" body="این فهرست جدا از خرید نقدی دفتر است." />
        ) : (
          data.purchases.map((item) => (
            <Row
              key={item.id}
              icon={<ShoppingBag className="size-5" />}
              title={item.title}
              sub={`${item.place ? `${item.place} · ` : ""}${jformat(new Date(item.date))}`}
              end={
                <span className="inline-flex items-center gap-1">
                  <span className="text-danger">{toman(item.amount)}</span>
                  <button type="button" aria-label="ویرایش خرید" className="grid size-10 place-items-center" onClick={() => openEdit(item.id)}>
                    <Pencil className="size-4 text-muted" />
                  </button>
                  <button type="button" aria-label="حذف خرید" className="grid size-10 place-items-center" onClick={() => removePurchase(item.id)}>
                    <Trash2 className="size-4 text-muted" />
                  </button>
                </span>
              }
            />
          ))
        )}
      </Card>
      <Sheet open={open} title={editing ? "ویرایش خرید" : "خرید جدید"} onClose={() => { setOpen(false); setEditId(null); }}>
        <Field label="عنوان"><input className={fieldClass} value={title} onChange={(e) => setTitle(e.target.value)} /></Field>
        <Field label="مبلغ، تومان">
          <input className={fieldClass} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Field>
        <Field label="فروشگاه"><input className={fieldClass} value={place} onChange={(e) => setPlace(e.target.value)} /></Field>
        <Field label="یادداشت"><input className={fieldClass} value={note} onChange={(e) => setNote(e.target.value)} /></Field>
        {editing ? null : (
          <button type="button" className="mb-3 text-sm text-muted" onClick={() => setAlso((v) => !v)}>
            {also ? "در هزینه‌ها هم ثبت می‌شود" : "فقط در فهرست خرید می‌ماند"}
          </button>
        )}
        <Btn className="mb-2 w-full" onClick={save}>ذخیره</Btn>
      </Sheet>
    </div>
  );
}

export function NotesPage() {
  const { data, now, addNote, updateNote, toggleNote, removeNote, requestNotify } = useLife();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<"todo" | "note">("todo");
  const [editId, setEditId] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [y, setY] = useState("");
  const [m, setM] = useState("");
  const [d, setD] = useState("");
  const [time, setTime] = useState(data.remindAt);
  const todos = [...data.notes.filter((note) => note.kind === "todo")].sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0));
  const notes = data.notes.filter((note) => note.kind === "note");

  function openNew(next: "todo" | "note") {
    const seed = draftDate(now);
    setKind(next);
    setEditId(null);
    setText("");
    setY(seed.y);
    setM(seed.m);
    setD(seed.d);
    setTime(data.remindAt);
    setOpen(true);
  }

  function openEdit(id: string) {
    const note = data.notes.find((item) => item.id === id);
    if (!note) return;
    setKind(note.kind);
    setEditId(id);
    setText(note.text);
    if (note.dueAt) {
      const p = jparts(new Date(note.dueAt));
      setY(String(p.jy));
      setM(String(p.jm));
      setD(String(p.jd));
      const dt = new Date(note.dueAt);
      setTime(`${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`);
    }
    setOpen(true);
  }

  async function save() {
    if (!text.trim()) {
      toast("متن را بنویس");
      return;
    }
    let dueAt: number | null = null;
    if (kind === "todo") {
      if (!validJalali(Number(y), Number(m), Number(d))) {
        toast("تاریخ کار درست نیست");
        return;
      }
      dueAt = stampAt(Number(y), Number(m), Number(d), time || "08:00");
      await requestNotify();
    }
    if (editId) updateNote(editId, { text: text.trim(), dueAt });
    else addNote({ kind, text: text.trim(), dueAt });
    setOpen(false);
  }

  return (
    <div>
      <p className="mb-2 text-sm font-bold">کارهای پیش‌رو</p>
      <Card>
        {todos.length === 0 ? (
          <Empty title="کاری در پیش نیست" body="برای هر کار یک تاریخ بگذار تا سر همان ساعت اعلان بیاید." />
        ) : (
          todos.map((note) => (
            <Row
              key={note.id}
              icon={
                <button type="button" aria-label="انجام شد" onClick={() => toggleNote(note.id)}>
                  {note.done ? <Check className="size-5 text-ok" /> : <ListTodo className="size-5" />}
                </button>
              }
              title={note.text}
              sub={note.dueAt ? `${jformat(new Date(note.dueAt))} · ${timeFa(note.dueAt)}` : ""}
              end={
                <span className="inline-flex">
                  <button type="button" aria-label="ویرایش کار" className="grid size-10 place-items-center" onClick={() => openEdit(note.id)}>
                    <Pencil className="size-4 text-muted" />
                  </button>
                  <button type="button" aria-label="حذف کار" className="grid size-10 place-items-center" onClick={() => removeNote(note.id)}>
                    <Trash2 className="size-4 text-muted" />
                  </button>
                </span>
              }
            />
          ))
        )}
      </Card>
      <Btn className="mb-4 w-full" onClick={() => openNew("todo")}>کار پیش‌رو</Btn>

      <p className="mb-2 text-sm font-bold">یادداشت</p>
      <Card>
        {notes.length === 0 ? (
          <Empty title="یادداشتی نیست" body="یادداشت تاریخ ندارد و آلارم نمی‌شود." />
        ) : (
          notes.map((note) => (
            <Row
              key={note.id}
              icon={<ListTodo className="size-5" />}
              title={note.text}
              sub=""
              end={
                <span className="inline-flex">
                  <button type="button" aria-label="ویرایش یادداشت" className="grid size-10 place-items-center" onClick={() => openEdit(note.id)}>
                    <Pencil className="size-4 text-muted" />
                  </button>
                  <button type="button" aria-label="حذف یادداشت" className="grid size-10 place-items-center" onClick={() => removeNote(note.id)}>
                    <Trash2 className="size-4 text-muted" />
                  </button>
                </span>
              }
            />
          ))
        )}
      </Card>
      <Btn className="w-full" onClick={() => openNew("note")}>یادداشت جدید</Btn>

      <Sheet open={open} title={kind === "todo" ? (editId ? "ویرایش کار" : "کار پیش‌رو") : editId ? "ویرایش یادداشت" : "یادداشت"} onClose={() => setOpen(false)}>
        <Field label="متن">
          <textarea className={`${fieldClass} h-28 py-3`} value={text} onChange={(e) => setText(e.target.value)} />
        </Field>
        {kind === "todo" ? (
          <>
            <Field label="تاریخ">
              <JalaliFields y={y} m={m} d={d} onChange={(next) => { setY(next.y); setM(next.m); setD(next.d); }} />
            </Field>
            <Field label="ساعت اعلان">
              <input className={fieldClass} dir="ltr" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
            </Field>
          </>
        ) : (
          <p className="mb-3 text-xs text-muted">یادداشت بدون تاریخ می‌ماند.</p>
        )}
        <Btn className="mb-2 w-full" onClick={() => void save()}>ذخیره</Btn>
      </Sheet>
    </div>
  );
}

export function BanksPage() {
  const { data, toggleBank, addBank, updateBank, removeBank } = useLife();
  const [label, setLabel] = useState("");
  const [match, setMatch] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [eLabel, setELabel] = useState("");
  const [eMatch, setEMatch] = useState("");
  const editing = data.banks.find((bank) => bank.id === editId) ?? null;

  return (
    <div>
      <Card>
        <p className="text-sm text-muted">اگر هیچ بانکی فعال نباشد، همهٔ اعلان‌های بانکی خوانده می‌شوند. با فعال کردن چند بانک، بقیه نادیده گرفته می‌شوند.</p>
      </Card>
      <Card>
        {data.banks.filter((bank) => !bank.custom).map((bank) => (
          <div key={bank.id} className="flex items-center justify-between gap-2 border-b border-border py-2 last:border-b-0">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{bank.label}</p>
              <p className="truncate text-xs text-muted">{bank.match}</p>
            </div>
            <button type="button" aria-label="ویرایش عبارت" className="grid size-10 place-items-center" onClick={() => { setEditId(bank.id); setELabel(bank.label); setEMatch(bank.match); }}>
              <Pencil className="size-4 text-muted" />
            </button>
            <button
              type="button"
              aria-pressed={bank.enabled}
              onClick={() => toggleBank(bank.id, !bank.enabled)}
              className={`min-h-11 rounded-lg px-3 text-sm font-semibold ${bank.enabled ? "bg-accent text-on-accent" : "bg-bg text-muted"}`}
            >
              {bank.enabled ? "فعال" : "خاموش"}
            </button>
          </div>
        ))}
      </Card>
      <p className="mb-2 text-sm font-bold">فرستندهٔ اختصاصی</p>
      <Card>
        <Field label="نام"><input className={fieldClass} value={label} placeholder="مثلاً وام مسکن" onChange={(e) => setLabel(e.target.value)} /></Field>
        <Field label="کلمه یا شماره داخل اعلان">
          <input className={fieldClass} value={match} placeholder="مثلاً 30007471" onChange={(e) => setMatch(e.target.value)} />
        </Field>
        <Btn
          className="w-full"
          onClick={() => {
            if (!label.trim() || !match.trim()) {
              toast("نام و عبارت تشخیص را بنویس");
              return;
            }
            addBank(label.trim(), match.trim());
            setLabel("");
            setMatch("");
          }}
        >
          افزودن
        </Btn>
        {data.banks.filter((bank) => bank.custom).map((bank) => (
          <div key={bank.id} className="mt-3 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-semibold">{bank.label}</p>
              <p className="truncate text-xs text-muted">{bank.match}</p>
            </div>
            <button type="button" aria-label="ویرایش" className="grid size-10 place-items-center" onClick={() => { setEditId(bank.id); setELabel(bank.label); setEMatch(bank.match); }}>
              <Pencil className="size-4 text-muted" />
            </button>
            <button type="button" aria-label="حذف" className="grid size-10 place-items-center" onClick={() => removeBank(bank.id)}>
              <Trash2 className="size-4 text-muted" />
            </button>
          </div>
        ))}
      </Card>
      <Sheet open={Boolean(editing)} title="ویرایش بانک" onClose={() => setEditId(null)}>
        {editing ? (
          <>
            <Field label="نام"><input className={fieldClass} value={eLabel} onChange={(e) => setELabel(e.target.value)} /></Field>
            <Field label="عبارت تشخیص"><input className={fieldClass} value={eMatch} onChange={(e) => setEMatch(e.target.value)} /></Field>
            <Btn
              className="mb-2 w-full"
              onClick={() => {
                if (!eLabel.trim() || !eMatch.trim()) return;
                updateBank(editing.id, eLabel.trim(), eMatch.trim());
                setEditId(null);
              }}
            >
              ذخیره
            </Btn>
          </>
        ) : null}
      </Sheet>
    </div>
  );
}

export function ListenPage() {
  const { data, setWatchBank, setSmsUnit, setSpendAlert, captureNotice } = useLife();
  const [alertInput, setAlertInput] = useState(String(data.spendAlertToman || ""));
  const [fly, setFly] = useState<(typeof BANK_NOTIFICATIONS)[number] | null>(null);
  const [playing, setPlaying] = useState(false);
  const recent = data.txs.filter((tx) => tx.source === "root" || tx.source === "sms").slice(0, 8);

  useEffect(() => {
    setAlertInput(String(data.spendAlertToman || ""));
  }, [data.spendAlertToman]);

  async function grantRoot() {
    const next = !data.watchBank;
    setWatchBank(next);
    if (!next) {
      toast("دسترسی روت قطع شد");
      return;
    }
    try {
      const text = await navigator.clipboard?.readText?.();
      if (text && text.trim().length > 8) captureNotice(text);
    } catch {
      /* clipboard stays optional */
    }
    toast("دسترسی روت فعال شد. اعلان بانکی خودکار تحلیل می‌شود.");
  }

  async function playSamples() {
    if (playing) return;
    if (!data.watchBank) setWatchBank(true);
    setPlaying(true);
    for (const item of BANK_NOTIFICATIONS) {
      setFly(item);
      await new Promise((resolve) => window.setTimeout(resolve, 650));
      const count = captureNotice(`${item.title}\n${item.body}`, item.app);
      if (!count) toast(`${item.app} قبلاً ثبت شده`);
      await new Promise((resolve) => window.setTimeout(resolve, 280));
    }
    setFly(null);
    setPlaying(false);
  }

  return (
    <div>
      <Card>
        <div className="flex items-center gap-4">
          <div className={data.watchBank ? "radar" : "grid size-[72px] place-items-center rounded-full bg-bg text-muted"}>
            {data.watchBank ? (
              <>
                <i />
                <i />
                <i />
                <span />
                <b />
              </>
            ) : (
              <Shield className="size-6" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-extrabold">{data.watchBank ? "روت فعال است" : "روت داده نشده"}</p>
            <p className="text-xs text-muted">اعلان گوشی، فرستنده، مبلغ و حساب خوانده می‌شود و خودش در تراکنش می‌نشیند.</p>
          </div>
        </div>
        <Btn className="mt-4 w-full" variant={data.watchBank ? "ghost" : "primary"} onClick={() => void grantRoot()}>
          {data.watchBank ? "قطع دسترسی روت" : "دادن دسترسی روت"}
        </Btn>
      </Card>

      {fly ? (
        <div className="pop-in mb-3 rounded-[18px] border border-[#2e2a55] bg-[#141227] p-3">
          <p className="text-xs text-accent-2">فرستنده · {fly.app}</p>
          <p className="text-sm font-bold">{fly.title}</p>
          <p className="line-clamp-3 text-xs whitespace-pre-wrap text-muted">{fly.body}</p>
        </div>
      ) : null}

      <p className="mb-2 text-sm font-bold">اعلان‌های شناسایی‌شده</p>
      <Card>
        {recent.length === 0 ? (
          <p className="text-sm text-muted">هنوز اعلانی تحلیل نشده. با دسترسی روت، اولین اعلان بانکی همین‌جا با فرستنده دیده می‌شود.</p>
        ) : (
          recent.map((tx) => (
            <div key={tx.id} className="row-in border-b border-border py-3 last:border-b-0">
              <p className="text-xs text-accent-2">فرستنده · {tx.sender || tx.bank || "اعلان گوشی"}</p>
              <p className="text-sm font-bold">{tx.title}</p>
              <p className="text-xs text-muted">
                {tx.bank ?? "حساب"}
                {tx.accountKey ? ` · ${faDigits(tx.accountKey.split("|")[1] ?? "")}` : ""}
                {tx.date ? ` · ${jformat(new Date(tx.date))} ${timeFa(new Date(tx.date).getTime())}` : ""}
              </p>
              <p className="text-sm tabular-nums">{rialEq(tx.amount, tx.rawAmount, tx.rawUnit)}</p>
              {tx.rawBalance ? <p className="text-xs text-muted">مانده: {rialEq(tx.balanceAfter ?? 0, tx.rawBalance, tx.rawUnit)}</p> : null}
            </div>
          ))
        )}
      </Card>

      <p className="mb-2 text-sm font-bold">واحد مبلغ‌های بدون کلمه</p>
      <Seg
        value={data.smsUnit}
        options={[
          { id: "rial", label: "ریال" },
          { id: "toman", label: "تومان" },
        ]}
        onChange={(id) => setSmsUnit(id === "toman" ? "toman" : "rial")}
      />
      <p className="mb-3 -mt-1 text-xs text-muted">اگر اعلان کلمهٔ ریال یا تومان نداشته باشد، با همین واحد خوانده می‌شود. بیشتر بانک‌ها ریال می‌فرستند.</p>

      <Field label="اگر برداشت از این مبلغ بیشتر بود، دلیلش را بپرس. صفر یعنی خاموش">
        <input
          className={fieldClass}
          inputMode="numeric"
          value={alertInput}
          onChange={(e) => setAlertInput(e.target.value)}
          onBlur={() => setSpendAlert(readAmount(alertInput))}
        />
      </Field>

      <Btn className="mb-2 w-full" variant="ghost" disabled={playing} onClick={() => void playSamples()}>
        {playing ? "اعلان‌ها در حال تحلیل..." : "آزمایش تحلیل اعلان بانک"}
      </Btn>
      <p className="text-xs text-muted">
        برنامه روی صفحهٔ اصلی نصب می‌شود. روت واقعی اندروید را یک سایت نمی‌تواند بگیرد؛ هر اعلان بانکی که به برنامه برسد — کپی یا آزمایش — با فرستنده و مبلغ خودکار در تراکنش ثبت می‌شود.
      </p>
    </div>
  );
}

export function RemindersPage() {
  const { reminders, requestNotify, toggleNote, data, setPage } = useLife();
  const [perm, setPerm] = useState("unknown");

  useEffect(() => {
    if (typeof Notification === "undefined") setPerm("unsupported");
    else setPerm(Notification.permission);
  }, []);

  return (
    <div>
      <Card>
        <p className="text-sm text-muted">عنوان اعلان همان متن کار پیش‌رو است. اگر سیستم اعلان را نشان ندهد، تا وقتی انجامش نکنی همین‌جا می‌ماند.</p>
        <Btn
          className="mt-3 w-full"
          variant="ghost"
          onClick={() =>
            void requestNotify().then((ok) => {
              setPerm(ok ? "granted" : "denied");
              toast(ok ? "اعلان گوشی روشن شد" : "اعلان سیستم رد شد. یادآور داخل برنامه سر جایش است.");
            })
          }
        >
          {perm === "granted" ? "اعلان گوشی روشن است" : "اجازهٔ اعلان گوشی"}
        </Btn>
      </Card>
      <Card>
        {reminders.length === 0 ? (
          <Empty title="چیزی سررسید نشده" body="قسط نزدیک و کار پیش‌رو، سر وقت این‌جا می‌آیند." />
        ) : (
          reminders.map((item) => (
            <div key={item.id} className="border-b border-border py-3 last:border-b-0">
              <p className="text-sm font-semibold">{item.title}</p>
              <p className={`text-xs ${item.tone === "overdue" ? "text-danger" : "text-muted"}`}>
                {item.body} · {jformat(new Date(item.at))} {timeFa(item.at)}
              </p>
              {item.id.startsWith("note:") ? (
                <button type="button" className="mt-2 text-sm text-accent-2" onClick={() => toggleNote(item.id.slice(5))}>
                  انجام شد
                </button>
              ) : (
                <button type="button" className="mt-2 text-sm text-accent-2" onClick={() => setPage("installments")}>
                  برو به اقساط
                </button>
              )}
            </div>
          ))
        )}
      </Card>
      <p className="text-xs text-muted">ساعت پیش‌فرض اقساط: {data.remindAt}</p>
    </div>
  );
}
