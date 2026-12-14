"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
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
  // Snap only on the home page: its sections are exactly one screen tall.
  // Other pages (e.g. /systems-built) scroll freely, so stopping mid-gallery
  // doesn't get pulled back to a section edge.
  const pathname = usePathname();

  useEffect(() => {
    if (!lenis || pathname !== "/") return;
    const mq = window.matchMedia(NO_SNAP_QUERY);
    let destroy: (() => void) | undefined;
    const update = () => {
      destroy?.();
      destroy = mq.matches ? undefined : createSnap(lenis, () => update());
    };
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      destroy?.();
    };
  }, [lenis, pathname]);

  return null;
}

function createSnap(
  lenis: NonNullable<ReturnType<typeof useLenis>>,
  snapRecreate?: () => void,
) {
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
    // The hero sits just below the sticky header, so its own top edge is 80px
    // down the page. Snap it to the page's very top instead, so "Home" locks
    // in like a magnet with the header fully shown.
    snap.add(0);
    // Every other section locks in just BELOW the sticky header (its
    // scroll-margin-top), exactly where the header nav links land — never
    // behind the header. A bottom point too, so stopping near the end of a
    // section taller than the screen settles there instead of yanking back.
    for (const section of sections.slice(1)) {
      const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
      snap.add(Math.max(0, section.offsetTop - margin));
      const bottom = section.offsetTop + section.offsetHeight - window.innerHeight;
      if (bottom > section.offsetTop - margin) snap.add(bottom);
    }
    // The very bottom of the page (footer flush with the screen's bottom edge).
    const footer = document.querySelector<HTMLElement>("body footer");
    if (footer) snap.addElement(footer, { align: "end" });
    // Section positions are absolute numbers, so refresh them when the
    // window is resized.
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        snapRecreate?.();
      }, 200);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
      snap.destroy();
    };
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
