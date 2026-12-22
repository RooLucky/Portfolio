"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Tech = {
  name: string;
  file: string;
  invertInDark?: boolean;
  description: string;
};

const stack: Tech[] = [
  {
    name: "Firebase",
    file: "firebase",
    description: "Google's backend platform: auth, realtime database, storage and hosting without running your own servers.",
  },
  {
    name: "PostgreSQL",
    file: "postgresql",
    description: "A powerful open-source relational database for structured data, complex queries and reliable transactions.",
  },
  {
    name: "TypeScript",
    file: "typescript",
    description: "JavaScript with static types, catching bugs before runtime and making large codebases easier to maintain.",
  },
  {
    name: "JavaScript",
    file: "javascript",
    description: "The language of the web, powering interactive pages in the browser and servers through Node.js.",
  },
  {
    name: "Angular",
    file: "angular",
    description: "Google's full-featured framework for building large, structured single-page web applications.",
  },
  {
    name: "React",
    file: "react",
    description: "A declarative JavaScript library for building interactive user interfaces with reusable components.",
  },
  {
    name: "SolidJS",
    file: "solidjs",
    description: "A fast reactive UI library with fine-grained updates and no virtual DOM.",
  },
  {
    name: "Next.js",
    file: "nextjs",
    invertInDark: true,
    description: "The React framework for production: routing, server rendering and full-stack features built in.",
  },
  {
    name: "Svelte",
    file: "svelte",
    description: "A compiler-based UI framework that turns components into small, fast vanilla JavaScript.",
  },
  {
    name: "Laravel",
    file: "laravel",
    description: "A PHP framework for building web apps and APIs, with routing, an ORM, auth and queues included.",
  },
  {
    name: "Tailwind CSS",
    file: "tailwindcss",
    description: "A utility-first CSS framework for styling directly in markup with a consistent design system.",
  },
];

function TechItem({ tech, align, index }: { tech: Tech; align: "start" | "center" | "end"; index: number }) {
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true);
  return (
    <motion.li
      className="relative"
      onPointerEnter={show}
      onPointerLeave={() => setOpen(false)}
      initial={{ opacity: 0, x: 12, scale: 0.3 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.15, ease: "easeOut", delay: 0.8 + index * 0.12 }}
    >
      <button
        type="button"
        aria-label={tech.name}
        aria-describedby={`tech-tip-${tech.file}`}
        onFocus={show}
        onBlur={() => setOpen(false)}
        className="block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Image
          src={`/tech/${tech.file}.svg`}
          alt=""
          width={36}
          height={36}
          className={cn("size-9 transition-transform hover:-translate-y-1", tech.invertInDark && "dark:invert")}
        />
      </button>

      <div
        id={`tech-tip-${tech.file}`}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute bottom-full z-30 mb-3 w-64 rounded-xl border border-border bg-popover p-3 text-popover-foreground shadow-xl transition-[opacity,translate] duration-200",
          align === "start" && "left-0",
          align === "center" && "left-1/2 -translate-x-1/2",
          align === "end" && "right-0",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0",
        )}
      >
        <div className="px-1 py-0.5">
          <p className="text-sm font-semibold">{tech.name}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{tech.description}</p>
        </div>
      </div>
    </motion.li>
  );
}

export function TechStack() {
  return (
    <div className="flex w-full flex-col items-center gap-6 sm:flex-row sm:gap-0">
      <p className="shrink-0 text-xl font-semibold sm:border-r-2 sm:border-foreground sm:pr-5 sm:leading-6">
        Tech Stack
      </p>
      <ul className="flex flex-1 flex-wrap justify-center gap-5 sm:ml-6 sm:justify-between sm:gap-3">
        {stack.map((tech, i) => (
          <TechItem
            key={tech.name}
            tech={tech}
            index={i}
            align={i === 0 ? "start" : i === stack.length - 1 ? "end" : "center"}
          />
        ))}
      </ul>
    </div>
  );
}
