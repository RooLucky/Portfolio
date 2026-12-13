"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const drawer: Variants = {
  hidden: { y: 120, opacity: 0 },
  shown: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 140, damping: 18, mass: 0.9, staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const item: Variants = {
  hidden: { y: 24, opacity: 0 },
  shown: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 220, damping: 24 } },
};

/**
 * Springs up from the bottom with a slight bounce when it scrolls into view,
 * then lets its <DrawerItem> children fade in one after another. Plays again
 * each time you come back down. Static for visitors who prefer reduced motion.
 */
export function DrawerReveal({ className, children }: { className?: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={drawer}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: false, amount: 0.25 }}
    >
      {children}
    </motion.div>
  );
}

export function DrawerItem({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
