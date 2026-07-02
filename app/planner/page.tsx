import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { plannerProducts } from "@/data/plannerProducts";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "The Holiday Road Map Planner",
  description: "Preview the Holiday Road Map Planner, a coming soon paid Christmas planner built around the September 1 through January 15 season, plus free Road Map Pages.",
  path: "/planner"
});

const months = [
  {
    title: "September: Set the Route",
    description: "Define the season, rough budget, travel plans, gift list, card list, traditions, and the first no-rush shopping ideas."
  },
  {
    title: "October: Prepare the Season",
    description: "Refine recipient notes, start printables, compare gift ideas, map events, plan décor, and set the early shipping strategy."
  },
  {
    title: "November: Shop and Schedule",
    description: "Move from ideas to decisions: track orders, sale windows, local pickup, meals, party dates, and wrapping supplies."
  },
  {
    title: "December: Celebrate",
    description: "Keep the month visible with calendars, hosting notes, gift status, school events, travel reminders, and room for small memories."
  },
  {
    title: "January 1–15: Reset and Remember",
    description: "Capture what worked, note returns, save addresses, track thank-you notes, organize decorations, and preserve ideas for next year."
  }
];

export default function PlannerPage() {
  return (
    <>
      <Hero
        eyebrow="The Holiday Road Map Planner"
        title="A Christmas planner that starts before the rush and ends after the reset."
        description="The paid planner option is coming soon. For now, start with the free Road Map Pages starter pack and preview the September 1 through January 15 planning system."
        primaryCta={{ label: "Download free starter pages", href: "/downloads/road-map-pages-starter-pack.zip" }}
        secondaryCta={{ label: "Preview paid planner", href: "#paid-planner-coming-soon" }}
      />

      <section className="section container">
        <SectionHeader
          eyebrow="Planner options"
          title="Start free now. Follow the paid planner as it develops."
          description="Holiday Road Map can support both free downloadable planning pages and a more complete paid planner product. This page now gives each option a clear place in the ecosystem."
        />
        <div className="product-option-grid">
          {plannerProducts.map((product) => (
            <article
              id={product.status === "Coming soon" ? "paid-planner-coming-soon" : undefined}
              className={`product-option-card ${product.status === "Coming soon" ? "coming-soon-card" : ""}`}
              key={product.title}
            >
              <p className="card-label">{product.label} · {product.status}</p>
              <h2>{product.title}</h2>
              <p>{product.description}</p>
              {product.status === "Available now" ? (
                <a className="button primary" href={product.href} download>{product.cta}</a>
              ) : (
                <Link className="button secondary" href={product.href}>{product.cta}</Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <SectionHeader
          eyebrow="Planner route"
          title="September 1 to January 15, organized by the way the season really unfolds."
          description="The full paid planner will give the holiday season a beginning, a route, a celebration window, and a calm landing after Christmas."
        />
        <div className="timeline-list">
          {months.map((month) => (
            <article className="timeline-card" key={month.title}>
              <h2>{month.title}</h2>
              <p>{month.description}</p>
            </article>
          ))}
        </div>
        <div className="product-cta-card">
          <p className="eyebrow">Future print-on-demand product</p>
          <h2>The Holiday Road Map Planner</h2>
          <p>Coming soon: connect this area to a paid planner page, print-on-demand storefront, preorder form, or Road Map Letter waitlist when the product design is ready.</p>
          {/* Future paid planner link goes here. */}
          <Link className="button primary" href="/printables">Use the free starter pages first</Link>
        </div>
      </section>
    </>
  );
}
