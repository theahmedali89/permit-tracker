import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicPage } from "../../../_components/PublicPage";

// Trade license hubs. State facts live on the verified license-lookup state
// pages; this page routes by trade and explains what to check. No fees or
// requirements are stated here unless they are on the linked state page.
const TRADES = {
  plumbing: {
    name: "Plumbing",
    title: "Plumbing License Lookup — Verify a Plumber's License by State",
    answer:
      "Verify a plumbing license with the official state board before you hire. Pick your state below to open the official lookup and see what the record shows: license status, classification, bond, and disciplinary history.",
    check: [
      "License status is active and the name matches your contract",
      "Classification covers the work (residential vs. commercial, journeyman vs. master where the state separates them)",
      "Bond and insurance are current where the state requires them",
      "No open disciplinary actions or complaints on the record",
    ],
  },
  hvac: {
    name: "HVAC",
    title: "HVAC License Lookup — Verify an HVAC Contractor License by State",
    answer:
      "Verify an HVAC license with the official state board before you hire. Pick your state below to open the official lookup and check license status, classification, bond, and disciplinary history.",
    check: [
      "License status is active and covers HVAC/mechanical work, not just general contracting",
      "EPA Section 608 certification for refrigerant handling, where applicable",
      "Bond and insurance are current where the state requires them",
      "No open disciplinary actions or complaints on the record",
    ],
  },
  electrician: {
    name: "Electrician",
    title: "Electrician License Lookup — Verify an Electrical License by State",
    answer:
      "Verify an electrician license with the official state board before you hire. Pick your state below to open the official lookup and check license status, classification, bond, and disciplinary history.",
    check: [
      "License status is active; electrical work usually requires a separate electrical license, not just a general contractor registration",
      "Classification matches the job (journeyman, master, or electrical contractor, as the state defines them)",
      "Bond and insurance are current where the state requires them",
      "No open disciplinary actions or complaints on the record",
    ],
  },
} as const;

type Slug = keyof typeof TRADES;
const STATES: Array<[string, string]> = [
  ["California", "california"],
  ["Texas", "texas"],
  ["Florida", "florida"],
  ["New York", "new-york"],
  ["Washington", "washington"],
  ["Arizona", "arizona"],
  ["Illinois", "illinois"],
  ["North Carolina", "north-carolina"],
  ["Georgia", "georgia"],
  ["Ohio", "ohio"],
];

export function generateStaticParams() {
  return Object.keys(TRADES).map((trade) => ({ trade }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ trade: string }>;
}): Promise<Metadata> {
  const { trade } = await params;
  const t = TRADES[trade as Slug];
  if (!t) return {};
  const url = `https://permitwarden.com/tools/trade-license-lookup/${trade}`;
  return {
    title: t.title,
    description: t.answer,
    alternates: { canonical: url },
    openGraph: {
      title: t.title,
      description: t.answer,
      url,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${t.name} license lookup` }],
    },
  };
}

export default async function TradeLicensePage({
  params,
}: {
  params: Promise<{ trade: string }>;
}) {
  const { trade } = await params;
  const t = TRADES[trade as Slug];
  if (!t) notFound();
  return (
    <PublicPage eyebrow="Trade license lookup" title={`${t.name} License Lookup`} intro={t.answer}>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Choose your state</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {STATES.map(([label, slug]) => (
          <li key={slug}>
            <Link
              href={`/tools/license-lookup/${slug}`}
              className="block rounded-xl border border-gray-200 px-4 py-3 font-medium text-sky-700 hover:bg-sky-50 dark:border-white/10 dark:text-sky-400 dark:hover:bg-white/5"
            >
              {label} {t.name.toLowerCase()} license lookup
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">What to check on the record</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
        {t.check.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">License, registration, and permit are different records</h2>
      <p className="mt-3 text-gray-700 dark:text-gray-300">
        A state trade license proves the {t.name.toLowerCase()} contractor met exam,
        experience, bond, and insurance requirements with the licensing board. Registration
        states verify business identity, bond, and insurance without a trade exam. The
        building permit is separate again: the local authority having jurisdiction (AHJ)
        issues it per project after plan review and inspections. Check the license record
        first, then confirm the permit and inspection status with the AHJ before work starts.
      </p>
      <p className="mt-8 text-gray-700 dark:text-gray-300">
        Managing a whole crew?{" "}
        <Link href="/signup" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
          Track every license and renewal date free in Permit Warden
        </Link>
        .
      </p>
    </PublicPage>
  );
}
