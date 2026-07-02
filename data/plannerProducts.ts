export type PlannerProduct = {
  title: string;
  label: string;
  description: string;
  href: string;
  status: "Available now" | "Coming soon";
  cta: string;
};

export const plannerProducts: PlannerProduct[] = [
  {
    title: "Road Map Pages Starter Pack",
    label: "Free planner files",
    description: "Five free SVG planner pages for the early Holiday Road Map audience: gift tracker, budget planner, December calendar, shipping tracker, and meal planner.",
    href: "/downloads/road-map-pages-starter-pack.zip",
    status: "Available now",
    cta: "Download free starter pack"
  },
  {
    title: "The Holiday Road Map Planner",
    label: "Paid planner option",
    description: "A future print-on-demand September 1 through January 15 planner for full-season Christmas planning, reflection, lists, calendars, and resets.",
    href: "#paid-planner-coming-soon",
    status: "Coming soon",
    cta: "Preview coming soon planner"
  }
];
