import {
  AgeGroup,
  AvoidanceKey,
  GiftBurdenLevel,
  GiftCategory,
  GiftRecord,
  GiftRiskLevel,
  categoryLabels,
  gifts
} from "@/data/gifts";

export type ConfidenceTier = "high" | "medium" | "low";
export type ResultTier = "best" | "safe" | "expanded" | "review" | "hidden";

export type GiftMatchInput = {
  recipient: string;
  ageGroup: string;
  workRole: string;
  budget: string;
  personality: string;
  giftMessage: string;
  relationship: string;
  recipientSituation: string;
  vibe: string;
  categoryPreference: string;
  avoidances: string;
};

export type GiftMatchResult = GiftRecord & {
  score: number;
  confidenceScore: number;
  confidence: ConfidenceTier;
  resultTier: ResultTier;
  matchReasons: string[];
  safetyReasons: string[];
  emotionalReasons: string[];
  warnings: string[];
  hiddenReasons: string[];
  categoryLabel: string;
  rankingSummary: string;
  routeFitSummary: string;
  reviewSummary: string;
};

export type CategoryRoute = {
  category: GiftCategory;
  label: string;
  gifts: GiftMatchResult[];
};

export type GiftMatchReport = {
  bestOverall: GiftMatchResult | null;
  safestBets: GiftMatchResult[];
  expandedResults: GiftMatchResult[];
  categoryRoutes: CategoryRoute[];
  reviewCarefully: GiftMatchResult[];
  recommended: GiftMatchResult[];
  closeMatches: GiftMatchResult[];
  hiddenCount: number;
  activeAvoidances: string[];
  selectedCategoryLabel: string | null;
  routeSummary: string;
  routePrinciples: string[];
};

type AgeGroupOption = {
  value: "any" | AgeGroup;
  label: string;
  helper: string;
};

type ChipOption = {
  value: string;
  label: string;
};

type AvoidanceOption = ChipOption & {
  terms: string[];
  helper?: string;
};

type GiftProfile = {
  workRoleHints: string[];
  workContextHints: string[];
  giftIntent: string[];
  relationshipFits: string[];
  recipientSituations: string[];
  emotionalJobs: string[];
  confidenceNotes: string[];
  riskLevel: GiftRiskLevel;
  setupBurden: GiftBurdenLevel;
  spaceBurden: GiftBurdenLevel;
  maintenanceBurden: GiftBurdenLevel;
  personalness: GiftRiskLevel;
  returnRisk: GiftRiskLevel;
  adultAppropriate: boolean;
  seniorAppropriate: boolean;
  avoidanceOverrides: AvoidanceKey[];
};

const ageGroupValues = new Set<AgeGroup>([
  "baby-toddler",
  "little-kid",
  "big-kid",
  "tween",
  "teen",
  "college-young-adult",
  "adult",
  "senior"
]);

const giftCategoryValues = new Set<GiftCategory>([
  "practical",
  "timeless",
  "cozy",
  "sentimental",
  "creative",
  "playful",
  "goofy",
  "active",
  "food-treat",
  "experience",
  "last-minute",
  "impressive"
]);

const ageRanges: Record<AgeGroup, { min: number; max: number }> = {
  "baby-toddler": { min: 0, max: 3 },
  "little-kid": { min: 4, max: 6 },
  "big-kid": { min: 7, max: 9 },
  tween: { min: 10, max: 12 },
  teen: { min: 13, max: 17 },
  "college-young-adult": { min: 18, max: 24 },
  adult: { min: 25, max: 64 },
  senior: { min: 65, max: 120 }
};

export const ageGroupOptions: AgeGroupOption[] = [
  { value: "any", label: "Any age / not sure", helper: "Best for family gifts, low-risk gifts, and broad searches." },
  { value: "baby-toddler", label: "Baby or toddler", helper: "Roughly 0–3. Uses strict child-safety filtering." },
  { value: "little-kid", label: "Little kid", helper: "Roughly 4–6. Filters out older-kid and teen gifts." },
  { value: "big-kid", label: "Big kid", helper: "Roughly 7–9. Good for games, active toys, and beginner hobbies." },
  { value: "tween", label: "Tween", helper: "Roughly 10–12. Balances kid interests with older tastes." },
  { value: "teen", label: "Teen", helper: "Roughly 13–17. Avoids gifts that feel too babyish unless family/game context is clear." },
  { value: "college-young-adult", label: "College / young adult", helper: "Dorms, first apartments, practical starters, and social gifts." },
  { value: "adult", label: "Adult", helper: "Grown-up recipient: parents, partners, hosts, coworkers, and friends." },
  { value: "senior", label: "Senior / grandparent", helper: "Older adult or grandparent, with a preference for clear usefulness and low setup." }
];

export const recipientOptions: ChipOption[] = [
  { value: "mom", label: "Mom" },
  { value: "dad", label: "Dad" },
  { value: "grandma", label: "Grandma" },
  { value: "grandpa", label: "Grandpa" },
  { value: "partner", label: "Partner" },
  { value: "child", label: "Child" },
  { value: "teen", label: "Teen" },
  { value: "coworker", label: "Coworker" },
  { value: "teacher", label: "Teacher" },
  { value: "friend", label: "Friend" },
  { value: "host", label: "Host" },
  { value: "family", label: "Family" }
];

export const workRoleOptions: ChipOption[] = [
  { value: "none", label: "Skip" },
  { value: "teacher", label: "Teacher" },
  { value: "nurse | healthcare", label: "Nurse / healthcare" },
  { value: "remote-worker", label: "Remote worker" },
  { value: "office-worker", label: "Office worker" },
  { value: "tradesperson", label: "Tradesperson" },
  { value: "driver | commuter", label: "Driver / commuter" },
  { value: "student", label: "Student" },
  { value: "parent | caregiver", label: "Parent / caregiver" },
  { value: "host", label: "Host / entertainer" },
  { value: "retiree", label: "Retiree" },
  { value: "creative-professional", label: "Creative professional" }
];

export const budgetOptions: ChipOption[] = [
  { value: "10", label: "Under $10" },
  { value: "25", label: "Under $25" },
  { value: "50", label: "Under $50" },
  { value: "100", label: "$50–$100" },
  { value: "150", label: "$100+" }
];

export const personalityOptions: ChipOption[] = [
  { value: "practical", label: "Practical" },
  { value: "sentimental", label: "Sentimental" },
  { value: "creative", label: "Creative" },
  { value: "cozy", label: "Cozy" },
  { value: "outdoorsy", label: "Outdoorsy" },
  { value: "tech-friendly", label: "Tech-friendly" },
  { value: "food lover", label: "Food lover" },
  { value: "reader", label: "Reader" },
  { value: "organized", label: "Organized" },
  { value: "playful", label: "Playful" },
  { value: "hard to shop for", label: "Hard to shop for" }
];

export const giftMessageOptions: ChipOption[] = [
  { value: "you-deserve-a-break", label: "You deserve a break" },
  { value: "i-appreciate-you", label: "I appreciate you" },
  { value: "i-know-what-you-like", label: "I know what you like" },
  { value: "make-life-easier", label: "Make life easier" },
  { value: "make-a-memory", label: "Make a memory" },
  { value: "make-them-laugh", label: "Make them laugh" },
  { value: "safe-but-thoughtful", label: "Safe but thoughtful" },
  { value: "personal-not-too-intimate", label: "Personal, not too intimate" },
  { value: "last-minute-win", label: "Last-minute win" },
  { value: "impressive", label: "A little impressive" }
];

export const relationshipOptions: ChipOption[] = [
  { value: "close-family", label: "Immediate family" },
  { value: "romantic-partner", label: "Partner" },
  { value: "close-friend", label: "Close friend" },
  { value: "extended-family", label: "Extended family" },
  { value: "coworker", label: "Coworker" },
  { value: "teacher", label: "Teacher / school" },
  { value: "professional", label: "Professional" },
  { value: "host", label: "Host / neighbor" },
  { value: "acquaintance", label: "Acquaintance" },
  { value: "group-gift", label: "Group gift" }
];

export const situationOptions: ChipOption[] = [
  { value: "none", label: "Not sure" },
  { value: "always-busy", label: "Always busy" },
  { value: "needs-rest", label: "Needs rest" },
  { value: "hard-to-shop-for", label: "Hard to shop for" },
  { value: "has-everything", label: "Has everything" },
  { value: "new-parent", label: "New parent" },
  { value: "college-life", label: "College life" },
  { value: "long-commute", label: "Long commute" },
  { value: "works-long-shifts", label: "Long shifts" },
  { value: "recently-moved", label: "Recently moved" },
  { value: "loves-hosting", label: "Loves hosting" },
  { value: "trying-to-simplify", label: "Trying to simplify" },
  { value: "loves-memories-traditions", label: "Loves memories / traditions" }
];

export const vibeOptions: ChipOption[] = [
  { value: "useful", label: "Useful" },
  { value: "cozy", label: "Cozy" },
  { value: "fun", label: "Fun" },
  { value: "personal", label: "Personal" },
  { value: "low-risk", label: "Low-risk" },
  { value: "impressive", label: "Impressive" },
  { value: "last-minute", label: "Last-minute" },
  { value: "screen-free", label: "Screen-free" },
  { value: "low-clutter", label: "Low-clutter" }
];

export const categoryOptions: Array<ChipOption & { value: GiftCategory | "any" }> = [
  { value: "any", label: "Any style" },
  { value: "practical", label: "Practical" },
  { value: "timeless", label: "Timeless" },
  { value: "cozy", label: "Cozy" },
  { value: "sentimental", label: "Sentimental" },
  { value: "creative", label: "Creative" },
  { value: "goofy", label: "Goofy" },
  { value: "active", label: "Active" },
  { value: "food-treat", label: "Food & treats" },
  { value: "experience", label: "Experience" },
  { value: "last-minute", label: "Last-minute" }
];

export const avoidanceOptions: AvoidanceOption[] = [
  { value: "tech", label: "Tech", terms: ["tech", "technology", "digital", "electronic", "electronics"] },
  { value: "gadgets", label: "Gadgets", terms: ["gadget", "gadgets", "device", "devices"] },
  { value: "screens", label: "Screens", terms: ["screen", "screens", "phone", "tablet", "video"] },
  { value: "small-pieces", label: "Small pieces", terms: ["small pieces", "small-pieces", "choking", "choke", "tiny pieces"] },
  { value: "mess", label: "Mess", terms: ["mess", "messy", "paint", "glitter", "chalk", "cleanup"] },
  { value: "food", label: "Food", terms: ["food", "snacks", "candy", "chocolate", "edible", "allergies", "allergy"] },
  { value: "fragrance", label: "Fragrance", terms: ["fragrance", "scent", "scented", "perfume", "candle", "candles"] },
  { value: "personalized", label: "Personalized", terms: ["personalized", "personalised", "monogram", "custom", "engraved"] },
  { value: "clutter", label: "Clutter", terms: ["clutter", "stuff", "things", "objects", "knickknacks", "junk"] },
  { value: "caffeine", label: "Caffeine", terms: ["caffeine", "coffee", "tea"] },
  { value: "alcohol", label: "Alcohol", terms: ["alcohol", "wine", "beer", "liquor"] },
  { value: "batteries", label: "Batteries", terms: ["battery", "batteries", "charge", "charging", "rechargeable"] },
  { value: "sizing", label: "Clothing / sizing", terms: ["clothing", "size", "sizing", "shirt", "shoes", "wearable", "socks"] },
  { value: "noise", label: "Noise", terms: ["noise", "noisy", "loud", "sound"] },
  { value: "kitchen", label: "Kitchen / cooking", terms: ["kitchen", "cooking", "cookware", "baking", "grilling", "pantry"] },
  { value: "mugs", label: "Mugs", terms: ["mug", "mugs", "cup", "drinkware"] },
  { value: "decor", label: "Decor", terms: ["decor", "decoration", "decorative", "ornament"] },
  { value: "toys", label: "Toys", terms: ["toy", "toys", "stuffed animal", "plush"] },
  { value: "books", label: "Books", terms: ["book", "books", "reading"] },
  { value: "gift-cards", label: "Gift cards", terms: ["gift card", "giftcard", "voucher"] }
];

const softAvoidanceKeys = new Set<AvoidanceKey>(["clutter", "noise", "caffeine", "decor", "books", "mugs"]);

const hardAvoidanceExpansions: Partial<Record<AvoidanceKey, AvoidanceKey[]>> = {
  tech: ["tech", "gadgets", "screens", "batteries"],
  gadgets: ["gadgets"],
  screens: ["screens"],
  food: ["food", "alcohol", "caffeine", "kitchen"],
  "small-pieces": ["small-pieces"],
  personalized: ["personalized"],
  fragrance: ["fragrance"],
  sizing: ["sizing"],
  batteries: ["batteries"],
  mess: ["mess"],
  clutter: ["clutter"],
  noise: ["noise"],
  alcohol: ["alcohol"],
  caffeine: ["caffeine"],
  kitchen: ["kitchen"],
  mugs: ["mugs"],
  decor: ["decor"],
  toys: ["toys"],
  books: ["books"],
  "gift-cards": ["gift-cards"]
};

const childRecipientSignals = new Set([
  "baby",
  "toddler",
  "preschooler",
  "kid",
  "kids",
  "child",
  "children",
  "son",
  "daughter",
  "niece",
  "nephew",
  "grandchild",
  "student",
  "tween",
  "teen"
]);

const professionalRelationships = new Set(["coworker", "teacher", "professional", "host", "acquaintance"]);
const closeRelationships = new Set(["close-family", "romantic-partner", "close-friend"]);

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

const normalizeMany = (values: string[]) => normalize(values.join(" "));
const unique = <T,>(values: T[]) => Array.from(new Set(values));

const humanize = (value: string) =>
  value
    .split("|")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.replace(/-/g, " "))
    .join(" / ");

const parseBudget = (budget: string): number | null => {
  const numeric = budget.match(/\d+/g)?.map(Number) ?? [];
  if (numeric.length === 0) return null;
  return Math.max(...numeric);
};

const countTokenMatches = (sourceTokens: string[], targetTokens: string[]) => {
  const source = new Set(sourceTokens);
  return unique(targetTokens).filter((token) => source.has(token)).length;
};

const hasAny = (sourceTokens: string[], targetTokens: string[]) => countTokenMatches(sourceTokens, targetTokens) > 0;
const isAgeGroup = (value: string): value is AgeGroup => ageGroupValues.has(value as AgeGroup);
const isGiftCategory = (value: string): value is GiftCategory => giftCategoryValues.has(value as GiftCategory);
const getGiftMaxAge = (gift: GiftRecord) => gift.maxAge ?? 120;

const selectedAgeOverlapsGift = (gift: GiftRecord, selectedAge: AgeGroup) => {
  const selected = ageRanges[selectedAge];
  return selected.min <= getGiftMaxAge(gift) && selected.max >= gift.minAge;
};

const selectedAgeIsNearGift = (gift: GiftRecord, selectedAge: AgeGroup) => {
  const selected = ageRanges[selectedAge];
  const giftMax = getGiftMaxAge(gift);
  return Math.abs(gift.minAge - selected.max) <= 2 || Math.abs(selected.min - giftMax) <= 2;
};

const isAgeUnsafeForSelectedGroup = (gift: GiftRecord, selectedAge: AgeGroup, profile: GiftProfile) => {
  const selected = ageRanges[selectedAge];
  const giftMax = getGiftMaxAge(gift);
  const selectedIsChild = selected.max <= 12;
  const selectedIsTeen = selectedAge === "teen";
  const giftStartsTooOld = gift.minAge > selected.max;
  const giftEndsTooYoung = giftMax < selected.min;

  if (selectedIsChild && giftStartsTooOld) return true;
  if (selectedAge === "baby-toddler" && gift.minAge > 3) return true;
  if (selectedAge === "little-kid" && gift.minAge > 6) return true;
  if (selectedIsTeen && giftMax <= 10 && !gift.familyGift) return true;
  if (selectedAge === "adult" && giftMax < 16 && !gift.familyGift && !profile.adultAppropriate) return true;
  if (selectedAge === "senior" && giftMax < 18 && !gift.familyGift && !profile.seniorAppropriate) return true;
  if (!gift.familyGift && giftEndsTooYoung) return true;

  return false;
};

const hasChildRecipientSignal = (recipientTokens: string[]) => recipientTokens.some((token) => childRecipientSignals.has(token));
const isChildSpecificGift = (gift: GiftRecord) => getGiftMaxAge(gift) <= 12 && !gift.familyGift;
const phraseIncludes = (haystack: string, needle: string) => haystack.includes(needle);

const cleanAvoidanceText = (value: string) =>
  value
    .toLowerCase()
    .replace(/fragrance-free|scent-free|unscented|no-scent/g, "")
    .replace(/caffeine-free|decaf|decaffeinated/g, "")
    .replace(/sugar-free/g, "");

const selectedAvoidanceKeys = (avoidanceInput: string): AvoidanceKey[] => {
  const lower = cleanAvoidanceText(avoidanceInput);
  const tokens = normalize(lower);
  const keys: AvoidanceKey[] = [];

  avoidanceOptions.forEach((option) => {
    const matchesValue = tokens.includes(option.value);
    const matchesTerm = option.terms.some((term) => phraseIncludes(lower, term));
    if (matchesValue || matchesTerm) {
      keys.push(option.value as AvoidanceKey);
    }
  });

  return unique(keys.flatMap((key) => hardAvoidanceExpansions[key] ?? [key]));
};

const getAvoidanceLabels = (keys: AvoidanceKey[]) =>
  unique(keys)
    .map((key) => avoidanceOptions.find((option) => option.value === key)?.label ?? key)
    .sort();

const inferRelationshipFits = (gift: GiftRecord) => {
  const source = normalizeMany([gift.bestFor, ...gift.recipientHints, ...gift.tags]);
  const fits: string[] = [];

  if (hasAny(source, ["coworker", "boss", "manager", "office", "professional"])) fits.push("coworker", "professional");
  if (hasAny(source, ["teacher", "tutor", "school"])) fits.push("teacher", "professional");
  if (hasAny(source, ["host", "neighbor"])) fits.push("host", "acquaintance");
  if (hasAny(source, ["mom", "dad", "grandma", "grandpa", "parent", "sibling", "family", "partner"])) fits.push("close-family");
  if (hasAny(source, ["friend", "white", "elephant"])) fits.push("friend", "close-friend");

  return unique(fits.length > 0 ? fits : ["close-family", "friend"]);
};

const inferGiftIntent = (gift: GiftRecord) => {
  const intents: string[] = [];
  if (gift.categories.includes("practical")) intents.push("make-life-easier", "safe-but-thoughtful", "useful");
  if (gift.categories.includes("cozy")) intents.push("you-deserve-a-break", "you-deserve-comfort");
  if (gift.categories.includes("sentimental")) intents.push("i-appreciate-you", "make-a-memory", "i-know-what-you-like");
  if (gift.categories.includes("goofy")) intents.push("make-them-laugh");
  if (gift.categories.includes("impressive")) intents.push("impressive");
  if (gift.categories.includes("last-minute")) intents.push("last-minute-win", "safe-but-thoughtful");
  if (gift.categories.includes("experience")) intents.push("make-a-memory", "you-deserve-a-break");
  return unique(intents);
};

const inferRisk = (gift: GiftRecord): GiftRiskLevel => {
  if (gift.hardAvoidanceTags.length > 0 || gift.categories.includes("goofy") || gift.categories.includes("sentimental")) return "medium";
  if (gift.categories.includes("impressive") || gift.hardAvoidanceTags.includes("sizing")) return "medium";
  return "low";
};

const inferSetupBurden = (gift: GiftRecord): GiftBurdenLevel => {
  if (gift.requiresAdultSupervision) return "medium";
  if (gift.hardAvoidanceTags.includes("tech") || gift.hardAvoidanceTags.includes("gadgets")) return "medium";
  if (gift.categories.includes("experience")) return "low";
  return "none";
};

const inferSpaceBurden = (gift: GiftRecord): GiftBurdenLevel => {
  if (gift.softAvoidanceTags.includes("clutter")) return "medium";
  return "low";
};

const getGiftProfile = (gift: GiftRecord): GiftProfile => ({
  workRoleHints: gift.workRoleHints ?? [],
  workContextHints: gift.workContextHints ?? [],
  giftIntent: gift.giftIntent ?? inferGiftIntent(gift),
  relationshipFits: gift.relationshipFits ?? inferRelationshipFits(gift),
  recipientSituations: gift.recipientSituations ?? [],
  emotionalJobs: gift.emotionalJobs ?? [],
  confidenceNotes: gift.confidenceNotes ?? [],
  riskLevel: gift.riskLevel ?? inferRisk(gift),
  setupBurden: gift.setupBurden ?? inferSetupBurden(gift),
  spaceBurden: gift.spaceBurden ?? inferSpaceBurden(gift),
  maintenanceBurden: gift.maintenanceBurden ?? "low",
  personalness: gift.personalness ?? (gift.categories.includes("sentimental") ? "medium" : "low"),
  returnRisk: gift.returnRisk ?? inferRisk(gift),
  adultAppropriate: gift.adultAppropriate ?? gift.ageGroups.includes("adult"),
  seniorAppropriate: gift.seniorAppropriate ?? gift.ageGroups.includes("senior"),
  avoidanceOverrides: gift.avoidanceOverrides ?? []
});

const burdenPenalty = (burden: GiftBurdenLevel) => {
  switch (burden) {
    case "none":
      return 0;
    case "low":
      return 1;
    case "medium":
      return 4;
    case "high":
      return 8;
  }
};

const riskPenalty = (risk: GiftRiskLevel) => {
  switch (risk) {
    case "low":
      return 0;
    case "medium":
      return 3;
    case "high":
      return 8;
  }
};

const scoreToConfidence = (confidenceScore: number): ConfidenceTier => {
  if (confidenceScore >= 72) return "high";
  if (confidenceScore >= 48) return "medium";
  return "low";
};

const relationshipTooPersonal = (relationship: string, profile: GiftProfile) => {
  if (!professionalRelationships.has(relationship)) return false;
  return profile.personalness === "high" || profile.riskLevel === "high";
};

const relationshipMismatch = (relationship: string, profile: GiftProfile) => {
  if (!relationship || relationship === "none") return false;
  if (profile.relationshipFits.includes(relationship)) return false;
  if (relationship === "teacher" && profile.relationshipFits.includes("professional")) return false;
  if (relationship === "host" && profile.relationshipFits.includes("acquaintance")) return false;
  if (closeRelationships.has(relationship) && profile.relationshipFits.some((fit) => closeRelationships.has(fit))) return false;
  return professionalRelationships.has(relationship);
};

const shouldPrioritizeLowBurden = (inputTokens: string[]) =>
  hasAny(inputTokens, ["break", "rest", "busy", "simplify", "low", "clutter", "safe", "thoughtful", "parent", "long", "shifts"]);

const summarizeRanking = (reasons: string[], safety: string[], emotional: string[], warnings: string[]) => {
  const positive = unique([...reasons.slice(0, 2), ...safety.slice(0, 1), ...emotional.slice(0, 1)]).join(", ");
  if (warnings.length > 0) {
    return `${positive || "Broad fit"}; review ${warnings.length === 1 ? "one note" : "notes"}.`;
  }
  return positive || "Broad seasonal fit.";
};

const makeRouteFitSummary = (gift: GiftRecord, profile: GiftProfile, emotionalReasons: string[]) => {
  const burden = profile.setupBurden === "none" ? "no setup" : `${profile.setupBurden} setup`;
  const risk = `${profile.riskLevel}-risk`;
  const emotional = emotionalReasons[0] ?? profile.emotionalJobs[0] ?? "fits the selected route";
  return `${risk}, ${burden}, ${profile.spaceBurden}-space gift that ${emotional.toLowerCase()}.`;
};

const makeReviewSummary = (warnings: string[], hiddenReasons: string[]) => {
  const allNotes = unique([...hiddenReasons, ...warnings]);
  if (allNotes.length === 0) return "This gift passed the main appropriateness checks.";
  return allNotes.slice(0, 3).join("; ");
};

const isCleanTopResult = (gift: GiftMatchResult) =>
  gift.resultTier !== "hidden" &&
  gift.hiddenReasons.length === 0 &&
  gift.warnings.length === 0 &&
  gift.score > 0;

const shouldSuppressFromReview = (gift: GiftMatchResult) =>
  gift.hiddenReasons.some((reason) =>
    reason.includes("outside the selected age") || reason.includes("child-specific")
  );

function buildRouteSummary(input: GiftMatchInput, avoidances: string[], selectedCategoryLabel: string | null) {
  const fragments: string[] = [];
  if (input.recipient) fragments.push(humanize(input.recipient));
  if (input.ageGroup && input.ageGroup !== "any") fragments.push(humanize(input.ageGroup));
  if (input.workRole && input.workRole !== "none") fragments.push(humanize(input.workRole));
  if (input.giftMessage) fragments.push(`message: ${humanize(input.giftMessage)}`);
  if (input.relationship) fragments.push(`relationship: ${humanize(input.relationship)}`);
  if (selectedCategoryLabel) fragments.push(`${selectedCategoryLabel.toLowerCase()} style`);

  const intro = fragments.length > 0 ? fragments.join(" · ") : "a broad Christmas gift route";
  const filterNote = avoidances.length > 0 ? ` We are actively avoiding ${avoidances.join(", ").toLowerCase()}.` : "";
  return `Your route: ${intro}.${filterNote} We show the safest matches first, then let you expand into more options and review carefully notes.`;
}

export function getGiftMatchReport(input: GiftMatchInput, source: GiftRecord[] = gifts): GiftMatchReport {
  const recipientTokens = normalize(input.recipient);
  const personalityTokens = normalize(input.personality);
  const vibeTokens = normalize(input.vibe);
  const workRoleTokens = normalize(input.workRole === "none" ? "" : input.workRole);
  const giftMessageTokens = normalize(input.giftMessage);
  const relationshipTokens = normalize(input.relationship);
  const situationTokens = normalize(input.recipientSituation === "none" ? "" : input.recipientSituation);
  const categoryTokens = normalize(input.categoryPreference);
  const avoidanceTokens = normalize(input.avoidances);
  const maxBudget = parseBudget(input.budget);
  const selectedAge = isAgeGroup(input.ageGroup) ? input.ageGroup : null;
  const selectedCategory = isGiftCategory(input.categoryPreference) ? input.categoryPreference : null;
  const avoidances = selectedAvoidanceKeys(input.avoidances);
  const avoidanceLabels = getAvoidanceLabels(avoidances);
  const childSignal = hasChildRecipientSignal(recipientTokens);
  const selectedRelationship = normalize(input.relationship).join("-");
  const selectedSituation = normalize(input.recipientSituation).join("-");
  const lowBurdenPriority = shouldPrioritizeLowBurden([
    ...giftMessageTokens,
    ...vibeTokens,
    ...personalityTokens,
    ...situationTokens,
    ...avoidanceTokens
  ]);

  const scored = source.map((gift) => {
    const profile = getGiftProfile(gift);
    let score = 0;
    let confidenceScore = 35;
    const matchReasons: string[] = [];
    const safetyReasons: string[] = [];
    const emotionalReasons: string[] = [];
    const warnings: string[] = [];
    const hiddenReasons: string[] = [];

    const giftTags = normalizeMany(gift.tags);
    const recipientPool = normalizeMany([gift.title, gift.bestFor, ...gift.recipientHints, ...gift.tags]);
    const personalityPool = normalizeMany([...gift.personalityHints, ...gift.tags, gift.whyItWorks]);
    const vibePool = normalizeMany([...gift.vibeHints, ...gift.tags, gift.whyItWorks, gift.primaryCategory, ...gift.categories]);
    const workRolePool = normalizeMany([...profile.workRoleHints, ...profile.workContextHints, gift.bestFor, ...gift.tags]);
    const giftMessagePool = normalizeMany([...profile.giftIntent, ...profile.emotionalJobs, ...gift.vibeHints, gift.whyItWorks]);
    const relationshipPool = normalizeMany([...profile.relationshipFits, gift.bestFor, ...gift.recipientHints]);
    const situationPool = normalizeMany([...profile.recipientSituations, ...profile.workContextHints, ...gift.personalityHints, ...gift.tags]);
    const avoidancePool = normalize(cleanAvoidanceText([gift.title, gift.bestFor, ...gift.tags, ...gift.avoidIf].join(" ")));

    if (selectedAge) {
      if (isAgeUnsafeForSelectedGroup(gift, selectedAge, profile)) {
        hiddenReasons.push("outside the selected age/life-stage range");
        confidenceScore -= 40;
      } else if (selectedAgeOverlapsGift(gift, selectedAge)) {
        score += 14;
        confidenceScore += 14;
        safetyReasons.push("age-appropriate");
      } else if (selectedAgeIsNearGift(gift, selectedAge)) {
        score += 3;
        confidenceScore -= 4;
        warnings.push("near-age fit; review the listed age range");
      } else {
        score -= 6;
        confidenceScore -= 8;
        warnings.push("loose age fit");
      }
    } else {
      if (gift.familyGift) {
        score += 5;
        confidenceScore += 4;
        matchReasons.push("flexible family fit");
      }
      if (isChildSpecificGift(gift) && !childSignal) {
        hiddenReasons.push("child-specific gift without a child recipient selected");
        confidenceScore -= 30;
      }
    }

    const hardAvoidanceHits = avoidances.filter(
      (key) => gift.hardAvoidanceTags.includes(key) && !profile.avoidanceOverrides.includes(key)
    );
    if (hardAvoidanceHits.length > 0) {
      hiddenReasons.push(`conflicts with: ${getAvoidanceLabels(hardAvoidanceHits).join(", ")}`);
      confidenceScore -= hardAvoidanceHits.length * 18;
    }

    const softAvoidanceHits = avoidances.filter(
      (key) => gift.softAvoidanceTags.includes(key) && !profile.avoidanceOverrides.includes(key)
    );
    const strictSoftHits = softAvoidanceHits.filter((key) => !softAvoidanceKeys.has(key));
    const reviewOnlySoftHits = softAvoidanceHits.filter((key) => softAvoidanceKeys.has(key));

    if (strictSoftHits.length > 0) {
      hiddenReasons.push(`conflicts with: ${getAvoidanceLabels(strictSoftHits).join(", ")}`);
      confidenceScore -= strictSoftHits.length * 12;
    }

    if (reviewOnlySoftHits.length > 0) {
      score -= reviewOnlySoftHits.length * 3;
      confidenceScore -= reviewOnlySoftHits.length * 5;
      warnings.push(`possible concern: ${getAvoidanceLabels(reviewOnlySoftHits).join(", ")}`);
    }

    const freeTextAvoidanceMatches = countTokenMatches(avoidancePool, avoidanceTokens);
    if (
      freeTextAvoidanceMatches > 0 &&
      hardAvoidanceHits.length === 0 &&
      softAvoidanceHits.length === 0 &&
      !avoidances.some((key) => profile.avoidanceOverrides.includes(key))
    ) {
      score -= 4;
      confidenceScore -= 7;
      warnings.push("review your custom avoidances");
    }

    const recipientMatches = countTokenMatches(recipientPool, recipientTokens);
    if (recipientMatches > 0) {
      const boost = Math.min(9, 3 + recipientMatches);
      score += boost;
      confidenceScore += boost;
      matchReasons.push("recipient fit");
    }

    const personalityMatches = countTokenMatches([...personalityPool, ...giftTags], personalityTokens);
    if (personalityMatches > 0) {
      const boost = Math.min(7, 2 + personalityMatches);
      score += boost;
      confidenceScore += Math.min(6, boost);
      matchReasons.push("personality match");
    }

    const vibeMatches = countTokenMatches([...vibePool, ...giftTags], vibeTokens);
    if (vibeMatches > 0) {
      const boost = Math.min(7, 2 + vibeMatches);
      score += boost;
      confidenceScore += Math.min(6, boost);
      matchReasons.push("gift vibe match");
    }

    const workRoleMatches = countTokenMatches(workRolePool, workRoleTokens);
    if (workRoleTokens.length > 0 && workRoleMatches > 0) {
      const boost = Math.min(8, 3 + workRoleMatches);
      score += boost;
      confidenceScore += boost;
      matchReasons.push("work/life role fit");
    } else if (workRoleTokens.length > 0 && profile.workRoleHints.length > 0) {
      score -= 1;
    }

    const messageMatches = countTokenMatches(giftMessagePool, giftMessageTokens);
    if (giftMessageTokens.length > 0 && messageMatches > 0) {
      const boost = Math.min(10, 4 + messageMatches);
      score += boost;
      confidenceScore += boost;
      emotionalReasons.push("matches the gift message");
    }

    const situationMatches = countTokenMatches(situationPool, situationTokens);
    if (situationTokens.length > 0 && situationMatches > 0) {
      const boost = Math.min(7, 3 + situationMatches);
      score += boost;
      confidenceScore += boost;
      emotionalReasons.push("fits their current season");
    }

    const relationshipMatches = countTokenMatches(relationshipPool, relationshipTokens);
    if (relationshipTokens.length > 0 && relationshipMatches > 0) {
      score += 6;
      confidenceScore += 8;
      safetyReasons.push("relationship-appropriate");
    } else if (selectedRelationship && relationshipMismatch(selectedRelationship, profile)) {
      score -= 6;
      confidenceScore -= 12;
      warnings.push("relationship fit needs review");
    }

    if (relationshipTooPersonal(selectedRelationship, profile)) {
      hiddenReasons.push("may feel too personal for this relationship");
      confidenceScore -= 18;
    }

    if (selectedCategory) {
      if (gift.primaryCategory === selectedCategory) {
        score += 8;
        confidenceScore += 4;
        matchReasons.push(`${categoryLabels[selectedCategory]} style`);
      } else if (gift.categories.includes(selectedCategory)) {
        score += 5;
        confidenceScore += 3;
        matchReasons.push(`${categoryLabels[selectedCategory]} adjacent`);
      } else if (hasAny([...vibePool, ...giftTags], categoryTokens)) {
        score += 2;
      }
    }

    if (maxBudget !== null) {
      if (gift.approximatePrice <= maxBudget) {
        score += 7;
        confidenceScore += 8;
        safetyReasons.push("within budget");
      } else if (gift.approximatePrice <= maxBudget * 1.2) {
        score += 1;
        confidenceScore -= 5;
        warnings.push("slightly over budget");
      } else {
        score -= 8;
        confidenceScore -= 18;
        hiddenReasons.push("well over budget");
      }
    }

    const familySearch = recipientTokens.includes("family") || selectedRelationship === "group-gift";
    if (gift.familyGift && familySearch) {
      score += 8;
      confidenceScore += 8;
      matchReasons.push("family gift fit");
    } else if (familySearch && !gift.familyGift && selectedAge === null) {
      score -= 4;
      confidenceScore -= 6;
      warnings.push("more individual than family-wide");
    }

    if (gift.categories.includes("last-minute") && (vibeTokens.includes("last-minute") || giftMessageTokens.includes("last-minute-win"))) {
      score += 4;
      confidenceScore += 4;
      matchReasons.push("last-minute friendly");
    }

    if (lowBurdenPriority) {
      const totalBurden = burdenPenalty(profile.setupBurden) + burdenPenalty(profile.spaceBurden) + burdenPenalty(profile.maintenanceBurden);
      if (totalBurden <= 2) {
        score += 4;
        confidenceScore += 7;
        safetyReasons.push("low-burden choice");
      } else if (totalBurden >= 8) {
        score -= 5;
        confidenceScore -= 10;
        warnings.push("may add setup, storage, or maintenance burden");
      }
    }

    const totalRisk = riskPenalty(profile.riskLevel) + riskPenalty(profile.returnRisk) + riskPenalty(profile.personalness);
    if (giftMessageTokens.includes("safe") || vibeTokens.includes("low-risk") || professionalRelationships.has(selectedRelationship)) {
      if (totalRisk <= 3) {
        score += 4;
        confidenceScore += 8;
        safetyReasons.push("low-risk choice");
      } else if (totalRisk >= 10) {
        score -= 5;
        confidenceScore -= 12;
        warnings.push("higher taste or relationship risk");
      }
    }

    if (profile.emotionalJobs.length > 0 && (giftMessageTokens.length > 0 || situationTokens.length > 0)) {
      emotionalReasons.push(profile.emotionalJobs[0]);
      score += 2;
      confidenceScore += 2;
    }

    const normalizedReasons = unique(matchReasons);
    const normalizedSafety = unique(safetyReasons);
    const normalizedEmotional = unique(emotionalReasons);
    const normalizedWarnings = unique(warnings);
    const normalizedHiddenReasons = unique(hiddenReasons);
    const confidence = scoreToConfidence(Math.max(0, Math.min(100, confidenceScore)));

    let resultTier: ResultTier = "expanded";
    if (normalizedHiddenReasons.length > 0) {
      resultTier = "review";
    } else if (normalizedWarnings.length > 0) {
      resultTier = score > 8 ? "expanded" : "hidden";
    } else if (confidence === "high" && score >= 38) {
      resultTier = "best";
    } else if (confidence !== "low" && score >= 22) {
      resultTier = "safe";
    } else if (score > 8) {
      resultTier = "expanded";
    } else {
      resultTier = "hidden";
    }

    return {
      ...gift,
      score,
      confidenceScore: Math.max(0, Math.min(100, confidenceScore)),
      confidence,
      resultTier,
      matchReasons: normalizedReasons,
      safetyReasons: normalizedSafety,
      emotionalReasons: normalizedEmotional,
      warnings: normalizedWarnings,
      hiddenReasons: normalizedHiddenReasons,
      categoryLabel: categoryLabels[gift.primaryCategory],
      rankingSummary: summarizeRanking(normalizedReasons, normalizedSafety, normalizedEmotional, normalizedWarnings),
      routeFitSummary: makeRouteFitSummary(gift, profile, normalizedEmotional),
      reviewSummary: makeReviewSummary(normalizedWarnings, normalizedHiddenReasons)
    } satisfies GiftMatchResult;
  });

  const cleanVisible = scored
    .filter(isCleanTopResult)
    .sort((a, b) => b.confidenceScore - a.confidenceScore || b.score - a.score || a.approximatePrice - b.approximatePrice);

  const reviewCarefully = scored
    .filter((gift) => {
      const hasReviewNote = gift.warnings.length > 0 || gift.hiddenReasons.length > 0;
      return hasReviewNote && !shouldSuppressFromReview(gift) && gift.score >= 6;
    })
    .sort((a, b) => b.score - a.score || b.confidenceScore - a.confidenceScore)
    .slice(0, 10);

  const bestCandidates = cleanVisible.filter((gift) => gift.resultTier === "best" || gift.confidence === "high");
  const bestOverall = bestCandidates[0] ?? cleanVisible[0] ?? null;
  const safestBets = cleanVisible
    .filter((gift) => gift.id !== bestOverall?.id && gift.confidence !== "low" && gift.score >= 22)
    .slice(0, 5);

  const expandedResults = cleanVisible
    .filter((gift) => gift.id !== bestOverall?.id && !safestBets.some((safe) => safe.id === gift.id))
    .slice(0, 12);

  const categoryRoutes: CategoryRoute[] = Object.keys(categoryLabels)
    .map((category) => {
      const categoryKey = category as GiftCategory;
      const categoryGifts = cleanVisible
        .filter((gift) => gift.categories.includes(categoryKey))
        .sort((a, b) => b.score - a.score || b.confidenceScore - a.confidenceScore)
        .slice(0, 4);

      return {
        category: categoryKey,
        label: categoryLabels[categoryKey],
        gifts: categoryGifts
      };
    })
    .filter((route) => route.gifts.length > 0)
    .slice(0, 7);

  const selectedCategoryLabel = selectedCategory ? categoryLabels[selectedCategory] : null;

  return {
    bestOverall,
    safestBets,
    expandedResults,
    categoryRoutes,
    reviewCarefully,
    recommended: cleanVisible.slice(0, 12),
    closeMatches: reviewCarefully,
    hiddenCount: scored.filter((gift) => gift.resultTier === "hidden" || gift.hiddenReasons.length > 0).length,
    activeAvoidances: avoidanceLabels,
    selectedCategoryLabel,
    routeSummary: buildRouteSummary(input, avoidanceLabels, selectedCategoryLabel),
    routePrinciples: [
      "Safest thoughtful bets are clean matches with no warnings or conflict notes.",
      "Expandable routes keep discovery open without mixing risky picks into the first recommendations.",
      "Review carefully items are transparent detours for budget, fit, setup, or avoidance concerns."
    ]
  };
}

export function matchGifts(input: GiftMatchInput, source: GiftRecord[] = gifts): GiftMatchResult[] {
  return getGiftMatchReport(input, source).recommended.slice(0, 8);
}
