"use client";
import { useEffect, useRef, useState } from "react";

const KEY = "maanvlam-lamp";
export const LAMP_TOGGLE = "maanvlam:lamp-toggle";
export const LAMP_STATE = "maanvlam:lamp-state";

/**
 * The cursor is the light source: one huge pre-rendered radial-gradient disc, moved with transform only
 * (composited, never repainted). On touch screens a small flame handle can be dragged instead.
 * Off by default for reduced motion and touch; the header lamp switch toggles it and is remembered.
 */
export default function Lamp() {
  const [on, setOn] = useState(false);
  const [touch, setTouch] = useState(false);
  const [moved, setMoved] = useState(false);
  const disc = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLButtonElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  const paint = () => {
    raf.current = 0;
    const { x, y } = pos.current;
    if (disc.current) disc.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (handle.current) handle.current.style.transform = `translate3d(${x - 28}px, ${y - 40}px, 0)`;
  };
  const queue = () => {
    if (!raf.current) raf.current = requestAnimationFrame(paint);
  };

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)").matches;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTouch(!fine);
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch {}
    setOn(saved ? saved === "on" : fine && !reduced);
    pos.current = { x: window.innerWidth * 0.62, y: window.innerHeight * 0.42 };
    const onToggle = () =>
      setOn((v) => {
        try {
          localStorage.setItem(KEY, v ? "off" : "on");
        } catch {}
        return !v;
      });
    window.addEventListener(LAMP_TOGGLE, onToggle);
    return () => window.removeEventListener(LAMP_TOGGLE, onToggle);
  }, []);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(LAMP_STATE, { detail: on }));
    (window as unknown as { __lamp?: boolean }).__lamp = on;
    if (!on) return;
    queue();
    if (touch) {
      setMoved(true);
      return;
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.current = { x: e.clientX, y: e.clientY };
      setMoved(true);
      queue();
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, touch]);

  if (!on) return null;

  const drag = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const mv = (ev: PointerEvent) => {
      pos.current = { x: Math.max(16, Math.min(innerWidth - 16, ev.clientX)), y: Math.max(48, Math.min(innerHeight - 16, ev.clientY)) };
      queue();
    };
    const up = () => {
      el.removeEventListener("pointermove", mv);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  };
  const keys = (e: React.KeyboardEvent) => {
    const d = e.shiftKey ? 60 : 20;
    const m: Record<string, [number, number]> = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] };
    if (!m[e.key]) return;
    e.preventDefault();
    pos.current = { x: pos.current.x + m[e.key][0], y: pos.current.y + m[e.key][1] };
    queue();
  };

  return (
    <>
      <div ref={disc} className="lamp-disc" style={{ opacity: moved ? 1 : 0 }} aria-hidden="true" />
      {touch && (
        <button
          ref={handle}
          type="button"
          onPointerDown={drag}
          onKeyDown={keys}
          className="fixed left-0 top-0 z-[66] grid h-14 w-14 touch-none place-items-center rounded-full border border-amber/40 bg-night/60"
          aria-label="Drag the flame to move the light. Arrow keys also move it."
        >
          <span className="flame text-2xl" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
