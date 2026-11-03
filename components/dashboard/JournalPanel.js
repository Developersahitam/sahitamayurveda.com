"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarClock,
  ChevronLeft,
  ClipboardCopy,
  ExternalLink,
  ImagePlus,
  PenLine,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import Markdown from "@/components/blog/Markdown";
import {
  CATEGORIES,
  DOSHAS,
  categoryLabel,
  estimateReadMinutes,
  parsePastedPost,
  slugify,
  youtubeId,
} from "@/lib/blogFormat";
import { buildPrompt } from "@/lib/blogStyleGuide";
import {
  api,
  Badge,
  Button,
  Card,
  cx,
  formatDate,
  formatDateTime,
  inputCls,
  Label,
  Notice,
  PageHeader,
  SegmentedTabs,
  textareaCls,
} from "@/components/dashboard/ui";
import { DOCTORS } from "@/components/dashboard/AssessmentsPanel";

const REVIEWERS = ["Sahitam physicians", ...DOCTORS];

// Photos already on the website that can be used as covers straight away.
const LIBRARY = [
  "/images/treatments/abhyanga.jpg",
  "/images/treatments/shirodhara.jpg",
  "/images/treatments/head-massage.jpg",
  "/images/treatments/diet-planning.jpg",
  "/images/treatments/gut-reset.png",
  "/images/treatments/body-detox.jpg",
  "/images/treatments/pain-management.jpg",
  "/images/treatments/weight-loss.jpg",
  "/images/weekly-events.jpg",
  "/images/clinic/clinic-interior.jpg",
];

export function postState(p, now = Date.now()) {
  if (p.status !== "published") return "draft";
  return p.publishAt && new Date(p.publishAt).getTime() > now ? "scheduled" : "live";
}

const STATE_LABEL = { draft: "Draft", scheduled: "Scheduled", live: "Live" };

const EMPTY = {
  id: null,
  title: "",
  slug: "",
  category: "",
  excerpt: "",
  body: "",
  doshas: [],
  coverImage: "",
  youtubeUrl: "",
  readMinutes: 0,
  reviewedBy: "Sahitam physicians",
  status: "draft",
  publishAt: null,
};

// datetime-local needs "YYYY-MM-DDTHH:mm" in local time.
function toLocalInput(iso) {
  const d = iso ? new Date(iso) : new Date(Date.now() + 24 * 3600 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// ---------------------------------------------------------------------------
// Write-with-AI helper
// ---------------------------------------------------------------------------

function AiAssist({ guide, onFill, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const [idea, setIdea] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [pasted, setPasted] = useState("");
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState(null);

  const copyPrompt = async () => {
    const text = buildPrompt(guide, {
      idea,
      category: CATEGORIES.find((c) => c.id === category)?.label || "",
      notes,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setResult({ errors: ["Couldn't copy automatically. Open Writing guide and copy it from there."], warnings: [] });
    }
  };

  const fill = () => {
    const parsed = parsePastedPost(pasted);
    setResult(parsed);
    if (parsed.errors.length === 0) onFill(parsed.fields);
  };

  return (
    <Card className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-3 px-4 md:px-5 py-3.5 text-left hover:bg-[#FAF8F4]"
      >
        <span className="flex items-center gap-2.5">
          <Sparkles className="w-4 h-4 text-olive" aria-hidden="true" />
          <span className="font-sans text-sm font-semibold text-[#1C1714]">Write with ChatGPT</span>
          <span className="hidden sm:inline font-sans text-[13px] text-[#8A8178]">— idea in, finished draft out</span>
        </span>
        <span className="text-[13px] text-[#6E655C]">{open ? "Hide" : "Show"}</span>
      </button>

      {open && (
        <div className="px-4 md:px-5 pb-5 border-t border-[#EEE9E0]">
          <ol className="mt-4 flex flex-col gap-5">
            <li>
              <p className="font-sans text-[13px] font-semibold text-[#3D3630]">1. Describe the article</p>
              <div className="mt-2 grid grid-cols-1 sm:grid-cols-[1fr_180px] gap-2">
                <input
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="e.g. Acidity after late dinners — simple fixes"
                  aria-label="Article idea"
                  className={inputCls}
                />
                <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category" className={inputCls}>
                  <option value="">Any category</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="Optional: points you want included (your own advice, a specific recipe, a YouTube link…)"
                aria-label="Doctor's notes"
                className={cx(textareaCls, "mt-2")}
              />
            </li>
            <li>
              <p className="font-sans text-[13px] font-semibold text-[#3D3630]">2. Copy the prompt and paste it into ChatGPT or Gemini</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button variant="primary" icon={ClipboardCopy} onClick={copyPrompt} disabled={!idea.trim()}>
                  {copied ? "Prompt copied" : "Copy prompt"}
                </Button>
                <a
                  href="https://chatgpt.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[#DDD6CA] bg-white text-sm font-medium text-[#1C1714] hover:bg-[#F6F3EE]"
                >
                  Open ChatGPT <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <p className="font-sans text-[12.5px] text-[#8A8178] mt-1.5">
                The prompt includes the Sahitam writing guide, so the reply comes back in the right style and format.
              </p>
            </li>
            <li>
              <p className="font-sans text-[13px] font-semibold text-[#3D3630]">3. Paste ChatGPT&apos;s full reply here</p>
              <textarea
                value={pasted}
                onChange={(e) => setPasted(e.target.value)}
                rows={6}
                placeholder={"---\ntitle: …\ncategory: …\n---\nThe article…"}
                aria-label="Paste the AI reply"
                className={cx(textareaCls, "mt-2 font-mono text-[13px]")}
              />
              <Button className="mt-2" onClick={fill} disabled={pasted.trim().length < 50}>
                Fill the article from this reply
              </Button>
              {result && (
                <div className="mt-3 flex flex-col gap-2">
                  {result.errors.map((e) => (
                    <Notice key={e} tone="error">{e}</Notice>
                  ))}
                  {result.errors.length === 0 && (
                    <Notice tone="info">Filled in below — check it in Preview, then add a cover photo.</Notice>
                  )}
                  {result.warnings.map((w) => (
                    <Notice key={w} tone="warn">{w}</Notice>
                  ))}
                </div>
              )}
            </li>
          </ol>
        </div>
      )}
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Cover image picker
// ---------------------------------------------------------------------------

function CoverPicker({ value, onChange, onError }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);

  const upload = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/dashboard/upload", { method: "POST", body: fd });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.success) throw new Error(body.error || "Upload failed.");
      onChange(body.url);
    } catch (err) {
      onError(err.message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div>
      <div className="aspect-[4/3] rounded-md overflow-hidden bg-[#F1EEE8] border border-[#E6E0D6] flex items-center justify-center">
        {value ? (
          <img src={value} alt="Cover preview" className="w-full h-full object-cover" />
        ) : (
          <span className="text-[13px] text-[#A39A90]">No cover photo</span>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => upload(e.target.files?.[0])}
        />
        <Button size="sm" icon={ImagePlus} onClick={() => fileRef.current?.click()} disabled={uploading}>
          {uploading ? "Uploading…" : "Upload"}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setShowLibrary((v) => !v)}>
          {showLibrary ? "Close library" : "Choose from site photos"}
        </Button>
        {value && (
          <Button size="sm" variant="ghost" onClick={() => onChange("")}>Remove</Button>
        )}
      </div>
      {showLibrary && (
        <div className="mt-2 grid grid-cols-4 gap-1.5">
          {LIBRARY.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                onChange(src);
                setShowLibrary(false);
              }}
              className={cx(
                "aspect-square rounded overflow-hidden border-2",
                value === src ? "border-olive" : "border-transparent hover:border-[#C9C1B5]"
              )}
            >
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Preview — mirrors the public article page
// ---------------------------------------------------------------------------

function ArticlePreview({ form }) {
  const vid = youtubeId(form.youtubeUrl);
  return (
    <Card className="overflow-hidden">
      <div className="bg-bone px-5 md:px-10 py-8 md:py-12">
        <div className="max-w-[680px] mx-auto">
          <p className="font-eyebrow tracking-tracked text-wood">
            {categoryLabel(form.category)} · {form.readMinutes || estimateReadMinutes(form.body)} min read
          </p>
          <h1 className="font-serif font-bold text-deep-brown text-[36px] md:text-[48px] leading-[0.98] tracking-tightest mt-3">
            {form.title || "Untitled article"}
          </h1>
          {form.excerpt && <p className="font-body text-taupe text-lg leading-relaxed mt-5">{form.excerpt}</p>}
          {form.reviewedBy && (
            <p className="font-body text-sm text-taupe mt-5 pt-4 border-t border-wood/15">
              Reviewed by <span className="text-deep-brown font-medium">{form.reviewedBy}</span>
            </p>
          )}
          {form.coverImage && (
            <img src={form.coverImage} alt="" className="w-full aspect-[16/9] object-cover rounded-[2px] mt-7" />
          )}
          <div className="mt-6">
            <Markdown body={form.body || "_Nothing written yet._"} />
          </div>
          {vid && (
            <div className="mt-10 relative w-full aspect-video rounded overflow-hidden bg-deep-brown">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${vid}`}
                title="Video preview"
                className="absolute inset-0 w-full h-full"
                allowFullScreen
              />
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}

// ---------------------------------------------------------------------------
// Editor
// ---------------------------------------------------------------------------

function PostEditor({ initial, guide, onClose, onSaved, onDeleted, onUnauthorized }) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [view, setView] = useState("edit");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.id));
  const [scheduleAt, setScheduleAt] = useState(toLocalInput(initial?.publishAt));
  const [reviewed, setReviewed] = useState(initial?.status === "published");
  const [busy, setBusy] = useState(null);
  const [message, setMessage] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const set = (k, v) => {
    setForm((f) => {
      const next = { ...f, [k]: v };
      if (k === "title" && !slugTouched) next.slug = slugify(v);
      if (k === "body") next.readMinutes = estimateReadMinutes(v);
      return next;
    });
    setMessage(null);
  };

  const fillFromAi = (fields) => {
    setForm((f) => ({
      ...f,
      ...Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined && v !== "")),
      slug: slugTouched ? f.slug : slugify(fields.title || f.title),
      doshas: fields.doshas?.length ? fields.doshas : f.doshas,
    }));
    setView("preview");
  };

  const state = postState(form);

  const save = async (mode) => {
    // mode: "draft" | "publish" | "schedule" | "unpublish"
    if ((mode === "publish" || mode === "schedule") && !reviewed) {
      setMessage({ tone: "error", text: "Tick the review box before publishing." });
      return;
    }
    const payload = { ...form };
    if (mode === "draft" || mode === "unpublish") {
      payload.status = "draft";
      payload.publishAt = null;
    } else if (mode === "publish") {
      payload.status = "published";
      payload.publishAt = state === "live" && form.publishAt ? form.publishAt : new Date().toISOString();
    } else if (mode === "schedule") {
      const d = new Date(scheduleAt);
      if (isNaN(d.getTime()) || d.getTime() < Date.now()) {
        setMessage({ tone: "error", text: "Choose a date and time in the future." });
        return;
      }
      payload.status = "published";
      payload.publishAt = d.toISOString();
    }

    setBusy(mode);
    setMessage(null);
    try {
      const body = await api("/api/dashboard/posts", { action: "save", id: form.id, post: payload });
      setForm((f) => ({ ...f, ...body.post }));
      setSlugTouched(true);
      const s = postState(body.post);
      setMessage({
        tone: "info",
        text:
          s === "live"
            ? "Published — the article is live on the blog."
            : s === "scheduled"
            ? `Scheduled for ${formatDateTime(body.post.publishAt)}.`
            : "Draft saved. It isn't visible on the website.",
      });
      onSaved(body.post);
    } catch (err) {
      if (err.unauthorized) onUnauthorized();
      else setMessage({ tone: "error", text: err.message });
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    if (!form.id) return onClose();
    setBusy("delete");
    try {
      await api("/api/dashboard/posts", { action: "delete", id: form.id });
      onDeleted(form.id);
    } catch (err) {
      if (err.unauthorized) onUnauthorized();
      else setMessage({ tone: "error", text: err.message });
      setBusy(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <button type="button" onClick={onClose} className="inline-flex items-center gap-1 text-sm text-[#4A423B] hover:text-[#1C1714]">
          <ChevronLeft className="w-4 h-4" aria-hidden="true" /> All articles
        </button>
        <div className="flex items-center gap-2">
          <Badge tone={state}>{STATE_LABEL[state]}</Badge>
          {state === "live" && (
            <a
              href={`/blog/${form.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] text-olive hover:underline"
            >
              View on site <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 items-start">
        {/* Main column */}
        <div className="flex flex-col gap-5 min-w-0">
          <AiAssist guide={guide} onFill={fillFromAi} defaultOpen={!form.id && !form.body} />

          <div className="flex items-center justify-between">
            <SegmentedTabs
              value={view}
              onChange={setView}
              options={[
                { value: "edit", label: "Write" },
                { value: "preview", label: "Preview" },
              ]}
            />
            <span className="text-[12px] text-[#8A8178]">{form.readMinutes || 0} min read</span>
          </div>

          {view === "edit" ? (
            <Card className="p-4 md:p-5 flex flex-col gap-4">
              <div>
                <Label htmlFor="pe-title">Title</Label>
                <input
                  id="pe-title"
                  value={form.title}
                  onChange={(e) => set("title", e.target.value)}
                  placeholder="A clear, problem-first title"
                  className={cx(inputCls, "h-11 text-base md:text-[15px] font-medium")}
                />
              </div>
              <div>
                <Label htmlFor="pe-excerpt" hint="shown on the blog list">Summary</Label>
                <textarea
                  id="pe-excerpt"
                  rows={2}
                  value={form.excerpt}
                  onChange={(e) => set("excerpt", e.target.value)}
                  className={textareaCls}
                />
              </div>
              <div>
                <Label htmlFor="pe-body" hint="## for headings, - for bullet points, **bold**">Article</Label>
                <textarea
                  id="pe-body"
                  rows={18}
                  value={form.body}
                  onChange={(e) => set("body", e.target.value)}
                  className={cx(textareaCls, "font-mono text-[13.5px] leading-[1.65]")}
                />
              </div>
            </Card>
          ) : (
            <ArticlePreview form={form} />
          )}
        </div>

        {/* Side column */}
        <div className="flex flex-col gap-5">
          <Card className="p-4 md:p-5">
            <h3 className="font-sans text-sm font-semibold text-[#1C1714]">Publish</h3>
            <p className="font-sans text-[13px] text-[#6E655C] mt-1">
              {state === "live"
                ? `Live since ${formatDate(form.publishAt)}.`
                : state === "scheduled"
                ? `Goes live ${formatDateTime(form.publishAt)}.`
                : "Drafts are only visible here."}
            </p>

            <label className="mt-4 flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={reviewed}
                onChange={(e) => setReviewed(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-olive"
              />
              <span className="font-sans text-[13px] text-[#3D3630] leading-snug">
                A doctor has reviewed this article for medical accuracy.
              </span>
            </label>

            <div className="mt-4 flex flex-col gap-2">
              <Button variant="primary" onClick={() => save("publish")} disabled={Boolean(busy)}>
                {busy === "publish" ? "Publishing…" : state === "live" ? "Update live article" : "Publish now"}
              </Button>
              <div className="flex gap-2">
                <input
                  type="datetime-local"
                  value={scheduleAt}
                  onChange={(e) => setScheduleAt(e.target.value)}
                  aria-label="Schedule date and time"
                  className={cx(inputCls, "flex-1 min-w-0")}
                />
                <Button icon={CalendarClock} onClick={() => save("schedule")} disabled={Boolean(busy)}>
                  {busy === "schedule" ? "…" : "Schedule"}
                </Button>
              </div>
              <Button onClick={() => save(state === "draft" ? "draft" : "unpublish")} disabled={Boolean(busy)}>
                {busy === "draft" || busy === "unpublish"
                  ? "Saving…"
                  : state === "draft"
                  ? "Save draft"
                  : "Move back to draft"}
              </Button>
            </div>

            {message && <Notice tone={message.tone} className="mt-3">{message.text}</Notice>}
          </Card>

          <Card className="p-4 md:p-5 flex flex-col gap-4">
            <h3 className="font-sans text-sm font-semibold text-[#1C1714]">Details</h3>
            <div>
              <Label htmlFor="pe-cat">Category</Label>
              <select id="pe-cat" value={form.category} onChange={(e) => set("category", e.target.value)} className={inputCls}>
                <option value="">Choose…</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
            <fieldset>
              <legend className="font-sans text-[13px] font-medium text-[#3D3630] mb-1.5">
                Helpful for body type <span className="font-normal text-[#8A8178]">— used to suggest posts after the quiz</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {DOSHAS.map((d) => {
                  const on = form.doshas.includes(d.id);
                  return (
                    <button
                      key={d.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() =>
                        set("doshas", on ? form.doshas.filter((x) => x !== d.id) : [...form.doshas, d.id])
                      }
                      className={cx(
                        "h-8 px-3 rounded-md border text-[13px] font-medium",
                        on ? "bg-olive border-olive text-white" : "bg-white border-[#DDD6CA] text-[#4A423B] hover:bg-[#F6F3EE]"
                      )}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div>
              <Label htmlFor="pe-rev">Reviewed by</Label>
              <select id="pe-rev" value={form.reviewedBy} onChange={(e) => set("reviewedBy", e.target.value)} className={inputCls}>
                {REVIEWERS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>Cover photo</Label>
              <CoverPicker
                value={form.coverImage}
                onChange={(v) => set("coverImage", v)}
                onError={(text) => setMessage({ tone: "error", text })}
              />
            </div>
            <div>
              <Label htmlFor="pe-yt" hint="optional">YouTube video</Label>
              <input
                id="pe-yt"
                value={form.youtubeUrl}
                onChange={(e) => set("youtubeUrl", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=…"
                className={inputCls}
              />
              {form.youtubeUrl && !youtubeId(form.youtubeUrl) && (
                <p className="text-[12px] text-[#A13A1C] mt-1">Not a YouTube link — it won&apos;t be shown.</p>
              )}
            </div>
            <div>
              <Label htmlFor="pe-slug" hint="web address">Link</Label>
              <div className="flex items-center rounded-md border border-[#DDD6CA] bg-[#FAF8F4] overflow-hidden">
                <span className="pl-3 text-[13px] text-[#8A8178] whitespace-nowrap">/blog/</span>
                <input
                  id="pe-slug"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", slugify(e.target.value));
                  }}
                  className="flex-1 min-w-0 h-10 px-1 bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>
          </Card>

          <Card className="p-4 md:p-5">
            {confirmDelete ? (
              <div className="flex flex-col gap-2">
                <p className="font-sans text-[13px] text-[#3D3630]">Delete this article permanently?</p>
                <div className="flex gap-2">
                  <Button variant="danger" onClick={remove} disabled={busy === "delete"}>
                    {busy === "delete" ? "Deleting…" : "Yes, delete"}
                  </Button>
                  <Button variant="ghost" onClick={() => setConfirmDelete(false)}>Cancel</Button>
                </div>
              </div>
            ) : (
              <Button variant="danger" size="sm" icon={Trash2} onClick={() => setConfirmDelete(true)}>
                Delete article
              </Button>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Panel (list + editor)
// ---------------------------------------------------------------------------

export default function JournalPanel({ onUnauthorized }) {
  const [posts, setPosts] = useState(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [guide, setGuide] = useState("");
  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    try {
      const [p, g] = await Promise.all([api("/api/dashboard/posts"), api("/api/dashboard/settings")]);
      setPosts(p.posts);
      setPreviewMode(p.previewMode);
      setGuide(g.text);
    } catch (err) {
      if (err.unauthorized) onUnauthorized();
      else setError(err.message);
    }
  }, [onUnauthorized]);

  useEffect(() => {
    load();
  }, [load]);

  const counts = useMemo(() => {
    const c = { all: 0, draft: 0, scheduled: 0, live: 0 };
    (posts || []).forEach((p) => {
      c.all++;
      c[postState(p)]++;
    });
    return c;
  }, [posts]);

  const visible = (posts || []).filter((p) => filter === "all" || postState(p) === filter);

  const onSaved = (saved) =>
    setPosts((list) => {
      const rest = (list || []).filter((p) => p.id !== saved.id);
      return [saved, ...rest];
    });

  if (editing) {
    return (
      <PostEditor
        key={editing.id || "new"}
        initial={editing}
        guide={guide}
        onClose={() => setEditing(null)}
        onSaved={onSaved}
        onDeleted={(id) => {
          setPosts((list) => list.filter((p) => p.id !== id));
          setEditing(null);
        }}
        onUnauthorized={onUnauthorized}
      />
    );
  }

  return (
    <div>
      <PageHeader
        title="Blog"
        description="Write, schedule and publish articles for the Sahitam Journal. Every article goes live only after a doctor approves it."
        actions={
          <Button variant="primary" icon={Plus} onClick={() => setEditing({ ...EMPTY })}>
            New article
          </Button>
        }
      />

      {previewMode && (
        <Notice tone="warn" className="mb-4">
          Preview mode: Firebase isn&apos;t connected on this computer, so changes here are temporary and the
          sample articles are shown.
        </Notice>
      )}
      {error && <Notice tone="error" className="mb-4">{error}</Notice>}

      <div className="mb-4">
        <SegmentedTabs
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All", count: counts.all },
            { value: "draft", label: "Drafts", count: counts.draft },
            { value: "scheduled", label: "Scheduled", count: counts.scheduled },
            { value: "live", label: "Live", count: counts.live },
          ]}
        />
      </div>

      <Card className="overflow-hidden">
        {!posts && <p className="px-4 py-10 text-center text-sm text-[#8A8178]">Loading…</p>}
        {posts && visible.length === 0 && (
          <div className="px-4 py-12 text-center flex flex-col items-center gap-3">
            <PenLine className="w-7 h-7 text-[#C9C1B5]" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-sm text-[#6E655C]">No articles here yet.</p>
            <Button size="sm" icon={Plus} onClick={() => setEditing({ ...EMPTY })}>Write the first one</Button>
          </div>
        )}
        {visible.map((p) => {
          const s = postState(p);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setEditing(p)}
              className="w-full text-left flex items-center gap-3 md:gap-4 px-3 md:px-4 py-3 border-b border-[#EEE9E0] last:border-b-0 hover:bg-[#FAF8F4] focus:outline-none focus-visible:bg-[#F6F3EE]"
            >
              <div className="w-14 h-14 md:w-16 md:h-12 rounded overflow-hidden bg-[#F1EEE8] shrink-0">
                {p.coverImage && <img src={p.coverImage} alt="" className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-sans text-sm font-medium text-[#1C1714] line-clamp-2 md:truncate">{p.title || "Untitled"}</p>
                <p className="font-sans text-[12.5px] text-[#8A8178] mt-0.5 truncate">
                  {categoryLabel(p.category)} ·{" "}
                  {s === "scheduled"
                    ? `Goes live ${formatDateTime(p.publishAt)}`
                    : s === "live"
                    ? `Published ${formatDate(p.publishAt)}`
                    : `Edited ${formatDate(p.updatedAt)}`}
                </p>
              </div>
              <Badge tone={s}>{STATE_LABEL[s]}</Badge>
            </button>
          );
        })}
      </Card>
    </div>
  );
}
