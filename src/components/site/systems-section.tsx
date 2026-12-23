import Image from "next/image";
import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { Marquee } from "@/components/motion/marquee";
import { SpotlightCard, StaggerList } from "@/components/motion/spotlight-card";
import { RedirectButton } from "@/components/site/redirect-button";
import { sectionWidth } from "@/lib/layout";
import { resume } from "@/lib/resume";
import { showcase } from "@/lib/showcase";

/** Systems built at work. Uses id="projects" so the header's Projects link lands here. */
export function SystemsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className={`${sectionWidth} flex min-h-[calc(100dvh-5rem)] scroll-mt-20 flex-col justify-center pt-4`}
    >
      <div className="flex flex-wrap items-center justify-start gap-4">
        <p className="flex items-center gap-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
          <LayoutGrid className="size-4" aria-hidden="true" />
          Systems built
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
        <h2
          id="projects-title"
          className="text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          Systems I&apos;ve built.
        </h2>
        <RedirectButton href="/systems-built">
          View Projects
        </RedirectButton>
      </div>

      {/* Live projects: hero screenshots sliding past, grab to scrub. */}
      <div className="mt-10">
        <p className="mb-5 text-sm font-medium text-muted-foreground">
          Featured work
        </p>
        <Marquee duration={65} className="py-1">
          {showcase.map((project) => (
            <Link
              key={project.id}
              href={`/systems-built#${project.id}`}
              className="group/slide mx-3 block w-72 shrink-0"
            >
              <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-muted shadow-sm transition-shadow duration-300 group-hover/slide:shadow-lg">
                <Image
                  src={project.pages[0].image}
                  alt={project.title}
                  fill
                  sizes="288px"
                  className="object-cover object-top transition-transform duration-500 group-hover/slide:scale-105"
                />
              </div>
              <p className="mt-2 text-sm font-medium">{project.title}</p>
            </Link>
          ))}
        </Marquee>
      </div>

      <StaggerList className="mt-12 grid gap-5 sm:grid-cols-2">
        {resume.systems.map((sys, i) => (
          <SpotlightCard
            as="li"
            index={i}
            key={sys.name}
            className="flex gap-4 rounded-xl border border-border bg-card p-5 transition-[border-color,box-shadow] duration-500"
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-md bg-foreground text-sm font-bold text-background transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-115 group-hover:-rotate-6">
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
