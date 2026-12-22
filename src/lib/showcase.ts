/**
 * Projects shown on /systems-built. Each project is one card; its drawer shows
 * every page in `pages`, in order (the first page is also the card preview).
 * Files live in public/systems/. Each `id` is static and doubles as the page
 * anchor (/systems-built#<id>). `width` and `height` are the image's real
 * pixel size, so the page can reserve space before it loads.
 */
export type ShowcasePage = {
  label: string;
  image: string;
  width: number;
  height: number;
};

export type ShowcaseItem = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  credit?: { label: string; url: string };
  pages: ShowcasePage[];
};

export const showcase: ShowcaseItem[] = [
  {
    id: "salmen",
    title: "SALMEN Eyewear",
    description:
      "A Shopify e-commerce store for premium performance cycling sunglasses. Features product filtering by category, cart management and PayPal checkout.",
    tech: ["Shopify", "Liquid", "JavaScript", "CSS"],
    pages: [
      {
        label: "Storefront",
        image: "/systems/salmen.webp",
        width: 1988,
        height: 2000,
      },
    ],
  },
  {
    id: "alro-dev-ticketing",
    title: "alro.dev Ticketing Portal",
    description:
      "A support ticketing system that creates, assigns and tracks tickets from request to resolution, with status updates and reporting.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "AWS RDS", "AWS S3"],
    pages: [
      {
        label: "Brochure",
        image: "/systems/alro-dev-ticketing.png",
        width: 2480,
        height: 3508,
      },
      {
        label: "API Docs",
        image: "/systems/alro-dev-ticketing-api.png",
        width: 2480,
        height: 3508,
      },
    ],
  },
  {
    id: "dms-brochure",
    title: "Document Management System",
    description:
      "An enterprise DMS for organizing, versioning and retrieving documents across departments with role-based access control.",
    tech: ["Next.js", "Nuxt.js", "TypeScript", "AWS RDS", "AWS S3"],
    pages: [
      {
        label: "Brochure",
        image: "/systems/dms-brochure.png",
        width: 2480,
        height: 3508,
      },
    ],
  },
  {
    id: "sti-legazpi-e-library",
    title: "STI Legazpi E-Library",
    description:
      "A headless CMS-powered digital library for STI Legazpi, managing books, resources and announcements through an admin panel with a public-facing API.",
    tech: ["Angular", "TypeScript", "Firebase", "Firebase Storage"],
    pages: [
      {
        label: "Content Management System",
        image: "/systems/sti-legazpi-e-library.png",
        width: 2524,
        height: 4640,
      },
    ],
  },
  {
    id: "beacon-expo-2025",
    title: "Beacon Expo 2025",
    description:
      "An event registration and management system for Beacon Expo 2025, handling attendee sign-ups, QR check-in and real-time analytics.",
    tech: ["Next.js", "TypeScript", "Supabase", "Supabase Storage"],
    pages: [
      {
        label: "Event Registration System",
        image: "/systems/beacon-expo-2025.jpeg",
        width: 1794,
        height: 2999,
      },
    ],
  },
  {
    id: "desco",
    title: "DESCO",
    description:
      "An asset management system for tracking, maintaining and reporting on company equipment and infrastructure across multiple locations.",
    tech: ["Next.js", "TypeScript", "Supabase", "Supabase Storage"],
    pages: [
      {
        label: "Asset Management System",
        image: "/systems/desco.png",
        width: 2482,
        height: 6825,
      },
    ],
  },
  {
    id: "marino-world",
    title: "Marino World",
    description:
      "A headless UI website for Marino World, delivering content through a decoupled front-end with a CMS-driven backend for pages and news articles.",
    tech: ["Next.js", "TypeScript", "Supabase", "Supabase Storage"],
    pages: [
      {
        label: "Headless UI",
        image: "/systems/marino-world.png",
        width: 2523,
        height: 5745,
      },
      {
        label: "News page",
        image: "/systems/marino-world.png",
        width: 2523,
        height: 1560,
      },
    ],
  },
  {
    id: "tiripon-spring-resort",
    title: "Tiripon Spring Resort",
    description:
      "A landing page and booking inquiry site for Tiripon Spring Resort, showcasing amenities, room types and location with a contact form.",
    tech: ["Next.js", "TypeScript", "Supabase", "Supabase Storage"],
    pages: [
      {
        label: "Landing page",
        image: "/systems/tiripon-spring-resort.png",
        width: 2484,
        height: 7161,
      },
    ],
  },
  {
    id: "throttle-rentals",
    title: "Throttle Rentals",
    description:
      "A rental management system for motorcycle and vehicle rentals, handling inventory, bookings, availability and customer records.",
    tech: ["Next.js", "TypeScript", "Google Drive", "Google Sheets", "SWR", "googleapis"],
    pages: [
      {
        label: "Rental Management System",
        image: "/systems/throttle-rentals.jpg",
        width: 1702,
        height: 6375,
      },
    ],
  },
  {
    id: "bindays-diner",
    title: "Bindays Diner",
    description:
      "A restaurant website with an online menu, gallery and contact page for Bindays Diner, designed to attract walk-in and delivery customers.",
    tech: ["Next.js", "TypeScript", "Cloudflare R2", "Neon DB"],
    pages: [
      {
        label: "Landing page",
        image: "/systems/bindays-diner.png",
        width: 2084,
        height: 8000,
      },
      {
        label: "Menu page",
        image: "/systems/bindays-diner-menu.png",
        width: 2400,
        height: 3928,
      },
    ],
  },
  {
    id: "ctrl-alt-work",
    title: "CTRL ALT WORK",
    description:
      "A coworking space website with membership plans, space booking, amenities showcase and an inquiry form for CTRL ALT WORK.",
    tech: ["Next.js", "TypeScript", "Cloudflare R2", "Neon DB"],
    pages: [
      {
        label: "Coworking Space",
        image: "/systems/ctrl-alt-work.png",
        width: 2485,
        height: 3611,
      },
    ],
  },
  {
    id: "remove-bg",
    title: "Remove Background",
    description:
      "An AI-powered background removal tool with a Next.js frontend and Python backend. Supports PNG, JPG and WebP up to 100 MB, with custom background colors or images, edge softening, and optional AI enhancement using OpenAI image models. Images are processed in memory and never stored.",
    tech: ["Next.js", "Python", "OpenAI API", "Tailwind CSS"],
    credit: { label: "danielgatis/rembg", url: "https://github.com/danielgatis/rembg" },
    pages: [
      {
        label: "App",
        image: "/systems/remove-bg.webp",
        width: 2000,
        height: 1533,
      },
    ],
  },
];

/** Short label for a card: the single page's type, or how many pages there are. */
export function pagesLabel(item: ShowcaseItem) {
  return item.pages.length === 1
    ? item.pages[0].label
    : `${item.pages.length} pages`;
}
