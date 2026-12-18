"use client";

import { useRef, useState } from "react";
import { ToolShell, toolFieldClass, toolLabelClass } from "@/components/tools/tool-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CAPTION_TEMPLATES: Record<string, string[]> = {
  professional: [
    "Here's what we're building—and why it matters for {topic}.",
    "A quick look at {topic} and how we're approaching it differently.",
    "{topic}: lessons from the last sprint (no fluff).",
  ],
  friendly: [
    "Real talk about {topic} ☕ Save this if you're figuring it out too.",
    "We tried something new with {topic}—here's how it went.",
    "Your reminder that {topic} doesn't have to be complicated.",
  ],
  bold: [
    "{topic}. Full stop. Let's build.",
    "Stop scrolling—{topic} is worth your attention today.",
    "We don't do average. Especially not for {topic}.",
  ],
};

const HASHTAG_SUFFIXES = ["tips", "growth", "daily", "community", "studio", "2026", "learn", "build"];

const NAME_PREFIX = ["Ashana", "Nova", "Pixel", "Craft", "Axis", "Pulse", "Vertex", "Clear"];
const NAME_SUFFIX = ["Labs", "Studio", "Tech", "Digital", "Works", "Systems", "HQ", "Co"];

export function InstagramCaptionGeneratorTool() {
  const [topic, setTopic] = useState("web design");
  const [tone, setTone] = useState<keyof typeof CAPTION_TEMPLATES>("professional");
  const [output, setOutput] = useState("");

  function generate() {
    const t = topic.trim() || "your project";
    const templates = CAPTION_TEMPLATES[tone];
    const seed = hashCode(t + tone) % templates.length;
    const body = templates[seed].replace(/\{topic\}/g, t);
    setOutput(`${body}\n\n—\nTemplate-based caption (no external AI API). Edit before posting.`);
  }

  return (
    <ToolShell
      instructions="Captions are built from local templates keyed by tone and topic—not from a remote AI service."
      output={output}
      onReset={() => { setTopic(""); setOutput(""); }}
    >
      <Field label="Topic or product" value={topic} onChange={setTopic} />
      <label className="mt-4 block">
        <span className={toolLabelClass()}>Tone</span>
        <select className={toolFieldClass()} value={tone} onChange={(e) => setTone(e.target.value as keyof typeof CAPTION_TEMPLATES)}>
          {Object.keys(CAPTION_TEMPLATES).map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
      </label>
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={generate}>Generate caption</button>
    </ToolShell>
  );
}

export function InstagramHashtagGeneratorTool() {
  const [keywords, setKeywords] = useState("website, seo, india");
  const [output, setOutput] = useState("");

  function generate() {
    const words = keywords.split(/[,;\n]+/).map((w) => w.trim().toLowerCase().replace(/\s+/g, "")).filter(Boolean);
    if (!words.length) {
      setOutput("");
      return;
    }
    const tags = new Set<string>();
    for (const w of words) {
      tags.add(`#${w}`);
      for (const s of HASHTAG_SUFFIXES.slice(0, 3)) tags.add(`#${w}${s}`);
    }
    for (const w of words) tags.add(`#${w}marketing`);
    setOutput([...tags].slice(0, 25).join(" "));
  }

  return (
    <ToolShell instructions="Comma-separated keywords. Review relevance and Instagram hashtag limits before posting." output={output} onReset={() => { setKeywords(""); setOutput(""); }}>
      <textarea className={cn(toolFieldClass(), "min-h-24")} value={keywords} onChange={(e) => setKeywords(e.target.value)} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={generate}>Generate hashtags</button>
    </ToolShell>
  );
}

export function BusinessNameGeneratorTool() {
  const [industry, setIndustry] = useState("technology");
  const [keyword, setKeyword] = useState("growth");
  const [output, setOutput] = useState("");

  function generate() {
    const seed = hashCode(industry + keyword);
    const names: string[] = [];
    for (let i = 0; i < 12; i++) {
      const p = NAME_PREFIX[(seed + i) % NAME_PREFIX.length];
      const s = NAME_SUFFIX[(seed + i * 3) % NAME_SUFFIX.length];
      const mid = keyword.trim() ? capitalize(keyword.trim()) : capitalize(industry.trim());
      names.push(`${p} ${mid} ${s}`);
    }
    setOutput(names.join("\n") + "\n\nCheck trademarks and domain availability before use.");
  }

  return (
    <ToolShell instructions="Deterministic combinations for brainstorming—not trademark or domain checks." output={output} onReset={() => { setIndustry(""); setKeyword(""); setOutput(""); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Industry" value={industry} onChange={setIndustry} />
        <Field label="Keyword" value={keyword} onChange={setKeyword} />
      </div>
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={generate}>Generate names</button>
    </ToolShell>
  );
}

export function QrCodeGeneratorTool() {
  const [text, setText] = useState("https://ashana.example");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setError(null);
    if (!text.trim()) {
      setError("Enter text or a URL.");
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const QRCode = await import("qrcode");
      await QRCode.toCanvas(canvas, text.trim(), { width: 280, margin: 2, color: { dark: "#A3FF12", light: "#080B10" } });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not generate QR code");
    }
  }

  function download() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "qr-code.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <ToolShell
      instructions="Generates a QR code locally. Download as PNG when rendered."
      error={error}
      onReset={() => { setText(""); setError(null); }}
      extraActions={
        <button type="button" onClick={download} className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
          Download PNG
        </button>
      }
    >
      <Field label="URL or text" value={text} onChange={setText} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={generate}>Generate QR</button>
      <canvas ref={canvasRef} className="mt-6 rounded-lg border border-border bg-card" />
    </ToolShell>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className={toolLabelClass()}>{label}</span>
      <input className={toolFieldClass()} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function hashCode(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}