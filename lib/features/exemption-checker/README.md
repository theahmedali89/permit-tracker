# Permit Exemption Checker

Public tool: "Do I Need a Permit?" — Florida HB 803 ($7,500) exemption
check plus a general check for other states.

## FLORIDA ONLY — read this first

The $7,500 exemption is Florida law only (Florida Statute 553.79,
CS/CS/HB 803, Ch. 2026-63, Laws of Florida, effective July 1, 2026). It
is NOT a national rule. Nothing in this feature, the tool UI, or the page
presents it as one. The general path for other states uses only
thresholds already verified for 20 cities (verified November 3,
2026, from official city codes), copied into `exemption-rules.ts` as
`EXEMPTION_CITIES` — this feature imports nothing from any other
feature or tool data file — and answers "not verified yet" everywhere
else.

## Data discipline — only what was verified 2026-11-25

Verified from official sources (see the header comment in
`exemption-rules.ts` for URLs):

- Effective July 1, 2026; signed May 7, 2026.
- Exemption: work on a single-family dwelling valued at less than
  $7,500, excluding electrical, plumbing, structural, mechanical, and
  gas work; no work on property partially or entirely in a flood hazard
  area; written exemption request with contract/documentation of nature
  and value, submitted to the local enforcement agency before work.
- A project may not be divided to evade the $7,500 rule.
- Florida single-family permits now expire 1 year after issuance or on
  the effective date of the next Florida Building Code edition,
  whichever is later (Miami-Dade nuance: that is the initial validity
  period when no work has taken place; FBC 105.4.1 still makes a permit
  invalid if work has not commenced within 6 months, extended 180 days
  after each approved inspection).

NOT VERIFIED — exactly $7,500. The enrolled bill text says "less than
$7,500"; the Florida Senate bill summary says "$7,500 or less". The
checker treats exactly $7,500 as BORDERLINE ("not verified — ask your
AHJ"), not exempt. Do not change this without a new official source
that settles the wording.

NOT VERIFIED — roofing as a statutory exclusion. Roofing is not named
in the statute. Cape Coral lists roofing systems as still subject to
permitting and Miami Gardens treats roofing as structural work, so the
checker treats roofing as permit-required and labels the reason as city
guidance, not statute.

NOT VERIFIED — any city's individual exemption-request form, portal,
or fee. Only the state-law requirement (written request + contract /
documentation) is stated.

Qualifying-work examples (painting, flooring, drywall, cabinets, etc.)
are city guidance from Cape Coral / Orange City / Niceville, not a
guarantee. The local enforcement agency decides.

## API

- `checkFloridaExemption({ propertyType, workType, costUsd, floodHazard, splitProject })`
  → `{ verdict, headline, detail, disqualifier, nextSteps, sourceUrl, sourceLabel }`
  Verdicts: `exempt` | `permit` | `borderline` | `check`.
- `shedExemption(sqft, exemptUpToSqft, strictLessThan, alwaysPermit)` and
  `fenceExemption(heightFt, maxHeightFtNoPermit, alwaysPermit)` — pure
  helpers for the general path, fed with verified shed/fence data.
- `EXEMPTION_REQUEST_STEPS` — the six-step written-request checklist.
- `QUALIFYING_EXAMPLES`, `NEVER_QUALIFYING` — city-guidance lists.
- `FLORIDA_VALIDITY_NOTE` — the 1-year permit-validity change + nuance.

## Tests

`exemption-rules.test.ts` covers the six required cases, including the
$7,500 boundary (borderline, not exempt), plus the other disqualifiers
and the shed/fence helpers. Run with `npm test` (vitest includes
`lib/**/*.test.ts`).

## Files

- `lib/features/exemption-checker/exemption-rules.ts`
- `lib/features/exemption-checker/exemption-rules.test.ts`
- `lib/features/exemption-checker/README.md`
- `app/(public)/tools/permit-exemption-checker/page.tsx` (+ `_exemption-tool.tsx`)
- No patches. This delivery contains no patch files and changes no
  existing file. Linking the tool (tools hub, feature registry,
  sitemap) is manual — see `README_APPLY.md`.
