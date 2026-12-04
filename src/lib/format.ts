import { jDate, jparts, MONTHS } from "./jalali.ts";

const WEEKDAYS = ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"];

export function faNum(n: number) {
  return new Intl.NumberFormat("fa-IR").format(Math.round(n));
}

export function faDigits(s: string) {
  return s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] ?? d);
}

export function toman(n: number) {
  return faNum(Math.abs(n));
}

export function rialEq(tomanValue: number, raw: number | null | undefined, unit: "rial" | "toman" | null | undefined) {
  const main = `${toman(tomanValue)} تومان`;
  if (unit === "rial" && typeof raw === "number") return `${faNum(raw)} ریال = ${main}`;
  return main;
}

export function jformat(date: Date) {
  const p = jparts(date);
  return `${faDigits(String(p.jd))} ${MONTHS[p.jm - 1] ?? ""} ${faDigits(String(p.jy))}`;
}

export function timeFa(ms: number) {
  return new Date(ms).toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
}

export function countdown(ms: number) {
  const remaining = Math.max(0, ms);
  const h = Math.floor(remaining / 3600000);
  const m = Math.floor((remaining % 3600000) / 60000);
  const s = Math.floor((remaining % 60000) / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return faDigits(`${pad(h)}:${pad(m)}:${pad(s)}`);
}

export function formatRange(startMs: number, endMs: number) {
  const s = new Date(startMs);
  const e = new Date(endMs);
  const same = s.toDateString() === e.toDateString();
  if (same) return `${WEEKDAYS[s.getDay()]} ${jformat(s)} · ${timeFa(startMs)} تا ${timeFa(endMs)}`;
  return `${WEEKDAYS[s.getDay()]} ${jformat(s)} ${timeFa(startMs)}  ←  ${WEEKDAYS[e.getDay()]} ${jformat(e)} ${timeFa(endMs)}`;
}

export function readAmount(input: string) {
  const folded = input
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[^\d.]/g, "");
  const n = Number(folded);
  return Number.isFinite(n) ? n : 0;
}

export function dueToDate(due: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(due)) {
    const y = Number(due.slice(0, 4));
    if (y >= 1700) {
      const [yy, m, d] = due.split("-").map(Number);
      return new Date(yy || 1970, (m || 1) - 1, d || 1);
    }
  }
  const [y, m, d] = due.split("/").map(Number);
  if (!y || !m || !d) return new Date();
  return jDate(y, m, d);
}

export function formatDue(due: string) {
  return jformat(dueToDate(due));
}

export function remindState(due: string, remindDays: number, paid: boolean) {
  if (paid) return "paid" as const;
  const dueDate = dueToDate(due);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  dueDate.setHours(0, 0, 0, 0);
  if (dueDate.getTime() < today.getTime()) return "overdue" as const;
  const remind = new Date(dueDate);
  remind.setDate(remind.getDate() - remindDays);
  if (remind.getTime() <= today.getTime()) return "soon" as const;
  return "later" as const;
}

export function sameJalaliMonth(iso: string, y: number, m: number) {
  const p = jparts(new Date(iso));
  return p.jy === y && p.jm === m;
}
