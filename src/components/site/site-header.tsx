import { ThemeSwitch } from "@/components/theme-switch";
import { site } from "@/lib/site";

/** `base` prefixes the section links: "" on the home page, "/" on other pages. */
export function SiteHeader({ base = "" }: { base?: string }) {
  return (
    <header className="sticky top-0 z-20 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6">
        <a href={`${base}#home`} className="text-lg font-medium">
          {site.brand}
        </a>
        <div className="flex items-center gap-10">
          <nav aria-label="Main navigation" className="hidden gap-10 text-lg font-medium sm:flex">
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={`${base}${item.href}`}
                className="transition-colors hover:text-muted-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  );
}
