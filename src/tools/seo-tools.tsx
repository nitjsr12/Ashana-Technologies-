"use client";

import { useMemo, useState } from "react";
import {
  ToolShell,
  toolFieldClass,
  toolLabelClass,
} from "@/components/tools/tool-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MetaTagGeneratorTool() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState("");

  const output = useMemo(() => {
    if (!title && !description) return "";
    const lines = [
      title ? `<title>${escapeHtml(title)}</title>` : "",
      description
        ? `<meta name="description" content="${escapeAttr(description)}" />`
        : "",
      keywords ? `<meta name="keywords" content="${escapeAttr(keywords)}" />` : "",
      url ? `<link rel="canonical" href="${escapeAttr(url)}" />` : "",
      title ? `<meta property="og:title" content="${escapeAttr(title)}" />` : "",
      description
        ? `<meta property="og:description" content="${escapeAttr(description)}" />`
        : "",
      url ? `<meta property="og:url" content="${escapeAttr(url)}" />` : "",
      image ? `<meta property="og:image" content="${escapeAttr(image)}" />` : "",
      `<meta name="twitter:card" content="summary_large_image" />`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [title, description, keywords, url, image]);

  return (
    <ToolShell
      instructions="Fill in page details to generate meta and Open Graph tags. Paste into your site's <head>."
      output={output}
      onReset={() => {
        setTitle("");
        setDescription("");
        setKeywords("");
        setUrl("");
        setImage("");
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Page title" value={title} onChange={setTitle} />
        <Field label="Canonical URL" value={url} onChange={setUrl} />
        <div className="sm:col-span-2">
          <Field label="Meta description" value={description} onChange={setDescription} textarea />
        </div>
        <Field label="Keywords (comma-separated)" value={keywords} onChange={setKeywords} />
        <Field label="OG image URL" value={image} onChange={setImage} />
      </div>
    </ToolShell>
  );
}

export function SeoAuditChecklistTool() {
  const [siteType, setSiteType] = useState("business");
  const [hasBlog, setHasBlog] = useState(false);
  const [multilingual, setMultilingual] = useState(false);

  const output = useMemo(() => {
    const items = [
      "[ ] Title tags unique per page (50–60 characters target)",
      "[ ] Meta descriptions unique (140–160 characters target)",
      "[ ] Single H1 per page aligned with intent",
      "[ ] Logical heading hierarchy (H2/H3)",
      "[ ] Canonical URLs on indexable pages",
      "[ ] robots.txt reachable and intentional",
      "[ ] XML sitemap linked in robots.txt",
      "[ ] HTTPS across site",
      "[ ] Mobile-friendly layout and tap targets",
      "[ ] Core Web Vitals check (lab + field when available)",
      "[ ] Images have descriptive alt text",
      "[ ] Internal links to key templates",
      "[ ] Structured data where appropriate (validate in Rich Results)",
      "[ ] Open Graph / Twitter cards on share pages",
      "[ ] 404 page helpful, returns correct status",
      "[ ] Redirects documented for URL changes",
    ];
    if (siteType === "ecommerce") {
      items.push(
        "[ ] Product schema on PDPs",
        "[ ] Faceted navigation crawl strategy (canonical/noindex rules)",
        "[ ] Out-of-stock handling",
      );
    }
    if (siteType === "local") {
      items.push(
        "[ ] Google Business Profile matches NAP",
        "[ ] Local landing pages if multi-city",
      );
    }
    if (hasBlog) {
      items.push("[ ] Article schema on posts", "[ ] Author/publisher metadata");
    }
    if (multilingual) {
      items.push("[ ] hreflang implementation reviewed");
    }
  items.push(
      "",
      "Limitation: This checklist is generated in your browser. It cannot crawl your server, inspect backlinks, or pull Search Console data.",
    );
    return items.join("\n");
  }, [siteType, hasBlog, multilingual]);

  return (
    <ToolShell
      instructions="Select site traits to tailor an on-page/technical checklist for manual review—not an automated crawl."
      output={output}
      onReset={() => {
        setSiteType("business");
        setHasBlog(false);
        setMultilingual(false);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={toolLabelClass()}>Site type</span>
          <select
            className={toolFieldClass()}
            value={siteType}
            onChange={(e) => setSiteType(e.target.value)}
          >
            <option value="business">Business / services</option>
            <option value="ecommerce">E-commerce</option>
            <option value="local">Local business</option>
            <option value="publisher">Publisher / media</option>
          </select>
        </label>
        <div className="flex flex-col justify-end gap-2">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" checked={hasBlog} onChange={(e) => setHasBlog(e.target.checked)} />
            Includes blog
          </label>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input type="checkbox" checked={multilingual} onChange={(e) => setMultilingual(e.target.checked)} />
            Multilingual
          </label>
        </div>
      </div>
    </ToolShell>
  );
}

export function RobotsTxtGeneratorTool() {
  const [userAgent, setUserAgent] = useState("*");
  const [disallow, setDisallow] = useState("/admin\n/private");
  const [allow, setAllow] = useState("");
  const [sitemap, setSitemap] = useState("https://example.com/sitemap.xml");

  const output = useMemo(() => {
    const lines = [`User-agent: ${userAgent || "*"}`];
    for (const path of allow.split("\n").map((l) => l.trim()).filter(Boolean)) {
      lines.push(`Allow: ${path}`);
    }
    for (const path of disallow.split("\n").map((l) => l.trim()).filter(Boolean)) {
      lines.push(`Disallow: ${path}`);
    }
    if (sitemap.trim()) lines.push("", `Sitemap: ${sitemap.trim()}`);
    return lines.join("\n");
  }, [userAgent, disallow, allow, sitemap]);

  return (
    <ToolShell
      instructions="One path per line for Allow/Disallow. Review before uploading to production."
      output={output}
      onReset={() => {
        setUserAgent("*");
        setDisallow("/admin");
        setAllow("");
        setSitemap("");
      }}
    >
      <p className="text-sm text-muted-foreground">
        Cannot verify how bots will interpret rules on your live host—test after deploy.
      </p>
      <div className="grid gap-4">
        <Field label="User-agent" value={userAgent} onChange={setUserAgent} />
        <Field label="Allow paths" value={allow} onChange={setAllow} textarea />
        <Field label="Disallow paths" value={disallow} onChange={setDisallow} textarea />
        <Field label="Sitemap URL" value={sitemap} onChange={setSitemap} />
      </div>
    </ToolShell>
  );
}

export function XmlSitemapGeneratorTool() {
  const [urls, setUrls] = useState("https://example.com/\nhttps://example.com/about");
  const [defaultPriority, setDefaultPriority] = useState("0.8");
  const [changefreq, setChangefreq] = useState("weekly");

  const output = useMemo(() => {
    const list = urls.split("\n").map((u) => u.trim()).filter(Boolean);
    if (list.length === 0) return "";
    const body = list
      .map(
        (loc) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${defaultPriority}</priority>
  </url>`,
      )
      .join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
  }, [urls, defaultPriority, changefreq]);

  return (
    <ToolShell
      instructions="One URL per line. For large sites, generate sitemaps from your CMS or build pipeline."
      output={output}
      onReset={() => setUrls("")}
    >
      <Field label="URLs" value={urls} onChange={setUrls} textarea />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Default priority" value={defaultPriority} onChange={setDefaultPriority} />
        <label className="block">
          <span className={toolLabelClass()}>changefreq</span>
          <select className={toolFieldClass()} value={changefreq} onChange={(e) => setChangefreq(e.target.value)}>
            {["always", "hourly", "daily", "weekly", "monthly", "yearly", "never"].map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
    </ToolShell>
  );
}

export function KeywordDensityCheckerTool() {
  const [text, setText] = useState("");
  const [focus, setFocus] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState<string | null>(null);

  function analyze() {
    setError(null);
    if (!text.trim()) {
      setError("Paste some text to analyze.");
      setResult("");
      return;
    }
    const words = text.toLowerCase().match(/[a-z0-9']+/g) ?? [];
    const total = words.length;
    if (total === 0) {
      setError("No words detected.");
      return;
    }
    const freq = new Map<string, number>();
    for (const w of words) freq.set(w, (freq.get(w) ?? 0) + 1);
    const top = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
    let out = `Total words: ${total}\n\nTop terms:\n`;
    for (const [word, count] of top) {
      out += `${word}: ${count} (${((count / total) * 100).toFixed(2)}%)\n`;
    }
    const focusWord = focus.trim().toLowerCase();
    if (focusWord) {
      const count = freq.get(focusWord) ?? 0;
      out += `\nFocus "${focusWord}": ${count} (${((count / total) * 100).toFixed(2)}%)`;
    }
    setResult(out);
  }

  return (
    <ToolShell
      instructions="Density is a writing diagnostic only—not a ranking formula."
      output={result}
      error={error}
      onReset={() => {
        setText("");
        setFocus("");
        setResult("");
        setError(null);
      }}
    >
      <Field label="Text" value={text} onChange={setText} textarea />
      <Field label="Focus keyword (optional)" value={focus} onChange={setFocus} />
      <button type="button" className={cn(buttonVariants(), "mt-4")} onClick={analyze}>
        Analyze
      </button>
    </ToolShell>
  );
}

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className={toolLabelClass()}>{label}</span>
      {textarea ? (
        <textarea
          className={cn(toolFieldClass(), "min-h-28")}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input className={toolFieldClass()} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function escapeAttr(s: string) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}
function escapeHtml(s: string) {
  return escapeAttr(s);
}
function escapeXml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}