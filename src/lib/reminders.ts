import { dueToDate, faNum, formatDue } from "./format.ts";
import type { LifeData } from "./life-data";

export type Reminder = { id: string; title: string; body: string; tone: "soon" | "overdue" | "note"; at: number };
export type Notice = { id: string; title: string; body: string };

function clock(remindAt: string) {
  const [h, m] = remindAt.split(":").map(Number);
  return { h: h || 8, m: m || 0 };
}

function dayKey(ms: number) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function collectReminders(data: LifeData, now: number): Reminder[] {
  const items: Reminder[] = [];
  const { h, m } = clock(data.remindAt);
  for (const plan of data.plans) {
    const next = plan.payments.find((p) => !p.paid);
    if (!next) continue;
    const due = dueToDate(next.dueDate);
    const fire = new Date(due);
    fire.setHours(h, m, 0, 0);
    const windowStart = new Date(fire);
    windowStart.setDate(windowStart.getDate() - (plan.remindDays || 0));
    if (now < windowStart.getTime()) continue;
    const end = new Date(due);
    end.setHours(23, 59, 59, 999);
    const overdue = now > end.getTime();
    const money = `${faNum(plan.amount)} تومان`;
    items.push({
      id: `ins:${plan.id}:${next.index}`,
      title: overdue ? `قسط عقب‌افتاده: ${plan.title}` : `قسط ${plan.title}`,
      body: overdue
        ? `${money} · قسط ${next.index} از ${plan.total} · سررسید ${formatDue(next.dueDate)}`
        : `سررسید ${formatDue(next.dueDate)} · ${money} · قسط ${next.index} از ${plan.total}`,
      tone: overdue ? "overdue" : "soon",
      at: fire.getTime(),
    });
  }
  for (const note of data.notes) {
    if (note.kind !== "todo" || !note.dueAt || note.done) continue;
    if (now < note.dueAt) continue;
    items.push({
      id: `note:${note.id}`,
      title: note.text.slice(0, 80),
      body: "کار پیش‌رو",
      tone: "note",
      at: note.dueAt,
    });
  }
  return items.sort((a, b) => a.at - b.at);
}

export function dueNotifications(data: LifeData, now: number): Notice[] {
  const items: Notice[] = [];
  const { h, m } = clock(data.remindAt);
  for (const plan of data.plans) {
    const pay = plan.payments.find((item) => !item.paid);
    if (!pay) continue;
    const due = dueToDate(pay.dueDate);
    due.setHours(0, 0, 0, 0);
    const fire = new Date(due);
    fire.setHours(h, m, 0, 0);
    const windowStart = new Date(fire);
    windowStart.setDate(windowStart.getDate() - (plan.remindDays || 0));
    const dueEnd = new Date(due);
    dueEnd.setHours(23, 59, 59, 999);
    const body = `قسط ${pay.index} از ${plan.total} · ${faNum(plan.amount)} تومان · ${formatDue(pay.dueDate)}`;
    if (now >= windowStart.getTime() && now < fire.getTime() && (plan.remindDays || 0) > 0) {
      items.push({ id: `ins-warn:${plan.id}:${pay.index}`, title: `یادآوری قسط ${plan.title}`, body });
    } else if (now >= fire.getTime() && now <= dueEnd.getTime()) {
      items.push({ id: `ins-due:${plan.id}:${pay.index}`, title: `امروز قسط ${plan.title}`, body });
    } else if (now > dueEnd.getTime()) {
      items.push({
        id: `ins-late:${plan.id}:${pay.index}:${dayKey(now)}`,
        title: `قسط عقب‌افتاده: ${plan.title}`,
        body,
      });
    }
  }
  for (const note of data.notes) {
    if (note.kind !== "todo" || !note.dueAt || note.done || now < note.dueAt) continue;
    items.push({ id: `note:${note.id}`, title: note.text.slice(0, 80), body: "کار پیش‌رو" });
  }
  return items;
}
