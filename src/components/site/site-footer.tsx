import Image from "next/image";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { DrawerItem, DrawerReveal } from "@/components/motion/drawer-reveal";
import { CurrentYear } from "@/components/site/current-year";
import { JobstreetIcon } from "@/components/site/jobstreet-icon";
import { sectionWidth } from "@/lib/layout";
import { site } from "@/lib/site";

const linkClass =
  "text-muted-foreground transition-colors hover:text-foreground";

/** `base` prefixes the section links: "" on the home page, "/" on other pages. */
export function SiteFooter({ base = "" }: { base?: string }) {
  return (
    <footer id="contact" className="scroll-mt-20 overflow-hidden pt-10">
      <DrawerReveal className="border-t border-border bg-card shadow-[0_-18px_40px_-24px_rgb(0_0_0/0.25)]">
        <div
          className={`${sectionWidth} grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr]`}
        >
          <DrawerItem>
            <a href={`${base}#home`} className="inline-flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt=""
                width={48}
                height={41}
                className="h-10 w-auto"
              />
              <span className="text-lg font-medium">{site.brand}</span>
            </a>
            <p className="mt-4 max-w-xs text-muted-foreground">
              Full-stack Developer building enterprise web and mobile
              applications from the Philippines.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium">
              <span
                className="size-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              Open to new opportunities
            </p>
          </DrawerItem>

          <DrawerItem>
            <nav aria-label="Footer">
              <h2 className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
                Explore
              </h2>
              <ul className="mt-4 space-y-2">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <a href={`${base}${item.href}`} className={linkClass}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </DrawerItem>

          <DrawerItem>
            <h2 className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={site.socials.email}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} inline-flex items-center gap-2`}
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4" aria-hidden="true" />
                {site.contact.location}
              </li>
              <li className="flex gap-4 pt-1">
                <a
                  href={site.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className={linkClass}
                >
                  <SiGithub className="size-6" />
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className={linkClass}
                >
                  <FaLinkedin className="size-6" />
                </a>
                <a
                  href={site.socials.jobstreet}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jobstreet profile"
                >
                  <JobstreetIcon className="size-6" />
                </a>
              </li>
            </ul>
          </DrawerItem>
        </div>

        <DrawerItem className="border-t border-border">
          <div
            className={`${sectionWidth} flex flex-col items-center justify-between gap-3 py-6 text-sm text-muted-foreground sm:flex-row`}
          >
            <p>
              © <CurrentYear /> Alro John Mercado. All rights reserved.
            </p>
            <a
              href={`${base}#home`}
              className={`${linkClass} inline-flex items-center gap-1.5`}
            >
              Back to top
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </DrawerItem>
      </DrawerReveal>
    </footer>
  );
}
