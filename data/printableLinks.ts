export type PrintableLink = {
  title: string;
  description: string;
  status: "Free download" | "Coming soon";
  href?: string;
  fileType?: "SVG" | "ZIP";
};

export const starterPackDownload = {
  title: "Road Map Pages Starter Pack",
  href: "/downloads/road-map-pages-starter-pack.zip",
  fileType: "ZIP" as const,
  description: "Download five free SVG planning pages: gift tracker, holiday budget planner, December calendar, shipping deadline tracker, and Christmas meal planner."
};

export const printableLinks: PrintableLink[] = [
  {
    title: "Gift Tracker",
    description: "Track recipients, ideas, ordered items, arrivals, wrapping status, and thank-you notes.",
    status: "Free download",
    href: "/road-map-pages/starter-pack/gift-tracker.svg",
    fileType: "SVG"
  },
  {
    title: "Holiday Budget Planner",
    description: "Plan gifts, meals, travel, décor, cards, shipping, and last-minute extras in one place.",
    status: "Free download",
    href: "/road-map-pages/starter-pack/holiday-budget-planner.svg",
    fileType: "SVG"
  },
  {
    title: "December Calendar Page",
    description: "A printable monthly route map for parties, school events, shipping dates, and family traditions.",
    status: "Free download",
    href: "/road-map-pages/starter-pack/december-calendar-page.svg",
    fileType: "SVG"
  },
  {
    title: "Shipping Deadline Tracker",
    description: "A clean checklist for order dates, ship-by reminders, arrivals, local pickup, and wrapping status.",
    status: "Free download",
    href: "/road-map-pages/starter-pack/shipping-deadline-tracker.svg",
    fileType: "SVG"
  },
  {
    title: "Christmas Meal Planner",
    description: "Map appetizers, mains, sides, desserts, drinks, groceries, and prep timing.",
    status: "Free download",
    href: "/road-map-pages/starter-pack/christmas-meal-planner.svg",
    fileType: "SVG"
  }
];
