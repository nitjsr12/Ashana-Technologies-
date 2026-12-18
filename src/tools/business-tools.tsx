"use client";

import { useMemo, useState } from "react";
import { ToolShell, toolFieldClass, toolLabelClass } from "@/components/tools/tool-shell";
import { cn } from "@/lib/utils";

const GST_RATES = [0, 5, 12, 18, 28];

export function GstCalculatorTool() {
  const [amount, setAmount] = useState("1000");
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");
  const [interstate, setInterstate] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const output = useMemo(() => {
    const base = Number.parseFloat(amount);
    if (!Number.isFinite(base) || base < 0) return "";
    const r = rate / 100;
    let taxable: number;
    let gst: number;
    let total: number;
    if (mode === "exclusive") {
      taxable = base;
      gst = taxable * r;
      total = taxable + gst;
    } else {
      total = base;
      taxable = total / (1 + r);
      gst = total - taxable;
    }
    const half = gst / 2;
    let split = "";
    if (interstate) {
      split = `IGST (${rate}%): ${formatMoney(gst)}`;
    } else {
      split = `CGST (${rate / 2}%): ${formatMoney(half)}\nSGST (${rate / 2}%): ${formatMoney(half)}`;
    }
    return `Taxable value: ${formatMoney(taxable)}\nGST amount: ${formatMoney(gst)}\n${split}\nTotal: ${formatMoney(total)}\n\nNot tax advice—confirm with your accountant.`;
  }, [amount, rate, mode, interstate]);

  return (
    <ToolShell
      instructions="India GST helper for common rates. Choose inclusive or exclusive base amount."
      output={output || undefined}
      error={amount && !output ? "Enter a valid amount." : error}
      onReset={() => {
        setAmount("1000");
        setRate(18);
        setMode("exclusive");
        setInterstate(false);
        setError(null);
      }}
    >
      <GstFields
        amount={amount}
        setAmount={setAmount}
        rate={rate}
        setRate={setRate}
        mode={mode}
        setMode={setMode}
        interstate={interstate}
        setInterstate={setInterstate}
      />
    </ToolShell>
  );
}

function GstFields(props: {
  amount: string;
  setAmount: (v: string) => void;
  rate: number;
  setRate: (v: number) => void;
  mode: "exclusive" | "inclusive";
  setMode: (v: "exclusive" | "inclusive") => void;
  interstate: boolean;
  setInterstate: (v: boolean) => void;
}) {
  const { amount, setAmount, rate, setRate, mode, setMode, interstate, setInterstate } = props;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className={toolLabelClass()}>Amount</span>
        <input className={toolFieldClass()} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <label className="block">
        <span className={toolLabelClass()}>GST rate (%)</span>
        <select className={toolFieldClass()} value={rate} onChange={(e) => setRate(Number(e.target.value))}>
          {GST_RATES.map((r) => (
            <option key={r} value={r}>{r}%</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className={toolLabelClass()}>Calculation</span>
        <select className={toolFieldClass()} value={mode} onChange={(e) => setMode(e.target.value as "exclusive" | "inclusive")}>
          <option value="exclusive">Tax exclusive (add GST)</option>
          <option value="inclusive">Tax inclusive (extract GST)</option>
        </select>
      </label>
      <label className="flex items-end gap-2 pb-2 text-sm text-muted-foreground">
        <input type="checkbox" checked={interstate} onChange={(e) => setInterstate(e.target.checked)} />
        Interstate (IGST)
      </label>
    </div>
  );
}

export function ProfitMarginCalculatorTool() {
  const [cost, setCost] = useState("500");
  const [price, setPrice] = useState("800");
  const output = useMemo(() => {
    const c = Number.parseFloat(cost);
    const p = Number.parseFloat(price);
    if (!Number.isFinite(c) || !Number.isFinite(p) || p <= 0) return "";
    const margin = p - c;
    const pct = (margin / p) * 100;
    return `Revenue: ${formatMoney(p)}\nCost: ${formatMoney(c)}\nProfit: ${formatMoney(margin)}\nGross margin: ${pct.toFixed(2)}%`;
  }, [cost, price]);

  return (
    <ToolShell instructions="Gross margin % = (price − cost) ÷ price." output={output || undefined} onReset={() => { setCost(""); setPrice(""); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumField label="Cost" value={cost} onChange={setCost} />
        <NumField label="Selling price" value={price} onChange={setPrice} />
      </div>
    </ToolShell>
  );
}

export function RoiCalculatorTool() {
  const [invested, setInvested] = useState("10000");
  const [returned, setReturned] = useState("12500");
  const output = useMemo(() => {
    const inv = Number.parseFloat(invested);
    const ret = Number.parseFloat(returned);
    if (!Number.isFinite(inv) || inv === 0 || !Number.isFinite(ret)) return "";
    const gain = ret - inv;
    const roi = (gain / inv) * 100;
    return `Investment: ${formatMoney(inv)}\nReturn: ${formatMoney(ret)}\nNet gain: ${formatMoney(gain)}\nROI: ${roi.toFixed(2)}%\n\nPast performance does not guarantee future results.`;
  }, [invested, returned]);

  return (
    <ToolShell instructions="Simple ROI from amount invested and amount returned." output={output || undefined} onReset={() => { setInvested(""); setReturned(""); }}>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumField label="Amount invested" value={invested} onChange={setInvested} />
        <NumField label="Amount returned" value={returned} onChange={setReturned} />
      </div>
    </ToolShell>
  );
}

export function PercentageCalculatorTool() {
  const [mode, setMode] = useState<"of" | "increase" | "decrease">("of");
  const [a, setA] = useState("20");
  const [b, setB] = useState("200");
  const output = useMemo(() => {
    const x = Number.parseFloat(a);
    const y = Number.parseFloat(b);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return "";
    if (mode === "of") return `${x}% of ${y} = ${formatMoney((x / 100) * y)}`;
    if (mode === "increase") return `${y} + ${x}% = ${formatMoney(y * (1 + x / 100))}`;
    return `${y} − ${x}% = ${formatMoney(y * (1 - x / 100))}`;
  }, [mode, a, b]);

  return (
    <ToolShell instructions="Pick a mode: percent of a value, increase by %, or decrease by %." output={output || undefined} onReset={() => { setA(""); setB(""); }}>
      <select className={cn(toolFieldClass(), "mb-4")} value={mode} onChange={(e) => setMode(e.target.value as typeof mode)}>
        <option value="of">X% of Y</option>
        <option value="increase">Increase Y by X%</option>
        <option value="decrease">Decrease Y by X%</option>
      </select>
      <div className="grid gap-4 sm:grid-cols-2">
        <NumField label="Percent (X)" value={a} onChange={setA} />
        <NumField label="Value (Y)" value={b} onChange={setB} />
      </div>
    </ToolShell>
  );
}

function NumField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="block">
      <span className={toolLabelClass()}>{label}</span>
      <input className={toolFieldClass()} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function formatMoney(n: number) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
}