import { i as __toESM } from "../_runtime.mjs";
import { q as require_react, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Check, a as Sun, b as ArrowUpRight, c as Pencil, d as Landmark, f as House, g as ChevronRight, h as Clock, i as Trash2, l as Moon, m as Coffee, n as Wallet, o as ShoppingBag, p as Ellipsis, s as Shield, t as X, u as ListTodo, v as CalendarClock, x as ArrowDownLeft, y as Bell } from "../_libs/lucide-react.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bp8HUSWi.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var MONTHS = [
	"فروردین",
	"اردیبهشت",
	"خرداد",
	"تیر",
	"مرداد",
	"شهریور",
	"مهر",
	"آبان",
	"آذر",
	"دی",
	"بهمن",
	"اسفند"
];
var breaks = [
	-61,
	9,
	38,
	199,
	426,
	686,
	756,
	818,
	1111,
	1181,
	1210,
	1635,
	2060,
	2097,
	2192,
	2262,
	2324,
	2394,
	2456,
	3178
];
var div = (a, b) => Math.trunc(a / b);
var mod = (a, b) => a - Math.trunc(a / b) * b;
function jalCal(jy) {
	let gy = jy + 621;
	let leapJ = -14;
	let jp = breaks[0] ?? 0;
	let jump = 0;
	let jm = jp;
	for (let i = 1; i < breaks.length; i++) {
		jm = breaks[i] ?? jm;
		jump = jm - jp;
		if (jy < jm) break;
		leapJ += div(jump, 33) * 8 + div(mod(jump, 33), 4);
		jp = jm;
	}
	let n = jy - jp;
	leapJ += div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
	if (mod(jump, 33) === 4 && jump - n === 4) leapJ++;
	const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
	const march = 20 + leapJ - leapG;
	if (jump - n < 6) n = n - jump + div(jump + 4, 33) * 33;
	let leap = mod(mod(n + 1, 33) - 1, 4);
	if (leap === -1) leap = 4;
	return {
		leap,
		gy,
		march
	};
}
function g2d(gy, gm, gd) {
	let d = div((gy + div(gm - 8, 6) + 100100) * 1461, 4) + div(153 * mod(gm + 9, 12) + 2, 5) + gd - 34840408;
	d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
	return d;
}
function d2g(jdn) {
	let j = 4 * jdn + 139361631;
	j = j + div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
	const i = div(mod(j, 1461), 4) * 5 + 308;
	const gd = div(mod(i, 153), 5) + 1;
	const gm = mod(div(i, 153), 12) + 1;
	const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
	return new Date(gy, gm - 1, gd);
}
function j2d(jy, jm, jd) {
	const r = jalCal(jy);
	return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
}
function d2j(jdn) {
	const gy = d2g(jdn).getFullYear();
	let jy = gy - 621;
	const r = jalCal(jy);
	let k = jdn - g2d(gy, 3, r.march);
	if (k >= 0) {
		if (k <= 185) return {
			jy,
			jm: 1 + div(k, 31),
			jd: mod(k, 31) + 1
		};
		k -= 186;
	} else {
		jy -= 1;
		k += 179;
		if (r.leap === 1) k += 1;
	}
	return {
		jy,
		jm: 7 + div(k, 30),
		jd: mod(k, 30) + 1
	};
}
function jDate(y, m, d) {
	return d2g(j2d(y, m, d));
}
function monthLength(y, m) {
	if (m <= 6) return 31;
	if (m <= 11) return 30;
	return jalCal(y).leap === 0 ? 30 : 29;
}
function addJalaliMonths(y, m, d, add) {
	const total = y * 12 + (m - 1) + add;
	const yy = Math.floor(total / 12);
	const mm = (total % 12 + 12) % 12;
	return {
		jy: yy,
		jm: mm + 1,
		jd: Math.min(d, monthLength(yy, mm + 1))
	};
}
function jparts(date) {
	return d2j(g2d(date.getFullYear(), date.getMonth() + 1, date.getDate()));
}
var WEEKDAYS = [
	"یکشنبه",
	"دوشنبه",
	"سه‌شنبه",
	"چهارشنبه",
	"پنجشنبه",
	"جمعه",
	"شنبه"
];
function faNum(n) {
	return new Intl.NumberFormat("fa-IR").format(Math.round(n));
}
function faDigits(s) {
	return s.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)] ?? d);
}
function toman(n) {
	return faNum(Math.abs(n));
}
function rialEq(tomanValue, raw, unit) {
	const main = `${toman(tomanValue)} تومان`;
	if (unit === "rial" && typeof raw === "number") return `${faNum(raw)} ریال = ${main}`;
	return main;
}
function jformat(date) {
	const p = jparts(date);
	return `${faDigits(String(p.jd))} ${MONTHS[p.jm - 1] ?? ""} ${faDigits(String(p.jy))}`;
}
function timeFa(ms) {
	return new Date(ms).toLocaleTimeString("fa-IR", {
		hour: "2-digit",
		minute: "2-digit"
	});
}
function countdown(ms) {
	const remaining = Math.max(0, ms);
	const h = Math.floor(remaining / 36e5);
	const m = Math.floor(remaining % 36e5 / 6e4);
	const s = Math.floor(remaining % 6e4 / 1e3);
	const pad = (n) => String(n).padStart(2, "0");
	return faDigits(`${pad(h)}:${pad(m)}:${pad(s)}`);
}
function formatRange(startMs, endMs) {
	const s = new Date(startMs);
	const e = new Date(endMs);
	if (s.toDateString() === e.toDateString()) return `${WEEKDAYS[s.getDay()]} ${jformat(s)} · ${timeFa(startMs)} تا ${timeFa(endMs)}`;
	return `${WEEKDAYS[s.getDay()]} ${jformat(s)} ${timeFa(startMs)}  ←  ${WEEKDAYS[e.getDay()]} ${jformat(e)} ${timeFa(endMs)}`;
}
function readAmount(input) {
	const folded = input.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.]/g, "");
	const n = Number(folded);
	return Number.isFinite(n) ? n : 0;
}
function dueToDate(due) {
	if (/^\d{4}-\d{2}-\d{2}$/.test(due)) {
		if (Number(due.slice(0, 4)) >= 1700) {
			const [yy, m, d] = due.split("-").map(Number);
			return new Date(yy || 1970, (m || 1) - 1, d || 1);
		}
	}
	const [y, m, d] = due.split("/").map(Number);
	if (!y || !m || !d) return /* @__PURE__ */ new Date();
	return jDate(y, m, d);
}
function formatDue(due) {
	return jformat(dueToDate(due));
}
function remindState(due, remindDays, paid) {
	if (paid) return "paid";
	const dueDate = dueToDate(due);
	const today = /* @__PURE__ */ new Date();
	today.setHours(0, 0, 0, 0);
	dueDate.setHours(0, 0, 0, 0);
	if (dueDate.getTime() < today.getTime()) return "overdue";
	const remind = new Date(dueDate);
	remind.setDate(remind.getDate() - remindDays);
	if (remind.getTime() <= today.getTime()) return "soon";
	return "later";
}
function sameJalaliMonth(iso, y, m) {
	const p = jparts(new Date(iso));
	return p.jy === y && p.jm === m;
}
var BANK_PRESETS = [
	{
		id: "mellat",
		label: "ملت",
		match: "ملت|mellat"
	},
	{
		id: "melli",
		label: "ملی",
		match: "ملی|melli|bmi"
	},
	{
		id: "saderat",
		label: "صادرات",
		match: "صادرات|saderat"
	},
	{
		id: "tejarat",
		label: "تجارت",
		match: "تجارت|tejarat"
	},
	{
		id: "parsian",
		label: "پارسیان",
		match: "پارسیان|parsian"
	},
	{
		id: "pasargad",
		label: "پاسارگاد",
		match: "پاسارگاد|pasargad"
	},
	{
		id: "saman",
		label: "سامان",
		match: "سامان|saman"
	},
	{
		id: "ayandeh",
		label: "آینده",
		match: "آینده|ayandeh"
	},
	{
		id: "resalat",
		label: "رسالت",
		match: "رسالت|resalat"
	},
	{
		id: "sepah",
		label: "سپه",
		match: "سپه|sepah"
	},
	{
		id: "keshavarzi",
		label: "کشاورزی",
		match: "کشاورزی|keshavarzi"
	},
	{
		id: "blu",
		label: "بلو",
		match: "بلو|blu"
	},
	{
		id: "shahr",
		label: "شهر",
		match: "بانک شهر|shahr"
	},
	{
		id: "eghtesad",
		label: "اقتصاد نوین",
		match: "اقتصاد نوین|enbank"
	},
	{
		id: "maskan",
		label: "مسکن",
		match: "بانک مسکن|maskan"
	},
	{
		id: "refah",
		label: "رفاه",
		match: "رفاه کارگران|refah"
	},
	{
		id: "dey",
		label: "دی",
		match: "بانک دی|bank dey"
	},
	{
		id: "sina",
		label: "سینا",
		match: "بانک سینا|sina"
	},
	{
		id: "post",
		label: "پست بانک",
		match: "پست بانک|post bank"
	},
	{
		id: "karafarin",
		label: "کارآفرین",
		match: "کارآفرین|karafarin"
	}
];
function foldFa(input) {
	return input.replace(/[\u202a\u202b\u202c\u202d\u202e\u200e\u200f\u2066\u2067\u2068\u2069]/g, "").replace(/[\u00a0\u202f]/g, " ").replace(/\u200c/g, "").replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}
function parseAmountToken(raw) {
	let s = raw.replace(/[٬،,\s]/g, "");
	const dots = s.split(".").length - 1;
	if (dots > 1) s = s.replace(/\./g, "");
	else if (dots === 1) {
		const [a, b] = s.split(".");
		if (b && b.length === 3) s = `${a}${b}`;
	}
	const v = Number(s);
	return Number.isFinite(v) ? v : NaN;
}
function toToman(value, unit) {
	return unit === "rial" ? Math.round(value / 10) : Math.round(value);
}
function includesTerm(blob, term) {
	if (/^\d+$/.test(term)) return blob.includes(term);
	let from = 0;
	while (from < blob.length) {
		const i = blob.indexOf(term, from);
		if (i < 0) return false;
		const after = blob[i + term.length] ?? " ";
		if (!/[\u0600-\u06FFa-z]/i.test(after)) return true;
		from = i + 1;
	}
	return false;
}
function bankHits(bank, text, sender) {
	const blob = foldFa(`${sender}\n${text}`).toLowerCase();
	return bank.match.split("|").some((part) => {
		const term = foldFa(part).trim().toLowerCase();
		return term.length > 1 && includesTerm(blob, term);
	});
}
function accountOf(text) {
	const cleaned = foldFa(text);
	const resalat = cleaned.match(/(?:^|[^\d])(\d{1,4}\.\d{4,12}\.\d{1,4})(?:[^\d]|$)/);
	if (resalat?.[1]) {
		const id = resalat[1];
		return {
			id,
			tail: id.split(".").pop() ?? id,
			bankHint: "رسالت"
		};
	}
	const labeled = cleaned.match(/(?:شماره\s*)?(?:کارت|حساب|سپرده)\s*[:：\-]?\s*(\d{4,20})/);
	if (labeled?.[1]) return {
		id: labeled[1],
		tail: labeled[1].slice(-4),
		bankHint: null
	};
	const both = cleaned.match(/(\d{4})\s*\*+\s*[-–]?\s*(\d{4})(?!\d)/);
	if (both?.[2]) return {
		id: `${both[1]}****${both[2]}`,
		tail: both[2],
		bankHint: null
	};
	const masked = cleaned.match(/\*+\s*[-–]?\s*(\d{4})(?!\d)/);
	if (masked?.[1]) return {
		id: `****${masked[1]}`,
		tail: masked[1],
		bankHint: null
	};
	return null;
}
function accountKey(bank, tail) {
	return `${(bank ?? "حساب").replaceAll("|", " ")}|${tail ?? "اصلی"}`;
}
function splitAccountKey(key) {
	const cut = key.indexOf("|");
	if (cut < 0) return {
		bank: key,
		tail: "اصلی"
	};
	return {
		bank: key.slice(0, cut),
		tail: key.slice(cut + 1)
	};
}
function messageUnit(text, fallback) {
	const rial = text.includes("ریال");
	const toman = text.includes("تومان") || text.includes("تومن");
	if (rial && !toman) return "rial";
	if (toman && !rial) return "toman";
	if (rial) return "rial";
	return fallback;
}
function whenOf(text, now = /* @__PURE__ */ new Date()) {
	const clock = text.match(/(?:^|[^\d])(\d{1,2}):(\d{2})/);
	const hh = clock ? Number(clock[1]) : 0;
	const mm = clock ? Number(clock[2]) : 0;
	const apply = (y, mo, d, h = hh, min = mm) => {
		if (!y || mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || min > 59) return null;
		const dt = jDate(y, mo, d);
		if (Number.isNaN(dt.getTime())) return null;
		dt.setHours(h, min, 0, 0);
		return dt.toISOString();
	};
	const full = text.match(/(1[34]\d{2})[/\-.](\d{1,2})[/\-.](\d{1,2})/);
	if (full) return apply(Number(full[1]), Number(full[2]), Number(full[3]));
	const ymd = text.match(/(?:^|[^\d])(\d{2})[/\-.](\d{1,2})[/\-.](\d{1,2})(?:[-_\s](\d{1,2}):(\d{2}))?/);
	if (ymd) {
		const yy = Number(ymd[1]);
		return apply(yy >= 50 ? 1300 + yy : 1400 + yy, Number(ymd[2]), Number(ymd[3]), ymd[4] ? Number(ymd[4]) : hh, ymd[5] ? Number(ymd[5]) : mm);
	}
	const md = text.match(/(?:^|[^\d])(\d{1,2})[/\-.](\d{1,2})[-_](\d{1,2}):(\d{2})/);
	if (md) {
		let year = jparts(now).jy;
		const mo = Number(md[1]);
		const day = Number(md[2]);
		const probe = jDate(year, mo, day);
		probe.setHours(Number(md[3]), Number(md[4]), 0, 0);
		if (probe.getTime() - now.getTime() > 1728e6) year -= 1;
		return apply(year, mo, day, Number(md[3]), Number(md[4]));
	}
	return null;
}
function quietText(text) {
	return text.replace(/(?:کد\s*)?(?:پیگیری|ارجاع|رهگیری)\s*[:：]?\s*\d{8,}/g, " ").replace(/(?:مانده|موجودی)\s*[:：]?\s*-?\d[\d٬،,.]*/g, " ").replace(/(?:حساب|کارت|سپرده)\s*[:：\-]?\s*\d{4,}/g, " ").replace(/\d{1,4}\.\d{4,12}\.\d{1,4}/g, " ").replace(/\d{15,}/g, " ").replace(/(?:1[34]\d{2}|\d{2})[/\-.]\d{1,2}[/\-.]\d{1,2}(?:[-_\s]\d{1,2}:\d{2})?/g, " ").replace(/(?:^|[^\d])\d{1,2}[/\-.]\d{1,2}[-_]\d{1,2}:\d{2}/g, " ");
}
function findAmount(quiet) {
	const labeled = quiet.match(/مبلغ\s*[:：]?\s*(\d[\d٬،,.]*)/);
	if (labeled?.[1]) {
		const value = parseAmountToken(labeled[1]);
		if (value > 0) return {
			value,
			sign: 0
		};
	}
	const verb = quiet.match(/(?:برداشت|واریز|واریزی|پرداخت)(?:\s+پول)?\s*[:：]?\s*(\d[\d٬،,.]*)/);
	if (verb?.[1]) {
		const value = parseAmountToken(verb[1]);
		if (value > 0) return {
			value,
			sign: 0
		};
	}
	const glued = quiet.match(/(\d[\d٬،,.]*)\s*(?:ریال|تومان|تومن)/);
	if (glued?.[1]) {
		const value = parseAmountToken(glued[1]);
		if (value > 0) return {
			value,
			sign: 0
		};
	}
	const signed = quiet.match(/(?:^|\n)\s*([+-])\s*(\d[\d٬،,.]*)/);
	if (signed?.[2]) {
		const value = parseAmountToken(signed[2]);
		if (value > 0) return {
			value,
			sign: signed[1] === "-" ? -1 : 1
		};
	}
	return null;
}
function directionOf(text, sign) {
	const expenseAt = text.search(/برداشت|پرید|خرید|پرداخت|کارمزد|بدهکار|کسر|انتقال/);
	const incomeAt = text.search(/واریز|واریزی|بستانکار|حقوق|نشست|برگشت|استرداد/);
	if (expenseAt >= 0 && incomeAt >= 0) return incomeAt < expenseAt ? "income" : "expense";
	if (expenseAt >= 0) return "expense";
	if (incomeAt >= 0) return "income";
	if (sign < 0) return "expense";
	if (sign > 0) return "income";
	return "unknown";
}
function merchantOf(text) {
	const m = text.match(/(?:خرید از|پذیرنده|فروشگاه)\s*[:：]?\s*([^\n]{2,40})/);
	if (!m?.[1]) return null;
	return m[1].replace(/[0-9].*$/, "").replace(/ریال|تومان/g, "").trim().slice(0, 28) || null;
}
function titleOf(text, direction, bank) {
	const shop = merchantOf(text);
	let base = "تراکنش";
	if (text.includes("حقوق")) base = "واریز حقوق";
	else if (text.includes("کارمزد")) base = "کارمزد";
	else if (text.includes("خرید")) base = shop ? `خرید از ${shop}` : "خرید";
	else if (text.includes("پل") || text.includes("پایا") || text.includes("ساتنا")) {
		const rail = text.includes("پایا") ? "پایا" : text.includes("ساتنا") ? "ساتنا" : "پل";
		base = direction === "income" ? `واریز ${rail}` : `برداشت ${rail}`;
	} else if (direction === "income") base = "واریز";
	else if (direction === "expense") base = "برداشت";
	return bank ? `${base} · ${bank}` : base;
}
function categoryOf(text, direction) {
	if (text.includes("حقوق")) return "salary";
	if (text.includes("قسط")) return "installment";
	if (text.includes("قبض") || text.includes("کارمزد")) return "bill";
	if (text.includes("خرید")) return "shopping";
	if (direction === "income") return "other";
	return "other";
}
function bankish(text, sign, account) {
	return sign !== 0 || account != null || /برداشت|واریز|مانده|موجودی|پرید|حساب|سپه|رسالت|بلو|ملت|ملی|صادرات|تجارت/.test(text);
}
function smsHash(direction, amount, account, raw) {
	const base = foldFa(raw).replace(/\s+/g, " ").trim().slice(0, 180);
	return `${direction}|${amount ?? "x"}|${account ?? ""}|${base}`;
}
function parseSms(raw, opts) {
	const folded = foldFa(raw);
	const sender = opts.sender ?? "";
	const now = opts.now ?? /* @__PURE__ */ new Date();
	const enabled = opts.banks.filter((b) => b.enabled);
	const known = opts.banks.find((b) => bankHits(b, folded, sender));
	const enabledHit = enabled.find((b) => bankHits(b, folded, sender));
	const account = accountOf(folded);
	const hinted = account?.bankHint ? opts.banks.find((b) => b.label === account.bankHint || b.id === "resalat") : void 0;
	const bankLabel = (enabledHit ?? known ?? hinted)?.label ?? account?.bankHint ?? null;
	const matched = enabled.length === 0 || Boolean(enabledHit) || Boolean(enabled.find((b) => b.label === bankLabel));
	const balanceSrc = folded.match(/(?:مانده|موجودی)\s*[:：]?\s*(-?\d[\d٬،,.]*)/);
	const balanceValue = balanceSrc ? parseAmountToken(balanceSrc[1] ?? "") : NaN;
	const unit = messageUnit(folded, opts.unit);
	const rawBalance = Number.isFinite(balanceValue) ? Math.abs(balanceValue) : null;
	const balanceToman = rawBalance && rawBalance > 0 ? toToman(rawBalance, unit) : null;
	const hit = findAmount(quietText(folded));
	const rawAmount = hit && hit.value > 0 ? hit.value : null;
	const amountToman = rawAmount ? toToman(rawAmount, unit) : null;
	let direction = directionOf(folded, hit?.sign ?? 0);
	if (direction === "unknown" && hit?.sign === -1) direction = "expense";
	if (direction === "unknown" && hit?.sign === 1) direction = "income";
	const confident = amountToman != null && direction !== "unknown" && bankish(folded, hit?.sign ?? 0, account) && (rawBalance != null || bankLabel != null || account != null || hit?.sign !== 0 || /برداشت|واریز|پرید|مبلغ/.test(folded));
	return {
		raw: raw.trim(),
		direction,
		amountToman,
		balanceToman,
		rawAmount,
		rawBalance,
		amountUnit: unit,
		bankLabel,
		accountId: account?.id ?? null,
		accountTail: account?.tail ?? null,
		matched,
		title: titleOf(folded, direction, bankLabel),
		category: categoryOf(folded, direction),
		when: whenOf(folded, now),
		confidence: confident ? "high" : "low",
		hash: smsHash(direction, rawAmount, account?.id ?? null, raw)
	};
}
function isBankSms(parsed) {
	return parsed.confidence === "high" && parsed.amountToman != null && parsed.direction !== "unknown" && parsed.matched;
}
function splitSms(blob) {
	return blob.split(/\n(?:\s*[-–—]{3,}\s*)\n|\n{2,}/).map((s) => s.trim()).filter((s) => s.length >= 6);
}
var BANK_NOTIFICATIONS = [
	{
		app: "بانک",
		title: "برداشت",
		body: "حساب7516991432\nبرداشت2,800\nمانده136,154\n05/09/10-12:18"
	},
	{
		app: "بلو",
		title: "برداشت پول",
		body: "بلو\nبرداشت پول\nعلیرضا عزیز، 600,000ریال از حساب شما پرید.\nموجودی: 8,899,188 ریال\n۱۰:۲۹\n۱۴۰۵.۰۹.۱۰"
	},
	{
		app: "بانک سپه",
		title: "برداشت",
		body: "بانک سپه\nبرداشت:8,000,000\nحساب :‪189820500796975‬\nمانده:331,100\n9/9-12:43\nدستورپرداخت صادره پل کدپيگيري 140509090153139214006"
	},
	{
		app: "رسالت",
		title: "برداشت",
		body: "10.13621378.1\n-10,000,000 \n09/09_12:45\nمانده: 37,636,744"
	}
];
var STORAGE_KEY = "zendegi-man-v2";
var CATEGORIES = [
	{
		id: "food",
		label: "خوراک"
	},
	{
		id: "transport",
		label: "حمل‌ونقل"
	},
	{
		id: "bill",
		label: "قبوض"
	},
	{
		id: "shopping",
		label: "خرید"
	},
	{
		id: "salary",
		label: "حقوق"
	},
	{
		id: "installment",
		label: "قسط"
	},
	{
		id: "other",
		label: "سایر"
	}
];
function categoryLabel(id) {
	return CATEGORIES.find((c) => c.id === id)?.label ?? "سایر";
}
var SHIFT_FALLBACK = {
	jy: 1404,
	jm: 1,
	jd: 1,
	startAt: "20:00",
	workH: 12,
	restH: 24,
	anchorNight: true
};
function presetBanks() {
	return BANK_PRESETS.map((b) => ({
		...b,
		enabled: false,
		custom: false
	}));
}
function emptyLife() {
	return {
		txs: [],
		plans: [],
		purchases: [],
		notes: [],
		banks: presetBanks(),
		shift: { ...SHIFT_FALLBACK },
		smsUnit: "rial",
		spendAlertToman: 5e5,
		remindAt: "08:00",
		notified: [],
		accountBalances: {},
		watchBank: true,
		unitMigrated: true,
		parseRev: 3
	};
}
function createInitial(now = /* @__PURE__ */ new Date()) {
	const p = jparts(now);
	return {
		...emptyLife(),
		shift: {
			...SHIFT_FALLBACK,
			jy: p.jy,
			jm: p.jm,
			jd: p.jd
		}
	};
}
function uid() {
	if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function isoFromJalali(y, m, d) {
	const dt = jDate(y, m, d);
	const p = (n) => String(n).padStart(2, "0");
	return `${dt.getFullYear()}-${p(dt.getMonth() + 1)}-${p(dt.getDate())}`;
}
function stampAt(y, m, d, time) {
	const dt = jDate(y, m, d);
	const [h, min] = time.split(":").map(Number);
	dt.setHours(h || 0, min || 0, 0, 0);
	return dt.getTime();
}
function asNumber(v, fallback = 0) {
	const n = Number(v);
	return Number.isFinite(n) ? n : fallback;
}
function mergeBanks(incoming) {
	const base = presetBanks();
	if (!Array.isArray(incoming)) return base;
	const byId = new Map(incoming.filter((b) => b && typeof b.id === "string").map((b) => [b.id, b]));
	const presets = base.map((b) => {
		const found = byId.get(b.id);
		return found ? {
			...b,
			enabled: Boolean(found.enabled),
			match: found.match || b.match
		} : b;
	});
	const custom = incoming.filter((b) => b?.custom && b.id && b.label && b.match);
	return [...presets, ...custom];
}
function normalizeLife(raw) {
	const base = emptyLife();
	if (!raw || typeof raw !== "object") return base;
	const o = raw;
	const shift = {
		...base.shift,
		...o.shift ?? {}
	};
	const notes = Array.isArray(o.notes) ? o.notes.filter((note) => note && typeof note.text === "string") : [];
	return {
		txs: Array.isArray(o.txs) ? o.txs : [],
		plans: Array.isArray(o.plans) ? o.plans : [],
		purchases: Array.isArray(o.purchases) ? o.purchases : [],
		notes: notes.map((note) => note.kind === "note" ? {
			...note,
			dueAt: null
		} : note),
		banks: mergeBanks(o.banks),
		shift: {
			jy: asNumber(shift.jy, base.shift.jy),
			jm: asNumber(shift.jm, 1),
			jd: asNumber(shift.jd, 1),
			startAt: typeof shift.startAt === "string" ? shift.startAt : "20:00",
			workH: asNumber(shift.workH, 12),
			restH: asNumber(shift.restH, 24),
			anchorNight: Boolean(shift.anchorNight)
		},
		smsUnit: o.parseRev === 3 ? o.smsUnit === "toman" ? "toman" : "rial" : "rial",
		spendAlertToman: Math.max(0, asNumber(o.spendAlertToman, 5e5)),
		remindAt: typeof o.remindAt === "string" ? o.remindAt : "08:00",
		notified: Array.isArray(o.notified) ? o.notified.filter((x) => typeof x === "string") : [],
		accountBalances: o.accountBalances && typeof o.accountBalances === "object" ? o.accountBalances : {},
		watchBank: o.watchBank !== false,
		unitMigrated: true,
		parseRev: 3
	};
}
function parseBackup(raw) {
	if (!raw || typeof raw !== "object") return null;
	const o = raw;
	if (o.version === 2 && o.data) return normalizeLife(o.data);
	if (!("tx" in o || "ins" in o || "shift" in o || "todos" in o || "notes" in o || "pur" in o)) return null;
	const next = createInitial(/* @__PURE__ */ new Date());
	try {
		if (typeof o.shift === "string") {
			const s = JSON.parse(o.shift);
			next.shift = normalizeLife({
				...next,
				shift: {
					...next.shift,
					...s
				}
			}).shift;
		}
		return next;
	} catch {
		return null;
	}
}
function loadLife() {
	if (typeof localStorage === "undefined") return emptyLife();
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return createInitial(/* @__PURE__ */ new Date());
		return normalizeLife(JSON.parse(raw));
	} catch {
		return createInitial(/* @__PURE__ */ new Date());
	}
}
function saveLife(data) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function accountSnapshots(txs, overrides = {}) {
	const groups = /* @__PURE__ */ new Map();
	for (const tx of txs) {
		if (!tx.accountKey) continue;
		const list = groups.get(tx.accountKey) ?? [];
		list.push(tx);
		groups.set(tx.accountKey, list);
	}
	const snaps = [];
	for (const [key, list] of groups) {
		const sorted = [...list].sort((a, b) => +new Date(a.date) - +new Date(b.date) || (a.id < b.id ? -1 : 1));
		let running = 0;
		let seenBalance = false;
		for (const tx of sorted) if (typeof tx.balanceAfter === "number") {
			running = tx.balanceAfter;
			seenBalance = true;
		} else running += tx.type === "income" ? tx.amount : -tx.amount;
		const parts = splitAccountKey(key);
		const last = sorted[sorted.length - 1];
		const withRaw = [...sorted].reverse().find((tx) => typeof tx.rawBalance === "number");
		const override = overrides[key];
		snaps.push({
			key,
			bank: parts.bank,
			tail: parts.tail,
			balance: typeof override === "number" ? override : running,
			estimated: typeof override === "number" ? false : !seenBalance,
			lastDate: last?.date ?? "",
			txCount: list.length,
			rawBalance: withRaw?.rawBalance ?? null,
			rawUnit: withRaw?.rawUnit ?? null
		});
	}
	return snaps.sort((a, b) => +new Date(b.lastDate) - +new Date(a.lastDate));
}
function buildPayments(startY, startM, startD, total) {
	const payments = [];
	for (let i = 0; i < total; i++) {
		const p = addJalaliMonths(startY, startM, startD, i);
		payments.push({
			index: i + 1,
			dueDate: isoFromJalali(p.jy, p.jm, p.jd),
			paid: false,
			paidAt: null
		});
	}
	return payments;
}
function shiftCycle(s) {
	const work = Math.max(1, Number(s.workH) || 12);
	const rest = Math.max(1, Number(s.restH) || 24);
	const [h, m] = (s.startAt || "20:00").split(":").map(Number);
	return {
		work,
		rest,
		cycleMs: (work + rest) * 36e5,
		offsetMs: ((h || 0) * 60 + (m || 0)) * 6e4
	};
}
function refTimestamp(s) {
	return jDate(s.jy, s.jm, s.jd).getTime() + shiftCycle(s).offsetMs;
}
function currentPeriod(s, now) {
	const c = shiftCycle(s);
	const base = refTimestamp(s);
	const n = Math.floor((now - base) / c.cycleMs);
	const start = base + n * c.cycleMs;
	const end = start + c.work * 36e5;
	const restEnd = end + c.rest * 36e5;
	const isNight = (n % 2 + 2) % 2 === 0 ? s.anchorNight : !s.anchorNight;
	if (now >= start && now < end) return {
		type: "work",
		kind: isNight ? "night" : "day",
		start,
		end,
		total: c.work * 36e5
	};
	return {
		type: "rest",
		start: end,
		end: restEnd,
		total: c.rest * 36e5
	};
}
function upcoming(s, now, limit = 8) {
	const c = shiftCycle(s);
	const base = refTimestamp(s);
	const n0 = Math.floor((now - base) / c.cycleMs) - 1;
	const items = [];
	for (let i = 0; i < 8; i++) {
		const start = base + (n0 + i) * c.cycleMs;
		const end = start + c.work * 36e5;
		const restEnd = end + c.rest * 36e5;
		const isNight = ((n0 + i) % 2 + 2) % 2 === 0 ? s.anchorNight : !s.anchorNight;
		items.push({
			type: "work",
			kind: isNight ? "night" : "day",
			start,
			end
		});
		items.push({
			type: "rest",
			start: end,
			end: restEnd
		});
	}
	return items.filter((it) => it.end > now - 216e5).slice(0, limit);
}
function dayInfo(s, date) {
	const c = shiftCycle(s);
	const day0 = new Date(date);
	day0.setHours(0, 0, 0, 0);
	const t0 = day0.getTime();
	const t1 = t0 + 864e5;
	const base = refTimestamp(s);
	const first = Math.floor((t0 - base) / c.cycleMs) - 2;
	const shifts = [];
	const rests = [];
	for (let n = first; n <= first + 8; n++) {
		const start = base + n * c.cycleMs;
		const end = start + c.work * 36e5;
		const restEnd = end + c.rest * 36e5;
		const isNight = (n % 2 + 2) % 2 === 0 ? s.anchorNight : !s.anchorNight;
		if (end > t0 && start < t1) shifts.push({
			start,
			end,
			kind: isNight ? "night" : "day"
		});
		if (end < t1 && restEnd > t0) rests.push({
			start: end,
			end: restEnd
		});
	}
	shifts.sort((a, b) => a.start - b.start);
	rests.sort((a, b) => a.start - b.start);
	return {
		shifts,
		rests
	};
}
function dayKey$1(date) {
	const p = jparts(date);
	return `${p.jy}/${p.jm}/${p.jd}`;
}
function validJalali(y, m, d) {
	if (!y || m < 1 || m > 12 || d < 1) return false;
	return d <= monthLength(y, m);
}
function clock(remindAt) {
	const [h, m] = remindAt.split(":").map(Number);
	return {
		h: h || 8,
		m: m || 0
	};
}
function dayKey(ms) {
	const d = new Date(ms);
	return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
function collectReminders(data, now) {
	const items = [];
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
			body: overdue ? `${money} · قسط ${next.index} از ${plan.total} · سررسید ${formatDue(next.dueDate)}` : `سررسید ${formatDue(next.dueDate)} · ${money} · قسط ${next.index} از ${plan.total}`,
			tone: overdue ? "overdue" : "soon",
			at: fire.getTime()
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
			at: note.dueAt
		});
	}
	return items.sort((a, b) => a.at - b.at);
}
function dueNotifications(data, now) {
	const items = [];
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
		if (now >= windowStart.getTime() && now < fire.getTime() && (plan.remindDays || 0) > 0) items.push({
			id: `ins-warn:${plan.id}:${pay.index}`,
			title: `یادآوری قسط ${plan.title}`,
			body
		});
		else if (now >= fire.getTime() && now <= dueEnd.getTime()) items.push({
			id: `ins-due:${plan.id}:${pay.index}`,
			title: `امروز قسط ${plan.title}`,
			body
		});
		else if (now > dueEnd.getTime()) items.push({
			id: `ins-late:${plan.id}:${pay.index}:${dayKey(now)}`,
			title: `قسط عقب‌افتاده: ${plan.title}`,
			body
		});
	}
	for (const note of data.notes) {
		if (note.kind !== "todo" || !note.dueAt || note.done || now < note.dueAt) continue;
		items.push({
			id: `note:${note.id}`,
			title: note.text.slice(0, 80),
			body: "کار پیش‌رو"
		});
	}
	return items;
}
function capturedTxs(text, sender, current) {
	const chunks = splitSms(text);
	const parts = chunks.length ? chunks : text.trim() ? [text] : [];
	const made = [];
	for (const part of parts) {
		const parsed = parseSms(part, {
			unit: current.smsUnit,
			banks: current.banks,
			sender
		});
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
			date: parsed.when ?? (/* @__PURE__ */ new Date()).toISOString(),
			source: "root",
			sender: sender.trim() || parsed.bankLabel || "اعلان گوشی",
			smsHash: parsed.hash,
			bank: parsed.bankLabel ?? void 0,
			accountKey: accountKey(parsed.bankLabel, parsed.accountId),
			balanceAfter: parsed.balanceToman,
			rawAmount: parsed.rawAmount,
			rawBalance: parsed.rawBalance,
			rawUnit: parsed.amountUnit,
			needsReason: type === "expense" && current.spendAlertToman > 0 && parsed.amountToman >= current.spendAlertToman
		});
	}
	return made;
}
var LifeContext = (0, import_react.createContext)(null);
function pushNote(title, body, tag) {
	try {
		if (typeof Notification === "undefined" || Notification.permission !== "granted") return false;
		new Notification(title, {
			body,
			tag,
			lang: "fa"
		});
		return true;
	} catch {
		return false;
	}
}
function LifeProvider({ children }) {
	const [data, setData] = (0, import_react.useState)(emptyLife);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [now, setNow] = (0, import_react.useState)(null);
	const [page, setPage] = (0, import_react.useState)("home");
	const [explainId, setExplainId] = (0, import_react.useState)(null);
	const dataRef = (0, import_react.useRef)(data);
	dataRef.current = data;
	const captureRef = (0, import_react.useRef)(() => 0);
	(0, import_react.useEffect)(() => {
		setData(loadLife());
		setHydrated(true);
		setNow(Date.now());
		const id = window.setInterval(() => setNow(Date.now()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	(0, import_react.useEffect)(() => {
		if (hydrated) saveLife(data);
	}, [data, hydrated]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		const tick = () => {
			const current = dataRef.current;
			const fresh = dueNotifications(current, Date.now()).filter((item) => !current.notified.includes(item.id)).slice(0, 3);
			if (!fresh.length || !pushNote(fresh[0].title, fresh[0].body, fresh[0].id)) return;
			for (const item of fresh.slice(1)) pushNote(item.title, item.body, item.id);
			const ids = fresh.map((item) => item.id);
			setData((prev) => ({
				...prev,
				notified: [...prev.notified, ...ids].slice(-400)
			}));
		};
		tick();
		const id = window.setInterval(tick, 2e4);
		return () => window.clearInterval(id);
	}, [
		hydrated,
		data.notes,
		data.plans,
		data.remindAt,
		data.notified
	]);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		let last = "";
		const ingest = (text, sender = "", force = false) => {
			const current = dataRef.current;
			if (!force && !current.watchBank) return 0;
			const made = capturedTxs(text, sender, current);
			if (!made.length) return 0;
			setData((prev) => ({
				...prev,
				txs: [...made, ...prev.txs]
			}));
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
		const onPaste = (event) => {
			const text = event.clipboardData?.getData("text") ?? "";
			if (text.trim().length > 8) ingest(text);
		};
		const pull = () => {
			if (!dataRef.current.watchBank || !navigator.clipboard?.readText) return;
			navigator.clipboard.readText().then((text) => {
				if (!text || text === last || text.trim().length < 8) return;
				last = text;
				ingest(text);
			}).catch(() => void 0);
		};
		document.addEventListener("paste", onPaste);
		window.addEventListener("focus", pull);
		const id = window.setInterval(pull, 4e3);
		return () => {
			document.removeEventListener("paste", onPaste);
			window.removeEventListener("focus", pull);
			window.clearInterval(id);
		};
	}, [hydrated]);
	const api = {
		data,
		hydrated,
		now,
		page,
		setPage,
		reminders: now == null ? [] : collectReminders(data, now),
		explainId,
		addTx: (tx) => {
			setData((prev) => ({
				...prev,
				txs: [{
					...tx,
					id: uid()
				}, ...prev.txs]
			}));
			toast("ثبت شد");
		},
		updateTx: (id, patch) => {
			setData((prev) => ({
				...prev,
				txs: prev.txs.map((tx) => tx.id === id ? {
					...tx,
					...patch,
					needsReason: false
				} : tx)
			}));
			toast("تراکنش ویرایش شد");
		},
		removeTx: (id) => {
			setExplainId((current) => current === id ? null : current);
			setData((prev) => ({
				...prev,
				txs: prev.txs.filter((tx) => tx.id !== id)
			}));
			toast("حذف شد");
		},
		addPlan: (input) => {
			const plan = {
				id: uid(),
				title: input.title,
				amount: input.amount,
				total: input.total,
				startDate: `${input.startY}/${input.startM}/${input.startD}`,
				remindDays: input.remindDays,
				payments: buildPayments(input.startY, input.startM, input.startD, input.total),
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			setData((prev) => ({
				...prev,
				plans: [plan, ...prev.plans]
			}));
			toast("اقساط ساخته شد");
		},
		togglePayment: (planId, index) => {
			setData((prev) => {
				const plan = prev.plans.find((item) => item.id === planId);
				const before = plan?.payments.find((pay) => pay.index === index);
				if (!plan || !before) return prev;
				let txs = prev.txs;
				let nextPay;
				if (before.paid) {
					txs = before.txId ? txs.filter((tx) => tx.id !== before.txId) : txs;
					nextPay = {
						...before,
						paid: false,
						paidAt: null,
						txId: void 0
					};
				} else {
					const txId = uid();
					nextPay = {
						...before,
						paid: true,
						paidAt: (/* @__PURE__ */ new Date()).toISOString(),
						txId
					};
					txs = [{
						id: txId,
						type: "expense",
						amount: plan.amount,
						title: `قسط ${plan.title}`,
						category: "installment",
						date: (/* @__PURE__ */ new Date()).toISOString(),
						source: "installment",
						linkId: plan.id
					}, ...txs];
				}
				return {
					...prev,
					txs,
					plans: prev.plans.map((item) => item.id === planId ? {
						...item,
						payments: item.payments.map((pay) => pay.index === index ? nextPay : pay)
					} : item)
				};
			});
		},
		updatePlan: (id, input) => {
			setData((prev) => ({
				...prev,
				plans: prev.plans.map((plan) => plan.id === id ? {
					...plan,
					...input
				} : plan)
			}));
			toast("قسط ویرایش شد");
		},
		removePlan: (id) => {
			setData((prev) => {
				const plan = prev.plans.find((item) => item.id === id);
				const linked = new Set((plan?.payments ?? []).map((pay) => pay.txId).filter(Boolean));
				return {
					...prev,
					plans: prev.plans.filter((item) => item.id !== id),
					txs: prev.txs.filter((tx) => !linked.has(tx.id))
				};
			});
			toast("برنامه حذف شد");
		},
		addPurchase: (input, alsoExpense) => {
			const id = uid();
			const txId = alsoExpense ? uid() : void 0;
			setData((prev) => ({
				...prev,
				purchases: [{
					...input,
					id,
					txId
				}, ...prev.purchases],
				txs: txId ? [{
					id: txId,
					type: "expense",
					amount: input.amount,
					title: input.title,
					category: "shopping",
					date: input.date,
					source: "purchase",
					linkId: id
				}, ...prev.txs] : prev.txs
			}));
			toast("خرید ثبت شد");
		},
		updatePurchase: (id, input) => {
			setData((prev) => {
				const purchase = prev.purchases.find((item) => item.id === id);
				return {
					...prev,
					purchases: prev.purchases.map((item) => item.id === id ? {
						...item,
						...input
					} : item),
					txs: purchase?.txId ? prev.txs.map((tx) => tx.id === purchase.txId ? {
						...tx,
						title: input.title,
						amount: input.amount
					} : tx) : prev.txs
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
					txs: purchase?.txId ? prev.txs.filter((tx) => tx.id !== purchase.txId) : prev.txs
				};
			});
			toast("خرید حذف شد");
		},
		addNote: (input) => {
			setData((prev) => ({
				...prev,
				notes: [{
					id: uid(),
					kind: input.kind,
					text: input.text,
					done: false,
					createdAt: (/* @__PURE__ */ new Date()).toISOString(),
					dueAt: input.kind === "note" ? null : input.dueAt
				}, ...prev.notes]
			}));
			toast(input.kind === "todo" ? "کار ثبت شد" : "یادداشت ثبت شد");
		},
		updateNote: (id, input) => {
			setData((prev) => ({
				...prev,
				notes: prev.notes.map((note) => note.id === id ? {
					...note,
					text: input.text,
					dueAt: note.kind === "note" ? null : input.dueAt
				} : note)
			}));
			toast("ویرایش شد");
		},
		toggleNote: (id) => setData((prev) => ({
			...prev,
			notes: prev.notes.map((note) => note.id === id ? {
				...note,
				done: !note.done
			} : note)
		})),
		removeNote: (id) => {
			setData((prev) => ({
				...prev,
				notes: prev.notes.filter((note) => note.id !== id)
			}));
			toast("حذف شد");
		},
		saveShift: (shift) => {
			setData((prev) => ({
				...prev,
				shift
			}));
			toast("چرخه شیفت ثبت شد");
		},
		toggleBank: (id, enabled) => setData((prev) => ({
			...prev,
			banks: prev.banks.map((bank) => bank.id === id ? {
				...bank,
				enabled
			} : bank)
		})),
		addBank: (label, match) => {
			setData((prev) => ({
				...prev,
				banks: [...prev.banks, {
					id: uid(),
					label,
					match,
					enabled: true,
					custom: true
				}]
			}));
			toast("بانک اضافه شد");
		},
		updateBank: (id, label, match) => {
			setData((prev) => ({
				...prev,
				banks: prev.banks.map((bank) => bank.id === id ? {
					...bank,
					label,
					match
				} : bank)
			}));
			toast("بانک ویرایش شد");
		},
		removeBank: (id) => setData((prev) => ({
			...prev,
			banks: prev.banks.filter((bank) => bank.id !== id)
		})),
		setSmsUnit: (smsUnit) => setData((prev) => ({
			...prev,
			smsUnit,
			parseRev: 3
		})),
		setSpendAlert: (amount) => setData((prev) => ({
			...prev,
			spendAlertToman: Math.max(0, Math.round(amount) || 0)
		})),
		setWatchBank: (watchBank) => setData((prev) => ({
			...prev,
			watchBank
		})),
		setAccountBalance: (key, balance) => setData((prev) => ({
			...prev,
			accountBalances: {
				...prev.accountBalances,
				[key]: Math.round(balance)
			}
		})),
		removeAccount: (key) => {
			setData((prev) => {
				const accountBalances = { ...prev.accountBalances };
				delete accountBalances[key];
				return {
					...prev,
					accountBalances,
					txs: prev.txs.filter((tx) => tx.accountKey !== key)
				};
			});
			toast("حساب حذف شد");
		},
		setRemindAt: (remindAt) => setData((prev) => ({
			...prev,
			remindAt
		})),
		askReason: (id) => setExplainId(id),
		skipReason: () => setExplainId(null),
		setTxReason: (id, reason, category) => {
			setData((prev) => ({
				...prev,
				txs: prev.txs.map((tx) => tx.id === id ? {
					...tx,
					reason,
					category,
					title: reason,
					needsReason: false
				} : tx)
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
				return await Notification.requestPermission() === "granted";
			} catch {
				return false;
			}
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LifeContext.Provider, {
		value: api,
		children
	});
}
function useLife() {
	const ctx = (0, import_react.useContext)(LifeContext);
	if (!ctx) throw new Error("useLife خارج از برنامه صدا زده شد");
	return ctx;
}
function Btn({ variant = "primary", className, type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type,
		className: cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-transform duration-150 active:scale-[0.98] disabled:opacity-40", variant === "primary" && "btn-primary text-on-accent", variant === "ghost" && "border border-border bg-surface-2 text-fg", variant === "danger" && "border border-border bg-surface-2 text-danger", className),
		...props
	});
}
var fieldClass = "h-11 w-full rounded-xl border border-border bg-bg px-3 text-base text-fg outline-none placeholder:text-muted";
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "mb-3 block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "mb-1.5 block text-sm text-muted",
			children: label
		}), children]
	});
}
function Card({ children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: cn("mb-3 rounded-card border border-border bg-surface p-4", className),
		children
	});
}
function Sheet({ open, title, onClose, children }) {
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center bg-overlay",
		onClick: onClose,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": title,
			className: "sheet-panel w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface px-4 pt-4",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-extrabold",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "بستن",
					onClick: onClose,
					className: "grid size-11 place-items-center rounded-xl bg-bg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pb-safe",
				children
			})]
		})
	});
}
function Seg({ value, options, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mb-3 flex gap-1 rounded-xl bg-bg p-1",
		children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => onChange(o.id),
			className: cn("min-h-11 flex-1 rounded-lg text-sm font-bold", value === o.id ? "bg-accent text-on-accent" : "text-muted"),
			children: o.label
		}, o.id))
	});
}
function JalaliFields({ y, m, d, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-3 gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: fieldClass,
				inputMode: "numeric",
				value: y,
				placeholder: "سال",
				onChange: (e) => onChange({
					y: e.target.value,
					m,
					d
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
				className: fieldClass,
				value: m,
				onChange: (e) => onChange({
					y,
					m: e.target.value,
					d
				}),
				children: MONTHS.map((name, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: i + 1,
					children: name
				}, name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: fieldClass,
				inputMode: "numeric",
				value: d,
				placeholder: "روز",
				onChange: (e) => onChange({
					y,
					m,
					d: e.target.value
				})
			})
		]
	});
}
function Row({ icon, title, sub, end, onClick, className }) {
	const inner = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "grid size-11 shrink-0 place-items-center rounded-xl bg-bg text-muted",
			children: icon
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-sm font-semibold",
				children: title
			}), sub ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-0.5 block truncate text-xs text-muted",
				children: sub
			}) : null]
		}),
		end ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "shrink-0 text-sm font-semibold tabular-nums",
			children: end
		}) : null
	] });
	if (!onClick) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("row-in flex w-full items-center gap-3 border-b border-border py-3 last:border-b-0", className),
		children: inner
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("row-in flex w-full items-center gap-3 border-b border-border py-3 text-start last:border-b-0", className),
		children: inner
	});
}
function Empty({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm font-bold",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mx-auto mt-1 max-w-xs text-sm text-muted",
			children: body
		})]
	});
}
function draftDate(now) {
	const base = new Date(now ?? Date.now());
	base.setDate(base.getDate() + 1);
	const p = jparts(base);
	return {
		y: String(p.jy),
		m: String(p.jm),
		d: String(p.jd)
	};
}
function MorePage() {
	const { data, setPage, setRemindAt, replaceData } = useLife();
	const fileRef = (0, import_react.useRef)(null);
	function exportData() {
		const payload = JSON.stringify({
			version: 2,
			exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
			data
		}, null, 2);
		const blob = new Blob([payload], { type: "application/json" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = "zendegi-man-backup.json";
		link.click();
		URL.revokeObjectURL(url);
		toast("فایل پشتیبان ساخته شد");
	}
	async function onFile(file) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-5 text-accent-2" }),
				title: "دسترسی روت",
				sub: data.watchBank ? "فعال است؛ اعلان، فرستنده و مبلغ خودکار تحلیل می‌شود" : "داده نشده",
				onClick: () => setPage("listen")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-5" }),
				title: "اقساط",
				sub: "ویرایش، پرداخت، یادآوری",
				onClick: () => setPage("installments")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }),
				title: "خریدها",
				sub: "فهرست خرید، جدا از دفتر",
				onClick: () => setPage("purchases")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "size-5" }),
				title: "بانک‌ها",
				sub: "کدام اعلان‌ها خوانده شوند",
				onClick: () => setPage("banks")
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "ساعت یادآوری اقساط",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: fieldClass,
				dir: "ltr",
				type: "time",
				value: data.remindAt,
				onChange: (e) => setRemindAt(e.target.value)
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: "کارهای پیش‌رو سر ساعت خودشان اعلان می‌شوند. قسط هم از چند روز قبل تا وقتی پرداخت نشود یادآوری می‌ماند."
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-3 text-sm font-bold",
				children: "پشتیبان"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: exportData,
					children: "خروجی"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: () => fileRef.current?.click(),
					children: "بازیابی"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileRef,
				type: "file",
				accept: "application/json,.json",
				className: "hidden",
				onChange: (e) => void onFile(e.target.files?.[0])
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs text-muted",
				children: "خروجی نسخهٔ قبلی HTML هم پذیرفته می‌شود. داده‌ها روی همین گوشی می‌ماند."
			})
		] })
	] });
}
function InstallmentsPage() {
	const { data, addPlan, togglePayment, updatePlan, removePlan, now } = useLife();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [total, setTotal] = (0, import_react.useState)("12");
	const [remindDays, setRemindDays] = (0, import_react.useState)("1");
	const seed = now == null ? null : jparts(new Date(now));
	const [y, setY] = (0, import_react.useState)(seed ? String(seed.jy) : "");
	const [m, setM] = (0, import_react.useState)(seed ? String(seed.jm) : "");
	const [d, setD] = (0, import_react.useState)(seed ? String(seed.jd) : "");
	const [active, setActive] = (0, import_react.useState)(null);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [eTitle, setETitle] = (0, import_react.useState)("");
	const [eAmount, setEAmount] = (0, import_react.useState)("");
	const [eRemind, setERemind] = (0, import_react.useState)("1");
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
			remindDays: Number(remindDays) || 0
		});
		setOpen(false);
		setTitle("");
		setAmount("");
	}
	function openEdit(id) {
		const item = data.plans.find((plan) => plan.id === id);
		if (!item) return;
		setEditing(id);
		setETitle(item.title);
		setEAmount(String(item.amount));
		setERemind(String(item.remindDays));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mb-3 w-full",
			onClick: () => setOpen(true),
			children: "برنامه اقساط جدید"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: data.plans.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "قسطی نیست",
			body: "برای وام یا خرید قسطی یک برنامه بساز."
		}) : data.plans.map((item) => {
			const paid = item.payments.filter((pay) => pay.paid).length;
			const next = item.payments.find((pay) => !pay.paid);
			const state = next ? remindState(next.dueDate, item.remindDays, false) : "paid";
			const sub = !next ? "تمام شده" : state === "overdue" ? `عقب‌افتاده · ${formatDue(next.dueDate)}` : state === "soon" ? `نزدیک است · ${formatDue(next.dueDate)}` : `قسط بعد · ${formatDue(next.dueDate)}`;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "row-in flex w-full items-center gap-3 border-b border-border py-3 last:border-b-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-w-0 flex-1 items-center gap-3 text-start",
						onClick: () => setActive(item.id),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-11 shrink-0 place-items-center rounded-lg bg-bg text-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block truncate text-sm font-semibold",
								children: item.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "mt-0.5 block truncate text-xs text-muted",
								children: [
									paid,
									" از ",
									item.total,
									" · ",
									sub
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-bold text-warn tabular-nums",
						children: toman(item.amount)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "ویرایش قسط",
						className: "grid size-10 place-items-center",
						onClick: () => openEdit(item.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4 text-muted" })
					})
				]
			}, item.id);
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			open,
			title: "قسط جدید",
			onClose: () => setOpen(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "عنوان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: title,
						onChange: (e) => setTitle(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "مبلغ هر قسط، تومان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: amount,
						onChange: (e) => setAmount(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "تعداد قسط",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: total,
						onChange: (e) => setTotal(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "تاریخ اولین قسط",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JalaliFields, {
						y,
						m,
						d,
						onChange: (next) => {
							setY(next.y);
							setM(next.m);
							setD(next.d);
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "یادآوری",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: remindDays,
						onChange: (e) => setRemindDays(e.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0",
								children: "همان روز"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "1",
								children: "یک روز قبل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "2",
								children: "دو روز قبل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "3",
								children: "سه روز قبل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "7",
								children: "یک هفته قبل"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-2 w-full",
					onClick: save,
					children: "ساخت اقساط"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: Boolean(plan),
			title: plan?.title ?? "اقساط",
			onClose: () => setActive(null),
			children: plan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						variant: "ghost",
						className: "flex-1",
						onClick: () => openEdit(plan.id),
						children: "ویرایش"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
						variant: "danger",
						className: "flex-1",
						onClick: () => {
							removePlan(plan.id);
							setActive(null);
						},
						children: "حذف"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-3 text-sm text-muted",
					children: [
						"هر قسط ",
						toman(plan.amount),
						" تومان. با پرداخت، هزینه در دفتر هم می‌نشیند."
					]
				}),
				plan.payments.map((pay) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => togglePayment(plan.id, pay.index),
					className: "flex w-full items-center gap-3 border-b border-border py-3 text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-11 place-items-center rounded-xl bg-bg",
							children: pay.paid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5 text-ok" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: pay.index
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "block text-sm font-semibold",
								children: ["قسط ", pay.index]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs text-muted",
								children: formatDue(pay.dueDate)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-sm font-bold ${pay.paid ? "text-ok" : "text-warn"}`,
							children: toman(plan.amount)
						})
					]
				}, pay.index))
			] }) : null
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: Boolean(editPlan),
			title: "ویرایش اقساط",
			onClose: () => setEditing(null),
			children: editPlan ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "عنوان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: eTitle,
						onChange: (e) => setETitle(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "مبلغ هر قسط، تومان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: eAmount,
						onChange: (e) => setEAmount(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "یادآوری",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						className: fieldClass,
						value: eRemind,
						onChange: (e) => setERemind(e.target.value),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "0",
								children: "همان روز"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "1",
								children: "یک روز قبل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "2",
								children: "دو روز قبل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "3",
								children: "سه روز قبل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "7",
								children: "یک هفته قبل"
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-2 w-full",
					onClick: () => {
						const value = readAmount(eAmount);
						if (!eTitle.trim() || !value) {
							toast("عنوان و مبلغ را پر کن");
							return;
						}
						updatePlan(editPlan.id, {
							title: eTitle.trim(),
							amount: value,
							remindDays: Number(eRemind) || 0
						});
						setEditing(null);
					},
					children: "ذخیره"
				})
			] }) : null
		})
	] });
}
function PurchasesPage() {
	const { data, addPurchase, updatePurchase, removePurchase } = useLife();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [amount, setAmount] = (0, import_react.useState)("");
	const [place, setPlace] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	const [also, setAlso] = (0, import_react.useState)(true);
	const [editId, setEditId] = (0, import_react.useState)(null);
	const editing = data.purchases.find((item) => item.id === editId) ?? null;
	function save() {
		const value = readAmount(amount);
		if (!title.trim() || !value) {
			toast("عنوان و مبلغ را وارد کن");
			return;
		}
		if (editing) updatePurchase(editing.id, {
			title: title.trim(),
			amount: value,
			place: place.trim(),
			note: note.trim()
		});
		else addPurchase({
			title: title.trim(),
			amount: value,
			place: place.trim(),
			note: note.trim(),
			date: (/* @__PURE__ */ new Date()).toISOString()
		}, also);
		setOpen(false);
		setEditId(null);
		setTitle("");
		setAmount("");
		setPlace("");
		setNote("");
	}
	function openEdit(id) {
		const item = data.purchases.find((purchase) => purchase.id === id);
		if (!item) return;
		setEditId(id);
		setTitle(item.title);
		setAmount(String(item.amount));
		setPlace(item.place);
		setNote(item.note);
		setOpen(true);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mb-3 w-full",
			onClick: () => {
				setEditId(null);
				setTitle("");
				setAmount("");
				setPlace("");
				setNote("");
				setOpen(true);
			},
			children: "خرید جدید"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: data.purchases.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "خریدی ثبت نشده",
			body: "این فهرست جدا از خرید نقدی دفتر است."
		}) : data.purchases.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }),
			title: item.title,
			sub: `${item.place ? `${item.place} · ` : ""}${jformat(new Date(item.date))}`,
			end: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-danger",
						children: toman(item.amount)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "ویرایش خرید",
						className: "grid size-10 place-items-center",
						onClick: () => openEdit(item.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4 text-muted" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "حذف خرید",
						className: "grid size-10 place-items-center",
						onClick: () => removePurchase(item.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted" })
					})
				]
			})
		}, item.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			open,
			title: editing ? "ویرایش خرید" : "خرید جدید",
			onClose: () => {
				setOpen(false);
				setEditId(null);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "عنوان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: title,
						onChange: (e) => setTitle(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "مبلغ، تومان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: amount,
						onChange: (e) => setAmount(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "فروشگاه",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: place,
						onChange: (e) => setPlace(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "یادداشت",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: note,
						onChange: (e) => setNote(e.target.value)
					})
				}),
				editing ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mb-3 text-sm text-muted",
					onClick: () => setAlso((v) => !v),
					children: also ? "در هزینه‌ها هم ثبت می‌شود" : "فقط در فهرست خرید می‌ماند"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-2 w-full",
					onClick: save,
					children: "ذخیره"
				})
			]
		})
	] });
}
function NotesPage() {
	const { data, now, addNote, updateNote, toggleNote, removeNote, requestNotify } = useLife();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [kind, setKind] = (0, import_react.useState)("todo");
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [text, setText] = (0, import_react.useState)("");
	const [y, setY] = (0, import_react.useState)("");
	const [m, setM] = (0, import_react.useState)("");
	const [d, setD] = (0, import_react.useState)("");
	const [time, setTime] = (0, import_react.useState)(data.remindAt);
	const todos = [...data.notes.filter((note) => note.kind === "todo")].sort((a, b) => (a.dueAt ?? 0) - (b.dueAt ?? 0));
	const notes = data.notes.filter((note) => note.kind === "note");
	function openNew(next) {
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
	function openEdit(id) {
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
		let dueAt = null;
		if (kind === "todo") {
			if (!validJalali(Number(y), Number(m), Number(d))) {
				toast("تاریخ کار درست نیست");
				return;
			}
			dueAt = stampAt(Number(y), Number(m), Number(d), time || "08:00");
			await requestNotify();
		}
		if (editId) updateNote(editId, {
			text: text.trim(),
			dueAt
		});
		else addNote({
			kind,
			text: text.trim(),
			dueAt
		});
		setOpen(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-bold",
			children: "کارهای پیش‌رو"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: todos.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "کاری در پیش نیست",
			body: "برای هر کار یک تاریخ بگذار تا سر همان ساعت اعلان بیاید."
		}) : todos.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-label": "انجام شد",
				onClick: () => toggleNote(note.id),
				children: note.done ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5 text-ok" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListTodo, { className: "size-5" })
			}),
			title: note.text,
			sub: note.dueAt ? `${jformat(new Date(note.dueAt))} · ${timeFa(note.dueAt)}` : "",
			end: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "ویرایش کار",
					className: "grid size-10 place-items-center",
					onClick: () => openEdit(note.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4 text-muted" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "حذف کار",
					className: "grid size-10 place-items-center",
					onClick: () => removeNote(note.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted" })
				})]
			})
		}, note.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mb-4 w-full",
			onClick: () => openNew("todo"),
			children: "کار پیش‌رو"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-bold",
			children: "یادداشت"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: notes.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "یادداشتی نیست",
			body: "یادداشت تاریخ ندارد و آلارم نمی‌شود."
		}) : notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListTodo, { className: "size-5" }),
			title: note.text,
			sub: "",
			end: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "ویرایش یادداشت",
					className: "grid size-10 place-items-center",
					onClick: () => openEdit(note.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4 text-muted" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "حذف یادداشت",
					className: "grid size-10 place-items-center",
					onClick: () => removeNote(note.id),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted" })
				})]
			})
		}, note.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "w-full",
			onClick: () => openNew("note"),
			children: "یادداشت جدید"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			open,
			title: kind === "todo" ? editId ? "ویرایش کار" : "کار پیش‌رو" : editId ? "ویرایش یادداشت" : "یادداشت",
			onClose: () => setOpen(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "متن",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						className: `${fieldClass} h-28 py-3`,
						value: text,
						onChange: (e) => setText(e.target.value)
					})
				}),
				kind === "todo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "تاریخ",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JalaliFields, {
						y,
						m,
						d,
						onChange: (next) => {
							setY(next.y);
							setM(next.m);
							setD(next.d);
						}
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "ساعت اعلان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						dir: "ltr",
						type: "time",
						value: time,
						onChange: (e) => setTime(e.target.value)
					})
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-xs text-muted",
					children: "یادداشت بدون تاریخ می‌ماند."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-2 w-full",
					onClick: () => void save(),
					children: "ذخیره"
				})
			]
		})
	] });
}
function BanksPage() {
	const { data, toggleBank, addBank, updateBank, removeBank } = useLife();
	const [label, setLabel] = (0, import_react.useState)("");
	const [match, setMatch] = (0, import_react.useState)("");
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [eLabel, setELabel] = (0, import_react.useState)("");
	const [eMatch, setEMatch] = (0, import_react.useState)("");
	const editing = data.banks.find((bank) => bank.id === editId) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "اگر هیچ بانکی فعال نباشد، همهٔ اعلان‌های بانکی خوانده می‌شوند. با فعال کردن چند بانک، بقیه نادیده گرفته می‌شوند."
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: data.banks.filter((bank) => !bank.custom).map((bank) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 border-b border-border py-2 last:border-b-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold",
						children: bank.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-xs text-muted",
						children: bank.match
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "ویرایش عبارت",
					className: "grid size-10 place-items-center",
					onClick: () => {
						setEditId(bank.id);
						setELabel(bank.label);
						setEMatch(bank.match);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4 text-muted" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-pressed": bank.enabled,
					onClick: () => toggleBank(bank.id, !bank.enabled),
					className: `min-h-11 rounded-lg px-3 text-sm font-semibold ${bank.enabled ? "bg-accent text-on-accent" : "bg-bg text-muted"}`,
					children: bank.enabled ? "فعال" : "خاموش"
				})
			]
		}, bank.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-bold",
			children: "فرستندهٔ اختصاصی"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "نام",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: label,
					placeholder: "مثلاً وام مسکن",
					onChange: (e) => setLabel(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "کلمه یا شماره داخل اعلان",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: match,
					placeholder: "مثلاً 30007471",
					onChange: (e) => setMatch(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
				className: "w-full",
				onClick: () => {
					if (!label.trim() || !match.trim()) {
						toast("نام و عبارت تشخیص را بنویس");
						return;
					}
					addBank(label.trim(), match.trim());
					setLabel("");
					setMatch("");
				},
				children: "افزودن"
			}),
			data.banks.filter((bank) => bank.custom).map((bank) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold",
							children: bank.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-muted",
							children: bank.match
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "ویرایش",
						className: "grid size-10 place-items-center",
						onClick: () => {
							setEditId(bank.id);
							setELabel(bank.label);
							setEMatch(bank.match);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4 text-muted" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "حذف",
						className: "grid size-10 place-items-center",
						onClick: () => removeBank(bank.id),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted" })
					})
				]
			}, bank.id))
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: Boolean(editing),
			title: "ویرایش بانک",
			onClose: () => setEditId(null),
			children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "نام",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: eLabel,
						onChange: (e) => setELabel(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "عبارت تشخیص",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: eMatch,
						onChange: (e) => setEMatch(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-2 w-full",
					onClick: () => {
						if (!eLabel.trim() || !eMatch.trim()) return;
						updateBank(editing.id, eLabel.trim(), eMatch.trim());
						setEditId(null);
					},
					children: "ذخیره"
				})
			] }) : null
		})
	] });
}
function ListenPage() {
	const { data, setWatchBank, setSmsUnit, setSpendAlert, captureNotice } = useLife();
	const [alertInput, setAlertInput] = (0, import_react.useState)(String(data.spendAlertToman || ""));
	const [fly, setFly] = (0, import_react.useState)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const recent = data.txs.filter((tx) => tx.source === "root" || tx.source === "sms").slice(0, 8);
	(0, import_react.useEffect)(() => {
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
		} catch {}
		toast("دسترسی روت فعال شد. اعلان بانکی خودکار تحلیل می‌شود.");
	}
	async function playSamples() {
		if (playing) return;
		if (!data.watchBank) setWatchBank(true);
		setPlaying(true);
		for (const item of BANK_NOTIFICATIONS) {
			setFly(item);
			await new Promise((resolve) => window.setTimeout(resolve, 650));
			if (!captureNotice(`${item.title}\n${item.body}`, item.app)) toast(`${item.app} قبلاً ثبت شده`);
			await new Promise((resolve) => window.setTimeout(resolve, 280));
		}
		setFly(null);
		setPlaying(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: data.watchBank ? "radar" : "grid size-[72px] place-items-center rounded-full bg-bg text-muted",
				children: data.watchBank ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "size-6" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-base font-extrabold",
					children: data.watchBank ? "روت فعال است" : "روت داده نشده"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "اعلان گوشی، فرستنده، مبلغ و حساب خوانده می‌شود و خودش در تراکنش می‌نشیند."
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mt-4 w-full",
			variant: data.watchBank ? "ghost" : "primary",
			onClick: () => void grantRoot(),
			children: data.watchBank ? "قطع دسترسی روت" : "دادن دسترسی روت"
		})] }),
		fly ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pop-in mb-3 rounded-[18px] border border-[#2e2a55] bg-[#141227] p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-accent-2",
					children: ["فرستنده · ", fly.app]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold",
					children: fly.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "line-clamp-3 text-xs whitespace-pre-wrap text-muted",
					children: fly.body
				})
			]
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-bold",
			children: "اعلان‌های شناسایی‌شده"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: recent.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "هنوز اعلانی تحلیل نشده. با دسترسی روت، اولین اعلان بانکی همین‌جا با فرستنده دیده می‌شود."
		}) : recent.map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "row-in border-b border-border py-3 last:border-b-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-accent-2",
					children: ["فرستنده · ", tx.sender || tx.bank || "اعلان گوشی"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold",
					children: tx.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [
						tx.bank ?? "حساب",
						tx.accountKey ? ` · ${faDigits(tx.accountKey.split("|")[1] ?? "")}` : "",
						tx.date ? ` · ${jformat(new Date(tx.date))} ${timeFa(new Date(tx.date).getTime())}` : ""
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm tabular-nums",
					children: rialEq(tx.amount, tx.rawAmount, tx.rawUnit)
				}),
				tx.rawBalance ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: ["مانده: ", rialEq(tx.balanceAfter ?? 0, tx.rawBalance, tx.rawUnit)]
				}) : null
			]
		}, tx.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-bold",
			children: "واحد مبلغ‌های بدون کلمه"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seg, {
			value: data.smsUnit,
			options: [{
				id: "rial",
				label: "ریال"
			}, {
				id: "toman",
				label: "تومان"
			}],
			onChange: (id) => setSmsUnit(id === "toman" ? "toman" : "rial")
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 -mt-1 text-xs text-muted",
			children: "اگر اعلان کلمهٔ ریال یا تومان نداشته باشد، با همین واحد خوانده می‌شود. بیشتر بانک‌ها ریال می‌فرستند."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
			label: "اگر برداشت از این مبلغ بیشتر بود، دلیلش را بپرس. صفر یعنی خاموش",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				className: fieldClass,
				inputMode: "numeric",
				value: alertInput,
				onChange: (e) => setAlertInput(e.target.value),
				onBlur: () => setSpendAlert(readAmount(alertInput))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mb-2 w-full",
			variant: "ghost",
			disabled: playing,
			onClick: () => void playSamples(),
			children: playing ? "اعلان‌ها در حال تحلیل..." : "آزمایش تحلیل اعلان بانک"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-muted",
			children: "برنامه روی صفحهٔ اصلی نصب می‌شود. روت واقعی اندروید را یک سایت نمی‌تواند بگیرد؛ هر اعلان بانکی که به برنامه برسد — کپی یا آزمایش — با فرستنده و مبلغ خودکار در تراکنش ثبت می‌شود."
		})
	] });
}
function RemindersPage() {
	const { reminders, requestNotify, toggleNote, data, setPage } = useLife();
	const [perm, setPerm] = (0, import_react.useState)("unknown");
	(0, import_react.useEffect)(() => {
		if (typeof Notification === "undefined") setPerm("unsupported");
		else setPerm(Notification.permission);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "عنوان اعلان همان متن کار پیش‌رو است. اگر سیستم اعلان را نشان ندهد، تا وقتی انجامش نکنی همین‌جا می‌ماند."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mt-3 w-full",
			variant: "ghost",
			onClick: () => void requestNotify().then((ok) => {
				setPerm(ok ? "granted" : "denied");
				toast(ok ? "اعلان گوشی روشن شد" : "اعلان سیستم رد شد. یادآور داخل برنامه سر جایش است.");
			}),
			children: perm === "granted" ? "اعلان گوشی روشن است" : "اجازهٔ اعلان گوشی"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: reminders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "چیزی سررسید نشده",
			body: "قسط نزدیک و کار پیش‌رو، سر وقت این‌جا می‌آیند."
		}) : reminders.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-border py-3 last:border-b-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold",
					children: item.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: `text-xs ${item.tone === "overdue" ? "text-danger" : "text-muted"}`,
					children: [
						item.body,
						" · ",
						jformat(new Date(item.at)),
						" ",
						timeFa(item.at)
					]
				}),
				item.id.startsWith("note:") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-2 text-sm text-accent-2",
					onClick: () => toggleNote(item.id.slice(5)),
					children: "انجام شد"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-2 text-sm text-accent-2",
					onClick: () => setPage("installments"),
					children: "برو به اقساط"
				})
			]
		}, item.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "text-xs text-muted",
			children: ["ساعت پیش‌فرض اقساط: ", data.remindAt]
		})
	] });
}
function HomePage() {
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
	let due = null;
	for (const plan of data.plans) {
		const pay = plan.payments.find((item) => !item.paid);
		if (pay && (!due || pay.dueDate < due.due)) due = {
			title: plan.title,
			amount: plan.amount,
			due: pay.dueDate
		};
	}
	const [open, setOpen] = (0, import_react.useState)(false);
	const [editKey, setEditKey] = (0, import_react.useState)(null);
	const [editBalance, setEditBalance] = (0, import_react.useState)("");
	const editing = accounts.find((a) => a.key === editKey) ?? null;
	const title = !period ? "—" : period.type === "work" ? period.kind === "night" ? "شیفت شب" : "شیفت روز" : "استراحت";
	const Icon = !period || period.type === "rest" ? Coffee : period.kind === "night" ? Moon : Sun;
	const remaining = period && now != null ? period.end - now : 0;
	const pct = period ? Math.min(100, Math.max(0, (period.total - remaining) / period.total * 100)) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: "سلام"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mb-4 text-2xl font-extrabold",
			children: parts ? jformat(new Date(now)) : "—"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero mb-3 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-2 flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-11 place-items-center rounded-xl bg-white/10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "وضعیت شیفت"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-2xl font-extrabold",
						children: title
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: period ? `تا ${timeFa(period.end)}` : "چرخه را یک بار تنظیم کن"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					dir: "ltr",
					className: "mt-2 text-left text-[22px] font-extrabold tabular-nums",
					children: period ? countdown(remaining) : "--:--:--"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 h-1.5 overflow-hidden rounded-full bg-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `h-full rounded-full ${period?.type === "rest" ? "bg-ok" : "bg-gradient-to-l from-accent to-accent-2"}`,
						style: { width: `${pct}%` }
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen(true),
			className: "pop-in mb-3 w-full rounded-[18px] border border-border bg-surface p-4 text-start",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "موجودی کل حساب‌ها"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-2xl font-extrabold tabular-nums",
					children: hydrated ? `${toman(accountSum)} تومان` : "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-accent-2",
					children: "بزن تا ماندهٔ هر حساب را ببینی"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 grid grid-cols-2 gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-surface p-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "درآمد ماه"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-lg font-extrabold text-ok tabular-nums",
					children: toman(income)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-border bg-surface p-3.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "هزینه ماه"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-lg font-extrabold text-danger tabular-nums",
					children: toman(expense)
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-1 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold",
				children: "قسط بعدی"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "text-xs font-bold text-accent-2",
				onClick: () => setPage("installments"),
				children: "اقساط"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted",
			children: due ? `${due.title} · ${toman(due.amount)} تومان · ${formatDue(due.due)}` : "قسطی ثبت نشده"
		})] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold",
				children: "کارهای پیش‌رو"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "text-xs font-bold text-accent-2",
				onClick: () => setPage("notes"),
				children: "همه"
			})]
		}),
		tasks.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-sm text-muted",
			children: "کار پیش‌رویی نیست."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: tasks.map((task) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "row-in border-b border-border py-3 last:border-b-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold",
				children: task.text
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-muted",
				children: task.dueAt ? `${jformat(new Date(task.dueAt))} · ${timeFa(task.dueAt)}` : ""
			})]
		}, task.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-2 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-bold",
				children: "آخرین تراکنش‌ها"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "text-xs font-bold text-accent-2",
				onClick: () => setPage("money"),
				children: "دفتر"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: data.txs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "دفتر خالی است",
			body: "دسترسی روت اعلان بانکی را با فرستنده و مبلغ خودش این‌جا می‌گذارد. خرید نقدی از بخش پول است."
		}) : data.txs.slice(0, 4).map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			icon: tx.type === "income" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "size-5 text-ok" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-5 text-danger" }),
			title: tx.title,
			sub: jformat(new Date(tx.date)),
			end: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: tx.type === "income" ? "text-ok" : "text-danger",
				children: [tx.type === "income" ? "+" : "−", toman(tx.amount)]
			})
		}, tx.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			open,
			title: "ماندهٔ حساب‌ها",
			onClose: () => setOpen(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted",
					children: "جمع همین عدد بالای خانه است."
				}),
				accounts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pb-4 text-sm text-muted",
					children: "هنوز حسابی از اعلان‌ها شناخته نشده."
				}) : accounts.map((account) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "row-in flex items-center gap-2 border-b border-border py-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-bold",
									children: account.bank
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-muted",
									dir: "ltr",
									children: account.tail === "اصلی" ? "اصلی" : faDigits(account.tail)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold",
									children: rialEq(account.balance, account.rawBalance, account.rawUnit)
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "ویرایش مانده",
							className: "grid size-11 place-items-center rounded-xl bg-bg",
							onClick: () => {
								setEditKey(account.key);
								setEditBalance(String(account.balance));
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "حذف حساب",
							className: "grid size-11 place-items-center rounded-xl bg-bg text-danger",
							onClick: () => removeAccount(account.key),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})
					]
				}, account.key)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "py-3 text-sm font-bold",
					children: [
						"جمع: ",
						toman(accountSum),
						" تومان"
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: Boolean(editing),
			title: "اصلاح مانده",
			onClose: () => setEditKey(null),
			children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-3 text-sm text-muted",
					children: [
						editing.bank,
						" · ",
						editing.tail === "اصلی" ? "اصلی" : faDigits(editing.tail)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "مانده به تومان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: editBalance,
						onChange: (e) => setEditBalance(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-3 w-full",
					onClick: () => {
						setAccountBalance(editing.key, readAmount(editBalance));
						setEditKey(null);
					},
					children: "ذخیره"
				})
			] }) : null
		})
	] });
}
function sourceLabel(source) {
	if (source === "sms" || source === "root") return "روت";
	if (source === "cash") return "نقد";
	if (source === "installment") return "قسط";
	if (source === "purchase") return "خرید";
	return "دستی";
}
function MoneyPage() {
	const { data, now, addTx, updateTx, removeTx } = useLife();
	const today = now == null ? null : jparts(new Date(now));
	const [view, setView] = (0, import_react.useState)(null);
	const month = view ?? (today ? {
		y: today.jy,
		m: today.jm
	} : null);
	const [open, setOpen] = (0, import_react.useState)(false);
	const [amount, setAmount] = (0, import_react.useState)("");
	const [title, setTitle] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("shopping");
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [editId, setEditId] = (0, import_react.useState)(null);
	const [leaving, setLeaving] = (0, import_react.useState)(null);
	const editing = data.txs.find((tx) => tx.id === editId) ?? null;
	const [eAmount, setEAmount] = (0, import_react.useState)("");
	const [eTitle, setETitle] = (0, import_react.useState)("");
	const [eCategory, setECategory] = (0, import_react.useState)("other");
	const [eType, setEType] = (0, import_react.useState)("expense");
	const rows = month ? data.txs.filter((tx) => sameJalaliMonth(tx.date, month.y, month.m)) : [];
	const income = rows.filter((tx) => tx.type === "income").reduce((s, tx) => s + tx.amount, 0);
	const expense = rows.filter((tx) => tx.type === "expense").reduce((s, tx) => s + tx.amount, 0);
	const shown = data.txs.filter((tx) => filter === "all" || tx.type === filter);
	function shiftMonth(dir) {
		if (!month) return;
		let m = month.m + dir;
		let y = month.y;
		if (m < 1) {
			m = 12;
			y -= 1;
		}
		if (m > 12) {
			m = 1;
			y += 1;
		}
		setView({
			y,
			m
		});
	}
	function openEdit(tx) {
		setEditId(tx.id);
		setEAmount(String(tx.amount));
		setETitle(tx.title);
		setECategory(tx.category);
		setEType(tx.type);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-center justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 px-3 text-sm text-muted",
					onClick: () => shiftMonth(-1),
					children: "ماه قبل"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-bold",
					children: month ? `${MONTHS[month.m - 1]} ${month.y}` : "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 px-3 text-sm text-muted",
					onClick: () => shiftMonth(1),
					children: "ماه بعد"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 grid grid-cols-3 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-0 p-3 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "درآمد"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-ok",
						children: toman(income)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-0 p-3 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "هزینه"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold text-danger",
						children: toman(expense)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-0 p-3 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted",
						children: "خالص"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-bold",
						children: toman(income - expense)
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
			className: "mb-2 w-full",
			onClick: () => setOpen(true),
			children: "خرید نقدی"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-3 text-xs text-muted",
			children: "واریز و برداشت با دسترسی روت از روی اعلان گوشی، خودکار تحلیل و ثبت می‌شود. تنها کار دستی همین خرید نقدی است."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seg, {
			value: filter,
			options: [
				{
					id: "all",
					label: "همه"
				},
				{
					id: "expense",
					label: "هزینه"
				},
				{
					id: "income",
					label: "درآمد"
				}
			],
			onChange: setFilter
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "تراکنشی نیست",
			body: "با دسترسی روت، اعلان بانکی خودش این‌جا می‌آید. خرید نقدی را هم می‌توانی دستی بگذاری."
		}) : shown.slice(0, 80).map((tx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
			className: leaving === tx.id ? "row-out" : void 0,
			icon: tx.type === "income" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownLeft, { className: "size-5 text-ok" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-5 text-danger" }),
			title: tx.title,
			sub: `${categoryLabel(tx.category)} · ${sourceLabel(tx.source)} · ${jformat(new Date(tx.date))}`,
			end: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: tx.type === "income" ? "text-ok" : "text-danger",
						children: [tx.type === "income" ? "+" : "−", toman(tx.amount)]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "ویرایش",
						className: "grid size-10 place-items-center",
						onClick: () => openEdit(tx),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4 text-muted" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "حذف",
						className: "grid size-10 place-items-center",
						onClick: () => {
							setLeaving(tx.id);
							window.setTimeout(() => {
								removeTx(tx.id);
								setLeaving(null);
							}, 180);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4 text-muted" })
					})
				]
			})
		}, tx.id)) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			open,
			title: "خرید نقدی",
			onClose: () => setOpen(false),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "مبلغ به تومان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: amount,
						onChange: (e) => setAmount(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "بابت چیست",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: title,
						onChange: (e) => setTitle(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "دسته",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: fieldClass,
						value: category,
						onChange: (e) => setCategory(e.target.value),
						children: CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: cat.id,
							children: cat.label
						}, cat.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-2 w-full",
					onClick: () => {
						const value = readAmount(amount);
						if (!value || !title.trim()) {
							toast("مبلغ و عنوان را وارد کن");
							return;
						}
						addTx({
							type: "expense",
							amount: value,
							title: title.trim(),
							category,
							date: (/* @__PURE__ */ new Date()).toISOString(),
							source: "cash"
						});
						setOpen(false);
						setAmount("");
						setTitle("");
					},
					children: "ثبت خرید"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: Boolean(editing),
			title: "ویرایش تراکنش",
			onClose: () => setEditId(null),
			children: editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				editing.rawUnit === "rial" && editing.rawAmount ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-3 text-sm text-muted",
					children: rialEq(editing.amount, editing.rawAmount, editing.rawUnit)
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Seg, {
					value: eType,
					options: [{
						id: "expense",
						label: "برداشت"
					}, {
						id: "income",
						label: "واریز"
					}],
					onChange: setEType
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "مبلغ به تومان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						inputMode: "numeric",
						value: eAmount,
						onChange: (e) => setEAmount(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "عنوان",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						value: eTitle,
						onChange: (e) => setETitle(e.target.value)
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "دسته",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						className: fieldClass,
						value: eCategory,
						onChange: (e) => setECategory(e.target.value),
						children: CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: cat.id,
							children: cat.label
						}, cat.id))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "mb-2 w-full",
					onClick: () => {
						const value = readAmount(eAmount);
						if (!value || !eTitle.trim()) {
							toast("مبلغ و عنوان لازم است");
							return;
						}
						updateTx(editing.id, {
							amount: value,
							title: eTitle.trim(),
							category: eCategory,
							type: eType === "income" ? "income" : "expense"
						});
						setEditId(null);
					},
					children: "ذخیره"
				})
			] }) : null
		})
	] });
}
var WEEK = [
	"ش",
	"ی",
	"د",
	"س",
	"چ",
	"پ",
	"ج"
];
function paintDay(shift, date) {
	const info = dayInfo(shift, date);
	const t0 = new Date(date);
	t0.setHours(0, 0, 0, 0);
	const start = t0.getTime();
	const end = start + 864e5;
	let best = null;
	for (const item of info.shifts) {
		const ms = Math.min(item.end, end) - Math.max(item.start, start);
		if (!best || ms > best.ms) best = {
			kind: item.kind,
			ms
		};
	}
	if (!best || best.ms < 36e5) return "rest";
	return best.kind;
}
function ShiftPage() {
	const { data, hydrated, now, saveShift } = useLife();
	const [draft, setDraft] = (0, import_react.useState)(data.shift);
	const [y, setY] = (0, import_react.useState)(String(data.shift.jy));
	const [m, setM] = (0, import_react.useState)(String(data.shift.jm));
	const [d, setD] = (0, import_react.useState)(String(data.shift.jd));
	const [browse, setBrowse] = (0, import_react.useState)(null);
	const live = now == null ? null : jparts(new Date(now));
	const view = browse ?? (live ? {
		y: live.jy,
		m: live.jm
	} : null);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		setDraft(data.shift);
		setY(String(data.shift.jy));
		setM(String(data.shift.jm));
		setD(String(data.shift.jd));
	}, [hydrated, data.shift]);
	const period = now == null ? null : currentPeriod(data.shift, now);
	const remaining = period && now != null ? period.end - now : 0;
	const pct = period ? Math.min(100, Math.max(0, (period.total - remaining) / period.total * 100)) : 0;
	const title = !period ? "—" : period.type === "rest" ? "استراحت" : period.kind === "night" ? "شیفت شب" : "شیفت روز";
	const agenda = now == null ? [] : upcoming(data.shift, now);
	const todayKey = now == null ? "" : dayKey$1(new Date(now));
	function renderMonth() {
		if (!view) return null;
		const offset = (jDate(view.y, view.m, 1).getDay() + 1) % 7;
		const cells = WEEK.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "py-1 text-center text-xs text-muted",
			children: name
		}, name));
		for (let i = 0; i < offset; i++) cells.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-14" }, `e-${i}`));
		for (let day = 1; day <= monthLength(view.y, view.m); day++) {
			const date = jDate(view.y, view.m, day);
			const kind = paintDay(data.shift, date);
			cells.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `flex h-14 items-center justify-center rounded-lg border text-xs font-bold ${kind === "night" ? "bg-night text-night-fg" : kind === "day" ? "bg-day text-day-fg" : "bg-rest text-rest-fg"} ${dayKey$1(date) === todayKey ? "ring-2 ring-accent" : ""}`,
				children: faNum(day)
			}, day));
		}
		return cells;
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero mb-3 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: "تقویم خودش جلو می‌رود"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-2xl font-extrabold",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: period ? `تا ${timeFa(period.end)}` : "—"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					dir: "ltr",
					className: "mt-2 text-left text-[22px] font-extrabold tabular-nums",
					children: period ? countdown(remaining) : "--:--:--"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 h-1.5 overflow-hidden rounded-full bg-white/10",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-gradient-to-l from-accent to-accent-2",
						style: { width: `${pct}%` }
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex items-center justify-between",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 px-3 text-sm text-muted",
						onClick: () => view && setBrowse(view.m === 1 ? {
							y: view.y - 1,
							m: 12
						} : {
							y: view.y,
							m: view.m - 1
						}),
						children: "قبل"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "text-sm font-bold",
						onClick: () => setBrowse(null),
						children: view ? `${MONTHS[view.m - 1]} ${faNum(view.y)}` : "—"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "min-h-11 px-3 text-sm text-muted",
						onClick: () => view && setBrowse(view.m === 12 ? {
							y: view.y + 1,
							m: 1
						} : {
							y: view.y,
							m: view.m + 1
						}),
						children: "بعد"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-2 text-xs text-muted",
				children: "امروز حلقهٔ بنفش است. نام ماه را بزن تا به ماه جاری برگردد."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-3 flex gap-3 text-xs text-muted",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "size-3 rounded bg-night" }), " شب"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "size-3 rounded bg-day" }), " روز"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "size-3 rounded bg-rest" }), " استراحت"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-7 gap-1",
				children: renderMonth()
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2 text-sm font-bold",
			children: "نوبت‌های نزدیک"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: agenda.map((item) => {
			const active = now != null && now >= item.start && now < item.end;
			const label = item.type === "rest" ? "استراحت" : item.kind === "night" ? "شیفت شب" : "شیفت روز";
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border py-3 last:border-b-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-semibold",
					children: [label, active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mr-2 text-xs text-accent-2",
						children: "الان"
					}) : null]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: formatRange(item.start, item.end)
				})]
			}, `${item.type}-${item.start}`);
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
			className: "mb-4 rounded-[18px] border border-border bg-surface p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: "cursor-pointer text-sm font-bold",
					children: "تنظیم چرخه، فقط یک بار"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 mb-3 text-xs text-muted",
					children: "این تاریخ نقطهٔ شروع است و هر روز لازم نیست عوضش کنی."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "روزی که این نوبت شروع شده",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JalaliFields, {
						y,
						m,
						d,
						onChange: (next) => {
							setY(next.y);
							setM(next.m);
							setD(next.d);
						}
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-3 flex gap-1 rounded-xl bg-bg p-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `min-h-11 flex-1 rounded-lg text-sm font-bold ${draft.anchorNight ? "bg-accent text-on-accent" : "text-muted"}`,
						onClick: () => setDraft({
							...draft,
							anchorNight: true
						}),
						children: "شب"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: `min-h-11 flex-1 rounded-lg text-sm font-bold ${!draft.anchorNight ? "bg-accent text-on-accent" : "text-muted"}`,
						onClick: () => setDraft({
							...draft,
							anchorNight: false
						}),
						children: "روز"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "ساعت شروع",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: fieldClass,
						dir: "ltr",
						type: "time",
						value: draft.startAt,
						onChange: (e) => setDraft({
							...draft,
							startAt: e.target.value
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-2 gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "ساعت کار",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							type: "number",
							min: 1,
							max: 48,
							value: draft.workH,
							onChange: (e) => setDraft({
								...draft,
								workH: Number(e.target.value)
							})
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "ساعت استراحت",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: fieldClass,
							type: "number",
							min: 1,
							max: 240,
							value: draft.restH,
							onChange: (e) => setDraft({
								...draft,
								restH: Number(e.target.value)
							})
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					className: "w-full",
					onClick: () => {
						if (!validJalali(Number(y), Number(m), Number(d))) {
							toast("تاریخ شروع درست نیست");
							return;
						}
						saveShift({
							...draft,
							jy: Number(y),
							jm: Number(m),
							jd: Number(d)
						});
					},
					children: "ثبت چرخه"
				})
			]
		})
	] });
}
function SpendReasonSheet() {
	const { data, explainId, skipReason, setTxReason } = useLife();
	const tx = data.txs.find((item) => item.id === explainId) ?? null;
	const [reason, setReason] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("other");
	(0, import_react.useEffect)(() => {
		if (!tx) return;
		setReason(tx.reason ?? "");
		setCategory(tx.category || "other");
	}, [tx]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: Boolean(tx),
		title: "این برداشت بابت چیست؟",
		onClose: skipReason,
		children: tx ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-3 text-sm text-muted",
				children: [
					toman(tx.amount),
					" تومان",
					tx.bank ? ` · ${tx.bank}` : ""
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "دلیل",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: reason,
					placeholder: "مثلاً خرید ماهانه",
					onChange: (e) => setReason(e.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
				label: "دسته",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: fieldClass,
					value: category,
					onChange: (e) => setCategory(e.target.value),
					children: CATEGORIES.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: cat.id,
						children: cat.label
					}, cat.id))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-2 pb-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					variant: "ghost",
					onClick: skipReason,
					children: "بعداً"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Btn, {
					onClick: () => {
						if (!reason.trim()) {
							toast("دلیل را بنویس");
							return;
						}
						setTxReason(tx.id, reason.trim(), category);
					},
					children: "ثبت دلیل"
				})]
			})
		] }) : null
	});
}
var NAV = [
	{
		id: "home",
		label: "خانه",
		icon: House
	},
	{
		id: "money",
		label: "پول",
		icon: Wallet
	},
	{
		id: "shift",
		label: "شیفت",
		icon: Clock
	},
	{
		id: "notes",
		label: "پیش‌رو",
		icon: ListTodo
	},
	{
		id: "more",
		label: "بیشتر",
		icon: Ellipsis
	}
];
var ORDER = [
	"home",
	"money",
	"shift",
	"notes",
	"more",
	"listen",
	"installments",
	"purchases",
	"banks",
	"reminders"
];
var NESTED = {
	installments: {
		title: "اقساط",
		back: "more"
	},
	purchases: {
		title: "خریدها",
		back: "more"
	},
	banks: {
		title: "بانک‌ها",
		back: "more"
	},
	listen: {
		title: "دسترسی روت",
		back: "more"
	},
	reminders: {
		title: "یادآورها",
		back: "home"
	}
};
function Shell() {
	const { page, setPage, reminders, hydrated } = useLife();
	const prev = (0, import_react.useRef)(page);
	const dir = (0, import_react.useRef)("fwd");
	if (prev.current !== page) {
		dir.current = ORDER.indexOf(page) >= ORDER.indexOf(prev.current) ? "fwd" : "back";
		prev.current = page;
	}
	const nested = NESTED[page];
	const moreOn = [
		"more",
		"installments",
		"purchases",
		"banks",
		"listen"
	].includes(page);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex h-dvh max-w-lg flex-col bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3 px-4 pt-4 pb-2",
				children: [
					nested ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "بازگشت",
						onClick: () => setPage(nested.back),
						className: "grid size-11 place-items-center rounded-xl border border-border bg-surface",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-5" })
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-lg font-extrabold tracking-tight",
						children: ["زندگی", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent-2",
							children: "‌من"
						})]
					}),
					nested ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-base font-bold",
						children: nested.title
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": "یادآورها",
						onClick: () => setPage("reminders"),
						className: "relative grid size-11 place-items-center rounded-xl border border-border bg-surface",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, { className: "size-5" }), reminders.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute top-2 left-2 size-2 rounded-full bg-warn" }) : null]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "min-h-0 flex-1 overflow-y-auto px-4 pb-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: dir.current === "fwd" ? "page-fwd" : "page-back",
					children: [
						page === "home" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomePage, {}),
						page === "money" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MoneyPage, {}),
						page === "shift" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShiftPage, {}),
						page === "more" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MorePage, {}),
						page === "installments" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstallmentsPage, {}),
						page === "purchases" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PurchasesPage, {}),
						page === "notes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesPage, {}),
						page === "banks" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BanksPage, {}),
						page === "listen" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListenPage, {}),
						page === "reminders" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RemindersPage, {})
					]
				}, page)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "grid grid-cols-5 border-t border-border bg-[#121826]/92 pt-1 backdrop-blur-md pb-safe",
				children: NAV.map((item) => {
					const Icon = item.icon;
					const active = item.id === "more" ? moreOn : page === item.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setPage(item.id),
						className: cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px]", active ? "nav-on text-accent-2" : "text-muted"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "nav-ico size-5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: active ? "font-bold" : "",
								children: item.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "nav-dot" })
						]
					}, item.id);
				})
			}),
			hydrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
				theme: "dark",
				position: "top-center",
				toastOptions: { className: "life-toast" }
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SpendReasonSheet, {})
		]
	});
}
function LifeApp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LifeProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {}) });
}
var SplitComponent = LifeApp;
//#endregion
export { SplitComponent as component };
