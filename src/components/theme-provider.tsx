"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** shadcn-style wrapper around next-themes. Toggles the `dark` class on <html>. */
export function ThemeProvider(props: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider attribute="class" enableSystem={false} {...props} />;
}
