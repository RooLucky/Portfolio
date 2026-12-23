"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Wires GSAP's ScrollTrigger to the Lenis smooth scroll already running in the
 * layout, then fades each home section in as it enters. Only opacity is
 * animated — never transform — so the section-snap (which locks to each
 * section's layout offset) keeps landing exactly on the header. Mounted on the
 * home page only; off when the visitor prefers reduced motion.
 */
export function GsapScroll() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    // ReactLenis runs its own rAF loop; we only need ScrollTrigger to re-read
    // scroll position whenever Lenis moves.
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const ctx = gsap.context(() => {
      for (const section of gsap.utils.toArray<HTMLElement>("main > section")) {
        gsap.fromTo(
          section,
          { autoAlpha: 0.15 },
          {
            autoAlpha: 1,
            duration: 0.9,
            ease: "power2.out",
            immediateRender: false, // stays fully visible until its trigger fires
            scrollTrigger: { trigger: section, start: "top 78%", once: true },
          },
        );
      }
    });

    ScrollTrigger.refresh();

    return () => {
      lenis.off("scroll", onScroll);
      ctx.revert();
    };
  }, [lenis]);

  return null;
}
