"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const CURSOR_SIZE = 40;
const MAX_TRAIL = 8;
const TRAIL_LIFETIME_MS = 220; // points older than this are dropped, so the tail fades to nothing when idle
const MIN_TRAIL_DISTANCE = 6; // px the pointer must move before a new trail point is recorded

type TrailPoint = { x: number; y: number; id: number; time: number };

export default function SpacecraftCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trail, setTrail] = useState<TrailPoint[]>([]);
  const [mounted, setMounted] = useState(false);

  const latestPos = useRef({ x: -100, y: -100 });
  const lastTrailPos = useRef({ x: -100, y: -100 });
  const idRef = useRef(0);
  const rafRef = useRef<number | undefined>(undefined);

  // Portals need a real DOM node, which only exists client-side.
  // Skip entirely on touch devices — the custom cursor is desktop-only.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia?.("(pointer: coarse)").matches;
    if (coarse) return;
    setMounted(true);
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      latestPos.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", move);

    const tick = () => {
      setPos(latestPos.current);

      const now = performance.now();
      const dx = latestPos.current.x - lastTrailPos.current.x;
      const dy = latestPos.current.y - lastTrailPos.current.y;
      const moved = Math.sqrt(dx * dx + dy * dy);

      setTrail((prev) => {
        // Drop stale points first so the tail fades away on its own once the cursor stops,
        // instead of leaving a static glowing blob sitting under it.
        let next = prev.filter((p) => now - p.time < TRAIL_LIFETIME_MS);

        // Only add a new point once the pointer has actually traveled a bit —
        // this is what stops the trail from bunching up when the mouse is still.
        if (moved > MIN_TRAIL_DISTANCE) {
          lastTrailPos.current = { ...latestPos.current };
          next = [...next, { ...latestPos.current, id: idRef.current++, time: now }].slice(-MAX_TRAIL);
        }

        return next;
      });

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Don't render on the server, and don't render before document.body exists.
  if (!mounted) return null;

  const cursor = (
    <div
      className="fixed inset-0 pointer-events-none"
      // Max signed 32-bit int: guarantees this sits above any modal, dialog,
      // or dropdown, no matter what z-index that library uses.
      style={{ zIndex: 2147483647 }}
    >
      {/* Tail: short, quiet, and only visible while actually moving */}
      {trail.map((t, i) => {
        const ratio = (i + 1) / trail.length; // 0 (oldest) -> 1 (newest)
        const size = 3 + ratio * 5; // 3px -> 8px
        return (
          <div
            key={t.id}
            className="absolute rounded-full"
            style={{
              left: t.x - size / 2,
              top: t.y - size / 2,
              width: size,
              height: size,
              background: `hsl(190 100% 50% / ${ratio * 0.3})`,
              boxShadow: `0 0 ${4 + ratio * 6}px hsl(190 100% 50% / ${ratio * 0.25})`,
            }}
          />
        );
      })}

      {/* Spacecraft cursor */}
      <svg
        width={CURSOR_SIZE}
        height={CURSOR_SIZE}
        viewBox="0 0 28 28"
        style={{
          position: "absolute",
          left: pos.x - CURSOR_SIZE / 2,
          top: pos.y - CURSOR_SIZE / 2,
          filter: "drop-shadow(0 0 5px hsl(190 100% 50% / 0.5))",
          transform: "rotate(-45deg)",
        }}
      >
        {/* Spacecraft body */}
        <path d="M14 2 L18 12 L14 22 L10 12 Z" fill="hsl(190 100% 50%)" opacity="0.9" />
        {/* Wings */}
        <path d="M10 12 L4 16 L8 12 Z" fill="hsl(260 80% 60%)" opacity="0.7" />
        <path d="M18 12 L24 16 L20 12 Z" fill="hsl(260 80% 60%)" opacity="0.7" />
        {/* Engine glow */}
        <ellipse cx="14" cy="21" rx="3" ry="2" fill="hsl(190 100% 50%)" opacity="0.3" />
        {/* Core */}
        <circle cx="14" cy="10" r="2" fill="hsl(210 20% 92%)" opacity="0.9" />
      </svg>
    </div>
  );

  // Rendering via a portal attaches this directly to <body>, outside of any
  // ancestor that applies a transform/filter/opacity (which silently creates
  // a new stacking context and traps z-index inside it — the usual reason a
  // "z-[9999]" cursor still ends up behind a popup).
  return createPortal(cursor, document.body);
}