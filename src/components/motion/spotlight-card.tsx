"use client";

import { createContext, Children, useContext, useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Card entrance: even cards (left column) slide in from the left, odd cards
 * (right column) from the right. The parent <StaggerList> plays them one after
 * another.
 */
const magnify = { duration: 0.5, ease: [0.22, 1, 0.36, 1] } as const;

const card: Variants = {
  hidden: (index: number) => ({ x: index % 2 === 0 ? -90 : 90, opacity: 0 }),
  shown: {
    x: 0,
    opacity: 1,
    // Entrance uses a spring; scale (the hover magnify, and easing back out
    // of it) uses a smooth tween with no bounce.
    transition: { type: "spring", stiffness: 120, damping: 18, scale: magnify },
  },
};

const MOBILE_QUERY = "(max-width: 639px)";

/** True below Tailwind's `sm` breakpoint (single-column layout). */
function useIsMobile() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(MOBILE_QUERY);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

/** Scroll progress through the list, shared with its cards for mobile stacking. */
const StackContext = createContext<{ progress: MotionValue<number> | null; total: number; stacking: boolean }>({
  progress: null,
  total: 0,
  stacking: false,
});

/**
 * A list whose <SpotlightCard index={i}> children enter one by one, but only
 * once the surrounding <section> fills the screen (its top has reached the top
 * 8% of the viewport, i.e. it has snapped into place), not while it is still
 * being scrolled into view.
 */
export function StaggerList({ className, children }: { className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLUListElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      // Shrink the viewport to its top 20% strip: the section only intersects
      // it once its top edge is in the top fifth of the screen (past the sticky header).
      { rootMargin: "0px 0px -80% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Mobile: cards stick near the top one after another and pile up; each card
  // shrinks a little as the ones after it slide over it.
  const mobile = useIsMobile();
  const stacking = mobile && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <StackContext.Provider value={{ progress: scrollYProgress, total: Children.count(children), stacking }}>
      <motion.ul
        ref={ref}
        className={className}
        initial={reduce ? false : "hidden"}
        animate={revealed || reduce ? "shown" : "hidden"}
        variants={{ shown: { transition: { staggerChildren: 0.14 } } }}
      >
        {children}
      </motion.ul>
    </StackContext.Provider>
  );
}

/**
 * Card with a soft colour gradient that follows the pointer. The pointer
 * position is written to --spot-x / --spot-y; the glow itself is drawn in CSS
 * (.spotlight-card in globals.css). Inside a <StaggerList>, pass `index` for
 * the alternating entrance.
 */
export function SpotlightCard({
  as = "div",
  index = 0,
  className,
  children,
}: {
  as?: "div" | "li";
  index?: number;
  className?: string;
  children: React.ReactNode;
}) {
  function onPointerMove(e: React.PointerEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  }
  const Tag = as === "li" ? motion.li : motion.div;

  // Mobile stacking: shrink from 1 to (1 - 4% per card stacked above it) as
  // the list scrolls past this card's turn.
  const { progress, total, stacking } = useContext(StackContext);
  const idle = useMotionValue(0);
  const start = total ? index / total : 0;
  const end = 1 - (total - 1 - index) * 0.04;
  const stackScale = useTransform(progress ?? idle, [start, 1], [1, end]);

  return (
    <Tag
      custom={index}
      variants={card}
      // "Magnify" on hover (desktop): the card zooms toward the viewer.
      whileHover={stacking ? undefined : { scale: 1.05, transition: magnify }}
      onPointerMove={onPointerMove}
      style={
        stacking
          ? { scale: stackScale, top: `calc(6rem + ${index * 14}px)`, transformOrigin: "top center" }
          : undefined
      }
      className={cn(
        "spotlight-card group relative isolate overflow-hidden hover:z-10 hover:shadow-[0_24px_48px_-20px_rgb(0_0_0/0.35)]",
        stacking && "sticky shadow-[0_-12px_30px_-18px_rgb(0_0_0/0.35)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
