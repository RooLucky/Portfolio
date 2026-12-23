"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { SiExpress, SiShadcnui } from "react-icons/si";
import { cn } from "@/lib/utils";

/** A tech with either a bundled SVG (`file`) or an inline react-icon (`icon`). */
type Item = {
  name: string;
  file?: string;
  icon?: ReactNode;
  invertInDark?: boolean;
};

/** A primary stack entry: its own icon, a blurb, and the tools built on it. */
type Tech = Item & { description: string; related?: Item[] };

/**
 * Simplified to one icon per language/runtime; the frameworks and libraries
 * built on each are folded into its tooltip (PHP → Laravel, React → Next.js,
 * Node.js → Express, …) as icon + name.
 */
const stack: Tech[] = [
  {
    name: "PHP",
    file: "php",
    description:
      "A server-side language for dynamic websites, web apps and APIs.",
    related: [{ name: "Laravel", file: "laravel" }],
  },
  {
    name: "JavaScript",
    file: "javascript",
    description:
      "The language of the web, powering interactive pages in the browser and beyond.",
  },
  {
    name: "Python",
    file: "python",
    description:
      "A versatile language for scripting, automation, data work and back-end services.",
  },
  {
    name: "TypeScript",
    file: "typescript",
    description:
      "JavaScript with static types, catching bugs early and scaling large codebases.",
    related: [{ name: "Angular", file: "angular" }],
  },
  {
    name: "React",
    file: "react",
    description:
      "A library for building interactive UIs from reusable components.",
    related: [{ name: "Next.js", file: "nextjs", invertInDark: true }],
  },
  {
    name: "Node.js",
    file: "nodejs",
    description:
      "JavaScript on the server for building fast, scalable back-end services.",
    related: [{ name: "Express", icon: <SiExpress className="size-full" /> }],
  },
  {
    name: "HTML",
    file: "html5",
    description: "The markup that structures every web page and its content.",
  },
  {
    name: "CSS",
    file: "css3",
    description:
      "The styling language for layout, color and responsive design on the web.",
  },
  {
    name: "Tailwind CSS",
    file: "tailwindcss",
    description:
      "A utility-first CSS framework for styling directly in markup.",
    related: [
      { name: "shadcn/ui", icon: <SiShadcnui className="size-full" /> },
    ],
  },
  {
    name: "MySQL",
    file: "mysql",
    description:
      "A popular open-source relational database, known for speed and reliability.",
  },
  {
    name: "PostgreSQL",
    file: "postgresql",
    description:
      "A powerful open-source relational database for structured data and complex queries.",
  },
];

/** Renders an item's SVG file or its inline icon, filling the given size. */
function ItemIcon({ item, className }: { item: Item; className?: string }) {
  if (item.file) {
    return (
      <Image
        src={`/tech/${item.file}.svg`}
        alt=""
        width={36}
        height={36}
        className={cn(className, item.invertInDark && "dark:invert")}
      />
    );
  }
  return (
    <span className={cn("grid place-items-center", className)}>
      {item.icon}
    </span>
  );
}

function TechItem({
  tech,
  align,
  index,
}: {
  tech: Tech;
  align: "start" | "center" | "end";
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true);
  const tipId = `tech-tip-${tech.file}`;
  return (
    <motion.li
      className="relative"
      onPointerEnter={show}
      onPointerLeave={() => setOpen(false)}
      initial={{ opacity: 0, x: 12, scale: 0.3 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{
        duration: 0.15,
        ease: "easeOut",
        delay: 0.8 + index * 0.12,
      }}
    >
      <button
        type="button"
        aria-label={tech.name}
        aria-describedby={tipId}
        onFocus={show}
        onBlur={() => setOpen(false)}
        className="block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ItemIcon
          item={tech}
          className="size-9 transition-transform hover:-translate-y-1"
        />
      </button>

      <div
        id={tipId}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute bottom-full z-30 mb-3 w-64 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-xl transition-[opacity,translate] duration-200",
          align === "start" && "left-0",
          align === "center" && "left-1/2 -translate-x-1/2",
          align === "end" && "right-0",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible translate-y-1 opacity-0",
        )}
      >
        <div className="px-1 py-0.5">
          <div className="flex items-center gap-2">
            <ItemIcon item={tech} className="size-5 shrink-0" />
            <p className="text-sm font-semibold">{tech.name}</p>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {tech.description}
          </p>
          {tech.related && (
            <div className="mt-2.5 flex flex-wrap gap-2 border-t border-border pt-2.5">
              {tech.related.map((r) => (
                <span
                  key={r.name}
                  className="inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-xs font-medium"
                >
                  <ItemIcon item={r} className="size-4 shrink-0" />
                  {r.name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.li>
  );
}

export function TechStack() {
  return (
    <div className="flex w-full flex-col items-center gap-6 sm:flex-row sm:gap-0 pt-6">
      <p className="shrink-0 text-xl font-semibold sm:border-r-2 sm:border-foreground sm:pr-5 sm:leading-6">
        Tech Stack
      </p>
      <ul className="flex flex-1 flex-wrap justify-center gap-5 sm:ml-6 sm:justify-between sm:gap-3">
        {stack.map((tech, i) => (
          <TechItem
            key={tech.name}
            tech={tech}
            index={i}
            align={
              i === 0 ? "start" : i === stack.length - 1 ? "end" : "center"
            }
          />
        ))}
      </ul>
    </div>
  );
}
