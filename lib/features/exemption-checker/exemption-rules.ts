/**
 * Permit Exemption Checker — rules and logic.
 *
 * FLORIDA ONLY for the HB 803 exemption. The $7,500 rule in this file is a
 * Florida law (Florida Statute 553.79, added by CS/CS/HB 803, Chapter
 * 2026-63, Laws of Florida). It is NOT a national rule, and nothing in this
 * file, the tool UI, or the page presents it as one.
 *
 * Verified 2026-11-25 from official sources:
 * - Florida Senate bill summary, CS/CS/HB 803:
 *   https://www.flsenate.gov/Committees/BillSummaries/2026/html/803
 * - Enrolled bill text (Ch. 2026-63, Laws of Florida):
 *   https://laws.flrules.org/2026/63
 * - City of Miami HB 803 exemption page:
 *   https://www.miami.gov/Permits-Construction/Building-Permit-Exemptions-for-Residential-Properties-HB-803
 * - City of Pompano Beach HB 803 page:
 *   https://www.pompanobeachfl.gov/government/development-services/news/house-bill-803-building-permit-exemption-for-projects-under-7-500
 * - City of Cape Coral advisory notice 06/26/2026 (city guidance on what
 *   qualifies / does not qualify):
 *   https://www.capecoral.gov/Documents/Departments/Development%20Services/Notice%20to%20Industry/2026/Advisory%20NTI%20Clarification%20Regarding%20Minor%20Residential%20Work%207500%20Exemptions%2006.26.2026%281%29.pdf?t=202606300906200
 * - City of Fort Lauderdale HB 803 page:
 *   https://www.fortlauderdale.gov/Government/Departments/Development-Services/HB-803
 * - Miami-Dade memo 06/30/2026 on HB 803 permit-expiration changes:
 *   https://www.miamidade.gov/resources/economy/board-and-code/memos/changes-to-permit-expiration.pdf
 *
 * NOT VERIFIED — the $7,500 boundary itself. The enrolled bill text and
 * the House bill analysis say work valued at "less than $7,500". The
 * Florida Senate bill summary says work "valued at $7,500 or less". The
 * two official sources disagree on whether exactly $7,500 qualifies, so
 * this checker treats exactly $7,500 as BORDERLINE ("not verified — ask
 * your AHJ") instead of exempt. Do not change this to "exempt" without a
 * new official source that settles the wording.
 *
 * NOT VERIFIED — whether a specific city's exemption-request form, portal,
 * or fee differs. Cities run their own request process (Miami, Fort
 * Lauderdale, Pompano Beach and others each publish their own form). The
 * checker only states the state-law requirement: a written request with
 * contract/documentation of the nature and value of the work, submitted
 * to the local enforcement agency before work begins.
 *
 * NOT VERIFIED — roofing as a statutory exclusion. The statute lists
 * electrical, plumbing, structural, mechanical, and gas work. Roofing is
 * NOT named in the statute text. Cape Coral's advisory lists "roofing
 * systems" as still subject to permitting, and Miami Gardens treats
 * roofing as structural work. This checker therefore treats roofing as
 * permit-required and labels the reason as city guidance, not statute.
 *
 * Data discipline: the general (non-Florida) path uses ONLY thresholds
 * already verified for the 20 shed/fence cities (verified November 3,
 * 2026, from official city codes). That data is copied into this file
 * as EXEMPTION_CITIES below — a self-contained copy of ONLY the fields
 * this checker reads (city, stateCode, slug, shed rule, fence rule,
 * pergolaRule), each with its original sourceUrl/sourceLabel. The
 * noise data from the shed-permit-checker source file was NOT copied
 * (this checker never reads it). This feature imports nothing from any
 * other feature or tool data file. Anything else returns
 * "not verified yet".
 */

export const HB803_THRESHOLD_USD = 7500;
export const HB803_EFFECTIVE_DATE = "July 1, 2026";
export const HB803_SIGNED_DATE = "May 7, 2026";
export const HB803_VERIFIED_DATE = "November 25, 2026";
export const HB803_STATUTE = "Florida Statute 553.79 (CS/CS/HB 803, Ch. 2026-63, Laws of Florida)";

export const HB803_SOURCE_URL =
  "https://www.flsenate.gov/Committees/BillSummaries/2026/html/803";
export const HB803_SOURCE_LABEL = "Florida Senate — 2026 Bill Summary, CS/CS/HB 803";
export const HB803_LAW_URL = "https://laws.flrules.org/2026/63";
export const HB803_LAW_LABEL = "Chapter 2026-63, Laws of Florida (enrolled bill text)";

/** Work types on the Florida path. "non-structural" is the only type that can qualify. */
export type FloridaWorkType =
  | "non-structural"
  | "electrical"
  | "plumbing"
  | "structural"
  | "mechanical"
  | "gas"
  | "roofing"
  | "water-heater"
  | "furnace";

export const FLORIDA_WORK_TYPES: Array<{
  value: FloridaWorkType;
  label: string;
  /** True when this work type can never qualify for the HB 803 exemption. */
  excluded: boolean;
  /** Why it is excluded, in plain words. */
  exclusionNote: string;
}> = [
  {
    value: "non-structural",
    label: "Non-structural repair or replacement (painting, flooring, drywall, cabinets)",
    excluded: false,
    exclusionNote: "",
  },
  {
    value: "electrical",
    label: "Electrical work",
    excluded: true,
    exclusionNote: "Electrical work is excluded by the statute, whatever the cost.",
  },
  {
    value: "plumbing",
    label: "Plumbing work",
    excluded: true,
    exclusionNote: "Plumbing work is excluded by the statute, whatever the cost.",
  },
  {
    value: "structural",
    label: "Structural work (framing, load-bearing walls, foundations, windows/doors with structural changes)",
    excluded: true,
    exclusionNote: "Structural work is excluded by the statute, whatever the cost.",
  },
  {
    value: "mechanical",
    label: "Mechanical / HVAC work",
    excluded: true,
    exclusionNote: "Mechanical work is excluded by the statute, whatever the cost.",
  },
  {
    value: "gas",
    label: "Gas work",
    excluded: true,
    exclusionNote: "Gas work is excluded by the statute, whatever the cost.",
  },
  {
    value: "roofing",
    label: "Roofing / roof work",
    excluded: true,
    exclusionNote:
      "Roofing is not named in the statute text, but Cape Coral lists roofing systems as still subject to permitting and Miami Gardens treats roofing as structural work. Treated as permit-required on city guidance, not on the statute alone.",
  },
  {
    value: "water-heater",
    label: "Water heater replacement",
    excluded: true,
    exclusionNote:
      "A water heater is plumbing work, which the statute excludes. Niceville (FL) lists water heater replacement as not qualifying.",
  },
  {
    value: "furnace",
    label: "Furnace / HVAC equipment replacement",
    excluded: true,
    exclusionNote:
      "HVAC equipment is mechanical work, which the statute excludes. Niceville (FL) lists HVAC equipment replacement as not qualifying.",
  },
];

export type ExemptionVerdict = "exempt" | "permit" | "borderline" | "check";

export interface ExemptionResult {
  verdict: ExemptionVerdict;
  headline: string;
  /** Plain-language explanation, naming the rule that decided it. */
  detail: string;
  /** The disqualifying reason, if any. Null when the project qualifies. */
  disqualifier: string | null;
  /** What to do next. */
  nextSteps: string[];
  /** Source to cite in the UI. */
  sourceUrl: string;
  sourceLabel: string;
}

export interface FloridaCheckInput {
  /** "single-family" is the only property type HB 803 covers. */
  propertyType: "single-family" | "other";
  workType: FloridaWorkType;
  /** Value of the BUILDING portion of the work (labour + materials), in USD. */
  costUsd: number;
  /** True when any part of the property is in a flood hazard area. Null = user does not know. */
  floodHazard: boolean | null;
  /** True when the project was split into smaller pieces to stay under the threshold. */
  splitProject: boolean;
}

const PERMIT_NEXT_STEPS = [
  "Apply for a building permit with your local building department before work begins.",
  "Find your local office in the Permit Warden AHJ directory (/ahj).",
  "Track the permit, its inspections, and its expiry date in Permit Warden so nothing lapses.",
];

const EXEMPT_NEXT_STEPS = [
  "Submit a written exemption request to your local enforcement agency BEFORE work begins, with a copy of the contract or other documentation showing the nature and value of the work. The exemption is not automatic.",
  "Wait for the agency's written confirmation. Some cities (for example Miami) require the approval to be posted on site before work starts.",
  "Keep the contract, cost proof, scope, and photos. If a permit is later needed for related work, you will need them.",
  "Track the exemption in Permit Warden so the approval and any related deadlines are in one place.",
];

/**
 * Florida HB 803 check. Checks run in order so the headline names the
 * single reason that decided the answer.
 *
 * Boundary rule: cost must be LESS THAN $7,500 to qualify. Exactly $7,500
 * returns "borderline" because official sources disagree on the boundary
 * (see the NOT VERIFIED note at the top of this file).
 */
export function checkFloridaExemption(input: FloridaCheckInput): ExemptionResult {
  const source = { sourceUrl: HB803_SOURCE_URL, sourceLabel: HB803_SOURCE_LABEL };

  if (input.splitProject) {
    return {
      verdict: "permit",
      headline: "Permit required — a project may not be split to stay under $7,500.",
      detail:
        "Florida law says a construction project may not be divided into more than one project to evade the $7,500 rule. The full project value counts, not the value of one piece of it.",
      disqualifier: "Split project",
      nextSteps: PERMIT_NEXT_STEPS,
      ...source,
    };
  }

  if (input.propertyType !== "single-family") {
    return {
      verdict: "permit",
      headline: "Permit required — HB 803 covers single-family homes only.",
      detail:
        "The exemption applies only to work on a single-family dwelling. Duplexes, condos, apartments, townhouses (for this exemption), and commercial properties do not qualify.",
      disqualifier: "Not a single-family dwelling",
      nextSteps: PERMIT_NEXT_STEPS,
      ...source,
    };
  }

  const work = FLORIDA_WORK_TYPES.find((w) => w.value === input.workType);
  if (work?.excluded) {
    return {
      verdict: "permit",
      headline: "Permit required — this type of work is excluded, whatever the cost.",
      detail: work.exclusionNote,
      disqualifier: work.label,
      nextSteps: PERMIT_NEXT_STEPS,
      ...source,
    };
  }

  if (input.floodHazard === true) {
    return {
      verdict: "permit",
      headline: "Permit required — the property is in a flood hazard area.",
      detail:
        "The exemption does not apply to any work on a property that is partially or entirely in a flood hazard area as defined by the Florida Building Code.",
      disqualifier: "Flood hazard area",
      nextSteps: PERMIT_NEXT_STEPS,
      ...source,
    };
  }

  if (input.floodHazard === null) {
    return {
      verdict: "check",
      headline: "Not verified yet — check whether the property is in a flood hazard area first.",
      detail:
        "Flood hazard status decides the answer, and it was not provided. Check the property on your county's flood map (or FEMA's flood map) before relying on an exemption. If any part of the property is in a flood hazard area, a permit is required.",
      disqualifier: "Flood hazard status unknown",
      nextSteps: [
        "Check the flood zone on your county flood map or FEMA's flood map service.",
        "If the property is in a flood hazard area, apply for a permit. If it is not, run this check again with that answer.",
      ],
      ...source,
    };
  }

  if (!Number.isFinite(input.costUsd) || input.costUsd <= 0) {
    return {
      verdict: "check",
      headline: "Enter the project value to check.",
      detail: "The value is the labour plus materials for the building portion of the work.",
      disqualifier: "No valid project value",
      nextSteps: ["Enter the total value of the building work in dollars and check again."],
      ...source,
    };
  }

  if (input.costUsd > HB803_THRESHOLD_USD) {
    return {
      verdict: "permit",
      headline: `Permit required — $${input.costUsd.toLocaleString("en-US")} is over the $7,500 threshold.`,
      detail:
        "HB 803 exempts only work valued at less than $7,500. At this value a building permit is required, even for non-structural work.",
      disqualifier: `Value over $${HB803_THRESHOLD_USD.toLocaleString("en-US")}`,
      nextSteps: PERMIT_NEXT_STEPS,
      ...source,
    };
  }

  if (input.costUsd === HB803_THRESHOLD_USD) {
    return {
      verdict: "borderline",
      headline: "Not verified — exactly $7,500 sits on a disputed boundary.",
      detail:
        "The enrolled bill text says work valued at “less than $7,500”, while the Florida Senate bill summary says work “valued at $7,500 or less”. Official sources disagree on whether exactly $7,500 qualifies, so this checker does not call it exempt. Ask your local building department before starting work at exactly $7,500.",
      disqualifier: "Boundary value — sources disagree",
      nextSteps: [
        "Ask your local enforcement agency in writing whether $7,500 exactly qualifies.",
        "If the agency says no, apply for a permit. Do not start work on an assumption.",
      ],
      ...source,
    };
  }

  return {
    verdict: "exempt",
    headline: "Likely exempt under Florida HB 803 — but you still need a written exemption request.",
    detail: `Single-family home, non-structural work, $${input.costUsd.toLocaleString("en-US")} (under $7,500), not in a flood hazard area, and not split from a larger project. That meets every condition in ${HB803_STATUTE}, effective ${HB803_EFFECTIVE_DATE}. The exemption is NOT automatic: it only applies once you submit a written request and the local enforcement agency confirms it.`,
    disqualifier: null,
    nextSteps: EXEMPT_NEXT_STEPS,
    ...source,
  };
}

/**
 * General-path city data — self-contained copy (see the "Data discipline"
 * note at the top of this file).
 *
 * Copied 2026-11-25 from the shed-permit-checker's verified data file
 * (verified November 3, 2026).
 * Only the fields this checker reads were copied: for each of the 20
 * cities — city, stateCode, slug, shed { exemptUpToSqft,
 * strictLessThan, alwaysPermit, caution, detail, sourceUrl,
 * sourceLabel }, fence { maxHeightFtNoPermit, alwaysPermit, detail,
 * sourceUrl, sourceLabel }, and pergolaRule. The noise field was NOT
 * copied. Every sourceUrl/sourceLabel is the original attribution from
 * that file, unchanged. If the shed-permit-checker data is ever
 * corrected, update this copy too — the two are intentionally separate
 * so this feature has no import from another feature/tool.
 */

export interface ExemptionShedRule {
  exemptUpToSqft: number | null;
  strictLessThan: boolean;
  alwaysPermit: boolean;
  caution: string | null;
  detail: string;
  sourceUrl: string;
  sourceLabel: string;
}

export interface ExemptionFenceRule {
  maxHeightFtNoPermit: number | null;
  alwaysPermit: boolean;
  detail: string;
  sourceUrl: string;
  sourceLabel: string;
}

export interface ExemptionCityRecord {
  city: string;
  stateCode: string;
  slug: string;
  shed: ExemptionShedRule;
  fence: ExemptionFenceRule;
  pergolaRule: string | null;
}

/** Verified date of the general-path shed/fence data below (copied from the shed-permit-checker data, verified November 3, 2026). */
export const GENERAL_VERIFIED_DATE = "November 3, 2026";

export const EXEMPTION_CITIES: ExemptionCityRecord[] = [
  {
    city: "Austin",
    stateCode: "TX",
    slug: "austin-tx",
    shed: {
      exemptUpToSqft: 200,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail: "Up to 200 sq ft, max 15 ft high, no plumbing, no dwelling use, not in a flood hazard area",
      sourceUrl: "https://www.austintexas.gov/development-services/work-exempt-building-permits",
      sourceLabel: "Austin Development Services",
    },
    fence: {
      maxHeightFtNoPermit: 7,
      alwaysPermit: false,
      detail: "Up to 7 ft (up to 6 ft along a public right-of-way)",
      sourceUrl: "https://stage.austintexas.gov/page/fencing-regulations",
      sourceLabel: "Austin fencing regulations",
    },
    pergolaRule: null,
  },
  {
    city: "Charlotte",
    stateCode: "NC",
    slug: "charlotte-nc",
    shed: {
      exemptUpToSqft: null,
      strictLessThan: false,
      alwaysPermit: false,
      caution:
      "Charlotte uses a dimension rule, not square footage: no dimension over 12 ft = City Zoning Use Permit only (no building permit); any dimension over 12 ft = building permit",
      detail: "No verified simple size cutoff - see the dimension rule above",
      sourceUrl:
      "https://www.charlottenc.gov/Growth-and-Development/Planning-and-Development/Zoning/Frequently-Asked-Questions?lang_update=638532764019883685",
      sourceLabel: "Charlotte Planning FAQ",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "Up to 6 ft (zoning caps: 5 ft front setback, 6 ft side, 8 ft rear - UDO Art. 17.2.D)",
      sourceUrl:
      "https://data.templateroller.com/pdf_docs/2734/27346/2734660/main_fence-and-wall-certificate-application-city-of-charlotte-north-carolina.pdf?821094e7e3c0d4eaae57953e755723bb",
      sourceLabel: "Charlotte fence certificate application",
    },
    pergolaRule: null,
  },
  {
    city: "Chicago",
    stateCode: "IL",
    slug: "chicago-il",
    shed: {
      exemptUpToSqft: 150,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail: "One-story detached shed, max 150 sq ft floor area and 15 ft tall, no plumbing (MCC 14A-4-402.1)",
      sourceUrl: "https://codelibrary.amlegal.com/codes/chicago/latest/chicago_il/0-0-0-2660948",
      sourceLabel: "Municipal Code of Chicago 14A-4-402.1",
    },
    fence: {
      maxHeightFtNoPermit: 5,
      alwaysPermit: false,
      detail: "Up to 5 ft above ground on both sides, zoning-conforming (14A-4-402.1(2))",
      sourceUrl: "https://codelibrary.amlegal.com/codes/chicago/latest/chicago_il/0-0-0-2660948",
      sourceLabel: "MCC 14A-4-402.1(2)",
    },
    pergolaRule: null,
  },
  {
    city: "Columbus",
    stateCode: "OH",
    slug: "columbus-oh",
    shed: {
      exemptUpToSqft: null,
      strictLessThan: false,
      alwaysPermit: false,
      caution:
      "Up to 168 sq ft needs no zoning review. The 200 sq ft building-permit threshold (Residential Code of Ohio) could not be verified from the official code text - treat larger sheds as needing a permit check",
      detail: "No verified simple size cutoff - see the caution above",
      sourceUrl:
      "https://www.columbus.gov/files/sharedassets/city/v/1/building-and-zoning/general-development-standards-for-single-family-residential-zoning-districts2026-1.pdf",
      sourceLabel: "Columbus Building and Zoning",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "Up to 6 ft. Masonry walls need a permit at any height",
      sourceUrl:
      "https://www.columbus.gov/files/sharedassets/city/v/1/building-and-zoning/general-development-standards-for-single-family-residential-zoning-districts2026-1.pdf",
      sourceLabel: "Columbus Building and Zoning",
    },
    pergolaRule: null,
  },
  {
    city: "Dallas",
    stateCode: "TX",
    slug: "dallas-tx",
    shed: {
      exemptUpToSqft: 200,
      strictLessThan: true,
      alwaysPermit: false,
      caution: null,
      detail: "Under 200 sq ft floor area, no utilities, on single-family or duplex premises",
      sourceUrl: "https://weborigin1.dallascityhall.com/building_inspection/building_inspection_faqs.html",
      sourceLabel: "Dallas Building Inspection FAQ",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "Up to 4 ft in the front yard, up to 6 ft elsewhere. Absolute max 9 ft with approval",
      sourceUrl:
      "https://dallascityhall.com/departments/sustainabledevelopment/buildinginspection/DCH%20documents/FENCE%20PERMIT%20CHECKILST%202-Acc.pdf",
      sourceLabel: "Dallas fence permit checklist",
    },
    pergolaRule: null,
  },
  {
    city: "Denver",
    stateCode: "CO",
    slug: "denver-co",
    shed: {
      exemptUpToSqft: 200,
      strictLessThan: false,
      alwaysPermit: false,
      caution: "This is the building-permit exemption only - a zoning permit may still be required",
      detail: "Projected roof up to 200 sq ft, 8-ft top plate, 14-ft max, one-story detached non-conditioned",
      sourceUrl:
      "https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Community-Planning-and-Development/Plan-Review-Permits-and-Inspections/Single-Family-and-Duplex-Projects/Residential-Sheds?lang_update=638602427009766620",
      sourceLabel: "Denver Community Planning and Development",
    },
    fence: {
      maxHeightFtNoPermit: 4,
      alwaysPermit: false,
      detail: "No permit under 4 ft. Max 4 ft front / 6 ft backyard",
      sourceUrl:
      "https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Community-Planning-and-Development/Plan-Review-Permits-and-Inspections/Zoning-Permits/Apply-for-Commercial-Zoning-Permits/Fences-and-Walls?lang_update=638582247924969441",
      sourceLabel: "Denver zoning permits",
    },
    pergolaRule: null,
  },
  {
    city: "Fort Worth",
    stateCode: "TX",
    slug: "fort-worth-tx",
    shed: {
      exemptUpToSqft: null,
      strictLessThan: false,
      alwaysPermit: true,
      caution: null,
      detail: "No exemption - every storage shed needs a building permit",
      sourceUrl:
      "https://www.fortworthtexas.gov/files/assets/public/v/2/development-services/documents/resources-applications-forms-videos/p/permits-residential-nuts-bolts.pdf",
      sourceLabel: "Fort Worth Development Services",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "Up to 6 ft solid or 8 ft open-design needs no permit; a permit is required above those heights",
      sourceUrl:
      "https://www.fortworthtexas.gov/files/assets/public/v/2/development-services/documents/resources-applications-forms-videos/p/permits-residential-nuts-bolts.pdf",
      sourceLabel: "Fort Worth Development Services",
    },
    pergolaRule: null,
  },
  {
    city: "Houston",
    stateCode: "TX",
    slug: "houston-tx",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail: "One-story detached accessory structure up to 120 sq ft (R105.2 / 2021 IRC amendments)",
      sourceUrl:
      "https://www.houstonpermittingcenter.org/sites/g/files/nwywnm431/files/2026-02/Training%20PP%20-%20One-Stop%20Shop%20Residential%20-%20Shared%20-%202026.02.19.pdf",
      sourceLabel: "Houston Permitting Center (R105.2)",
    },
    fence: {
      maxHeightFtNoPermit: 8,
      alwaysPermit: false,
      detail: "Up to 8 ft, nonmasonry, nonelectrified",
      sourceUrl:
      "https://www.houstonpermittingcenter.org/sites/g/files/nwywnm431/files/2026-02/Training%20PP%20-%20One-Stop%20Shop%20Residential%20-%20Shared%20-%202026.02.19.pdf",
      sourceLabel: "Houston Permitting Center",
    },
    pergolaRule: null,
  },
  {
    city: "Indianapolis",
    stateCode: "IN",
    slug: "indianapolis-in",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution: "121-200 sq ft needs a structural and drainage permit only (not a full building permit)",
      detail: "Up to 120 sq ft, under 15 ft, no foundation, no utilities",
      sourceUrl: "https://citybase-cms-prod.s3.amazonaws.com/0d257585f6c3422eb7df25df4e0f780d.pdf",
      sourceLabel: "Indianapolis permit guide",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "No permit to erect a fence. Caps: 6 ft side/rear, 3.5 ft front (4 ft if 30% opacity or less)",
      sourceUrl: "https://mkna.org/2019/08/23/fences-what-you-need-to-know/",
      sourceLabel: "Indianapolis fence guidance (MKNA)",
    },
    pergolaRule: null,
  },
  {
    city: "Jacksonville",
    stateCode: "FL",
    slug: "jacksonville-fl",
    shed: {
      exemptUpToSqft: null,
      strictLessThan: false,
      alwaysPermit: true,
      caution: null,
      detail:
      "No official size exemption - a permit is required for every shed. Under 150 sq ft and under $5,000 gets same-visit issuance; 150 sq ft and up needs sealed drawings and plan review",
      sourceUrl:
      "https://www.jacksonville.gov/departments/public-works/building-inspection-division/commercial-permits/residential-permits/residential-shed-permit",
      sourceLabel: "Jacksonville Building Inspection Division",
    },
    fence: {
      maxHeightFtNoPermit: 8,
      alwaysPermit: false,
      detail: "No building permit for fences. Caps: 4 ft front-yard setback, 8 ft rearward",
      sourceUrl:
      "https://www.jacksonville.gov/getattachment/Departments/Planning-and-Development/Community-Planning-Division/Default/Fencing-and-Wall-Guidelines-ADOPTED.pdf.aspx?lang=en-US",
      sourceLabel: "Jacksonville fencing guidelines",
    },
    pergolaRule: null,
  },
  {
    city: "Los Angeles",
    stateCode: "CA",
    slug: "los-angeles-ca",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail: "One-story detached accessory structure up to 120 sq ft, no heat, plumbing, or electrical (LAMC 91.106)",
      sourceUrl: "https://legalclarity.org/when-is-a-building-permit-not-required-in-los-angeles/",
      sourceLabel: "LAMC 91.106 (quoted)",
    },
    fence: {
      maxHeightFtNoPermit: 10,
      alwaysPermit: false,
      detail: "Non-masonry up to 10 ft exempt. Masonry or concrete: exempt only up to 3.5 ft",
      sourceUrl: "https://legalclarity.org/when-is-a-building-permit-not-required-in-los-angeles/",
      sourceLabel: "LAMC 91.106 (quoted)",
    },
    pergolaRule: null,
  },
  {
    city: "New York City",
    stateCode: "NY",
    slug: "new-york-ny",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail:
      "Temporary portable shed accessory to a 1-2 family dwelling: max 120 sq ft, max height 7 ft 6 in, at least 3 ft from the lot line, one per tax lot (1 RCNY 101-14)",
      sourceUrl: "https://www.nyc.gov/assets/buildings/pdf/rcny_diagrams.pdf",
      sourceLabel: "NYC 1 RCNY 101-14",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "Up to 6 ft for 1-2 family dwellings",
      sourceUrl: "https://nyc311.microsoftcrmportals.com/article/?kanumber=KA-02120",
      sourceLabel: "NYC 311 fence guidance",
    },
    pergolaRule: null,
  },
  {
    city: "Philadelphia",
    stateCode: "PA",
    slug: "philadelphia-pa",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution:
      "Philadelphia also has zoning-only tiers: up to 120 sq ft in the front or side yard needs zoning review; 120-200 sq ft needs zoning only; over 200 sq ft needs a building permit",
      detail: "Up to 120 sq ft in the rear yard needs no zoning and no building permit. Max 15 ft, one story (L&I PG_011)",
      sourceUrl: "https://www.phila.gov/media/20211117115341/PG_011-_FAQ_-Shed-rev-11.17.2021.pdf",
      sourceLabel: "Philadelphia L&I PG_011",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "Non-masonry: 6 ft side/rear, 4 ft front - no permit. Masonry up to 2 ft side/rear",
      sourceUrl:
      "https://www.phila.gov/services/permits-violations-licenses/apply-for-a-permit/building-and-repair-permits/get-a-fence-permit/",
      sourceLabel: "Philadelphia fence permits",
    },
    pergolaRule: "Philadelphia treats pergolas the same as sheds - follow the shed rule above (L&I PG_011 FAQ Note 1)",
  },
  {
    city: "Phoenix",
    stateCode: "AZ",
    slug: "phoenix-az",
    shed: {
      exemptUpToSqft: 200,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail: "One-story detached accessory structure up to 200 sq ft (105.2)",
      sourceUrl: "https://forensix.design/permit-phoenix.html",
      sourceLabel: "Phoenix 105.2 (quoted)",
    },
    fence: {
      maxHeightFtNoPermit: 3,
      alwaysPermit: false,
      detail: "Up to 3 ft: no permit. 3-7 ft: building permit required",
      sourceUrl: "https://www.cityofphoenix.org/content/dam/phoenix/pddsite/documents/trt/external/dsd_trt_pdf_00181.pdf",
      sourceLabel: "City of Phoenix PDD",
    },
    pergolaRule: null,
  },
  {
    city: "San Antonio",
    stateCode: "TX",
    slug: "san-antonio-tx",
    shed: {
      exemptUpToSqft: 300,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail: "One-story detached accessory structure up to 300 sq ft needs no permit (UDC 35-370(b))",
      sourceUrl:
      "https://www.sa.gov/Directory/Departments/DSD/Constructing/Residential/Permits/No-Permit-Required?lang_update=638527102909993789",
      sourceLabel: "San Antonio DSD",
    },
    fence: {
      maxHeightFtNoPermit: null,
      alwaysPermit: true,
      detail:
      "Every new residential fence needs a permit - there is no no-permit height. Repairs up to 25% are exempt. With a permit: 6 ft side/rear, 3 ft solid or 4 ft open in front",
      sourceUrl: "https://docsonline.sanantonio.gov/FileUploads/dsd/IB171.pdf?utm",
      sourceLabel: "San Antonio DSD IB171",
    },
    pergolaRule: null,
  },
  {
    city: "San Diego",
    stateCode: "CA",
    slug: "san-diego-ca",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution: null,
      detail: "One-story detached accessory building up to 120 sq ft of projected roof area (129.0203)",
      sourceUrl: "https://municode.sandiego.gov/doclibrary.aspx?id=579112ac-12e7-4fad-a695-f383f448c336",
      sourceLabel: "San Diego Municipal Code 129.0203",
    },
    fence: {
      maxHeightFtNoPermit: 7,
      alwaysPermit: false,
      detail: "Up to 7 ft (swimming pool barriers excluded)",
      sourceUrl: "https://municode.sandiego.gov/doclibrary.aspx?id=579112ac-12e7-4fad-a695-f383f448c336",
      sourceLabel: "San Diego Municipal Code",
    },
    pergolaRule: null,
  },
  {
    city: "San Francisco",
    stateCode: "CA",
    slug: "san-francisco-ca",
    shed: {
      exemptUpToSqft: 100,
      strictLessThan: false,
      alwaysPermit: false,
      caution:
      "Two official sources conflict: the sf.gov permit page says under 100 sq ft and 8 ft tall; a DBI FAQ citing SFBC 106A.2 says 120 sq ft and 10 ft. Showing the conservative 100/8 until resolved",
      detail: "Conservative reading: under 100 sq ft and max 8 ft tall",
      sourceUrl: "https://www.SF.GOV/information--check-if-your-construction-project-needs-permit",
      sourceLabel: "SF.gov permit guidance",
    },
    fence: {
      maxHeightFtNoPermit: 6,
      alwaysPermit: false,
      detail: "6 ft at rear and side (at rear); 3 ft for all other fences (SFBC 106A.2)",
      sourceUrl: "https://www.SF.GOV/information--check-if-your-construction-project-needs-permit",
      sourceLabel: "SF.gov permit guidance",
    },
    pergolaRule: null,
  },
  {
    city: "San Jose",
    stateCode: "CA",
    slug: "san-jose-ca",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution: "Over 650 sq ft triggers a building permit plus a special use permit",
      detail: "Accessory building or structure up to 120 sq ft, no electricity or plumbing",
      sourceUrl:
      "https://www.sanjoseca.gov/businesses/development-services-permit-center/start-your-project/single-family-duplex-properties/accessory-buildings-structures",
      sourceLabel: "San Jose Development Services",
    },
    fence: {
      maxHeightFtNoPermit: 7,
      alwaysPermit: false,
      detail: "Single-family/duplex lots: rear/side up to 7 ft, front up to 3 ft",
      sourceUrl:
      "https://www.sanjoseca.gov/your-government/departments-offices/planning-building-code-enforcement/building-division/bulletins-forms/projects-that-don-t-need-a-building-permit",
      sourceLabel: "San Jose Building Division",
    },
    pergolaRule: null,
  },
  {
    city: "Seattle",
    stateCode: "WA",
    slug: "seattle-wa",
    shed: {
      exemptUpToSqft: 120,
      strictLessThan: false,
      alwaysPermit: false,
      caution: "Zoning cap is 12 ft. The shed must also be single-story, detached, outside critical areas, and storage/unoccupied use",
      detail: "Roof footprint up to 120 sq ft, with all criteria met",
      sourceUrl: "http://www.seattle.gov/x88932.xml",
      sourceLabel: "Seattle DPD",
    },
    fence: {
      maxHeightFtNoPermit: 8,
      alwaysPermit: false,
      detail: "Up to 8 ft needs no permit and no masonry/concrete over 6 ft. Zoning: 6 ft (4 ft front/street-side setback)",
      sourceUrl: "https://www.seattle.gov/construction-and-inspections/permits/common-projects/fences",
      sourceLabel: "Seattle fence permits",
    },
    pergolaRule: null,
  },
  {
    city: "Washington",
    stateCode: "DC",
    slug: "washington-dc",
    shed: {
      exemptUpToSqft: 50,
      strictLessThan: true,
      alwaysPermit: false,
      caution: null,
      detail: "Under 50 sq ft and under 10 ft tall",
      sourceUrl: "https://www.permitflow.com/blog/dc-building-permit-faq",
      sourceLabel: "DC DOB guidance via citing sources",
    },
    fence: {
      maxHeightFtNoPermit: null,
      alwaysPermit: true,
      detail: "Any new fence needs a DOB fence permit. Heights around 6 ft side / 7 ft rear; 7 ft cap along streets and alleys",
      sourceUrl: "https://app.dcoz.dc.gov/Exhibits/2010\\ZC\\20-19/Exhibit6.pdf",
      sourceLabel: "DC DCOZ exhibit (DC code cited)",
    },
    pergolaRule: null,
  },
];

/** Pure helpers for the general (non-Florida) path, fed with verified shed/fence data. */
export function shedExemption(
  sqft: number,
  exemptUpToSqft: number | null,
  strictLessThan: boolean,
  alwaysPermit: boolean,
): ExemptionVerdict {
  if (alwaysPermit) return "permit";
  if (exemptUpToSqft === null) return "check";
  const exempt = strictLessThan ? sqft < exemptUpToSqft : sqft <= exemptUpToSqft;
  return exempt ? "exempt" : "permit";
}

export function fenceExemption(
  heightFt: number,
  maxHeightFtNoPermit: number | null,
  alwaysPermit: boolean,
): ExemptionVerdict {
  if (alwaysPermit) return "permit";
  if (maxHeightFtNoPermit === null) return "check";
  return heightFt <= maxHeightFtNoPermit ? "exempt" : "permit";
}

/**
 * Work examples Florida cities list as typically qualifying for exemption
 * review (Cape Coral advisory 06/26/2026; Orange City). These are city
 * guidance, NOT a guarantee — the local enforcement agency decides.
 */
export const QUALIFYING_EXAMPLES: string[] = [
  "Interior and exterior painting",
  "Replacement of flooring and tile, excluding shower pans, shower receptors, or wet-area waterproofing",
  "Baseboards, crown molding, and interior trim work",
  "Drywall replacement",
  "Cabinet replacement, when no plumbing or electrical work is involved",
  "Additional blown insulation in existing attic spaces",
  "Stucco or plaster repairs on masonry walls, where no structural components are altered",
  "Fence repairs or replacement not affecting structural foundations, posts, or vertical supports, under 6 ft high, and not part of a pool safety barrier (a zoning permit is still required for a new fence)",
  "Minor soffit repairs where overhangs are under 12 inches and no structural framing is modified",
  "Minor driveway or walkway flatwork repairs or replacement, where no drainage, accessibility, or structural components are modified",
  "Prefabricated storage units up to 6 ft long, 6 ft wide, and 6 ft high, with no electrical, plumbing, mechanical, or structural systems",
];

export const NEVER_QUALIFYING: string[] = [
  "Electrical work (including panel replacements and new circuits)",
  "Plumbing work (including water heater replacement and fixture relocations)",
  "Mechanical / HVAC work (including HVAC equipment replacement)",
  "Gas work (including gas piping)",
  "Structural work (including roof framing repairs, load-bearing wall alterations, and foundation work)",
  "Roofing systems (per Cape Coral city guidance)",
  "Window or door installations that require structural modifications",
  "Any work on a property partially or entirely in a flood hazard area",
];

/** The written exemption-request checklist shown in the tool. */
export const EXEMPTION_REQUEST_STEPS: Array<{ title: string; detail: string }> = [
  {
    title: "Write the request before work begins",
    detail:
      "The owner or the owner's contractor submits a written request for exemption to the local enforcement agency. Do not start work first — the exemption is not automatic.",
  },
  {
    title: "Attach the contract or other proof of value",
    detail:
      "Include a copy of the contract or other documentation that shows the nature of the work and its value (labour plus materials for the building portion).",
  },
  {
    title: "Use your city's own form or portal",
    detail:
      "Cities run their own process — Miami, Fort Lauderdale, Pompano Beach, Orange City, and others each publish their own exemption-request form or portal. Use the one for your city.",
  },
  {
    title: "Get the written confirmation",
    detail:
      "Wait for the agency's written confirmation that the work is exempt. Some cities require the approval to be posted on site before work starts.",
  },
  {
    title: "Keep everything",
    detail:
      "Keep the request, the confirmation, the contract, cost proof, scope, and photos. If a permit is later needed for related work, or the property is sold, you will need them.",
  },
  {
    title: "Remember what the exemption does not cover",
    detail:
      "It exempts only the building permit. Zoning, engineering, and sub-trade permits (electrical, plumbing, mechanical, gas) still apply where required.",
  },
];

export const FLORIDA_VALIDITY_NOTE =
  "Since July 1, 2026, a building permit issued by a Florida local government for a single-family dwelling expires 1 year after issuance or on the effective date of the next edition of the Florida Building Code, whichever is later (local governments may extend it). Miami-Dade's June 30, 2026 memo adds a nuance: that 1-year period is the initial validity period when no work has taken place, and Florida Building Code 105.4.1 still makes a permit invalid if work has not commenced within 6 months of issuance, with validity extended 180 days after each approved inspection once work has started. Confirm the expiry date on the permit itself.";
