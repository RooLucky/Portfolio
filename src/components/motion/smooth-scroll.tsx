"use client";

import { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";
import Snap from "lenis/snap";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "motion/react";

/**
 * When scrolling stops near a section's top or bottom edge (main > section), or
 * near the page bottom, glide that edge into place. "proximity" keeps long
 * sections freely scrollable: it only locks in within 40% of the screen.
 */
// Phones, tablets and other touch screens: no snapping. Sections there are
// taller than the screen and the stacked cards scroll inside one, so snapping
// pulls the page back while you swipe (the "bounce"). Native touch scrolling
// is left alone.
const NO_SNAP_QUERY = "(max-width: 767px), (pointer: coarse)";

function SectionSnap() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const mq = window.matchMedia(NO_SNAP_QUERY);
    let destroy: (() => void) | undefined;
    const update = () => {
      destroy?.();
      destroy = mq.matches ? undefined : createSnap(lenis);
    };
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      destroy?.();
    };
  }, [lenis]);

  return null;
}

function createSnap(lenis: NonNullable<ReturnType<typeof useLenis>>) {
  {
    const snap = new Snap(lenis, {
      type: "proximity",
      distanceThreshold: "40%",
      debounce: 300,
      duration: 0.9,
    });
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section"),
    );
    // Snap points at each section's top AND bottom, so stopping near the end of
    // a tall section settles there instead of yanking you back to its top.
    snap.addElements(sections, { align: ["start", "end"] });
    // The very bottom of the page (footer flush with the screen's bottom edge).
    const footer = document.querySelector<HTMLElement>("body footer");
    if (footer) snap.addElement(footer, { align: "end" });
    return () => snap.destroy();
  }
}

/** Lenis inertia smooth scrolling (same setup as superapp-management). Off when the user prefers reduced motion. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        wheelMultiplier: 1,
        smoothWheel: true,
        anchors: true,
      }}
    >
      <SectionSnap />
      {children}
    </ReactLenis>
  );
}
