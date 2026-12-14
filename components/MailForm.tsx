"use client";
import { useState } from "react";

type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select"; required?: boolean; options?: string[]; autoComplete?: string; full?: boolean };

/** Builds a pre-filled email from the form fields. No backend, no data stored. */
export default function MailForm({ to, subject, fields, submitLabel, note }: { to: string; subject: string; fields: Field[]; submitLabel: string; note?: string }) {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const body = fields.map((f) => `${f.label}: ${fd.get(f.name) ?? ""}`).join("\n");
        window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const cls = "mt-1.5 w-full border-b border-line bg-transparent px-0 py-3 text-parch focus:border-amber focus:outline-none";
        return (
          <div key={f.name} className={f.full || f.type === "textarea" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="kicker">
              {f.label} {f.required && <span className="text-amber" aria-hidden="true">*</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} rows={4} className={`${cls} border border-line px-3`} />
            ) : f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} className={`${cls} h-[50px] bg-night-2`}>
                {f.options!.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input id={id} name={f.name} type={f.type ?? "text"} required={f.required} autoComplete={f.autoComplete} className={cls} />
            )}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-amber">{submitLabel}</button>
        <p className="mt-3 text-sm text-smoke" aria-live="polite">{sent ? "Your email app should now open with the message ready to send." : note}</p>
      </div>
    </form>
  );
}
