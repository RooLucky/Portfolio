"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * A two-part cursor: a precise dot plus a ring that trails behind with a soft
 * spring. `mix-blend-difference` inverts both against whatever is underneath,
 * so a single white mark stays visible over light sections and dark photos and
 * matches the monochrome theme in both light and dark mode. Rendered only on
 * devices that have a real (fine) pointer — touch screens keep their default.
 */
export function CustomCursor() {
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 350, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 28, mass: 0.6 });
  const dotX = useSpring(x, { stiffness: 1200, damping: 50, mass: 0.3 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 50, mass: 0.3 });
  // The glow lags furthest behind — a soft echo trailing the pointer.
  const glowX = useSpring(x, { stiffness: 140, damping: 18, mass: 1 });
  const glowY = useSpring(y, { stiffness: 140, damping: 18, mass: 1 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setHidden(false);
      const el = e.target;
      setActive(
        el instanceof Element &&
          !!el.closest('a, button, [role="button"], input, textarea, select, label, [data-cursor="hover"]'),
      );
    };
    const leave = () => setHidden(true);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999] mix-blend-difference"
      style={{ opacity: hidden ? 0 : 1, transition: "opacity 0.25s" }}
    >
      <motion.div
        className="absolute top-0 left-0 rounded-full bg-white blur-xl"
        style={{ x: glowX, y: glowY, width: 56, height: 56, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: active ? 1.5 : 1, opacity: active ? 0.5 : 0.3 }}
        transition={{ type: "spring", stiffness: 180, damping: 22 }}
      />
      <motion.div
        className="absolute top-0 left-0 rounded-full bg-white"
        style={{ x: dotX, y: dotY, width: 8, height: 8, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: active ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
      <motion.div
        className="absolute top-0 left-0 rounded-full border border-white"
        style={{ x: ringX, y: ringY, width: 36, height: 36, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: active ? 1.6 : 1, opacity: active ? 1 : 0.6 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />
    </div>
  );
}
