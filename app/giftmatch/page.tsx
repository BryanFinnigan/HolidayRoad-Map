import type { Metadata } from "next";
import Disclosure from "@/components/Disclosure";
import GiftMatcher from "@/components/GiftMatcher";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "GiftMatch Christmas Gift Finder",
  description: "Use GiftMatch v3 to find safer, more emotionally precise Christmas gift ideas by recipient, age, work or life role, relationship, budget, gift message, and avoidances.",
  path: "/giftmatch"
});

export default function GiftMatchPage() {
  return (
    <>
      <Hero
        eyebrow="GiftMatch"
        title="Find a thoughtful gift without wandering every aisle."
        description="GiftMatch helps you choose safer, more thoughtful gifts first, then expand into alternate routes. It weighs age, budget, relationship, work or life role, avoidances, and the message you want the gift to send."
        primaryCta={{ label: "Use the matcher", href: "#matcher" }}
        secondaryCta={{ label: "Browse gifts for mom", href: "/gifts/for-mom" }}
      />
      <section id="matcher" className="section container">
        <SectionHeader
          eyebrow="Precision + discovery"
          title="A calmer gift finder with expandable routes"
          description="Start with clean, low-stress road stops, then expand into more thoughtful options, style routes, and clearly marked review-carefully detours. This keeps discovery open without making risky gifts feel equal to clean matches."
        />
        <GiftMatcher />
      </section>
      <section className="section container compact-section">
        <Disclosure />
      </section>
    </>
  );
}
