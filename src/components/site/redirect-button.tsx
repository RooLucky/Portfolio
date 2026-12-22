"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function RedirectButton({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      if (loading) return;
      setLoading(true);
      setTimeout(() => {
        router.push(href);
      }, 3000);
    },
    [href, loading, router],
  );

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className={cn(
        "flex items-center gap-1.5 text-xs bg-muted px-2 py-1.5 rounded-full transition-all duration-300",
        loading && "bg-foreground text-background",
        className,
      )}
    >
      {loading ? (
        <>
          Redirecting
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        </>
      ) : (
        <>
          {children}
          <ArrowRight className="size-4" aria-hidden="true" />
        </>
      )}
    </button>
  );
}
