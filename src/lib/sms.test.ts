import assert from "node:assert/strict";
import test from "node:test";
import { dueNotifications } from "./reminders.ts";
import { emptyLife, type Plan } from "./life-data.ts";
import { jDate, jparts } from "./jalali.ts";
import { BANK_PRESETS, accountTailOf, bankHits, parseSms, splitSms, type BankFilter } from "./sms.ts";
import { accountSnapshots, type Tx } from "./life-data.ts";

function allBanks(): BankFilter[] {
  return BANK_PRESETS.map((b) => ({ ...b, enabled: false }));
}

const banks = allBanks();

test("mellat salary sms becomes income in toman", () => {
  const parsed = parseSms(
    `بانک ملت
واریز حقوق
مبلغ: 85,000,000 ریال
مانده: 90,500,000 ریال
1404/09/10
08:15`,
    { unit: "rial", banks, sender: "" },
  );
  assert.equal(parsed.direction, "income");
  assert.equal(parsed.amountToman, 8_500_000);
  assert.equal(parsed.balanceToman, 9_050_000);
  assert.equal(parsed.bankLabel, "ملت");
  assert.equal(parsed.category, "salary");
  assert.equal(parsed.confidence, "high");
  assert.ok(parsed.when);
});

test("persian digits and blu withdrawal", () => {
  const parsed = parseSms(
    `بلو
برداشت
خرید از سوپرمارکت
مبلغ: ۱٬۲۵۰٬۰۰۰ ریال
موجودی: ۸۹٬۲۵۰٬۰۰۰ ریال`,
    { unit: "rial", banks },
  );
  assert.equal(parsed.direction, "expense");
  assert.equal(parsed.amountToman, 125_000);
  assert.equal(parsed.balanceToman, 8_925_000);
  assert.equal(parsed.bankLabel, "بلو");
  assert.match(parsed.title, /سوپرمارکت/);
});

test("arabic yeh and explicit toman", () => {
  const parsed = parseSms("بانك سامان\nواريز مبلغ 200,000 تومان", { unit: "rial", banks });
  assert.equal(parsed.direction, "income");
  assert.equal(parsed.amountToman, 200_000);
  assert.equal(parsed.bankLabel, "سامان");
});

test("amount without unit uses rial fallback", () => {
  const parsed = parseSms("برداشت از حساب\nمبلغ: 500000\nمانده: 2000000", {
    unit: "rial",
    banks,
  });
  assert.equal(parsed.direction, "expense");
  assert.equal(parsed.amountToman, 50_000);
  assert.equal(parsed.balanceToman, 200_000);
});

test("sender number matches an enabled bank", () => {
  const custom = banks.map((b) =>
    b.id === "mellat" ? { ...b, enabled: true, match: "ملت|30007471" } : b,
  );
  const parsed = parseSms("برداشت\nمبلغ: 10000 ریال", {
    unit: "rial",
    banks: custom,
    sender: "9830007471",
  });
  assert.equal(parsed.matched, true);
  assert.equal(parsed.bankLabel, "ملت");
  assert.equal(parsed.amountToman, 1_000);
});

test("enabled filter rejects unknown sender", () => {
  const custom = banks.map((b) => (b.id === "mellat" ? { ...b, enabled: true } : b));
  const parsed = parseSms("واریز مبلغ 10,000 ریال از فروشگاه محلی", {
    unit: "rial",
    banks: custom,
    sender: "99999",
  });
  assert.equal(parsed.matched, false);
});

test("ordinary text has no amount", () => {
  const parsed = parseSms("سلام، فردا نان بگیر", { unit: "rial", banks });
  assert.equal(parsed.amountToman, null);
  assert.equal(parsed.confidence, "low");
});

test("split sample into two messages", () => {
  const parts = splitSms(`بانک ملت\nمبلغ: 10 ریال\n\n---\n\nبلو\nمبلغ: 20 ریال`);
  assert.equal(parts.length, 2);
});

test("blu does not match بلوک", () => {
  const blu = banks.find((b) => b.id === "blu");
  assert.ok(blu);
  assert.equal(bankHits(blu, "بلوک سیمانی خرید", ""), false);
  assert.equal(bankHits(blu, "بلو\nبرداشت", ""), true);
});

test("account tail comes from card mask or labeled account, not the balance", () => {
  assert.equal(accountTailOf("کارت: ****4412\nمانده: 89,250,000 ریال"), "4412");
  assert.equal(accountTailOf("حساب: 1020304050\nمبلغ: 12,000,000 ریال"), "4050");
  assert.equal(accountTailOf("6219****7788\nموجودی: 10,000 ریال"), "7788");
  assert.equal(accountTailOf("مانده: 123456789 ریال"), null);
});

test("each account keeps its own sms balance", () => {
  const txs: Tx[] = [
    {
      id: "a2",
      type: "expense",
      amount: 1_200_000,
      title: "برداشت",
      category: "other",
      date: "2026-12-02T16:00:00.000Z",
      source: "sms",
      accountKey: "ملت|4050",
      balanceAfter: 8_930_000,
    },
    {
      id: "a1",
      type: "income",
      amount: 8_500_000,
      title: "حقوق",
      category: "salary",
      date: "2026-12-01T05:00:00.000Z",
      source: "sms",
      accountKey: "ملت|4050",
      balanceAfter: 9_050_000,
    },
    {
      id: "b1",
      type: "expense",
      amount: 125_000,
      title: "خرید",
      category: "shopping",
      date: "2026-12-02T18:00:00.000Z",
      source: "sms",
      accountKey: "بلو|4412",
      balanceAfter: 8_925_000,
    },
  ];
  const snaps = accountSnapshots(txs);
  const mellat = snaps.find((item) => item.key === "ملت|4050");
  const blu = snaps.find((item) => item.key === "بلو|4412");
  assert.equal(mellat?.balance, 8_930_000);
  assert.equal(mellat?.estimated, false);
  assert.equal(blu?.balance, 8_925_000);
  assert.equal(snaps.length, 2);
});

test("installment notice is a warning before the due day and a due alert on the day", () => {
  const due = new Date();
  due.setDate(due.getDate() + 1);
  due.setHours(12, 0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, "0");
  const dueDate = `${due.getFullYear()}-${pad(due.getMonth() + 1)}-${pad(due.getDate())}`;
  const plan: Plan = {
    id: "p1",
    title: "گوشی",
    amount: 2_500_000,
    total: 12,
    startDate: dueDate,
    remindDays: 1,
    createdAt: new Date().toISOString(),
    payments: [{ index: 1, dueDate, paid: false, paidAt: null }],
  };
  const data = { ...emptyLife(), plans: [plan], remindAt: "08:00" };
  const before = new Date(due);
  before.setDate(before.getDate() - 1);
  before.setHours(9, 0, 0, 0);
  const warn = dueNotifications(data, before.getTime());
  assert.equal(warn[0]?.id, "ins-warn:p1:1");
  assert.match(warn[0]?.title ?? "", /گوشی/);

  const onDay = new Date(due);
  onDay.setHours(9, 0, 0, 0);
  const today = dueNotifications(data, onDay.getTime());
  assert.equal(today[0]?.id, "ins-due:p1:1");
  assert.match(today[0]?.title ?? "", /امروز/);
});

test("compact bank notice keeps the full account and rial digits", () => {
  const parsed = parseSms("حساب7516991432\nبرداشت2,800\nمانده136,154\n05/09/10-12:18", { unit: "rial", banks });
  assert.equal(parsed.direction, "expense");
  assert.equal(parsed.rawAmount, 2800);
  assert.equal(parsed.amountToman, 280);
  assert.equal(parsed.rawBalance, 136154);
  assert.equal(parsed.balanceToman, 13615);
  assert.equal(parsed.accountId, "7516991432");
  assert.equal(parsed.confidence, "high");
  const when = new Date(parsed.when ?? "");
  const p = jparts(when);
  assert.equal(p.jy, 1405);
  assert.equal(p.jm, 9);
  assert.equal(p.jd, 10);
  assert.equal(when.getHours(), 12);
  assert.equal(when.getMinutes(), 18);
});

test("blu withdrawal reads glued rial, persian date and clock", () => {
  const parsed = parseSms(
    "بلو\nبرداشت پول\nعلیرضا عزیز، 600,000ریال از حساب شما پرید.\nموجودی: 8,899,188 ریال\n۱۰:۲۹\n۱۴۰۵.۰۹.۱۰",
    { unit: "toman", banks, sender: "بلو" },
  );
  assert.equal(parsed.direction, "expense");
  assert.equal(parsed.bankLabel, "بلو");
  assert.equal(parsed.rawAmount, 600_000);
  assert.equal(parsed.amountToman, 60_000);
  assert.equal(parsed.rawBalance, 8_899_188);
  assert.equal(parsed.balanceToman, 889_919);
  assert.equal(parsed.amountUnit, "rial");
  const when = new Date(parsed.when ?? "");
  const p = jparts(when);
  assert.equal(p.jy, 1405);
  assert.equal(p.jm, 9);
  assert.equal(p.jd, 10);
  assert.equal(when.getHours(), 10);
  assert.equal(when.getMinutes(), 29);
});

test("sepah ignores tracking code and keeps the full account", () => {
  const now = jDate(1405, 9, 13);
  now.setHours(15, 0, 0, 0);
  const parsed = parseSms(
    "بانک سپه\nبرداشت:8,000,000\nحساب :\u202a189820500796975\u202c\nمانده:331,100\n9/9-12:43\nدستورپرداخت صادره پل کدپيگيري 140509090153139214006",
    { unit: "rial", banks, now },
  );
  assert.equal(parsed.bankLabel, "سپه");
  assert.equal(parsed.direction, "expense");
  assert.equal(parsed.rawAmount, 8_000_000);
  assert.equal(parsed.amountToman, 800_000);
  assert.equal(parsed.rawBalance, 331_100);
  assert.equal(parsed.balanceToman, 33_110);
  assert.equal(parsed.accountId, "189820500796975");
  assert.equal(parsed.title.includes("انتقال") || parsed.title.includes("برداشت"), true);
  const when = new Date(parsed.when ?? "");
  const p = jparts(when);
  assert.equal(p.jy, 1405);
  assert.equal(p.jm, 9);
  assert.equal(p.jd, 9);
  assert.equal(when.getHours(), 12);
  assert.equal(when.getMinutes(), 43);
});

test("resalat account pattern and signed amount", () => {
  const now = jDate(1405, 9, 13);
  now.setHours(15, 0, 0, 0);
  const parsed = parseSms("10.13621378.1\n-10,000,000 \n09/09_12:45\nمانده: 37,636,744", {
    unit: "rial",
    banks,
    sender: "رسالت",
    now,
  });
  assert.equal(parsed.bankLabel, "رسالت");
  assert.equal(parsed.accountId, "10.13621378.1");
  assert.equal(parsed.direction, "expense");
  assert.equal(parsed.rawAmount, 10_000_000);
  assert.equal(parsed.amountToman, 1_000_000);
  assert.equal(parsed.rawBalance, 37_636_744);
  assert.equal(parsed.balanceToman, 3_763_674);
  const when = new Date(parsed.when ?? "");
  const p = jparts(when);
  assert.equal(p.jm, 9);
  assert.equal(p.jd, 9);
  assert.equal(when.getHours(), 12);
  assert.equal(when.getMinutes(), 45);
});
