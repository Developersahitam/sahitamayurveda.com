"use client";

import { useEffect, useState } from "react";
import { ClipboardCopy, RotateCcw, Save } from "lucide-react";
import { DEFAULT_STYLE_GUIDE } from "@/lib/blogStyleGuide";
import { api, Badge, Button, Card, Notice, PageHeader, textareaCls } from "@/components/dashboard/ui";

/**
 * The blog writing guide — the instructions every AI tool follows so posts
 * keep one voice, one structure and the same safety rules. Editable here so
 * the clinic can adjust it without a developer.
 */
export default function GuidePanel({ onUnauthorized }) {
  const [text, setText] = useState("");
  const [saved, setSaved] = useState("");
  const [isDefault, setIsDefault] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api("/api/dashboard/settings")
      .then((g) => {
        setText(g.text);
        setSaved(g.text);
        setIsDefault(g.isDefault);
      })
      .catch((err) => (err.unauthorized ? onUnauthorized() : setMessage({ tone: "error", text: err.message })));
  }, [onUnauthorized]);

  const save = async (value) => {
    setBusy(true);
    setMessage(null);
    try {
      const g = await api("/api/dashboard/settings", { text: value });
      setText(g.text);
      setSaved(g.text);
      setIsDefault(g.isDefault);
      setMessage({ tone: "info", text: value ? "Writing guide saved." : "Reset to the original guide." });
    } catch (err) {
      if (err.unauthorized) onUnauthorized();
      else setMessage({ tone: "error", text: err.message });
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage({ tone: "info", text: "Guide copied." });
    } catch {
      setMessage({ tone: "error", text: "Couldn't copy automatically." });
    }
  };

  const dirty = text !== saved;

  return (
    <div>
      <PageHeader
        title="Writing guide"
        description="These instructions are added to every “Copy prompt” in the blog editor, so any AI tool writes in the Sahitam voice and format. Change them here — no developer needed."
        actions={
          <>
            <Button icon={ClipboardCopy} onClick={copy}>Copy</Button>
            <Button icon={RotateCcw} onClick={() => save("")} disabled={busy || isDefault}>Reset</Button>
            <Button variant="primary" icon={Save} onClick={() => save(text)} disabled={busy || !dirty}>
              {busy ? "Saving…" : "Save"}
            </Button>
          </>
        }
      />

      {message && <Notice tone={message.tone} className="mb-4">{message.text}</Notice>}

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5 items-start">
        <Card className="p-3 md:p-4">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#8A8178]">Guide</span>
            <Badge tone={isDefault ? "neutral" : "live"}>{isDefault ? "Original" : "Customised"}</Badge>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={28}
            aria-label="Writing guide"
            className={`${textareaCls} font-mono text-[13px] leading-[1.6]`}
          />
        </Card>

        <Card className="p-4 md:p-5">
          <h3 className="font-sans text-sm font-semibold text-[#1C1714]">Editing tips</h3>
          <ul className="mt-3 flex flex-col gap-2.5 font-sans text-[13px] text-[#4A423B] leading-relaxed list-disc pl-4">
            <li>Change the voice, length or structure freely.</li>
            <li>Keep the <b>SAFETY RULES</b> section — it protects patients and the clinic.</li>
            <li>
              Keep the <b>OUTPUT FORMAT</b> block exactly as it is. The editor reads the title, category
              and other details from it.
            </li>
            <li>“Reset” brings back the original guide at any time.</li>
          </ul>
          {text.trim() === DEFAULT_STYLE_GUIDE.trim() ? null : (
            <p className="mt-4 text-[12.5px] text-[#8A8178]">You have changes from the original guide.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
