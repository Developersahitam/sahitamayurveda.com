"use client";

import { useEffect, useState } from "react";
import { questionBank } from "@/components/DoshaQuizSection";

// Question/option text comes straight from the quiz's own questionBank so it
// stays in sync. Ids that no longer exist fall back to the raw id / letter.
const questionsById = Object.fromEntries(questionBank.map((q) => [q.id, q]));

function Field({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-2 border-b border-charcoal/10 last:border-b-0">
      <span className="font-sans text-sm text-taupe">{label}</span>
      <span className="font-sans text-sm text-deep-brown font-medium text-right">{value}</span>
    </div>
  );
}

function RecordDetails({ record }) {
  const answerEntries = Object.entries(record.rawAnswers || {}).sort((a, b) => {
    // "q1", "q2", ... "q16" — sort numerically, not lexicographically
    // (lexicographic would put "q10" before "q2").
    const numA = parseInt(a[0].replace(/\D/g, ""), 10);
    const numB = parseInt(b[0].replace(/\D/g, ""), 10);
    return numA - numB;
  });

  return (
    <div className="mt-6">
      <p className="font-serif font-bold text-deep-brown text-xl">{record.referenceId}</p>
      {record.createdAt && (
        <p className="font-sans text-xs text-taupe mt-0.5">
          Submitted {new Date(record.createdAt).toLocaleString()}
        </p>
      )}

      <div className="mt-4 bg-beige/60 rounded-brand px-4">
        <Field label="Name" value={record.name || "—"} />
        <Field label="Phone" value={record.phone || "—"} />
        <Field
          label="Prakriti"
          value={`${record.prakriti || "—"}${record.prakritiConfidence ? ` (${record.prakritiConfidence})` : ""}`}
        />
        <Field label="Mental State" value={record.mentalState || "—"} />
        <Field label="Ama Tendency" value={record.amaLevel || "—"} />
        <Field label="Doctor Preference" value={record.preferFemaleDoctor ? "Female Vaidya preferred" : "No preference stated"} />
      </div>

      <p className="font-serif italic text-deep-brown text-base mt-6">Answers</p>
      <ol className="mt-3 space-y-3">
        {answerEntries.map(([qId, optionId]) => {
          const question = questionsById[qId];
          const option = question?.options.find((o) => o.id === optionId);
          return (
            <li
              key={qId}
              className="font-sans text-sm bg-ivory border border-charcoal/10 rounded-[4px] px-3 py-2.5"
            >
              <p className="text-taupe text-xs">
                {qId.toUpperCase()}
                {question?.section ? ` · ${question.section.replace("_", " ")}` : ""}
              </p>
              <p className="text-deep-brown mt-0.5">{question?.text || "(question no longer in quiz)"}</p>
              <p className="text-deep-brown font-medium mt-1">
                {optionId}
                {option ? ` — ${option.text}` : ""}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function PasswordGate({ onAuthenticated }) {
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!password) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/doctor-lookup-auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = await res.json().catch(() => ({}));

      if (res.ok && body.success) {
        onAuthenticated();
      } else {
        setError(body.error || "Incorrect password.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-sm bg-ivory rounded-brand border border-charcoal/10 p-6 sm:p-8">
      <h1 className="font-serif font-bold text-deep-brown text-2xl">Doctor Lookup</h1>
      <p className="font-sans text-sm text-taupe mt-2">
        Enter the shared password to continue.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="lookup-password" className="block font-sans text-charcoal text-xs font-medium mb-1">
            Password
          </label>
          <input
            id="lookup-password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(null);
            }}
            autoFocus
            className="w-full px-3.5 py-2.5 rounded-brand bg-bone border border-charcoal/20 text-charcoal text-sm font-sans focus-ring"
          />
        </div>

        {error && <p role="alert" className="font-sans text-terracotta text-sm">{error}</p>}

        <button
          type="submit"
          disabled={submitting || !password}
          className="btn-manrope uppercase w-full bg-olive text-ivory py-3 px-6 rounded-brand transition-colors hover:bg-olive/90 focus-ring disabled:opacity-60"
        >
          {submitting ? "Checking…" : "Enter"}
        </button>
      </form>
    </div>
  );
}

function LookupTool() {
  const [referenceId, setReferenceId] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [result, setResult] = useState(null); // null | { found: false } | { found: true, record }

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!referenceId.trim()) return;

    setSearching(true);
    setSearchError(null);
    setResult(null);

    try {
      const res = await fetch("/api/lookup-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ referenceId: referenceId.trim() }),
      });
      const body = await res.json().catch(() => ({}));

      if (res.ok && body.success) {
        setResult(body.found ? { found: true, record: body.record } : { found: false });
      } else {
        setSearchError(body.error || "Lookup failed. Please try again.");
      }
    } catch (err) {
      setSearchError("Something went wrong. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="w-full max-w-xl bg-ivory rounded-brand border border-charcoal/10 p-6 sm:p-8">
      <h1 className="font-serif font-bold text-deep-brown text-2xl">Doctor Lookup</h1>
      <p className="font-sans text-sm text-taupe mt-2">
        Look up a Dosha assessment by its reference ID — e.g. SH-2026-09-08-0031.
      </p>

      <form onSubmit={handleSearch} className="mt-6 flex gap-2">
        <input
          type="text"
          value={referenceId}
          onChange={(e) => setReferenceId(e.target.value)}
          placeholder="Enter Reference ID"
          className="flex-1 px-3.5 py-2.5 rounded-brand bg-bone border border-charcoal/20 text-charcoal text-sm font-sans focus-ring"
        />
        <button
          type="submit"
          disabled={searching || !referenceId.trim()}
          className="btn-manrope uppercase bg-olive text-ivory py-2.5 px-6 rounded-brand transition-colors hover:bg-olive/90 focus-ring disabled:opacity-60 whitespace-nowrap"
        >
          {searching ? "…" : "Search"}
        </button>
      </form>

      {searchError && <p role="alert" className="font-sans text-terracotta text-sm mt-4">{searchError}</p>}

      {result && !result.found && (
        <p className="font-sans text-sm text-taupe mt-6 border-l-2 border-terracotta pl-4">
          No record found for this reference ID.
        </p>
      )}

      {result?.found && <RecordDetails record={result.record} />}
    </div>
  );
}

export default function DoctorLookupClient() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/doctor-lookup-auth")
      .then((res) => res.json())
      .then((body) => {
        if (!cancelled) setAuthenticated(Boolean(body.authenticated));
      })
      .catch(() => {
        // Fail closed — stay on the password gate.
      })
      .finally(() => {
        if (!cancelled) setAuthChecked(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!authChecked) {
    return <p className="font-sans text-sm text-taupe">Loading…</p>;
  }

  return authenticated ? (
    <LookupTool />
  ) : (
    <PasswordGate onAuthenticated={() => setAuthenticated(true)} />
  );
}
