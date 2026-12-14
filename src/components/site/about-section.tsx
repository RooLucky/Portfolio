import { sectionWidth } from "@/lib/layout";
import { Briefcase, GraduationCap, Sparkles } from "lucide-react";
import { Reveal, RevealGroup, RevealWords } from "@/components/motion/reveal";
import { resume } from "@/lib/resume";

function Heading({
  icon: Icon,
  children,
}: {
  icon: typeof Briefcase;
  children: React.ReactNode;
}) {
  return (
    <Reveal
      as="h3"
      kind="up"
      className="mb-5 flex items-center gap-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase"
    >
      <Icon className="size-4" aria-hidden="true" />
      {children}
    </Reveal>
  );
}

/** Timeline rail that draws itself from top to bottom. */
function Rail() {
  return (
    <Reveal
      as="span"
      kind="line"
      aria-hidden="true"
      className="absolute top-0 left-0 h-full w-0.5 origin-top bg-border"
    />
  );
}

/** Timeline dot that pops in. */
function Dot() {
  return (
    <Reveal
      as="span"
      kind="pop"
      aria-hidden="true"
      className="absolute top-2 -left-[29px] size-3 rounded-full bg-foreground"
    />
  );
}

/**
 * Entrance (once the section fills the screen): label, then the heading word
 * by word, the summary, the AI tool chips popping in, and finally the two
 * timelines: rails draw down while entries slide in from their own side
 * (Experience from the left, Education from the right).
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className={`${sectionWidth} flex min-h-[calc(100dvh-5rem)] scroll-mt-20 flex-col justify-center md:pt-10 pt-4`}
    >
      <RevealGroup stagger={0.14}>
        <Reveal
          as="p"
          kind="up"
          className="text-sm font-semibold tracking-widest text-muted-foreground uppercase"
        >
          About me
        </Reveal>
        <Reveal
          as="h2"
          kind="fade"
          stagger={0.06}
          id="about-title"
          className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          <RevealWords text="Building software for real clients." />
        </Reveal>
        <Reveal
          as="p"
          kind="up"
          className="mt-6 text-lg leading-relaxed font-medium"
        >
          {resume.summary}
        </Reveal>
        <Reveal
          as="ul"
          kind="fade"
          stagger={0.07}
          aria-label="AI tools"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <Reveal
            as="li"
            kind="left"
            className="flex items-center gap-1.5 pr-1 text-sm font-semibold tracking-widest text-muted-foreground uppercase"
          >
            <Sparkles className="size-4" aria-hidden="true" />
            AI tools
          </Reveal>
          {resume.aiTools.map((tool) => (
            <Reveal
              as="li"
              kind="pop"
              key={tool}
              className="rounded-full bg-muted px-3 py-1 text-sm"
            >
              {tool}
            </Reveal>
          ))}
        </Reveal>

        <Reveal
          kind="fade"
          stagger={0.2}
          className="mt-12 grid gap-14 md:grid-cols-2"
        >
          <Reveal kind="fade" stagger={0.12}>
            <Heading icon={Briefcase}>Experience</Heading>
            <Reveal
              as="ol"
              kind="fade"
              stagger={0.15}
              className="relative space-y-6 pl-6"
            >
              <Rail />
              {resume.experience.map((job) => (
                <Reveal
                  as="li"
                  kind="left"
                  stagger={0.08}
                  key={job.role + job.company}
                  className="relative"
                >
                  <Dot />
                  <p className="font-semibold">{job.role}</p>
                  <p className="text-muted-foreground">
                    {job.company} · {job.period}
                  </p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 marker:text-muted-foreground">
                    {job.highlights.map((h) => (
                      <Reveal as="li" kind="left" key={h}>
                        {h}
                      </Reveal>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </Reveal>
          </Reveal>

          <Reveal kind="fade" stagger={0.12}>
            <Heading icon={GraduationCap}>Education</Heading>
            <Reveal
              as="ol"
              kind="fade"
              stagger={0.15}
              className="relative space-y-6 pl-6"
            >
              <Rail />
              {resume.education.map((ed) => (
                <Reveal
                  as="li"
                  kind="right"
                  stagger={0.08}
                  key={ed.degree}
                  className="relative"
                >
                  <Dot />
                  <p className="font-semibold">{ed.degree}</p>
                  <p className="text-muted-foreground">{ed.school}</p>
                  <p className="text-muted-foreground">{ed.period}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {ed.notes.map((note) => (
                      <Reveal
                        as="li"
                        kind="pop"
                        key={note}
                        className="rounded-full bg-muted px-3 py-1 text-sm"
                      >
                        {note}
                      </Reveal>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </Reveal>
          </Reveal>
        </Reveal>
      </RevealGroup>
    </section>
  );
}
