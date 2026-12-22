import type { ReactNode } from "react";
import { IbmLogo } from "@/components/site/ibm-logo";
import { MicrosoftLogo } from "@/components/site/microsoft-logo";
import { SiClaude, SiComptia, SiDrizzle, SiShadcnui, SiWordpress } from "react-icons/si";

/** A logo is either a file in public/tech or an inline icon. */
export type Logo = { src: string; invert?: boolean } | { icon: ReactNode; wide?: boolean };

const img = (file: string, invert = false): Logo => ({ src: `/tech/${file}.svg`, invert });

/** Every technology Alro has used, for the scrolling "Technology ecosystem" row. */
export const technologies: { name: string; logo: Logo }[] = [
  { name: "PHP", logo: img("php") },
  { name: "Laravel", logo: img("laravel") },
  { name: "Python", logo: img("python") },
  { name: "JavaScript", logo: img("javascript") },
  { name: "TypeScript", logo: img("typescript") },
  { name: "Node.js", logo: img("nodejs") },
  { name: "React", logo: img("react") },
  { name: "Next.js", logo: img("nextjs", true) },
  { name: "Angular", logo: img("angular") },
  { name: "Svelte", logo: img("svelte") },
  { name: "SolidJS", logo: img("solidjs") },
  { name: "Flutter", logo: img("flutter") },
  { name: "Tailwind CSS", logo: img("tailwindcss") },
  { name: "shadcn/ui", logo: { icon: <SiShadcnui className="size-full" /> } },
  { name: "HTML5", logo: img("html5") },
  { name: "CSS3", logo: img("css3") },
  { name: "MySQL", logo: img("mysql") },
  { name: "PostgreSQL", logo: img("postgresql") },
  { name: "Firebase", logo: img("firebase") },
  { name: "Supabase", logo: img("supabase") },
  { name: "Prisma", logo: img("prisma", true) },
  { name: "Drizzle ORM", logo: { icon: <SiDrizzle className="size-full text-[#9DBF2C]" /> } },
  { name: "Git", logo: img("git") },
  { name: "GitHub", logo: img("github", true) },
  { name: "Vercel", logo: img("vercel", true) },
  { name: "Postman", logo: img("postman") },
];

/** Logos for the certificate issuers in resume.certifications, keyed by issuer. */
export const issuerLogos: Record<string, Logo> = {
  Claude: { icon: <SiClaude className="size-full text-[#D97757]" /> },
  "Microsoft Azure": img("azure"),
  Microsoft: { icon: <MicrosoftLogo className="size-full" /> },
  Google: img("google"),
  IBM: { icon: <IbmLogo className="size-full" />, wide: true },
  CompTIA: { icon: <SiComptia className="h-auto w-full shrink-0 text-[#C8202F]" />, wide: true },
  WordPress: { icon: <SiWordpress className="size-full text-[#21759B]" /> },
};
