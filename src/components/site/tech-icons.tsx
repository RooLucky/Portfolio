import { dedupeTech } from "@/lib/tech-logos";

/**
 * Renders a project's tech stack as brand icons instead of text, one icon per
 * distinct logo (see `dedupeTech`). In the drawer (`tooltip`) each icon shows
 * its merged name in a hover bubble; on the card overlay — pointer-events-none
 * behind a button, so tooltips can't fire — the name is a native `title`.
 */
export function TechIcons({
  tech,
  variant,
}: {
  tech: string[];
  variant: "overlay" | "drawer";
}) {
  const items = dedupeTech(tech);

  if (variant === "overlay") {
    return (
      <div className="mt-2 flex flex-wrap gap-1.5">
        {items.map((t) => (
          <span
            key={t.key}
            title={t.label}
            className="grid size-7 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm"
          >
            <span className="size-4">{t.icon ?? t.label}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((t) => (
        <span key={t.key} className="group/tech relative">
          <span className="grid size-9 place-items-center rounded-lg border border-border bg-muted text-foreground transition-colors hover:bg-accent">
            <span className="size-5">{t.icon}</span>
          </span>
          <span className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 scale-95 rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background opacity-0 transition-all duration-150 group-hover/tech:scale-100 group-hover/tech:opacity-100">
            {t.label}
          </span>
        </span>
      ))}
    </div>
  );
}
