import type { Metadata } from "next";
import Link from "next/link";
import Disclosure from "@/components/Disclosure";
import FeatureCard from "@/components/FeatureCard";
import Hero from "@/components/Hero";
import NewsletterSignup from "@/components/NewsletterSignup";
import SectionHeader from "@/components/SectionHeader";
import { starterPackDownload } from "@/data/printableLinks";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Holiday Road Map",
  description: "Plan a less stressful, more joyful Christmas with GiftMatch, free Road Map Pages, MerryMap local guides, WrapLab tutorials, and The Holiday Guidebook.",
  path: "/"
});

const features = [
  {
    title: "GiftMatch",
    label: "Gift finder",
    icon: "🎁",
    href: "/giftmatch",
    description: "A v3.1 gift finder that starts with safer, cleaner picks, then lets shoppers expand into practical, timeless, cozy, goofy, and review-carefully routes."
  },
  {
    title: "Road Map Pages",
    label: "Free printables",
    icon: "▦",
    href: "/printables",
    description: "Download the free starter pack: gift tracker, holiday budget planner, December calendar, shipping deadline tracker, and Christmas meal planner."
  },
  {
    title: "The Holiday Road Map Planner",
    label: "Paid planner · coming soon",
    icon: "★",
    href: "/planner",
    description: "A future print-on-demand planner for the full September 1 through January 15 season, built for calm planning before and after the rush."
  },
  {
    title: "MerryMap",
    label: "Local discovery",
    icon: "⌖",
    href: "/merrymap",
    description: "A scalable local Christmas guide system for events, lights, markets, tree farms, free activities, date ideas, and family outings."
  },
  {
    title: "The Holiday Guidebook",
    label: "Content hub",
    icon: "✍",
    href: "/guidebook",
    description: "Magazine-like guides for gifts, wrapping, planning, decorating, hosting, and practical Christmas decisions."
  },
  {
    title: "WrapLab",
    label: "Tutorials",
    icon: "〰",
    href: "/guidebook/wrapping",
    description: "Straightforward wrapping tutorials for common gift shapes, clean corners, ribbons, bows, and awkward packages."
  }
];

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="Holiday Road Map"
        title="Your Road Map for a Calmer Christmas"
        description="Find thoughtful gifts, plan the season, print useful holiday pages, discover local events, and learn simple wrapping tricks — all in one place. Less stressful. More joyful."
        primaryCta={{ label: "Start GiftMatch", href: "/giftmatch" }}
        secondaryCta={{ label: "Download Free Planner Pages", href: starterPackDownload.href }}
      />

      <section className="section container">
        <SectionHeader
          eyebrow="The full seasonal system"
          title="One map for gifts, plans, places, and the little details."
          description="Holiday Road Map is built to grow into a trusted Christmas planning ecosystem: a precise gift finder, free planning files, a future paid planner, editorial content, local discovery pages, and downloadable tools."
        />
        <div className="feature-grid">
          {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </section>

      <section className="section container planner-download-panel">
        <div className="download-card primary-download-card">
          <p className="eyebrow">Free Road Map Pages</p>
          <h2>Start with five useful planner files.</h2>
          <p>{starterPackDownload.description}</p>
          <div className="button-row">
            <a className="button primary" href={starterPackDownload.href} download>
              Download starter pack
            </a>
            <Link className="button secondary" href="/printables">Preview the pages</Link>
          </div>
        </div>
        <div className="download-card coming-soon-card">
          <p className="eyebrow">Coming soon</p>
          <h2>The Holiday Road Map Planner</h2>
          <p>A future paid print-on-demand planner for September 1 through January 15, designed for gifts, budgets, calendars, traditions, memories, and the post-holiday reset.</p>
          <Link className="button text-link" href="/planner">View planner concept →</Link>
        </div>
      </section>

      <section className="section container split-panel">
        <div>
          <p className="eyebrow">GiftMatch v3.1</p>
          <h2>Gift recommendations should reduce stress, not add more guessing.</h2>
          <p>GiftMatch now starts with the safest road stops first, then lets users expand into more thoughtful options, different gift routes, and clearly marked review-carefully detours. It is powered by structured GiftGraph starter data so the experience can grow into a larger affiliate-friendly system later.</p>
          <div className="button-row">
            <Link className="button primary" href="/giftmatch">Try the matcher</Link>
            <Link className="button text-link" href="/gifts/by-budget/under-50">Browse gifts under $50</Link>
          </div>
        </div>
        <Disclosure />
      </section>

      <section className="section container">
        <NewsletterSignup />
      </section>
    </>
  );
}
