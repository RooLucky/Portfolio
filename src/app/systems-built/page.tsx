import type { Metadata } from "next";
import { LayoutGrid, MousePointerClick } from "lucide-react";
import { SiteFooter } from "@/components/site/site-footer";
import { ShowcaseGallery } from "@/components/site/showcase-gallery";
import { ShowcaseHeading } from "@/components/site/showcase-gallery";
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
      <main className="flex flex-1 flex-col w-full">
        <section aria-labelledby="showcase-title" className={`w-[90%] mx-auto`}>
          <ShowcaseHeading />
        </section>

        <div className="mx-auto w-[90%] pb-24">
          <ShowcaseGallery items={showcase} />
        </div>
      </main>
      <SiteFooter base="/" />
    </>
  );
}
