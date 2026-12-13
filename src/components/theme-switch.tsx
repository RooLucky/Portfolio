"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

/**
 * Light/dark switch: the thumb carries a sun or moon icon; the track shows the other one.
 * Changing theme plays a circular reveal from the switch (View Transitions API),
 * falling back to a colour cross-fade where that API isn't available.
 */
export function ThemeSwitch({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- standard next-themes hydration guard
  useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === "dark" : false;

  function apply(next: "light" | "dark") {
    const root = document.documentElement;
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    setTheme(next);
  }

  function toggle(checked: boolean) {
    const next = checked ? "dark" : "light";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduce) {
      // fallback: let every colour ease for a moment
      document.documentElement.classList.add("theme-fade");
      apply(next);
      window.setTimeout(() => document.documentElement.classList.remove("theme-fade"), 500);
      return;
    }

    const rect = ref.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      flushSync(() => apply(next));
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <Switch
      ref={ref}
      size="lg"
      checked={isDark}
      onCheckedChange={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn("data-checked:bg-zinc-800 data-unchecked:bg-zinc-200 dark:data-checked:bg-zinc-800 [&_[data-slot=switch-thumb]]:bg-white", className)}
      checkedIcon={<Sun className="text-zinc-400" />}
      uncheckedIcon={<Moon className="text-zinc-500" />}
      thumbIcon={
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? "moon" : "sun"}
            initial={{ rotate: -90, scale: 0, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid place-items-center"
          >
            {isDark ? <Moon className="text-zinc-900" /> : <Sun className="text-amber-500" />}
          </motion.span>
        </AnimatePresence>
      }
    />
  );
}
