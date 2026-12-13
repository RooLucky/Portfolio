import { LayoutGrid } from "lucide-react";
import { SpotlightCard, StaggerList } from "@/components/motion/spotlight-card";
import { sectionWidth } from "@/lib/layout";
import { resume } from "@/lib/resume";

/** Systems built at work. Uses id="projects" so the header's Projects link lands here. */
export function SystemsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={`${sectionWidth} flex min-h-svh scroll-mt-20 flex-col justify-center py-24`}
    >
      <p className="flex items-center gap-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
        <LayoutGrid className="size-4" aria-hidden="true" />
        Systems built
      </p>
      <h2
        id="projects-title"
        className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
      >
        Systems I&apos;ve built.
      </h2>

      <StaggerList className="mt-12 grid gap-5 sm:grid-cols-2">
        {resume.systems.map((sys, i) => (
          <SpotlightCard
            as="li"
            index={i}
            key={sys.name}
            className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-[border-color,box-shadow] duration-500"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-foreground text-sm font-bold text-background transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115 group-hover:-rotate-6">
              {sys.short}
            </span>
            <div>
              <h3 className="font-semibold">{sys.name}</h3>
              <p className="mt-1 text-muted-foreground">{sys.description}</p>
            </div>
          </SpotlightCard>
        ))}
      </StaggerList>
    </section>
  );
}
