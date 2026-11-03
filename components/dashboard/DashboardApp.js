"use client";

import { useCallback, useEffect, useState } from "react";
import { BookOpenText, ClipboardList, LogOut, NotebookPen, ExternalLink } from "lucide-react";
import AssessmentsPanel from "@/components/dashboard/AssessmentsPanel";
import JournalPanel from "@/components/dashboard/JournalPanel";
import GuidePanel from "@/components/dashboard/GuidePanel";
import { Button, cx, inputCls, Label, Notice } from "@/components/dashboard/ui";

/**
 * Sahitam doctor dashboard (/dashboard). Combines:
 *  - Patients    — online Dosha assessments + walk-in registration (reception)
 *  - Blog        — write / schedule / publish Sahitam Journal articles
 *  - Writing guide — the AI writing instructions behind "Copy prompt"
 *
 * Layout: sidebar on desktop, bottom tab bar on phones. Signed in with the
 * shared DOCTOR_LOOKUP_PASSWORD session (see lib/doctorLookupAuth.js).
 */
const TABS = [
  { id: "assessments", label: "Patients", short: "Patients", icon: ClipboardList },
  { id: "blog", label: "Blog", short: "Blog", icon: BookOpenText },
  { id: "guide", label: "Writing guide", short: "Guide", icon: NotebookPen },
];

function Brand({ compact = false }) {
  return (
    <div className="leading-none">
      <p className={cx("font-serif font-bold text-[#1C1714] tracking-tightest", compact ? "text-xl" : "text-[26px]")}>
        SaHitam
      </p>
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#8A8178] mt-1">
        Clinic dashboard
      </p>
    </div>
  );
}

function SignIn({ onSignedIn }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!password) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/doctor-lookup-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.success) onSignedIn();
      else setError(body.error || "Incorrect password.");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F3EE] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-[380px]">
        <div className="mb-6 flex justify-center">
          <Brand />
        </div>
        <form onSubmit={submit} className="bg-white border border-[#E6E0D6] rounded-lg p-6 shadow-[0_1px_2px_rgba(28,23,20,0.04)]">
          <h1 className="font-sans font-semibold text-lg text-[#1C1714]">Sign in</h1>
          <p className="font-sans text-sm text-[#6E655C] mt-1">For Sahitam doctors and staff.</p>
          <div className="mt-5">
            <Label htmlFor="dash-pw">Password</Label>
            <input
              id="dash-pw"
              type="password"
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(null);
              }}
              className={inputCls}
            />
          </div>
          {error && <Notice tone="error" className="mt-3">{error}</Notice>}
          <Button type="submit" variant="primary" className="w-full mt-5" disabled={busy || !password}>
            {busy ? "Checking…" : "Sign in"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function DashboardApp() {
  const [auth, setAuth] = useState("checking"); // checking | in | out
  const [tab, setTab] = useState("assessments");

  useEffect(() => {
    const fromHash = window.location.hash.replace("#", "");
    if (TABS.some((t) => t.id === fromHash)) setTab(fromHash);
    fetch("/api/doctor-lookup-auth")
      .then((r) => r.json())
      .then((b) => setAuth(b.authenticated ? "in" : "out"))
      .catch(() => setAuth("out"));
  }, []);

  const go = (id) => {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: 0 });
  };

  const signOut = async () => {
    await fetch("/api/doctor-lookup-auth", { method: "DELETE" }).catch(() => {});
    setAuth("out");
  };

  const onUnauthorized = useCallback(() => setAuth("out"), []);

  if (auth === "checking") {
    return <div className="min-h-screen bg-[#F6F3EE]" aria-busy="true" />;
  }
  if (auth === "out") return <SignIn onSignedIn={() => setAuth("in")} />;

  const Panel = tab === "blog" ? JournalPanel : tab === "guide" ? GuidePanel : AssessmentsPanel;

  return (
    <div className="min-h-screen bg-[#F6F3EE] text-[#1C1714] font-sans print:bg-white">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 w-[232px] bg-white border-r border-[#E6E0D6] flex-col print:hidden">
        <div className="px-6 pt-7 pb-6">
          <Brand />
        </div>
        <nav aria-label="Dashboard" className="px-3 flex flex-col gap-0.5">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => go(t.id)}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "flex items-center gap-3 h-10 px-3 rounded-md text-sm font-medium transition-colors",
                  active ? "bg-[#EEF2EC] text-olive" : "text-[#4A423B] hover:bg-[#F6F3EE] hover:text-[#1C1714]"
                )}
              >
                <Icon className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </nav>
        <div className="mt-auto px-3 pb-5 flex flex-col gap-0.5">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 h-10 px-3 rounded-md text-sm text-[#6E655C] hover:bg-[#F6F3EE]"
          >
            <ExternalLink className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
            View website
          </a>
          <button
            type="button"
            onClick={signOut}
            className="flex items-center gap-3 h-10 px-3 rounded-md text-sm text-[#6E655C] hover:bg-[#F6F3EE]"
          >
            <LogOut className="w-[18px] h-[18px]" strokeWidth={1.8} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E6E0D6] px-4 h-14 flex items-center justify-between print:hidden">
        <Brand compact />
        <button type="button" onClick={signOut} className="inline-flex items-center gap-1.5 text-[13px] text-[#6E655C] h-9 px-2">
          <LogOut className="w-4 h-4" aria-hidden="true" /> Sign out
        </button>
      </header>

      <main className="md:pl-[232px] print:pl-0">
        <div className="max-w-[1180px] mx-auto px-4 md:px-8 pt-5 md:pt-9 pb-28 md:pb-12 print:p-0">
          <Panel onUnauthorized={onUnauthorized} />
        </div>
      </main>

      {/* Mobile bottom tabs */}
      <nav
        aria-label="Dashboard"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E6E0D6] grid grid-cols-3 pb-[env(safe-area-inset-bottom)] print:hidden"
      >
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => go(t.id)}
              aria-current={active ? "page" : undefined}
              className={cx(
                "h-16 flex flex-col items-center justify-center gap-1 text-[11.5px] font-medium",
                active ? "text-olive" : "text-[#8A8178]"
              )}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2 : 1.7} aria-hidden="true" />
              {t.short}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
