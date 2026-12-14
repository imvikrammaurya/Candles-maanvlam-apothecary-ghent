"use client";
import { useState } from "react";

export default function Newsletter() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="mt-8 max-w-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label htmlFor="nl" className="kicker">The night post · one letter a month</label>
      <div className="mt-3 flex border-b border-line focus-within:border-amber">
        <input id="nl" type="email" required autoComplete="email" placeholder="you@example.com" className="min-h-12 w-full bg-transparent text-parch placeholder:text-smoke/70 focus:outline-none" />
        <button type="submit" className="mono shrink-0 px-2 text-[0.74rem] uppercase tracking-[0.14em] text-amber hover:text-amber-hi">Subscribe</button>
      </div>
      <p className="mt-2 text-sm text-smoke" aria-live="polite">{sent ? "Thank you. The first letter arrives at the next new moon (demo: nothing was sent)." : "New batches, refills and the occasional Ghent story. No spam."}</p>
    </form>
  );
}
