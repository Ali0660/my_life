import { useRef } from "react";
import { Bell, ChevronRight, Clock, Ellipsis, Home, ListTodo, Wallet } from "lucide-react";
import { Toaster } from "sonner";
import { cn } from "@/lib/cn";
import { BanksPage, InstallmentsPage, ListenPage, MorePage, NotesPage, PurchasesPage, RemindersPage } from "./extra-pages";
import { HomePage } from "./home-page";
import { LifeProvider, useLife, type PageName } from "./life-context";
import { MoneyPage } from "./money-page";
import { ShiftPage } from "./shift-page";
import { SpendReasonSheet } from "./sms-page";

const NAV: { id: PageName; label: string; icon: typeof Home }[] = [
  { id: "home", label: "خانه", icon: Home },
  { id: "money", label: "پول", icon: Wallet },
  { id: "shift", label: "شیفت", icon: Clock },
  { id: "notes", label: "پیش‌رو", icon: ListTodo },
  { id: "more", label: "بیشتر", icon: Ellipsis },
];

const ORDER: PageName[] = ["home", "money", "shift", "notes", "more", "listen", "installments", "purchases", "banks", "reminders"];
const NESTED: Partial<Record<PageName, { title: string; back: PageName }>> = {
  installments: { title: "اقساط", back: "more" },
  purchases: { title: "خریدها", back: "more" },
  banks: { title: "بانک‌ها", back: "more" },
  listen: { title: "دسترسی روت", back: "more" },
  reminders: { title: "یادآورها", back: "home" },
};

function Shell() {
  const { page, setPage, reminders, hydrated } = useLife();
  const prev = useRef(page);
  const dir = useRef<"fwd" | "back">("fwd");
  if (prev.current !== page) {
    dir.current = ORDER.indexOf(page) >= ORDER.indexOf(prev.current) ? "fwd" : "back";
    prev.current = page;
  }
  const nested = NESTED[page];
  const moreOn = ["more", "installments", "purchases", "banks", "listen"].includes(page);
  return (
    <div className="mx-auto flex h-dvh max-w-lg flex-col bg-bg text-fg">
      <header className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
        {nested ? (
          <button type="button" aria-label="بازگشت" onClick={() => setPage(nested.back)} className="grid size-11 place-items-center rounded-xl border border-border bg-surface">
            <ChevronRight className="size-5" />
          </button>
        ) : (
          <p className="text-lg font-extrabold tracking-tight">زندگی<span className="text-accent-2">‌من</span></p>
        )}
        {nested ? <h1 className="text-base font-bold">{nested.title}</h1> : <span />}
        <button type="button" aria-label="یادآورها" onClick={() => setPage("reminders")} className="relative grid size-11 place-items-center rounded-xl border border-border bg-surface">
          <Bell className="size-5" />
          {reminders.length > 0 ? <span className="absolute top-2 left-2 size-2 rounded-full bg-warn" /> : null}
        </button>
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
        <div key={page} className={dir.current === "fwd" ? "page-fwd" : "page-back"}>
          {page === "home" && <HomePage />}
          {page === "money" && <MoneyPage />}
          {page === "shift" && <ShiftPage />}
          {page === "more" && <MorePage />}
          {page === "installments" && <InstallmentsPage />}
          {page === "purchases" && <PurchasesPage />}
          {page === "notes" && <NotesPage />}
          {page === "banks" && <BanksPage />}
          {page === "listen" && <ListenPage />}
          {page === "reminders" && <RemindersPage />}
        </div>
      </main>
      <nav className="grid grid-cols-5 border-t border-border bg-[#121826]/92 pt-1 backdrop-blur-md pb-safe">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = item.id === "more" ? moreOn : page === item.id;
          return (
            <button key={item.id} type="button" onClick={() => setPage(item.id)} className={cn("flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px]", active ? "nav-on text-accent-2" : "text-muted")}>
              <Icon className="nav-ico size-5" />
              <span className={active ? "font-bold" : ""}>{item.label}</span>
              <i className="nav-dot" />
            </button>
          );
        })}
      </nav>
      {hydrated ? <Toaster theme="dark" position="top-center" toastOptions={{ className: "life-toast" }} /> : null}
      <SpendReasonSheet />
    </div>
  );
}

export function LifeApp() {
  return (
    <LifeProvider>
      <Shell />
    </LifeProvider>
  );
}
