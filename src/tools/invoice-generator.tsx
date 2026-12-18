"use client";

import { useMemo, useRef } from "react";
import { useState } from "react";
import { toolFieldClass, toolLabelClass } from "@/components/tools/tool-shell";
import { buttonVariants } from "@/components/ui/button";

type LineItem = { id: string; description: string; qty: string; rate: string };

function newLine(): LineItem {
  return { id: crypto.randomUUID(), description: "", qty: "1", rate: "0" };
}

export function InvoiceGeneratorTool() {
  const [business, setBusiness] = useState("Ashana Technologies");
  const [client, setClient] = useState("Client name");
  const [invoiceNo, setInvoiceNo] = useState("INV-001");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [taxRate, setTaxRate] = useState("18");
  const [lines, setLines] = useState<LineItem[]>([newLine(), newLine()]);
  const printRef = useRef<HTMLDivElement>(null);

  const totals = useMemo(() => {
    let subtotal = 0;
    for (const line of lines) {
      const q = Number.parseFloat(line.qty) || 0;
      const r = Number.parseFloat(line.rate) || 0;
      subtotal += q * r;
    }
    const tax = subtotal * ((Number.parseFloat(taxRate) || 0) / 100);
    return { subtotal, tax, total: subtotal + tax };
  }, [lines, taxRate]);

  function updateLine(id: string, patch: Partial<LineItem>) {
    setLines((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  }

  function printInvoice() {
    window.print();
  }

  async function downloadPdf() {
    const el = printRef.current;
    if (!el) return;
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const text = [
      `Invoice ${invoiceNo}`,
      `Date: ${date}`,
      `From: ${business}`,
      `Bill to: ${client}`,
      "",
      ...lines.map((l) => {
        const q = Number.parseFloat(l.qty) || 0;
        const r = Number.parseFloat(l.rate) || 0;
        return `${l.description || "Item"} — ${q} × ${r} = ${(q * r).toFixed(2)}`;
      }),
      "",
      `Subtotal: ${totals.subtotal.toFixed(2)}`,
      `Tax (${taxRate}%): ${totals.tax.toFixed(2)}`,
      `Total: ${totals.total.toFixed(2)}`,
    ];
    let y = 48;
    doc.setFontSize(11);
    for (const line of text) {
      doc.text(line, 48, y);
      y += 18;
    }
    doc.save(`${invoiceNo.replace(/\s+/g, "-")}.pdf`);
  }

  return (
    <div className="space-y-6">
      <p className="text-sm leading-7 text-muted-foreground">
        Edit invoice fields and line items. Use Print for a browser print layout or Download PDF for a simple export.
        All data stays in your browser.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 no-print">
        <Field label="Your business" value={business} onChange={setBusiness} />
        <Field label="Client" value={client} onChange={setClient} />
        <Field label="Invoice number" value={invoiceNo} onChange={setInvoiceNo} />
        <Field label="Date" value={date} onChange={setDate} type="date" />
        <Field label="Tax rate (%)" value={taxRate} onChange={setTaxRate} />
      </div>
      <div className="no-print space-y-3">
        <h3 className={toolLabelClass()}>Line items</h3>
        {lines.map((line) => (
          <div key={line.id} className="grid gap-2 sm:grid-cols-[1fr_5rem_5rem_auto]">
            <input className={toolFieldClass()} placeholder="Description" value={line.description} onChange={(e) => updateLine(line.id, { description: e.target.value })} />
            <input className={toolFieldClass()} placeholder="Qty" inputMode="decimal" value={line.qty} onChange={(e) => updateLine(line.id, { qty: e.target.value })} />
            <input className={toolFieldClass()} placeholder="Rate" inputMode="decimal" value={line.rate} onChange={(e) => updateLine(line.id, { rate: e.target.value })} />
            <button type="button" className={buttonVariants({ variant: "ghost", size: "sm" })} onClick={() => setLines((prev) => prev.filter((l) => l.id !== line.id))}>Remove</button>
          </div>
        ))}
        <button type="button" className={buttonVariants({ variant: "outline", size: "sm" })} onClick={() => setLines((p) => [...p, newLine()])}>Add line</button>
      </div>
      <div className="flex flex-wrap gap-2 no-print">
        <button type="button" className={buttonVariants()} onClick={printInvoice}>Print</button>
        <button type="button" className={buttonVariants({ variant: "outline" })} onClick={downloadPdf}>Download PDF</button>
        <button type="button" className={buttonVariants({ variant: "ghost" })} onClick={() => { setLines([newLine()]); setTaxRate("18"); }}>Reset</button>
      </div>
      <div ref={printRef} className="invoice-print rounded-xl border border-border bg-white p-8 text-black print:border-0">
        <div className="flex justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">{business}</h2>
            <p className="text-sm text-gray-600">Invoice {invoiceNo}</p>
          </div>
          <div className="text-right text-sm text-gray-600">
            <p>Date: {date}</p>
          </div>
        </div>
        <p className="mt-6 text-sm"><strong>Bill to:</strong> {client}</p>
        <table className="mt-6 w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-gray-300 text-left">
              <th className="py-2">Description</th>
              <th className="py-2 w-16">Qty</th>
              <th className="py-2 w-24">Rate</th>
              <th className="py-2 w-24 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((line) => {
              const q = Number.parseFloat(line.qty) || 0;
              const r = Number.parseFloat(line.rate) || 0;
              const amount = q * r;
              return (
                <tr key={line.id} className="border-b border-gray-200">
                  <td className="py-2">{line.description || "—"}</td>
                  <td className="py-2">{q}</td>
                  <td className="py-2">{r.toFixed(2)}</td>
                  <td className="py-2 text-right">{amount.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <InvoiceTotals subtotal={totals.subtotal} tax={totals.tax} total={totals.total} taxRate={taxRate} />
      </div>
    </div>
  );
}

function InvoiceTotals({
  subtotal,
  tax,
  total,
  taxRate,
}: {
  subtotal: number;
  tax: number;
  total: number;
  taxRate: string;
}) {
  return (
    <div className="mt-6 ml-auto max-w-xs space-y-1 text-sm">
      <div className="flex justify-between"><span>Subtotal</span><span>{subtotal.toFixed(2)}</span></div>
      <div className="flex justify-between"><span>Tax ({taxRate}%)</span><span>{tax.toFixed(2)}</span></div>
      <div className="flex justify-between border-t border-gray-300 pt-2 font-semibold"><span>Total</span><span>{total.toFixed(2)}</span></div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className={toolLabelClass()}>{label}</span>
      <input type={type} className={toolFieldClass()} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}