"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, type Transition, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * True once the <section> around `ref` fills the screen: its area reaches the
 * top 8% of the viewport (i.e. it has snapped into place), not while it is
 * still being scrolled into view from below.
 */
export function useSectionRevealed(ref: React.RefObject<Element | null>) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setRevealed(entry.isIntersecting);
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [ref]);
  return revealed;
}

const ease = [0.22, 1, 0.36, 1] as const;

type Kind = "up" | "left" | "right" | "pop" | "fade" | "line";

const presets: Record<Kind, { hidden: Record<string, unknown>; shown: Record<string, unknown>; transition: Transition }> = {
  up: {
    hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
    shown: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.7, ease },
  },
  left: {
    hidden: { opacity: 0, x: -36 },
    shown: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease },
  },
  right: {
    hidden: { opacity: 0, x: 36 },
    shown: { opacity: 1, x: 0 },
    transition: { duration: 0.6, ease },
  },
  pop: {
    hidden: { opacity: 0, scale: 0.6 },
    shown: { opacity: 1, scale: 1 },
    transition: { type: "spring", stiffness: 380, damping: 20 },
  },
  fade: {
    hidden: { opacity: 0 },
    shown: { opacity: 1 },
    transition: { duration: 0.4 },
  },
  line: {
    hidden: { scaleY: 0 },
    shown: { scaleY: 1 },
    transition: { duration: 0.9, ease },
  },
};

type Tag = "div" | "section" | "p" | "h2" | "h3" | "ul" | "ol" | "li" | "span";

function variantsFor(kind: Kind, stagger?: number, delay?: number): Variants {
  const p = presets[kind];
  return {
    hidden: p.hidden,
    shown: {
      ...p.shown,
      transition: { ...p.transition, staggerChildren: stagger, delayChildren: delay },
    },
  } as Variants;
}

/**
 * Root of an entrance sequence. Waits until its section fills the screen, then
 * switches every nested <Reveal> from "hidden" to "shown"; direct <Reveal>
 * children play one after another (`stagger` seconds apart).
 */
export function RevealGroup({
  as = "div",
  stagger = 0.12,
  delay = 0,
  className,
  children,
}: {
  as?: Tag;
  stagger?: number;
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const revealed = useSectionRevealed(ref);
  const Component = motion[as] as unknown as typeof motion.div;
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      initial={reduce ? false : "hidden"}
      animate={revealed || reduce ? "shown" : "hidden"}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {children}
    </Component>
  );
}

/**
 * Like <Reveal> but triggers itself via whileInView instead of relying on a
 * parent <RevealGroup>. Each item animates independently when it scrolls into
 * the viewport — better for long sections on mobile where content below the
 * fold shouldn't animate until visible.
 */
export function RevealOnView({
  as = "div",
  kind = "up",
  stagger,
  delay,
  className,
  children,
  ...rest
}: {
  as?: Tag;
  kind?: Kind;
  stagger?: number;
  delay?: number;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "children" | "className" | keyof React.DOMAttributes<HTMLElement>>) {
  const reduce = useReducedMotion();
  const Component = motion[as] as unknown as typeof motion.div;
  const v = variantsFor(kind, stagger, delay);
  return (
    <Component
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      variants={v}
      viewport={{ once: false, margin: "-80px" }}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * One step of a <RevealGroup> sequence. `kind` picks the motion; give
 * `stagger` to play its own nested <Reveal> children one after another.
 */
export function Reveal({
  as = "div",
  kind = "up",
  stagger,
  delay,
  className,
  children,
  ...rest
}: {
  as?: Tag;
  kind?: Kind;
  stagger?: number;
  delay?: number;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "children" | "className" | keyof React.DOMAttributes<HTMLElement>>) {
  const Component = motion[as] as unknown as typeof motion.div;
  return (
    <Component className={className} variants={variantsFor(kind, stagger, delay)} {...rest}>
      {children}
    </Component>
  );
}

/** Text that rises in word by word inside a <RevealGroup>. */
export function RevealWords({ text, className }: { text: string; className?: string }) {
  return text.split(" ").map((word, i) => (
    <motion.span
      key={i}
      variants={variantsFor("up")}
      className={cn("inline-block whitespace-pre", className)}
    >
      {word}
      {i < text.split(" ").length - 1 ? " " : ""}
    </motion.span>
  ));
}
