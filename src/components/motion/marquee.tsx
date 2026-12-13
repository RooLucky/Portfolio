"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Endless horizontal ticker you can also grab.
 * - Flows on its own (left, or right when `reverse`).
 * - Hovering with a mouse stops it.
 * - Click/touch, hold and drag moves it with the pointer; letting go with a
 *   flick keeps it coasting in that direction before it eases back to its
 *   normal flow.
 * The items are rendered twice so the loop is seamless.
 */
export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  /** Seconds for one full loop of the automatic flow. */
  duration?: number;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const direction = reverse ? 1 : -1;

    let offset = 0; // px, kept within (-half, 0]
    let flingVelocity = 0; // px/s left over from a drag
    let hovered = false;
    let dragging = false;
    let lastX = 0;
    let lastMoveTime = 0;
    let dragVelocity = 0;
    let previous = performance.now();
    let frame = 0;

    const half = () => track.scrollWidth / 2;
    const wrap = () => {
      const h = half();
      if (h <= 0) return;
      offset = ((offset % h) - h) % h; // into (-h, 0]
    };

    const tick = (now: number) => {
      const dt = Math.min((now - previous) / 1000, 0.05);
      previous = now;

      if (!dragging) {
        const autoSpeed = hovered || reduceMotion ? 0 : (half() / duration) * direction;
        offset += (autoSpeed + flingVelocity) * dt;
        flingVelocity *= Math.exp(-dt * 3); // coast, then settle
        if (Math.abs(flingVelocity) < 1) flingVelocity = 0;
      }

      wrap();
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      flingVelocity = 0;
      dragVelocity = 0;
      lastX = e.clientX;
      lastMoveTime = e.timeStamp;
      root.setPointerCapture(e.pointerId);
      root.dataset.dragging = "true";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dt = Math.max((e.timeStamp - lastMoveTime) / 1000, 0.001);
      offset += dx;
      dragVelocity = dragVelocity * 0.6 + (dx / dt) * 0.4; // smoothed px/s
      lastX = e.clientX;
      lastMoveTime = e.timeStamp;
    };
    const endDrag = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      delete root.dataset.dragging;
      // Ignore a fling if the pointer rested before letting go.
      flingVelocity = e.timeStamp - lastMoveTime < 80 ? Math.max(-4000, Math.min(4000, dragVelocity)) : 0;
      if (e.pointerType !== "mouse") hovered = false;
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovered = true;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovered = false;
    };
    const onFocusIn = () => (hovered = true);
    const onFocusOut = () => (hovered = false);

    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", endDrag);
    root.addEventListener("pointercancel", endDrag);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", endDrag);
      root.removeEventListener("pointercancel", endDrag);
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
    };
  }, [reverse, duration]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "marquee relative cursor-grab touch-pan-y overflow-hidden select-none data-[dragging=true]:cursor-grabbing",
        className,
      )}
      onDragStart={(e) => e.preventDefault()}
    >
      <div ref={trackRef} className="marquee-track flex w-max will-change-transform">
        <div className="flex shrink-0 gap-5 pr-5">{children}</div>
        <div className="flex shrink-0 gap-5 pr-5" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
