"use client";

import { useState } from "react";
import Image from "next/image";
import { VolumeX } from "lucide-react";
import { VideoPreview } from "@/components/site/video-preview";
import { cn } from "@/lib/utils";

type Tech = {
  name: string;
  /** Full-colour logo from devicon (public/tech/*.svg). */
  file: string;
  invertInDark?: boolean;
  description: string;
  /** YouTube video id shown in the hover tooltip. */
  videoId?: string;
};

const stack: Tech[] = [
  {
    name: "Firebase",
    file: "firebase",
    description: "Google's backend platform: auth, realtime database, storage and hosting without running your own servers.",
    videoId: "vAoB4VbhRzM",
  },
  {
    name: "PostgreSQL",
    file: "postgresql",
    description: "A powerful open-source relational database for structured data, complex queries and reliable transactions.",
    videoId: "n2Fluyr3lbc",
  },
  {
    name: "TypeScript",
    file: "typescript",
    description: "JavaScript with static types, catching bugs before runtime and making large codebases easier to maintain.",
    videoId: "zQnBQ4tB3ZA",
  },
  {
    name: "JavaScript",
    file: "javascript",
    description: "The language of the web, powering interactive pages in the browser and servers through Node.js.",
    videoId: "lkIFF4maKMU",
  },
  {
    name: "Angular",
    file: "angular",
    description: "Google's full-featured framework for building large, structured single-page web applications.",
    videoId: "Ata9cSC2WpM",
  },
  {
    name: "SolidJS",
    file: "solidjs",
    description: "A fast reactive UI library with fine-grained updates and no virtual DOM.",
    videoId: "hw3Bx5vxKl0",
  },
  {
    name: "Next.js",
    file: "nextjs",
    invertInDark: true,
    description: "The React framework for production: routing, server rendering and full-stack features built in.",
    videoId: "Sklc_fQBmcs",
  },
  {
    name: "Svelte",
    file: "svelte",
    description: "A compiler-based UI framework that turns components into small, fast vanilla JavaScript.",
    videoId: "rv3Yq-B8qp4",
  },
  {
    name: "Laravel",
    file: "laravel",
    description: "A PHP framework for building web apps and APIs, with routing, an ORM, auth and queues included.",
    videoId: "rIfdg_Ot-LI",
  },
  {
    name: "Tailwind CSS",
    file: "tailwindcss",
    description: "A utility-first CSS framework for styling directly in markup with a consistent design system.",
    videoId: "mr15Xzb1Ook",
  },
];

function TechItem({ tech, align }: { tech: Tech; align: "start" | "center" | "end" }) {
  const [open, setOpen] = useState(false);
  // Videos always try to play with sound. Browsers may refuse until the
  // visitor has clicked or tapped the page; then a hint is shown.
  const [canPlaySound, setCanPlaySound] = useState(true);
  const show = () => {
    setCanPlaySound(navigator.userActivation?.hasBeenActive ?? true);
    setOpen(true);
  };
  return (
    <li
      className="relative"
      onPointerEnter={show}
      onPointerLeave={() => setOpen(false)}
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

      {/* Always rendered (only hidden) so the video is loaded before the first hover. */}
      <div
        id={`tech-tip-${tech.file}`}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute bottom-full z-30 mb-3 w-72 rounded-xl border border-border bg-popover p-2.5 text-popover-foreground shadow-xl transition-[opacity,translate] duration-200",
          align === "start" && "left-0",
          align === "center" && "left-1/2 -translate-x-1/2",
          align === "end" && "right-0",
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0",
        )}
      >
        {tech.videoId && (
          <>
            <VideoPreview videoId={tech.videoId} active={open} />
            {!canPlaySound && (
              <p className="mt-2 flex items-center gap-1.5 px-1 text-[11px] text-muted-foreground">
                <VolumeX className="size-3.5" aria-hidden="true" />
                Click anywhere on the page to turn on sound
              </p>
            )}
          </>
        )}
        <div className={cn("px-1 pb-0.5", tech.videoId && "pt-2.5")}>
          <p className="text-sm font-semibold">{tech.name}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{tech.description}</p>
        </div>
      </div>
    </li>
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
            align={i === 0 ? "start" : i === stack.length - 1 ? "end" : "center"}
          />
        ))}
      </ul>
    </div>
  );
}
