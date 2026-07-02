"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import GiftCard from "@/components/GiftCard";
import {
  GiftMatchInput,
  ageGroupOptions,
  avoidanceOptions,
  budgetOptions,
  categoryOptions,
  getGiftMatchReport,
  giftMessageOptions,
  personalityOptions,
  recipientOptions,
  relationshipOptions,
  situationOptions,
  vibeOptions,
  workRoleOptions
} from "@/lib/matchGifts";

const initialForm: GiftMatchInput = {
  recipient: "mom",
  ageGroup: "adult",
  workRole: "parent | caregiver",
  budget: "50",
  personality: "busy | practical | cozy",
  giftMessage: "you-deserve-a-break",
  relationship: "close-family",
  recipientSituation: "always-busy",
  vibe: "thoughtful | useful | low-clutter",
  categoryPreference: "any",
  avoidances: ""
};

const splitPipeValues = (value: string) =>
  value
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);

const joinPipeValues = (values: string[]) => Array.from(new Set(values)).join(" | ");

export default function GiftMatcher() {
  const [form, setForm] = useState<GiftMatchInput>(initialForm);
  const [customAvoidances, setCustomAvoidances] = useState("");
  const effectiveForm = useMemo(
    () => ({
      ...form,
      avoidances: [form.avoidances, customAvoidances].filter(Boolean).join(" | ")
    }),
    [customAvoidances, form]
  );
  const report = useMemo(() => getGiftMatchReport(effectiveForm), [effectiveForm]);
  const selectedAgeOption = ageGroupOptions.find((option) => option.value === form.ageGroup);

  function updateField(field: keyof GiftMatchInput, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function toggleMultiField(field: keyof GiftMatchInput, value: string) {
    setForm((current) => {
      const selected = splitPipeValues(current[field]);
      const next = selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value];

      return { ...current, [field]: joinPipeValues(next) };
    });
  }

  function isMultiSelected(field: keyof GiftMatchInput, value: string) {
    return splitPipeValues(form[field]).includes(value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  return (
    <div className="matcher-layout giftmatch-v3">
      <form className="planner-form giftmatch-form" onSubmit={handleSubmit}>
        <div className="giftmatch-intro-card">
          <p className="eyebrow">GiftMatch</p>
          <h2>Build the gift route</h2>
          <p>
            Tell us who you are shopping for, what the gift should say, and what to avoid. We will start with the safest road stops, then let you explore more routes.
          </p>
        </div>

        <section className="form-section-card" aria-labelledby="shopping-for-heading">
          <div className="form-section-heading">
            <span>1</span>
            <div>
              <h3 id="shopping-for-heading">Who are you shopping for?</h3>
              <p>Age, relationship, and routine prevent the most stressful mismatches.</p>
            </div>
          </div>

          <div>
            <label htmlFor="recipient">Recipient</label>
            <input
              id="recipient"
              name="recipient"
              type="text"
              value={form.recipient}
              onChange={(event: ChangeEvent<HTMLInputElement>) => updateField("recipient", event.target.value)}
              placeholder="Mom, dad, coworker, teen, niece..."
            />
            <div className="chip-group" aria-label="Common recipients">
              {recipientOptions.map((option) => (
                <button
                  className={`chip-button ${form.recipient === option.value ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={form.recipient === option.value}
                  onClick={() => updateField("recipient", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="ageGroup">Age / life stage</label>
            <select
              id="ageGroup"
              name="ageGroup"
              value={form.ageGroup}
              onChange={(event: ChangeEvent<HTMLSelectElement>) => updateField("ageGroup", event.target.value)}
            >
              {ageGroupOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <p className="field-help">{selectedAgeOption?.helper ?? "Use age to avoid gifts meant for the wrong life stage."}</p>
          </div>

          <fieldset className="chip-fieldset">
            <legend>Relationship</legend>
            <div className="chip-group">
              {relationshipOptions.map((option) => (
                <button
                  className={`chip-button ${form.relationship === option.value ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={form.relationship === option.value}
                  onClick={() => updateField("relationship", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="chip-fieldset">
            <legend>Work / life role</legend>
            <div className="chip-group">
              {workRoleOptions.map((option) => (
                <button
                  className={`chip-button ${form.workRole === option.value ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={form.workRole === option.value}
                  onClick={() => updateField("workRole", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="field-help">Optional, but helpful when daily routine matters: teacher, nurse, commuter, remote worker, parent, retiree, and more.</p>
          </fieldset>
        </section>

        <section className="form-section-card" aria-labelledby="gift-do-heading">
          <div className="form-section-heading">
            <span>2</span>
            <div>
              <h3 id="gift-do-heading">What should the gift do?</h3>
              <p>This gives GiftMatch the emotional reason behind the gift.</p>
            </div>
          </div>

          <fieldset className="chip-fieldset">
            <legend>What should the gift say?</legend>
            <div className="chip-group">
              {giftMessageOptions.map((option) => (
                <button
                  className={`chip-button emotion-chip ${form.giftMessage === option.value ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={form.giftMessage === option.value}
                  onClick={() => updateField("giftMessage", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="chip-fieldset">
            <legend>Recipient situation</legend>
            <div className="chip-group">
              {situationOptions.map((option) => (
                <button
                  className={`chip-button ${form.recipientSituation === option.value ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={form.recipientSituation === option.value}
                  onClick={() => updateField("recipientSituation", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="chip-fieldset">
            <legend>What are they like?</legend>
            <div className="chip-group">
              {personalityOptions.map((option) => (
                <button
                  className={`chip-button ${isMultiSelected("personality", option.value) ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={isMultiSelected("personality", option.value)}
                  onClick={() => toggleMultiField("personality", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="form-section-card" aria-labelledby="route-heading">
          <div className="form-section-heading">
            <span>3</span>
            <div>
              <h3 id="route-heading">Choose the route</h3>
              <p>Start broad, then steer toward practical, timeless, goofy, cozy, or another style.</p>
            </div>
          </div>

          <fieldset className="chip-fieldset">
            <legend>Budget</legend>
            <div className="chip-group">
              {budgetOptions.map((option) => (
                <button
                  className={`chip-button ${form.budget === option.value ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={form.budget === option.value}
                  onClick={() => updateField("budget", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <label className="visually-hidden" htmlFor="budget">Custom budget</label>
            <input
              id="budget"
              name="budget"
              type="text"
              value={form.budget}
              onChange={(event: ChangeEvent<HTMLInputElement>) => updateField("budget", event.target.value)}
              placeholder="Or type a number, like 35"
            />
          </fieldset>

          <fieldset className="chip-fieldset">
            <legend>Gift style</legend>
            <div className="chip-group">
              {categoryOptions.map((option) => (
                <button
                  className={`chip-button ${form.categoryPreference === option.value ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={form.categoryPreference === option.value}
                  onClick={() => updateField("categoryPreference", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="chip-fieldset">
            <legend>Gift vibe</legend>
            <div className="chip-group">
              {vibeOptions.map((option) => (
                <button
                  className={`chip-button ${isMultiSelected("vibe", option.value) ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={isMultiSelected("vibe", option.value)}
                  onClick={() => toggleMultiField("vibe", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="form-section-card stress-section" aria-labelledby="avoid-heading">
          <div className="form-section-heading">
            <span>4</span>
            <div>
              <h3 id="avoid-heading">Avoid stress points</h3>
              <p>Bad gifts usually come from ignored constraints. These keep risky picks out of the safest section.</p>
            </div>
          </div>

          <fieldset className="chip-fieldset">
            <legend>Avoid</legend>
            <div className="chip-group">
              {avoidanceOptions.map((option) => (
                <button
                  className={`chip-button danger-chip ${isMultiSelected("avoidances", option.value) ? "chip-button-selected" : ""}`}
                  key={option.value}
                  type="button"
                  aria-pressed={isMultiSelected("avoidances", option.value)}
                  onClick={() => toggleMultiField("avoidances", option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <label htmlFor="customAvoidances">Other avoidances</label>
            <input
              id="customAvoidances"
              name="customAvoidances"
              type="text"
              value={customAvoidances}
              onChange={(event: ChangeEvent<HTMLInputElement>) => setCustomAvoidances(event.target.value)}
              placeholder="Example: no cooking gifts, no candles, no more mugs"
            />
          </fieldset>
        </section>

        <button className="button primary" type="submit">Refresh road map</button>
        <p className="form-note">
          GiftMatch uses curated GiftGraph starter data for this MVP. Matcher combinations stay client-side so they do not create unlimited crawlable URLs.
        </p>
      </form>

      <section className="results-panel" aria-label="GiftMatch results">
        <div className="results-header route-summary-card">
          <p className="eyebrow">Your Road Map results</p>
          <h2>Best road stops first</h2>
          <p>{report.routeSummary}</p>
          <ul className="route-principles">
            {report.routePrinciples.map((principle) => <li key={principle}>{principle}</li>)}
          </ul>
          {report.activeAvoidances.length > 0 ? (
            <div className="filter-summary" role="status">
              <strong>Active avoidances:</strong> {report.activeAvoidances.join(", ")}
            </div>
          ) : null}
          {report.selectedCategoryLabel ? (
            <div className="filter-summary" role="status">
              <strong>Preferred style:</strong> {report.selectedCategoryLabel}
            </div>
          ) : null}
        </div>

        {report.bestOverall ? (
          <section className="result-category best-overall-section" aria-labelledby="best-overall-heading">
            <div className="result-category-header">
              <span className="route-badge">Best overall</span>
              <h3 id="best-overall-heading">Best overall pick</h3>
              <p className="results-note">The first card is the cleanest combined fit for age, budget, relationship, avoidances, burden, and gift message.</p>
            </div>
            <GiftCard gift={report.bestOverall} variant="best" />
          </section>
        ) : (
          <div className="matcher-empty-state" role="status">
            <h3>No clean top match found yet.</h3>
            <p>Try widening the budget, choosing a different gift message, or removing one strict avoidance.</p>
          </div>
        )}

        {report.safestBets.length > 0 ? (
          <section className="result-category" aria-labelledby="safe-bets-heading">
            <div className="result-category-header">
              <span className="route-badge">Low-stress</span>
              <h3 id="safe-bets-heading">Safest thoughtful bets</h3>
              <p className="results-note">These clean matches have no warning notes. They are designed to reduce gift stress, not add more guessing.</p>
            </div>
            <div className="gift-results-grid">
              {report.safestBets.map((gift) => <GiftCard key={gift.id} gift={gift} />)}
            </div>
          </section>
        ) : null}

        {report.expandedResults.length > 0 ? (
          <details className="expandable-results">
            <summary>Show more thoughtful options</summary>
            <div className="expandable-results-body">
              <p className="results-note">These broaden the route while still staying out of the warning section.</p>
              <div className="gift-results-grid">
                {report.expandedResults.map((gift) => <GiftCard key={gift.id} gift={gift} variant="expanded" />)}
              </div>
            </div>
          </details>
        ) : null}

        {report.categoryRoutes.length > 0 ? (
          <details className="expandable-results route-lanes">
            <summary>Explore different gift routes</summary>
            <div className="categorized-results expandable-results-body">
              {report.categoryRoutes.map((route) => (
                <section className="result-category" key={route.category} aria-labelledby={`route-${route.category}`}>
                  <div className="result-category-header">
                    <span className="route-badge">{route.label}</span>
                    <h3 id={`route-${route.category}`}>{route.label} route</h3>
                  </div>
                  <div className="gift-results-grid">
                    {route.gifts.map((gift) => <GiftCard key={`${route.category}-${gift.id}`} gift={gift} variant="expanded" />)}
                  </div>
                </section>
              ))}
            </div>
          </details>
        ) : null}

        {report.reviewCarefully.length > 0 ? (
          <details className="expandable-results review-carefully-panel">
            <summary>Review carefully</summary>
            <div className="expandable-results-body">
              <p className="results-note">These may still work, but they have a budget, fit, setup, or avoidance note. Use your judgment before choosing one.</p>
              <div className="gift-results-grid">
                {report.reviewCarefully.map((gift) => <GiftCard key={gift.id} gift={gift} variant="close" />)}
              </div>
            </div>
          </details>
        ) : null}

        {report.recommended.length < 4 ? (
          <div className="matcher-empty-state" role="status">
            <h3>Only a few clean matches found.</h3>
            <p>GiftMatch is intentionally strict before the first recommendations. Expand sections or loosen one constraint to browse more.</p>
          </div>
        ) : null}
      </section>
    </div>
  );
}
