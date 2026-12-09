import type { Metadata } from "next";
import Link from "next/link";
import { ExemptionCheckerTool } from "./_exemption-tool";
import {
  FLORIDA_VALIDITY_NOTE,
  HB803_EFFECTIVE_DATE,
  HB803_LAW_LABEL,
  HB803_LAW_URL,
  HB803_SOURCE_LABEL,
  HB803_SOURCE_URL,
  HB803_STATUTE,
  HB803_VERIFIED_DATE,
  NEVER_QUALIFYING,
  QUALIFYING_EXAMPLES,
} from "@/lib/features/exemption-checker/exemption-rules";

const PAGE_URL = "https://permitwarden.com/tools/permit-exemption-checker";
const TITLE = "Do I Need a Permit? Free Florida HB 803 Exemption Checker";
const DESCRIPTION =
  "Florida only: check whether minor single-family work under $7,500 is exempt from a building permit under Florida HB 803 (effective July 1, 2026). For other states, check verified shed and fence thresholds — or get an honest 'not verified yet' instead of a guess. Free, no signup.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Permit Warden - Free Florida HB 803 permit exemption checker",
      },
    ],
  },
};

const FAQS: Array<[string, string]> = [
  [
    "Does the $7,500 exemption apply outside Florida?",
    "No. The $7,500 exemption is Florida law only — Florida Statute 553.79, added by HB 803, effective July 1, 2026. No other state has this rule. Outside Florida, use the general check on this page, which uses only thresholds already verified for 20 cities, and says 'not verified yet' where no verified rule exists.",
  ],
  [
    "Is the exemption automatic once my project is under $7,500?",
    "No. The exemption is not automatic. The owner or the owner's contractor must submit a written exemption request to the local enforcement agency, with a copy of the contract or other documentation showing the nature and value of the work, before work begins. The agency reviews it and confirms the exemption in writing.",
  ],
  [
    "Does a project worth exactly $7,500 qualify?",
    "That is not settled. The enrolled bill text says work valued at 'less than $7,500', while the Florida Senate bill summary says work 'valued at $7,500 or less'. Because official sources disagree on the boundary, this checker calls exactly $7,500 'not verified' and tells you to ask your local building department before starting work.",
  ],
  [
    "What work can never qualify, whatever the cost?",
    "Electrical, plumbing, structural, mechanical, and gas work are excluded by the statute at any value. Roofing is also treated as permit-required here on city guidance (Cape Coral lists roofing systems as still subject to permitting). Work on a property partially or entirely in a flood hazard area never qualifies either.",
  ],
  [
    "Can I split a $9,000 project into two $4,500 projects to stay under the threshold?",
    "No. Florida law says a construction project may not be divided into more than one project to evade the $7,500 rule. The full project value counts.",
  ],
  [
    "Does the exemption cover zoning or other permits?",
    "No. It exempts only the building permit. Zoning, engineering, and sub-trade permits still apply where required — for example, a new fence still needs a zoning permit in most Florida cities even if the building permit is exempt.",
  ],
  [
    "How long is a Florida single-family permit valid now?",
    "Since July 1, 2026, a building permit issued by a Florida local government for a single-family dwelling expires 1 year after issuance or on the effective date of the next edition of the Florida Building Code, whichever is later, unless the local government extends it. Miami-Dade's June 30, 2026 memo adds a nuance: that 1-year period is the initial validity period when no work has taken place, and Florida Building Code 105.4.1 still makes a permit invalid if work has not commenced within 6 months of issuance, with validity extended 180 days after each approved inspection once work has started.",
  ],
  [
    "Is this exemption checker free?",
    "Yes. The checker is free, with no signup. When the answer is 'permit required', find your local office in the AHJ directory to apply, and track the permit in Permit Warden so its deadline never sneaks up on you.",
  ],
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

const STEPS = [
  [
    "Pick Florida or another state",
    "The $7,500 rule is Florida law only. If your project is in Florida, use the HB 803 check. Anywhere else, use the general check, which only uses thresholds already verified for 20 cities.",
  ],
  [
    "Answer five questions",
    "For Florida: property type, type of work, project value, flood hazard status, and whether the project was split. For other states: city, project type, and size.",
  ],
  [
    "Get the answer with the reason and the source",
    "The checker says exempt, permit required, or not verified yet — and names the rule that decided it, with the official source linked. Anything we could not verify is labeled 'not verified yet' instead of guessed.",
  ],
] as const;

export default function PermitExemptionCheckerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <div className="min-h-screen bg-gradient-to-b from-blue-50/60 to-teal-50/40 dark:from-blue-950/40 dark:to-teal-950/20">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <Link
            href="/"
            className="text-sm font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400"
          >
            &larr; Back to Permit Warden
          </Link>

          <p className="mt-6 inline-block rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-sm font-medium text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300">
            Free tool — no signup required
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            Do I Need a Permit? Florida HB 803 Exemption Checker
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Since July 1, 2026, Florida law exempts some minor work on
            single-family homes from the building permit — when the work is
            worth less than $7,500 and meets every other condition. This free
            checker tells you whether your Florida project qualifies, and what
            paperwork is still required. <strong>Florida only:</strong> the
            $7,500 rule does not apply in any other state.
          </p>
          <p className="mt-3 max-w-2xl text-base text-gray-600 dark:text-gray-300">
            Not in Florida? Use the general check below it. It covers sheds,
            fences, and pergolas in 20 verified cities, and answers “not
            verified yet” for anything without a verified rule — rather than
            guessing.
          </p>

          <ExemptionCheckerTool />

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              How the exemption checker works
            </h2>
            <ol className="mt-6 space-y-4">
              {STEPS.map(([title, body], i) => (
                <li
                  key={title}
                  className="flex gap-4 rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-gray-900/70"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-teal-500 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{title}</p>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              What Florida HB 803 actually says
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
              <p>
                Florida House Bill 803 (CS/CS/HB 803, Chapter 2026-63, Laws of
                Florida) was signed on May 7, 2026 and took effect on{" "}
                {HB803_EFFECTIVE_DATE}. It added a new exemption to{" "}
                {HB803_STATUTE}: a local government must exempt an owner of a
                single-family dwelling — or the owner&apos;s contractor — from
                the requirement to obtain a building permit for work valued at
                less than $7,500 on the owner&apos;s property.
              </p>
              <p>
                That sentence has five conditions hiding inside it, and all
                five must be true. The property must be a single-family
                dwelling. The value must be less than $7,500 — and that value
                is the labour plus materials for the building portion of the
                work, not the total project cost including sub-trade work. The
                work must not be electrical, plumbing, structural, mechanical,
                or gas work. The property must not be partially or entirely in
                a flood hazard area as defined by the Florida Building Code.
                And the owner or contractor must submit a written request for
                exemption, with documentation of the nature and value of the
                work, to the local enforcement agency.
              </p>
              <p>
                The law also says a construction project may not be divided
                into more than one project to evade the $7,500 rule. Splitting
                a $9,000 job into two $4,500 jobs does not make either half
                exempt.
              </p>
              <p>
                HB 803 also created a second, separate exemption for temporary
                residential hurricane and flood protection walls or barriers
                that are nonhabitable and non-load-bearing, installed on a
                single-family or two-family dwelling or townhouse. That
                exemption is not part of this checker&apos;s $7,500 path; if
                your project is a temporary flood barrier, ask your local
                building department directly.
              </p>
              <p>
                One more thing HB 803 changed, and it matters even when you
                do need a permit: {FLORIDA_VALIDITY_NOTE}
              </p>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              What usually qualifies — and what never does
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-600 dark:text-gray-300">
              The lists below come from Florida cities&apos; own guidance
              (Cape Coral, Orange City, Niceville), not from the statute
              itself. They are examples of work cities list as typically
              qualifying for exemption review. The local enforcement agency
              decides in each case — a list is not an approval.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-green-200 bg-green-50/70 p-5 dark:border-green-800/60 dark:bg-green-950/40">
                <p className="font-semibold text-green-800 dark:text-green-300">
                  Often qualifies (if every condition is met)
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
                  {QUALIFYING_EXAMPLES.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-red-200 bg-red-50/70 p-5 dark:border-red-800/60 dark:bg-red-950/40">
                <p className="font-semibold text-red-800 dark:text-red-300">
                  Never qualifies, whatever the cost
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
                  {NEVER_QUALIFYING.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              The exemption is not automatic — you still have to ask
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
              <p>
                This is the part most people miss. HB 803 does not remove the
                permit requirement by itself. It requires the local government
                to exempt qualifying work — but only after the owner or
                contractor submits a written request for exemption, with a copy
                of the contract or other documentation showing the nature and
                the value of the work. Every Florida city runs its own version
                of that process: Miami, Fort Lauderdale, Pompano Beach, Orange
                City, and others each publish their own exemption-request form
                or portal, and some require the written approval to be posted
                on site before work starts.
              </p>
              <p>
                The tracker inside the tool above walks through the six steps:
                write the request before work begins, attach the contract or
                proof of value, use your city&apos;s own form or portal, get
                the written confirmation, keep everything, and remember what
                the exemption does not cover. A building-permit exemption does
                not exempt the property from zoning rules, engineering
                requirements, or sub-trade permits. A new fence, for example,
                may qualify for the building-permit exemption and still need a
                zoning permit.
              </p>
              <p>
                And a warning from the cities themselves: Cape Coral&apos;s
                advisory notice is explicit that HB 803 does not create a
                blanket exemption based on cost alone. Cost is one condition
                among five. A cheap electrical job is still an electrical job,
                and a cheap job in a flood zone is still a job in a flood zone.
              </p>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Outside Florida: the general check
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">
              <p>
                No other state has a $7,500 rule like Florida&apos;s, so this
                page does not pretend otherwise. The general check covers
                sheds, fences, and pergolas in the 20 cities Permit Warden has
                already verified from official city codes (verified November 3,
                2026) — the same data behind the{" "}
                <Link href="/tools/shed-permit-checker" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
                  shed permit checker
                </Link>
                . Common cutoffs are 120 sq ft (Los Angeles, Houston, New York
                City) and 200 sq ft (Phoenix, Austin, Denver), but some cities
                are stricter: Jacksonville and Fort Worth require a permit for
                every shed, whatever the size.
              </p>
              <p>
                For roof replacement, water heater replacement, and furnace
                installation, the general check answers “not verified yet”.
                That is deliberate. Permit Warden has no verified exemption
                threshold for those projects in the shed-permit-checker data,
                and many cities do require a permit for them — but the rule was
                not verified from an official source for those cities, so the
                checker will not guess. Confirm with your local building
                department (your AHJ) before starting work, and find the office
                in the{" "}
                <Link href="/ahj" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
                  AHJ directory
                </Link>
                .
              </p>
            </div>
          </section>

          <section className="mt-14">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Exemption checker FAQs
            </h2>
            <div className="mt-6 space-y-4">
              {FAQS.map(([q, a]) => (
                <div
                  key={q}
                  className="rounded-2xl border border-white/60 bg-white/70 p-5 shadow-sm backdrop-blur dark:border-white/10 dark:bg-gray-900/70"
                >
                  <h3 className="font-semibold text-gray-900 dark:text-white">{q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-14 rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-gray-900/70">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Sources</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              <li>
                <a href={HB803_SOURCE_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-sky-600 underline hover:text-sky-700 dark:text-sky-400">
                  {HB803_SOURCE_LABEL}
                </a>{" "}
                — exemption and 1-year permit validity, effective {HB803_EFFECTIVE_DATE}.
              </li>
              <li>
                <a href={HB803_LAW_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-sky-600 underline hover:text-sky-700 dark:text-sky-400">
                  {HB803_LAW_LABEL}
                </a>{" "}
                — enrolled bill text (“less than $7,500”).
              </li>
              <li>
                <a href="https://www.miami.gov/Permits-Construction/Building-Permit-Exemptions-for-Residential-Properties-HB-803" target="_blank" rel="noopener noreferrer" className="font-medium text-sky-600 underline hover:text-sky-700 dark:text-sky-400">
                  City of Miami — Building Permit Exemptions for Residential Properties (HB 803)
                </a>{" "}
                — written-request process and exemption approval posted on site.
              </li>
              <li>
                <a href="https://www.capecoral.gov/Documents/Departments/Development%20Services/Notice%20to%20Industry/2026/Advisory%20NTI%20Clarification%20Regarding%20Minor%20Residential%20Work%207500%20Exemptions%2006.26.2026%281%29.pdf?t=202606300906200" target="_blank" rel="noopener noreferrer" className="font-medium text-sky-600 underline hover:text-sky-700 dark:text-sky-400">
                  City of Cape Coral — Advisory Notice 06/26/2026, HB 803
                </a>{" "}
                — qualifying and non-qualifying work examples; “not a blanket exemption”.
              </li>
              <li>
                <a href="https://www.miamidade.gov/resources/economy/board-and-code/memos/changes-to-permit-expiration.pdf" target="_blank" rel="noopener noreferrer" className="font-medium text-sky-600 underline hover:text-sky-700 dark:text-sky-400">
                  Miami-Dade — Memo 06/30/2026, HB 803 permit-expiration changes
                </a>{" "}
                — 1-year validity nuance and the 6-month / 180-day rules.
              </li>
              <li>
                Shed and fence thresholds: verified November 3, 2026 from official city codes — see the{" "}
                <Link href="/tools/shed-permit-checker" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
                  shed permit checker
                </Link>
                .
              </li>
            </ul>
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
              HB 803 rules verified {HB803_VERIFIED_DATE}. Rules change; always
              confirm with your local building department before starting work.
            </p>
          </section>

          <section className="mt-14 rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-gray-900/70">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">More free tools</h2>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              <Link href="/tools/shed-permit-checker" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
                Shed Permit Checker
              </Link>{" "}
              — shed, fence, and pergola permits in 20 verified cities.{" "}
              <Link href="/tools/permit-timeline-calculator" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
                Permit Timeline Calculator
              </Link>{" "}
              — predicted expiry and renewal window for your permit.{" "}
              <Link href="/tools/permit-fee-calculator" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
                Permit Fee &amp; Cost-of-Delay Calculator
              </Link>{" "}
              — what each week of delay could cost.
            </p>
          </section>

          <section className="mt-14 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-800 via-blue-600 to-teal-600 p-8 text-center sm:p-10 dark:from-blue-950 dark:via-blue-900 dark:to-teal-900">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Permit needed? Track it so the deadline never sneaks up on you.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-blue-100">
              Permit Warden tracks permits, licenses, and renewal deadlines
              across your whole team and every subcontractor, with automatic
              reminders before anything lapses.
            </p>
            <Link
              href="/signup"
              className="mt-6 inline-block rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-blue-700 shadow-lg hover:bg-blue-50"
            >
              Start tracking permits free
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
