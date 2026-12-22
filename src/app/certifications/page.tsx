"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, X } from "lucide-react";
import { sectionWidth } from "@/lib/layout";
import { resume } from "@/lib/resume";
import { issuerLogos, type Logo } from "@/lib/ecosystem";

function LogoMark({ logo, label, size = 44 }: { logo: Logo; label: string; size?: number }) {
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

export default function CertificationsPage() {
  const [openPdf, setOpenPdf] = useState<string | null>(null);
  const [openTitle, setOpenTitle] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
  }, []);

  return (
    <>
      <div className={`${sectionWidth} min-h-screen pt-28 pb-16`}>
        <Link
          href="/#certifications"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" /> Back to Home
        </Link>

        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          Certifications
        </h1>
        <p className="mt-3 text-muted-foreground">
          Click a certificate to view the full document.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resume.certifications.map((cert, i) => (
            <motion.button
              key={cert.name}
              type="button"
              onClick={() => {
                if (cert.pdf) {
                  setOpenPdf(cert.pdf);
                  setOpenTitle(cert.name);
                }
              }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-8 text-center shadow-sm transition-shadow hover:shadow-md cursor-pointer"
            >
              {issuerLogos[cert.issuer] && (
                <LogoMark logo={issuerLogos[cert.issuer]} label={cert.issuer} size={48} />
              )}
              <span className="text-sm font-semibold leading-snug">{cert.name}</span>
              <span className="text-xs text-muted-foreground">
                {cert.issuer} · {cert.date}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* PDF Modal */}
      {openPdf && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setOpenPdf(null)}
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-4xl h-[85vh] rounded-xl bg-background shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-sm font-semibold truncate pr-4">{openTitle}</h2>
              <button
                type="button"
                onClick={() => setOpenPdf(null)}
                className="shrink-0 rounded-full p-1.5 hover:bg-muted transition-colors"
              >
                <X className="size-5" />
              </button>
            </div>
            <iframe
              src={
                isMobile
                  ? `https://docs.google.com/gview?url=${encodeURIComponent(window.location.origin + openPdf)}&embedded=true`
                  : openPdf
              }
              title={openTitle}
              className="size-full"
              style={{ height: "calc(100% - 57px)" }}
            />
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
