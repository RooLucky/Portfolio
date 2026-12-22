"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { LayoutGrid, MousePointerClick, X } from "lucide-react";
import { pagesLabel, type ShowcaseItem } from "@/lib/showcase";

const ease = [0.22, 1, 0.36, 1] as const;

export function ShowcaseHeading() {
  return (
    <>
      <motion.p
        className="mt-8 flex items-center gap-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
      >
        <LayoutGrid className="size-4" aria-hidden="true" />
        Systems built
      </motion.p>
      <motion.h1
        id="showcase-title"
        className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.1 }}
      >
        The showcase.
      </motion.h1>
      <motion.p
        className="mt-4 flex items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.2 }}
      >
        <MousePointerClick className="size-4 shrink-0" aria-hidden="true" />
        Click a project to see the full page.
      </motion.p>
    </>
  );
}

/** Card: the top of the page, tilted in perspective; straightens a little on hover. */
function ShowcaseCard({
  item,
  onOpen,
  priority,
  index,
}: {
  item: ShowcaseItem;
  onOpen: () => void;
  priority: boolean;
  index: number;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.5, ease, delay: (index % 3) * 0.1 }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`Open ${item.title} (${pagesLabel(item)})`}
        className="group block w-full text-left outline-none"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted ring-offset-2 ring-offset-background transition-shadow duration-300 group-hover:shadow-xl group-focus-visible:ring-2 group-focus-visible:ring-ring">
          {/* The page, enlarged and tilted so it covers the whole card;
              straightens a little on hover. Alternates which way it leans. */}
          <div className="absolute inset-0 [perspective:1400px]">
            <div className="absolute top-1/2 left-1/2 aspect-[5/4] w-[160%] -translate-x-[45%] -translate-y-[44%] [transform:rotateX(14deg)_rotateZ(12deg)]">
              <Image
                src={item.pages[0].image}
                alt=""
                fill
                priority={priority}
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 70vw, 140vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          {/* Info overlay: fades in on hover over a smoky gradient. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 pt-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="text-lg font-semibold text-white drop-shadow">
              {item.title}
            </span>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/80">
              {item.description}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>
    </motion.li>
  );
}

/** Sheet that slides up from the bottom and shows the whole page screenshot. */
function ShowcaseDrawer({
  item,
  onClose,
}: {
  item: ShowcaseItem;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="showcase-drawer-title"
      initial={{ opacity: 1 }}
      exit={{ opacity: 1 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full text-white transition-colors hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
      >
        <X className="size-5" />
      </button>
      <motion.div
        className="absolute inset-x-0 top-12 bottom-0 flex flex-col overflow-hidden rounded-t-3xl bg-background shadow-2xl"
        initial={reduce ? { opacity: 0 } : { y: "100%" }}
        animate={reduce ? { opacity: 1 } : { y: 0 }}
        exit={reduce ? { opacity: 0 } : { y: "100%" }}
        transition={{ duration: 0.55, ease }}
      >
        {/* Fixed header: stays put while the screenshots scroll under it. */}
        <div className="shrink-0 border-b border-border">
          <div className="mx-auto w-full max-w-5xl px-6 py-6">
            <p className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
              {item.pages.map((p) => p.label).join(" · ")}
            </p>
            <h2
              id="showcase-drawer-title"
              className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl"
            >
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {item.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
            {item.credit && (
              <p className="mt-3 text-xs text-muted-foreground">
                Built with{" "}
                <a
                  href={item.credit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground transition-colors"
                >
                  {item.credit.label}
                </a>
              </p>
            )}
          </div>
        </div>
        <div
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        >
          <div className="mx-auto w-full max-w-5xl px-0 pt-8 pb-16 md:px-6">
            {item.pages.map((page, i) => (
              <figure key={`${page.image}-${i}`} className="mt-10 first-of-type:mt-0">
                {item.pages.length > 1 && (
                  <figcaption className="mb-3 px-4 text-sm font-semibold text-muted-foreground md:px-0">
                    {page.label}
                  </figcaption>
                )}
                <div className="overflow-hidden rounded-xl border border-border bg-muted">
                  <Image
                    src={page.image}
                    alt={`Full-page screenshot of the ${item.title} ${page.label.toLowerCase()}`}
                    width={page.width}
                    height={page.height}
                    sizes="(min-width: 1024px) 976px, 100vw"
                    className="block h-auto w-full"
                  />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Gallery of tilted page previews. Clicking one opens a slide-up drawer with
 * the full screenshot. The open item's static id goes in the URL hash
 * (/systems-built#<id>), so a link can open it directly.
 */
export function ShowcaseGallery({ items }: { items: ShowcaseItem[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const lenis = useLenis();
  const lastTrigger = useRef<HTMLElement | null>(null);
  const open = items.find((i) => i.id === openId) ?? null;

  // Open the item named in the URL hash: on first load, and whenever the hash
  // changes while the page is open (e.g. a link to /systems-built#desco).
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      if (items.some((i) => i.id === id)) setOpenId(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [items]);

  // Freeze the page behind the drawer while it is open.
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = prev;
    };
  }, [open, lenis]);

  const show = (id: string) => {
    lastTrigger.current = document.activeElement as HTMLElement | null;
    setOpenId(id);
    history.replaceState(null, "", `#${id}`);
  };
  const close = useCallback(() => {
    setOpenId(null);
    history.replaceState(null, "", window.location.pathname);
    lastTrigger.current?.focus();
  }, []);

  return (
    <>
      <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <ShowcaseCard
            key={item.id}
            item={item}
            index={i}
            priority={i < 3}
            onOpen={() => show(item.id)}
          />
        ))}
      </ul>
      <AnimatePresence>
        {open && <ShowcaseDrawer key={open.id} item={open} onClose={close} />}
      </AnimatePresence>
    </>
  );
}
