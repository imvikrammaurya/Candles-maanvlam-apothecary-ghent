"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { useCart } from "./CartContext";
import { MoonMark } from "./Bits";
import { LAMP_STATE, LAMP_TOGGLE } from "./Lamp";

function LampSwitch() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(!!(window as unknown as { __lamp?: boolean }).__lamp);
    const f = (e: Event) => setOn((e as CustomEvent<boolean>).detail);
    window.addEventListener(LAMP_STATE, f);
    return () => window.removeEventListener(LAMP_STATE, f);
  }, []);
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => window.dispatchEvent(new Event(LAMP_TOGGLE))}
      className="group grid h-11 w-11 place-items-center rounded-full border border-line hover:border-amber"
      aria-label="Candlelight mode: the page is lit by your cursor"
      title={on ? "Turn the lamp off" : "Turn the lamp on"}
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 transition-colors ${on ? "text-amber" : "text-smoke"}`} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M12 3c2 2.4 3 4.3 3 6a3 3 0 0 1-6 0c0-1.2.6-2.2 1.4-3 .2 1.1.7 1.6 1.4 1.7C11.5 6.1 11.6 4.6 12 3Z" fill={on ? "currentColor" : "none"} />
        <path d="M9 13h6v8H9z" />
        <path d="M12 12v1" />
      </svg>
    </button>
  );
}

export default function Header() {
  const path = usePathname();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [menu]);

  const is = (h: string) => path === h || (h !== "/" && path.startsWith(h));

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors duration-500 ${scrolled ? "border-line bg-night/90 backdrop-blur-md" : "border-transparent bg-transparent"}`}>
      <div className="mono hidden border-b border-line-soft py-1.5 text-center text-[0.68rem] uppercase tracking-[0.2em] text-smoke md:block">
        Free delivery in Belgium, NL &amp; LU over €80 · Counter open Wed–Sun from 16:00 on the Kraanlei
      </div>
      <div className="wrap flex h-16 items-center gap-2 sm:gap-4 md:h-20">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Maanvlam, home">
          <MoonMark className="h-7 w-7 shrink-0 text-parch sm:h-8 sm:w-8" />
          <span className="text-xl tracking-[0.06em] max-[379px]:hidden sm:text-2xl sm:tracking-[0.08em]">MAANVLAM</span>
        </Link>
        <nav aria-label="Main" className="ml-auto hidden xl:block">
          <ul className="mono flex items-center gap-1 text-[0.74rem] uppercase tracking-[0.14em]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={is(n.href) ? "page" : undefined} className={`rounded-sm px-3 py-2 transition-colors hover:text-amber-hi ${is(n.href) ? "text-amber" : "text-parch/85"}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2 xl:ml-4">
          <LampSwitch />
          <button type="button" onClick={() => setOpen(true)} className="mono flex h-11 items-center gap-2 rounded-full border border-line px-3 text-[0.74rem] uppercase tracking-[0.14em] hover:border-amber sm:px-4" aria-label={`Bag ${count}: open the dispensary bag`}>
            <span className="hidden sm:inline">Bag</span>
            <svg viewBox="0 0 24 24" className="h-4 w-4 sm:hidden" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8Zm3 0V6a3 3 0 0 1 6 0v2" /></svg>
            <span className="grid h-6 min-w-6 place-items-center rounded-full bg-amber px-1 text-night">{count}</span>
          </button>
          <div className="xl:hidden">
            <button type="button" onClick={() => setMenu(true)} className="grid h-11 w-11 place-items-center rounded-full border border-line" aria-label="Open menu" aria-expanded={menu} aria-controls="mobile-menu">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
            </button>
          </div>
        </div>
      </div>
      <div id="mobile-menu" className={`fixed inset-0 z-[75] bg-night transition-opacity duration-500 xl:hidden ${menu ? "opacity-100" : "pointer-events-none invisible opacity-0"}`} inert={!menu}>
        <div className="wrap flex h-16 items-center justify-between">
          <span className="text-2xl tracking-[0.08em]">MAANVLAM</span>
          <button type="button" onClick={() => setMenu(false)} className="grid h-11 w-11 place-items-center rounded-full border border-line" aria-label="Close menu">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap mt-8">
          <ol className="space-y-1">
            {nav.map((n, i) => (
              <li key={n.href}>
                <Link href={n.href} className="flex items-baseline gap-4 border-b border-line-soft py-3 text-4xl">
                  <span className="mono text-sm text-brass">{String(i + 1).padStart(2, "0")}</span>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact/" className="flex items-baseline gap-4 border-b border-line-soft py-3 text-4xl">
                <span className="mono text-sm text-brass">07</span>Visit the counter
              </Link>
            </li>
          </ol>
        </nav>
      </div>
    </header>
  );
}
