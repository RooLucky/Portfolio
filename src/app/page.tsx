import { sectionWidth } from "@/lib/layout";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { AboutSection } from "@/components/site/about-section";
import { CertificationsSection } from "@/components/site/certifications-section";
import { SystemsSection } from "@/components/site/systems-section";
import {
  HeroTextEntrance,
  HeroPhotoEntrance,
} from "@/components/motion/hero-entrance";
import { GsapScroll } from "@/components/motion/gsap-scroll";
import { JobstreetIcon } from "@/components/site/jobstreet-icon";
import { ProfileBubble } from "@/components/site/profile-bubble";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { TechStack } from "@/components/site/tech-stack";
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <GsapScroll />
      <SiteHeader />
      <main className="flex flex-1 flex-col">
        <section
          id="home"
          aria-labelledby="hero-title"
          className={`${sectionWidth} flex min-h-[calc(100svh_-_5rem)] scroll-mt-20 flex-col justify-center gap-16 pt-4 pb-24 md:pt-12 md:pb-12`}
        >
          <div className="flex flex-col-reverse items-center justify-between gap-10 md:flex-row">
            <HeroTextEntrance>
              <div className="max-w-sm text-center md:text-left">
                <h1
                  id="hero-title"
                  className="text-4xl leading-[1.05] font-extrabold tracking-tight sm:text-[3.25rem]"
                >
                  <TypewriterEffect
                    words={[
                      { text: "Full" },
                      { text: "Stack" },
                      { text: "Developer" },
                    ]}
                    className="text-4xl font-extrabold tracking-tight sm:text-[3.25rem] !justify-start"
                    cursorClassName="bg-foreground h-8 sm:h-12"
                  />
                </h1>
                <p className="mt-5 text-lg leading-relaxed font-medium">
                  Hi, I&apos;m Alro John. A Full stack Developer based in
                  Philippines. <span aria-hidden="true">📍</span>
                </p>
                <div className="mt-5 flex justify-center gap-4 md:justify-start">
                  <a
                    href={site.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="transition-transform hover:-translate-y-1"
                  >
                    <SiGithub className="size-8" />
                  </a>
                  <a
                    href={site.socials.jobstreet}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Jobstreet profile"
                    className="transition-transform hover:-translate-y-1"
                  >
                    <JobstreetIcon className="size-8" />
                  </a>
                  <a
                    href={site.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="transition-transform hover:-translate-y-1"
                  >
                    <FaLinkedin className="size-8 text-[#0A66C2]" />
                  </a>
                  <a
                    href={site.socials.email}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Email Alro (opens Gmail)"
                    className="transition-transform hover:-translate-y-1"
                  >
                    <SiGmail className="size-8 text-[#EA4335]" />
                  </a>
                </div>
              </div>
            </HeroTextEntrance>
            <HeroPhotoEntrance>
              <ProfileBubble />
            </HeroPhotoEntrance>
          </div>
          <TechStack />
        </section>
        <AboutSection />
        <CertificationsSection />
        <SystemsSection />
      </main>
      <SiteFooter />
    </>
  );
}
