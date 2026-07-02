import type { GiftMatchResult } from "@/lib/matchGifts";

type GiftCardProps = {
  gift: GiftMatchResult;
  variant?: "recommended" | "best" | "expanded" | "close";
};

const confidenceLabels: Record<string, string> = {
  high: "Strong fit",
  medium: "Good fit",
  low: "Review fit"
};

export default function GiftCard({ gift, variant = "recommended" }: GiftCardProps) {
  const isClose = variant === "close";
  const isBest = variant === "best";
  const confidence = gift.confidence ?? "medium";
  const hasReviewNotes = gift.warnings.length > 0 || gift.hiddenReasons.length > 0;

  return (
    <article className={`gift-card ${isClose ? "gift-card-caution" : ""} ${isBest ? "gift-card-best" : ""}`}>
      <div className="gift-card-header">
        <div>
          <p className="card-label">{gift.categoryLabel} route · {gift.priceBand}</p>
          <h3>{gift.title}</h3>
        </div>
        <span className={`score-pill confidence-${confidence}`}>{confidenceLabels[confidence]}</span>
      </div>

      <dl className="gift-quick-facts">
        <div>
          <dt>Best for</dt>
          <dd>{gift.bestFor}</dd>
        </div>
        <div>
          <dt>Age fit</dt>
          <dd>{gift.ageRange}</dd>
        </div>
      </dl>

      <p>{gift.whyItWorks}</p>

      {gift.routeFitSummary ? (
        <p className="route-fit-summary"><strong>Why this route feels safer:</strong> {gift.routeFitSummary}</p>
      ) : null}

      {gift.editorialNote ? <p className="editorial-note">{gift.editorialNote}</p> : null}

      <div className="tag-list" aria-label="Gift tags">
        {gift.tags.slice(0, 7).map((tag) => <span key={tag}>{tag}</span>)}
      </div>

      <div className="match-stack">
        {gift.safetyReasons?.length > 0 ? (
          <p><strong>Appropriateness checks:</strong> {gift.safetyReasons.join(", ")}</p>
        ) : null}
        {gift.emotionalReasons?.length > 0 ? (
          <p><strong>Emotional fit:</strong> {gift.emotionalReasons.join(", ")}</p>
        ) : null}
        <p><strong>Why it ranked:</strong> {gift.rankingSummary}</p>
      </div>

      {hasReviewNotes ? (
        <div className="gift-warning" role="note">
          <strong>Review before choosing:</strong> {[...gift.hiddenReasons, ...gift.warnings].join("; ")}
        </div>
      ) : null}

      {/* Future affiliate URL goes here. Keep rel="sponsored nofollow" when real links are added. */}
      <a className="button affiliate" href="#future-affiliate-link" aria-label={`View placeholder affiliate option for ${gift.title}`}>
        Placeholder gift link
      </a>
    </article>
  );
}
