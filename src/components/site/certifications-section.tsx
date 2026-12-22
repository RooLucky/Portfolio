import Image from "next/image";
import { Award, Cpu } from "lucide-react";
import { Marquee } from "@/components/motion/marquee";
import { RedirectButton } from "@/components/site/redirect-button";
import { issuerLogos, technologies, type Logo } from "@/lib/ecosystem";
import { sectionWidth } from "@/lib/layout";
import { resume } from "@/lib/resume";

function LogoMark({
  logo,
  label,
  size = 48,
}: {
  logo: Logo;
  label: string;
  size?: number;
}) {
  if ("src" in logo) {
    return (
      <Image
        src={logo.src}
        alt={label}
        width={size}
        height={size}
        className={logo.invert ? "dark:invert" : undefined}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={label}
      className="flex items-center justify-center"
      style={{ width: logo.wide ? size * 2.5 : size, height: size }}
    >
      {logo.icon}
    </span>
  );
}

function RowLabel({
  icon: Icon,
  children,
}: {
  icon: typeof Award;
  children: React.ReactNode;
}) {
  return (
    <p className="mb-6 flex items-center gap-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
      <Icon className="size-4" aria-hidden="true" />
      {children}
    </p>
  );
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-title"
      className={`${sectionWidth} flex min-h-[calc(100dvh-5rem)] scroll-mt-20 flex-col justify-center py-16`}
    >
      <h2
        id="certifications-title"
        className="text-3xl font-extrabold tracking-tight sm:text-4xl"
      >
        Tools I build with &amp; credentials I&apos;ve earned.
      </h2>

      <div className="mt-14">
        <RowLabel icon={Cpu}>Technology ecosystem</RowLabel>
        <Marquee duration={100}>
          {technologies.map((t) => (
            <div
              key={t.name}
              className="marquee-card flex h-36 w-40 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card shadow-sm"
            >
              <LogoMark logo={t.logo} label={t.name} />
              <span className="text-sm font-semibold">{t.name}</span>
            </div>
          ))}
        </Marquee>
      </div>

      <div className="mt-14">
        <div className="mb-6 flex items-center justify-between">
          <p className="flex items-center gap-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            <Award className="size-4" aria-hidden="true" />
            Certifications
          </p>
          <RedirectButton href="/certifications">View Certifications</RedirectButton>
        </div>
        <Marquee reverse duration={80}>
          {resume.certifications.map((c) => (
            <div
              key={c.name}
              className="marquee-card flex h-44 w-72 flex-col items-center justify-center gap-4 rounded-xl border border-border bg-card px-6 text-center shadow-sm"
            >
              <LogoMark
                logo={issuerLogos[c.issuer]}
                label={c.issuer}
                size={44}
              />
              <span className="text-sm leading-snug font-semibold">
                {c.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {c.issuer} · {c.date}
              </span>
            </div>
          ))}
        </Marquee>
      </div>

    </section>
  );
}
