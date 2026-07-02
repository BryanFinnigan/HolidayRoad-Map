import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import NewsletterSignup from "@/components/NewsletterSignup";
import SectionHeader from "@/components/SectionHeader";
import { printableLinks, starterPackDownload } from "@/data/printableLinks";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Road Map Pages Free Christmas Printables",
  description: "Download free Holiday Road Map planner files including a gift tracker, holiday budget planner, December calendar, shipping tracker, and Christmas meal planner.",
  path: "/printables"
});

export default function PrintablesPage() {
  return (
    <>
      <Hero
        eyebrow="Road Map Pages"
        title="Free printable pages for a less stressful, more joyful season."
        description="Road Map Pages are simple, useful planning sheets for the tasks that make Christmas feel scattered: gifts, budgets, dates, shipping, meals, and last-minute reminders."
        primaryCta={{ label: "Download the starter pack", href: starterPackDownload.href }}
        secondaryCta={{ label: "See the paid planner option", href: "/planner" }}
      />
      <section className="section container" id="starter-pack">
        <SectionHeader
          eyebrow="Free planner files"
          title="Download the Road Map Pages starter pack."
          description="This MVP includes real SVG files that can be downloaded individually or as a starter-pack ZIP. Future releases can expand this into the full 20-page Road Map Pages library."
        />

        <div className="download-hero-card">
          <div>
            <p className="eyebrow">Available now</p>
            <h2>{starterPackDownload.title}</h2>
            <p>{starterPackDownload.description}</p>
          </div>
          <a className="button primary" href={starterPackDownload.href} download>
            Download free ZIP
          </a>
        </div>

        <div className="feature-grid printable-grid">
          {printableLinks.map((printable) => (
            <article className="feature-card printable-card" key={printable.title}>
              <div className="feature-icon" aria-hidden="true">▦</div>
              <p className="card-label">{printable.status}{printable.fileType ? ` · ${printable.fileType}` : ""}</p>
              <h2>{printable.title}</h2>
              <p>{printable.description}</p>
              {printable.href ? (
                <a href={printable.href} download>
                  Download {printable.fileType ?? "file"} →
                </a>
              ) : (
                <span className="muted-link">Coming soon</span>
              )}
            </article>
          ))}
        </div>

        <div className="inline-cta">
          <p>Want the full planner system when it launches?</p>
          <Link className="button primary" href="/planner">Preview the paid planner option</Link>
        </div>
      </section>
      <section className="section container">
        <NewsletterSignup />
      </section>
    </>
  );
}
