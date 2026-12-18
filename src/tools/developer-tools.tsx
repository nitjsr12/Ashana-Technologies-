"use client";

import { useState } from "react";
import { ToolShell, toolFieldClass, toolLabelClass } from "@/components/tools/tool-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { minifyCss } from "@/lib/tools/minify-css";

export function JsonFormatterValidatorTool() {
  const [input, setInput] = useState('{\n  "hello": "world"\n}');
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function format(pretty: boolean) {
    setError(null);
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, pretty ? 2 : 0));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Invalid JSON");
      setOutput("");
    }
  }

  return (
    <ToolShell
      instructions="Paste JSON, then validate, format with indentation, or minify to one line."
      output={output}
      error={error}
      onReset={() => {
        setInput("");
        setOutput("");
        setError(null);
      }}
    >
      <label className="block">
        <span className={toolLabelClass()}>JSON input</span>
        <textarea className={cn(toolFieldClass(), "min-h-40 font-mono")} value={input} onChange={(e) => setInput(e.target.value)} />
      </label>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={buttonVariants()} onClick={() => format(true)}>Format</button>
        <button type="button" className={buttonVariants({ variant: "outline" })} onClick={() => format(false)}>Minify</button>
        <button type="button" className={buttonVariants({ variant: "secondary" })} onClick={() => format(true)}>Validate</button>
      </div>
    </ToolShell>
  );
}

export function HtmlFormatterTool() {
  const [input, setInput] = useState("<section><h1>Title</h1><p>Text</p></section>");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function formatHtml() {
    setLoading(true);
    setError(null);
    try {
      const { html } = await import("js-beautify");
      setOutput(html(input, { indent_size: 2, wrap_line_length: 0 }));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not format HTML");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ToolShell
      instructions="HTML is formatted as text only—never executed in this page."
      output={output}
      error={error}
      onReset={() => {
        setInput("");
        setOutput("");
        setError(null);
      }}
    >
      <textarea className={cn(toolFieldClass(), "min-h-40 font-mono")} value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} disabled={loading} onClick={formatHtml}>
        {loading ? "Formatting…" : "Format HTML"}
      </button>
    </ToolShell>
  );
}

export function CssMinifierTool() {
  const [input, setInput] = useState("body {\n  margin: 0;\n}");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function minify() {
    setError(null);
    const result = minifyCss(input);
    if (result.error) {
      setError(result.error);
      setOutput("");
      return;
    }
    setOutput(result.css);
  }

  return (
    <ToolShell
      instructions="Minifies in the browser with string/comment awareness. Review output before shipping."
      output={output}
      error={error}
      onReset={() => {
        setInput("");
        setOutput("");
        setError(null);
      }}
    >
      <textarea className={cn(toolFieldClass(), "min-h-40 font-mono")} value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={minify}>Minify CSS</button>
    </ToolShell>
  );
}

export function JavascriptMinifierTool() {
  const [input, setInput] = useState("function greet(name) {\n  return 'Hello ' + name;\n}");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function minify() {
    setError(null);
    try {
      const { minify: terserMinify } = await import("terser");
      const result = await terserMinify(input, { compress: true, mangle: true });
      if (!result.code) {
        setError("Minify produced no output.");
        return;
      }
      setOutput(result.code);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Minify failed");
    }
  }

  return (
    <ToolShell
      instructions="Minifies with Terser (parser-based). Does not run your code."
      output={output}
      error={error}
      onReset={() => {
        setInput("");
        setOutput("");
        setError(null);
      }}
    >
      <textarea className={cn(toolFieldClass(), "min-h-40 font-mono")} value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={minify}>Minify JavaScript</button>
    </ToolShell>
  );
}

export function Base64EncoderDecoderTool() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function run() {
    setError(null);
    try {
      if (mode === "encode") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      }
    } catch {
      setError(mode === "decode" ? "Invalid Base64 string." : "Could not encode text.");
      setOutput("");
    }
  }

  return (
    <ToolShell instructions="UTF-8 safe encode/decode using browser APIs." output={output} error={error} onReset={() => { setInput(""); setOutput(""); setError(null); }}>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm"><input type="radio" checked={mode === "encode"} onChange={() => setMode("encode")} /> Encode</label>
        <label className="flex items-center gap-2 text-sm"><input type="radio" checked={mode === "decode"} onChange={() => setMode("decode")} /> Decode</label>
      </div>
      <textarea className={cn(toolFieldClass(), "mt-4 min-h-28 font-mono")} value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={run}>Run</button>
    </ToolShell>
  );
}

export function UrlEncoderDecoderTool() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);

  function run() {
    setError(null);
    try {
      setOutput(mode === "encode" ? encodeURIComponent(input) : decodeURIComponent(input));
    } catch {
      setError("Malformed URL encoding.");
      setOutput("");
    }
  }

  return (
    <ToolShell instructions="Uses encodeURIComponent / decodeURIComponent." output={output} error={error} onReset={() => { setInput(""); setOutput(""); setError(null); }}>
      <div className="flex gap-4">
        <label className="flex items-center gap-2 text-sm"><input type="radio" checked={mode === "encode"} onChange={() => setMode("encode")} /> Encode</label>
        <label className="flex items-center gap-2 text-sm"><input type="radio" checked={mode === "decode"} onChange={() => setMode("decode")} /> Decode</label>
      </div>
      <textarea className={cn(toolFieldClass(), "mt-4 min-h-28 font-mono")} value={input} onChange={(e) => setInput(e.target.value)} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={run}>Run</button>
    </ToolShell>
  );
}