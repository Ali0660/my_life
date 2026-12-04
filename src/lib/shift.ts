import { jDate, jparts, monthLength } from "./jalali";

export type ShiftSettings = {
  jy: number;
  jm: number;
  jd: number;
  startAt: string;
  workH: number;
  restH: number;
  anchorNight: boolean;
};

export type WorkPeriod = { type: "work"; kind: "night" | "day"; start: number; end: number; total: number };
export type RestPeriod = { type: "rest"; start: number; end: number; total: number };
export type Period = WorkPeriod | RestPeriod;

export function shiftCycle(s: ShiftSettings) {
  const work = Math.max(1, Number(s.workH) || 12);
  const rest = Math.max(1, Number(s.restH) || 24);
  const [h, m] = (s.startAt || "20:00").split(":").map(Number);
  return {
    work,
    rest,
    cycleMs: (work + rest) * 3_600_000,
    offsetMs: ((h || 0) * 60 + (m || 0)) * 60_000,
  };
}

export function refTimestamp(s: ShiftSettings) {
  return jDate(s.jy, s.jm, s.jd).getTime() + shiftCycle(s).offsetMs;
}

export function currentPeriod(s: ShiftSettings, now: number): Period {
  const c = shiftCycle(s);
  const base = refTimestamp(s);
  const n = Math.floor((now - base) / c.cycleMs);
  const start = base + n * c.cycleMs;
  const end = start + c.work * 3_600_000;
  const restEnd = end + c.rest * 3_600_000;
  const parity = ((n % 2) + 2) % 2;
  const isNight = parity === 0 ? s.anchorNight : !s.anchorNight;
  if (now >= start && now < end) {
    return { type: "work", kind: isNight ? "night" : "day", start, end, total: c.work * 3_600_000 };
  }
  return { type: "rest", start: end, end: restEnd, total: c.rest * 3_600_000 };
}

export type AgendaItem = { type: "work" | "rest"; kind?: "night" | "day"; start: number; end: number };

export function upcoming(s: ShiftSettings, now: number, limit = 8): AgendaItem[] {
  const c = shiftCycle(s);
  const base = refTimestamp(s);
  const n0 = Math.floor((now - base) / c.cycleMs) - 1;
  const items: AgendaItem[] = [];
  for (let i = 0; i < 8; i++) {
    const start = base + (n0 + i) * c.cycleMs;
    const end = start + c.work * 3_600_000;
    const restEnd = end + c.rest * 3_600_000;
    const parity = (((n0 + i) % 2) + 2) % 2;
    const isNight = parity === 0 ? s.anchorNight : !s.anchorNight;
    items.push({ type: "work", kind: isNight ? "night" : "day", start, end });
    items.push({ type: "rest", start: end, end: restEnd });
  }
  return items.filter((it) => it.end > now - 6 * 3_600_000).slice(0, limit);
}

export function dayInfo(s: ShiftSettings, date: Date) {
  const c = shiftCycle(s);
  const day0 = new Date(date);
  day0.setHours(0, 0, 0, 0);
  const t0 = day0.getTime();
  const t1 = t0 + 86_400_000;
  const base = refTimestamp(s);
  const first = Math.floor((t0 - base) / c.cycleMs) - 2;
  const shifts: { start: number; end: number; kind: "night" | "day" }[] = [];
  const rests: { start: number; end: number }[] = [];
  for (let n = first; n <= first + 8; n++) {
    const start = base + n * c.cycleMs;
    const end = start + c.work * 3_600_000;
    const restEnd = end + c.rest * 3_600_000;
    const parity = ((n % 2) + 2) % 2;
    const isNight = parity === 0 ? s.anchorNight : !s.anchorNight;
    if (end > t0 && start < t1) shifts.push({ start, end, kind: isNight ? "night" : "day" });
    if (end < t1 && restEnd > t0) rests.push({ start: end, end: restEnd });
  }
  shifts.sort((a, b) => a.start - b.start);
  rests.sort((a, b) => a.start - b.start);
  return { shifts, rests };
}

export function dayKey(date: Date) {
  const p = jparts(date);
  return `${p.jy}/${p.jm}/${p.jd}`;
}

export function validJalali(y: number, m: number, d: number) {
  if (!y || m < 1 || m > 12 || d < 1) return false;
  return d <= monthLength(y, m);
}
