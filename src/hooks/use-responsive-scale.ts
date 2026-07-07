import { useEffect, useRef, useState } from "react";

/**
 * Returns a uniform scale factor for the 3D scene content based on the
 * viewport. On desktop widescreens the scale is 1; on tablets and phones it
 * shrinks so the whole scene fits without any layout code changes inside
 * individual sections.
 *
 * Also returns `isMobile`/`isTablet` for callers that need to branch (e.g.
 * hide a desktop-only cursor, tighten padding). These are based on the
 * viewport's *shorter* dimension, not raw width, so a phone rotated into
 * landscape is still classified as mobile instead of flipping to "desktop".
 */

// The layout was authored assuming this viewport aspect ratio maps to scale=1.
const DESIGN_ASPECT = 1.6;

// Reference viewport height the design assumes as a comfortable floor
// (roughly a 1440x900 / 16:10 laptop screen). Below this, height itself
// becomes the constraint even if the aspect ratio still looks "wide" —
// this is what a landscape phone (e.g. 926x430, aspect ~2.15) looks like:
// aspect alone says "plenty of room", but there's actually very little
// vertical space, so content still overflowed/crowded vertically even
// after the aspect-based fix below. Taking the min of the two scores
// fixes that without changing behavior on normal desktop/laptop sizes.
const REFERENCE_HEIGHT = 800;

// Lower bound so text never becomes fully unreadable on extremely narrow
// screens (foldables, split-screen). This is intentionally much lower than
// the old 0.5 floor, which was clamping portrait phones (aspect ~0.45-0.56)
// to a scale ~1.7x larger than what actually fits — that's what was causing
// content to run off the edges on mobile.
const MIN_SCALE = 0.28;
const MAX_SCALE = 1;

// Device-class breakpoints, measured against the viewport's shorter
// dimension so rotating a device doesn't reclassify it (a landscape phone
// is still a phone; a landscape tablet is still a tablet).
const MOBILE_BREAKPOINT = 640;
const TABLET_BREAKPOINT = 1024;

// resize/visualViewport events can fire many times a second on iOS while
// the address bar animates in/out. Recomputing + re-rendering the 3D scene
// on every one of those is what makes a resize feel janky rather than
// snappy — this batches it to at most once per animation frame.
function useRafScheduledCallback(callback: () => void) {
  const frameRef = useRef<number | null>(null);
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  return () => {
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      callbackRef.current();
    });
  };
}

export function useResponsiveScale() {
  const [state, setState] = useState(() => compute());
  const scheduleUpdate = useRafScheduledCallback(() => setState(compute()));

  useEffect(() => {
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("orientationchange", scheduleUpdate);
    // visualViewport catches mobile browser chrome (address bar) resizing,
    // which plain window resize events can miss on some browsers.
    window.visualViewport?.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("orientationchange", scheduleUpdate);
      window.visualViewport?.removeEventListener("resize", scheduleUpdate);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return state;
}

function compute() {
  if (typeof window === "undefined") {
    return { scale: 1, aspect: DESIGN_ASPECT, isMobile: false, isTablet: false, width: 1280 };
  }
  // Prefer visualViewport dimensions when available — more accurate on
  // mobile Safari/Chrome where the address bar changes innerHeight.
  const w = window.visualViewport?.width ?? window.innerWidth;
  const h = window.visualViewport?.height ?? window.innerHeight;
  const aspect = w / Math.max(h, 1);

  const aspectScale = aspect / DESIGN_ASPECT;
  const heightScale = h / REFERENCE_HEIGHT;
  // Whichever dimension is more constrained wins — this is what keeps a
  // short-but-wide viewport (landscape phone, a squat browser window) from
  // getting scale=1 just because its aspect ratio alone looks roomy.
  const rawScale = Math.min(aspectScale, heightScale);
  const scale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, rawScale));

  const shorterSide = Math.min(w, h);

  return {
    scale,
    aspect,
    width: w,
    isMobile: shorterSide < MOBILE_BREAKPOINT,
    isTablet: shorterSide >= MOBILE_BREAKPOINT && shorterSide < TABLET_BREAKPOINT,
  };
}