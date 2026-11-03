"use client";

/**
 * Small UI kit for the internal doctor dashboard — a calm, neutral admin look
 * (white surfaces, hairline borders, DM Sans) with the brand olive as the only
 * accent. Kept separate from the public site's editorial styles on purpose.
 */

export const cx = (...c) => c.filter(Boolean).join(" ");

export async function api(path, payload, { method } = {}) {
  const opts = payload === undefined
    ? { method: method || "GET" }
    : {
        method: method || "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      };
  const res = await fetch(path, opts);
  const body = await res.json().catch(() => ({}));
  if (res.status === 401) {
    const err = new Error(body.error || "Please sign in again.");
    err.unauthorized = true;
    throw err;
  }
  if (!res.ok || body.success === false) throw new Error(body.error || "Something went wrong. Please try again.");
  return body;
}

export function formatDateTime(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

export function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

const BTN = {
  primary: "bg-olive text-white hover:bg-[#2b3f2a] border border-olive",
  secondary: "bg-white text-[#1C1714] border border-[#DDD6CA] hover:bg-[#F6F3EE]",
  ghost: "bg-transparent text-[#4A423B] border border-transparent hover:bg-[#EFEAE1]",
  danger: "bg-white text-[#A13A1C] border border-[#E9C9BD] hover:bg-[#FBF1ED]",
};

export function Button({ variant = "secondary", size = "md", className = "", icon: Icon, children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-olive/40 focus-visible:ring-offset-1",
        size === "sm" ? "h-8 px-3 text-[13px]" : "h-10 px-4 text-sm",
        BTN[variant],
        className
      )}
    >
      {Icon && <Icon className={size === "sm" ? "w-3.5 h-3.5" : "w-4 h-4"} strokeWidth={1.8} aria-hidden="true" />}
      {children}
    </button>
  );
}

export function Card({ className = "", children }) {
  return (
    <div className={cx("bg-white border border-[#E6E0D6] rounded-lg", className)}>{children}</div>
  );
}

export function PageHeader({ title, description, actions }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5 md:mb-7 print:hidden">
      <div>
        <h1 className="font-sans font-semibold text-[22px] md:text-2xl text-[#1C1714] tracking-[-0.01em]">{title}</h1>
        {description && <p className="font-sans text-sm text-[#6E655C] mt-1 max-w-[62ch]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

const BADGE = {
  live: "bg-[#E8F0E6] text-[#2F5A2C] border-[#CFE0CB]",
  scheduled: "bg-[#FBF1DE] text-[#8A5A12] border-[#F0DDB5]",
  draft: "bg-[#F1EEE8] text-[#5E564E] border-[#E2DCD1]",
  warn: "bg-[#FBEDE8] text-[#A13A1C] border-[#F1D2C6]",
  neutral: "bg-[#F1EEE8] text-[#5E564E] border-[#E2DCD1]",
};

export function Badge({ tone = "neutral", children }) {
  return (
    <span className={cx("inline-flex items-center h-6 px-2 rounded-md border text-[12px] font-sans font-medium whitespace-nowrap", BADGE[tone])}>
      {children}
    </span>
  );
}

export const inputCls =
  "w-full h-10 px-3 rounded-md bg-white border border-[#DDD6CA] text-[15px] md:text-sm text-[#1C1714] font-sans placeholder:text-[#A39A90] focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/15";
export const textareaCls =
  "w-full px-3 py-2.5 rounded-md bg-white border border-[#DDD6CA] text-[15px] md:text-sm text-[#1C1714] font-sans leading-relaxed placeholder:text-[#A39A90] focus:outline-none focus:border-olive focus:ring-2 focus:ring-olive/15";

export function Label({ htmlFor, children, hint }) {
  return (
    <label htmlFor={htmlFor} className="block font-sans text-[13px] font-medium text-[#3D3630] mb-1.5">
      {children}
      {hint && <span className="font-normal text-[#8A8178]"> — {hint}</span>}
    </label>
  );
}

export function Notice({ tone = "info", children, className = "" }) {
  const tones = {
    info: "bg-[#F3F6F1] border-[#D9E3D5] text-[#2F4A2D]",
    warn: "bg-[#FDF6E7] border-[#F0DFB8] text-[#7A5312]",
    error: "bg-[#FBEDE8] border-[#F1D2C6] text-[#8E321A]",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cx("border rounded-md px-3.5 py-2.5 text-sm font-sans", tones[tone], className)}>
      {children}
    </div>
  );
}

export function SegmentedTabs({ value, onChange, options }) {
  return (
    <div className="inline-flex p-1 bg-[#EFEAE1] rounded-lg overflow-x-auto max-w-full [scrollbar-width:none]">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cx(
            "h-8 px-3 rounded-md text-[13px] font-sans font-medium whitespace-nowrap transition-colors",
            value === o.value ? "bg-white text-[#1C1714] shadow-sm" : "text-[#6E655C] hover:text-[#1C1714]"
          )}
        >
          {o.label}
          {typeof o.count === "number" && <span className="ml-1.5 text-[#A39A90]">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}
