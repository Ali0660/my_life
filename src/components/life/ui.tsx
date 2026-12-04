import type { ButtonHTMLAttributes, ReactNode } from "react";
import { X } from "lucide-react";
import { MONTHS } from "@/lib/jalali";
import { cn } from "@/lib/cn";

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" | "danger" };

export function Btn({ variant = "primary", className, type = "button", ...props }: BtnProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition-transform duration-150 active:scale-[0.98] disabled:opacity-40",
        variant === "primary" && "btn-primary text-on-accent",
        variant === "ghost" && "border border-border bg-surface-2 text-fg",
        variant === "danger" && "border border-border bg-surface-2 text-danger",
        className,
      )}
      {...props}
    />
  );
}

export const fieldClass =
  "h-11 w-full rounded-xl border border-border bg-bg px-3 text-base text-fg outline-none placeholder:text-muted";

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="mb-3 block">
      <span className="mb-1.5 block text-sm text-muted">{label}</span>
      {children}
    </label>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("mb-3 rounded-card border border-border bg-surface p-4", className)}>{children}</section>;
}

export function Sheet({ open, title, onClose, children }: { open: boolean; title: string; onClose: () => void; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-overlay" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="sheet-panel w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface px-4 pt-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold">{title}</h2>
          <button type="button" aria-label="بستن" onClick={onClose} className="grid size-11 place-items-center rounded-xl bg-bg">
            <X className="size-5" />
          </button>
        </div>
        <div className="pb-safe">{children}</div>
      </div>
    </div>
  );
}

export function Seg({ value, options, onChange }: { value: string; options: { id: string; label: string }[]; onChange: (id: string) => void }) {
  return (
    <div className="mb-3 flex gap-1 rounded-xl bg-bg p-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          className={cn("min-h-11 flex-1 rounded-lg text-sm font-bold", value === o.id ? "bg-accent text-on-accent" : "text-muted")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function JalaliFields({ y, m, d, onChange }: { y: string; m: string; d: string; onChange: (next: { y: string; m: string; d: string }) => void }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <input className={fieldClass} inputMode="numeric" value={y} placeholder="سال" onChange={(e) => onChange({ y: e.target.value, m, d })} />
      <select className={fieldClass} value={m} onChange={(e) => onChange({ y, m: e.target.value, d })}>
        {MONTHS.map((name, i) => (
          <option key={name} value={i + 1}>
            {name}
          </option>
        ))}
      </select>
      <input className={fieldClass} inputMode="numeric" value={d} placeholder="روز" onChange={(e) => onChange({ y, m, d: e.target.value })} />
    </div>
  );
}

export function Row({
  icon,
  title,
  sub,
  end,
  onClick,
  className,
}: {
  icon: ReactNode;
  title: string;
  sub: string;
  end?: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  const inner = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-bg text-muted">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold">{title}</span>
        {sub ? <span className="mt-0.5 block truncate text-xs text-muted">{sub}</span> : null}
      </span>
      {end ? <span className="shrink-0 text-sm font-semibold tabular-nums">{end}</span> : null}
    </>
  );
  if (!onClick) return <div className={cn("row-in flex w-full items-center gap-3 border-b border-border py-3 last:border-b-0", className)}>{inner}</div>;
  return (
    <button type="button" onClick={onClick} className={cn("row-in flex w-full items-center gap-3 border-b border-border py-3 text-start last:border-b-0", className)}>
      {inner}
    </button>
  );
}

export function Empty({ title, body }: { title: string; body: string }) {
  return (
    <div className="py-6 text-center">
      <p className="text-sm font-bold">{title}</p>
      <p className="mx-auto mt-1 max-w-xs text-sm text-muted">{body}</p>
    </div>
  );
}
