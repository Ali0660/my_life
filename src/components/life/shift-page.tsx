import { useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { countdown, faNum, formatRange, jformat, timeFa } from "@/lib/format";
import { MONTHS, jDate, jparts, monthLength } from "@/lib/jalali";
import { currentPeriod, dayInfo, dayKey, upcoming, validJalali, type ShiftSettings } from "@/lib/shift";
import { useLife } from "./life-context";
import { Btn, Card, Field, JalaliFields, fieldClass } from "./ui";

const WEEK = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

function paintDay(shift: ShiftSettings, date: Date) {
  const info = dayInfo(shift, date);
  const t0 = new Date(date);
  t0.setHours(0, 0, 0, 0);
  const start = t0.getTime();
  const end = start + 86_400_000;
  let best: { kind: "night" | "day"; ms: number } | null = null;
  for (const item of info.shifts) {
    const ms = Math.min(item.end, end) - Math.max(item.start, start);
    if (!best || ms > best.ms) best = { kind: item.kind, ms };
  }
  if (!best || best.ms < 3_600_000) return "rest" as const;
  return best.kind;
}

export function ShiftPage() {
  const { data, hydrated, now, saveShift } = useLife();
  const [draft, setDraft] = useState(data.shift);
  const [y, setY] = useState(String(data.shift.jy));
  const [m, setM] = useState(String(data.shift.jm));
  const [d, setD] = useState(String(data.shift.jd));
  const [browse, setBrowse] = useState<{ y: number; m: number } | null>(null);
  const live = now == null ? null : jparts(new Date(now));
  const view = browse ?? (live ? { y: live.jy, m: live.jm } : null);
  useEffect(() => {
    if (!hydrated) return;
    setDraft(data.shift);
    setY(String(data.shift.jy));
    setM(String(data.shift.jm));
    setD(String(data.shift.jd));
  }, [hydrated, data.shift]);
  const period = now == null ? null : currentPeriod(data.shift, now);
  const remaining = period && now != null ? period.end - now : 0;
  const pct = period ? Math.min(100, Math.max(0, ((period.total - remaining) / period.total) * 100)) : 0;
  const title = !period ? "—" : period.type === "rest" ? "استراحت" : period.kind === "night" ? "شیفت شب" : "شیفت روز";
  const agenda = now == null ? [] : upcoming(data.shift, now);
  const todayKey = now == null ? "" : dayKey(new Date(now));

  function renderMonth() {
    if (!view) return null;
    const first = jDate(view.y, view.m, 1);
    const offset = (first.getDay() + 1) % 7;
    const cells: ReactNode[] = WEEK.map((name) => <div key={name} className="py-1 text-center text-xs text-muted">{name}</div>);
    for (let i = 0; i < offset; i++) cells.push(<div key={`e-${i}`} className="h-14" />);
    for (let day = 1; day <= monthLength(view.y, view.m); day++) {
      const date = jDate(view.y, view.m, day);
      const kind = paintDay(data.shift, date);
      cells.push(
        <div key={day} className={`flex h-14 items-center justify-center rounded-lg border text-xs font-bold ${kind === "night" ? "bg-night text-night-fg" : kind === "day" ? "bg-day text-day-fg" : "bg-rest text-rest-fg"} ${dayKey(date) === todayKey ? "ring-2 ring-accent" : ""}`}>
          {faNum(day)}
        </div>,
      );
    }
    return cells;
  }

  return (
    <div>
      <section className="hero mb-3 p-4">
        <p className="text-xs text-muted">تقویم خودش جلو می‌رود</p>
        <p className="text-2xl font-extrabold">{title}</p>
        <p className="text-sm text-muted">{period ? `تا ${timeFa(period.end)}` : "—"}</p>
        <p dir="ltr" className="mt-2 text-left text-[22px] font-extrabold tabular-nums">{period ? countdown(remaining) : "--:--:--"}</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-l from-accent to-accent-2" style={{ width: `${pct}%` }} /></div>
      </section>
      <Card>
        <div className="mb-3 flex items-center justify-between">
          <button type="button" className="min-h-11 px-3 text-sm text-muted" onClick={() => view && setBrowse(view.m === 1 ? { y: view.y - 1, m: 12 } : { y: view.y, m: view.m - 1 })}>قبل</button>
          <button type="button" className="text-sm font-bold" onClick={() => setBrowse(null)}>{view ? `${MONTHS[view.m - 1]} ${faNum(view.y)}` : "—"}</button>
          <button type="button" className="min-h-11 px-3 text-sm text-muted" onClick={() => view && setBrowse(view.m === 12 ? { y: view.y + 1, m: 1 } : { y: view.y, m: view.m + 1 })}>بعد</button>
        </div>
        <p className="mb-2 text-xs text-muted">امروز حلقهٔ بنفش است. نام ماه را بزن تا به ماه جاری برگردد.</p>
        <div className="mb-3 flex gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1"><i className="size-3 rounded bg-night" /> شب</span>
          <span className="inline-flex items-center gap-1"><i className="size-3 rounded bg-day" /> روز</span>
          <span className="inline-flex items-center gap-1"><i className="size-3 rounded bg-rest" /> استراحت</span>
        </div>
        <div className="grid grid-cols-7 gap-1">{renderMonth()}</div>
      </Card>
      <p className="mb-2 text-sm font-bold">نوبت‌های نزدیک</p>
      <Card>
        {agenda.map((item) => {
          const active = now != null && now >= item.start && now < item.end;
          const label = item.type === "rest" ? "استراحت" : item.kind === "night" ? "شیفت شب" : "شیفت روز";
          return (
            <div key={`${item.type}-${item.start}`} className="border-b border-border py-3 last:border-b-0">
              <p className="text-sm font-semibold">{label}{active ? <span className="mr-2 text-xs text-accent-2">الان</span> : null}</p>
              <p className="text-xs text-muted">{formatRange(item.start, item.end)}</p>
            </div>
          );
        })}
      </Card>
      <details className="mb-4 rounded-[18px] border border-border bg-surface p-4">
        <summary className="cursor-pointer text-sm font-bold">تنظیم چرخه، فقط یک بار</summary>
        <p className="mt-2 mb-3 text-xs text-muted">این تاریخ نقطهٔ شروع است و هر روز لازم نیست عوضش کنی.</p>
        <Field label="روزی که این نوبت شروع شده"><JalaliFields y={y} m={m} d={d} onChange={(next) => { setY(next.y); setM(next.m); setD(next.d); }} /></Field>
        <div className="mb-3 flex gap-1 rounded-xl bg-bg p-1">
          <button type="button" className={`min-h-11 flex-1 rounded-lg text-sm font-bold ${draft.anchorNight ? "bg-accent text-on-accent" : "text-muted"}`} onClick={() => setDraft({ ...draft, anchorNight: true })}>شب</button>
          <button type="button" className={`min-h-11 flex-1 rounded-lg text-sm font-bold ${!draft.anchorNight ? "bg-accent text-on-accent" : "text-muted"}`} onClick={() => setDraft({ ...draft, anchorNight: false })}>روز</button>
        </div>
        <Field label="ساعت شروع"><input className={fieldClass} dir="ltr" type="time" value={draft.startAt} onChange={(e) => setDraft({ ...draft, startAt: e.target.value })} /></Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="ساعت کار"><input className={fieldClass} type="number" min={1} max={48} value={draft.workH} onChange={(e) => setDraft({ ...draft, workH: Number(e.target.value) })} /></Field>
          <Field label="ساعت استراحت"><input className={fieldClass} type="number" min={1} max={240} value={draft.restH} onChange={(e) => setDraft({ ...draft, restH: Number(e.target.value) })} /></Field>
        </div>
        <Btn className="w-full" onClick={() => {
          if (!validJalali(Number(y), Number(m), Number(d))) { toast("تاریخ شروع درست نیست"); return; }
          saveShift({ ...draft, jy: Number(y), jm: Number(m), jd: Number(d) });
        }}>ثبت چرخه</Btn>
      </details>
    </div>
  );
}
