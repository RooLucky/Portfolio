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
  pages: ShowcasePage[];
};

export const showcase: ShowcaseItem[] = [
  {
    id: "alro-dev-ticketing",
    title: "alro.dev Ticketing Portal",
    pages: [
      { label: "Brochure", image: "/systems/alro-dev-ticketing.png", width: 2480, height: 3508 },
      { label: "Brochure", image: "/systems/alro-dev-ticketing-api.png", width: 2480, height: 3508 }
    ],
  },
  {
    id: "dms-brochure",
    title: "Document Management System",
    pages: [{ label: "Brochure", image: "/systems/dms-brochure.png", width: 2480, height: 3508 }],
  },

  {
    id: "sti-legazpi-e-library",
    title: "STI Legazpi E-Library",
    pages: [{ label: "Content Management System", image: "/systems/sti-legazpi-e-library.png", width: 2524, height: 4640 }],
  },
  {
    id: "beacon-expo-2025",
    title: "Beacon Expo 2025",
    pages: [{ label: "Event Registration System", image: "/systems/beacon-expo-2025.jpeg", width: 1794, height: 2999 }],
  },
  {
    id: "desco",
    title: "DESCO",
    pages: [{ label: "Asset Management System", image: "/systems/desco.png", width: 2482, height: 6825 }],
  },
  {
    id: "marino-world",
    title: "Marino World",
    pages: [
      { label: "Headless UI", image: "/systems/marino-world.png", width: 2523, height: 5745 },
      { label: "News page", image: "/systems/marino-world.png", width: 2523, height: 1560 },
    ],
  },
  {
    id: "tiripon-spring-resort",
    title: "Tiripon Spring Resort",
    pages: [{ label: "Landing page", image: "/systems/tiripon-spring-resort.png", width: 2484, height: 7161 }],
  },
  {
    id: "throttle-rentals",
    title: "Throttle Rentals",
    pages: [{ label: "Rental Management System", image: "/systems/throttle-rentals.jpg", width: 1702, height: 6375 }],
  },
  {
    id: "bindays-diner",
    title: "Bindays Diner",
    pages: [
      { label: "Landing page", image: "/systems/bindays-diner.png", width: 2084, height: 8000 },
      { label: "Menu page", image: "/systems/bindays-diner-menu.png", width: 2400, height: 3928 },
    ],
  },
  {
    id: "ctrl-alt-work",
    title: "CTRL ALT WORK",
    pages: [{ label: "Coworking Space", image: "/systems/ctrl-alt-work.png", width: 2485, height: 3611 }],
  },
];

/** Short label for a card: the single page's type, or how many pages there are. */
export function pagesLabel(item: ShowcaseItem) {
  return item.pages.length === 1 ? item.pages[0].label : `${item.pages.length} pages`;
}
