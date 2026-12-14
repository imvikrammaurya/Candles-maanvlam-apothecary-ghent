"use client";
import { useEffect, useRef } from "react";

/**
 * Scroll-scrubbed scene: a match is struck, flares, lights the wick, and withdraws.
 * The only thing JavaScript writes is one CSS variable (--p) on the section; every layer derives
 * its transform/opacity from it in CSS (see .strike in globals.css). Reduced motion pins --p at the lit state.
 */
export default function MatchStrike() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    let live = false;
    const write = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (span || 1)));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (live && !raf) raf = requestAnimationFrame(write);
    };
    const io = new IntersectionObserver(([e]) => {
      live = e.isIntersecting;
      if (live) onScroll();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="strike relative h-[260vh] motion-reduce:h-screen" aria-labelledby="strike-h">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* the room warms when the wick catches */}
        <div className="strike-room pointer-events-none absolute inset-0" aria-hidden="true" style={{ background: "radial-gradient(60vmax 50vmax at calc(50% + 12vw) 40%, rgba(233,165,76,.28), rgba(107,31,42,.18) 40%, transparent 70%)" }} />

        <div className="wrap relative z-10 pt-24 md:pt-28">
          <p className="kicker">The ritual, scene by scene</p>
          <h2 id="strike-h" className="sr-only">How to light a Maanvlam candle: strike, wait, light, and burn three hours the first time</h2>
          <div className="relative mt-4 h-[7.5rem] max-w-xl md:h-[9rem]" aria-hidden="true">
            <p className="strike-line-1 serif-md absolute inset-0">Strike away from you.</p>
            <p className="strike-line-2 serif-md absolute inset-0">Let the flare settle. <em className="glow-text">Two seconds.</em></p>
            <p className="strike-line-3 serif-md absolute inset-0">Then light. <em className="glow-text">Three hours,</em> the first time.</p>
          </div>
          <p className="mono max-w-sm text-xs uppercase leading-relaxed tracking-[0.12em] text-smoke">Wooden matches, never a lighter held at an angle: a lighter scorches the wick. Scroll to strike.</p>
        </div>

        <div aria-hidden="true">
          {/* striker strip */}
          <div
            className="absolute top-[calc(62%+10px)] h-5 border border-line"
            style={{ left: "calc(50% - 32vw)", width: "36vw", background: "repeating-linear-gradient(115deg, #3a2a26 0 3px, #2a1c1c 3px 6px)" }}
          />
          <span className="mono absolute top-[calc(62%+38px)] text-[0.62rem] uppercase tracking-[0.2em] text-smoke" style={{ left: "calc(50% - 32vw)" }}>Strike gently</span>

          {/* candle */}
          <div className="absolute rounded-t-[6px] border border-parch/10" style={{ left: "calc(50% + 12vw - 55px)", top: "calc(44% + 6px)", width: 110, height: "60vh", background: "linear-gradient(90deg, #2a1d1e, #4a3530 45%, #2a1d1e)" }}>
            <div className="strike-wick-flame absolute inset-x-0 top-0 h-10 rounded-t-[6px]" style={{ background: "radial-gradient(60% 100% at 50% 0%, rgba(246,194,122,.55), transparent)" }} />
          </div>
          <div className="absolute h-4 w-[2px] bg-[#1a1210]" style={{ left: "calc(50% + 12vw - 1px)", top: "calc(44% - 8px)" }} />
          <div className="strike-wick-flame absolute" style={{ left: "calc(50% + 12vw)", top: "calc(44% - 6px)", transformOrigin: "50% 100%" }}>
            <span className="flame absolute bottom-0 left-0 -translate-x-1/2 text-[56px]" />
          </div>

          {/* the match: transform-origin at its head so the head travels exactly along the path */}
          <div className="strike-match absolute h-2" style={{ left: "calc(50% - 200px)", top: "62%", width: 200, transformOrigin: "100% 50%" }}>
            <div className="absolute inset-0 rounded-full" style={{ background: "linear-gradient(#d9b98a, #a8865a)" }} />
            <div className="absolute -right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle at 35% 35%, #9a3a2a, #4a1610)" }} />
            <div className="strike-spark absolute -right-6 top-1/2 h-14 w-14 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,240,200,.95), rgba(246,194,122,.5) 35%, transparent 70%)" }} />
            <div className="strike-match-flame absolute -right-[2px] top-1/2" style={{ transformOrigin: "0 0" }}>
              <span className="flame absolute bottom-0 left-0 -translate-x-1/2 text-[34px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
