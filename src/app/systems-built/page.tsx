import type { Metadata } from "next";
import { LayoutGrid, MousePointerClick } from "lucide-react";
import { SiteFooter } from "@/components/site/site-footer";
import { ShowcaseGallery } from "@/components/site/showcase-gallery";
import { SiteHeader } from "@/components/site/site-header";
import { showcase } from "@/lib/showcase";

export const metadata: Metadata = {
  title: "Systems Built — Alro Mercado",
  description:
    "Full-page screenshots of systems, websites and brochures built by Alro John Mercado.",
};

export default function SystemsBuiltPage() {
  return (
    <>
      <SiteHeader base="/" />
      <main className="flex flex-1 flex-col">
        <section aria-labelledby="showcase-title" className={`w-[90%] mx-auto`}>
          <p className="mt-8 flex items-center gap-2 text-sm font-semibold tracking-widest text-muted-foreground uppercase">
            <LayoutGrid className="size-4" aria-hidden="true" />
            Systems built
          </p>
          <h1
            id="showcase-title"
            className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            The showcase.
          </h1>
          <p className="mt-4 flex items-center gap-2 text-muted-foreground">
            <MousePointerClick className="size-4 shrink-0" aria-hidden="true" />
            Click a project to see the full page.
          </p>
        </section>

        <div className="mx-auto w-[90%] pb-24">
          <ShowcaseGallery items={showcase} />
        </div>
      </main>
      <SiteFooter base="/" />
    </>
  );
}
