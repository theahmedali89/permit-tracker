import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicPage } from "../../../_components/PublicPage";

// Renewal facts verified against official state sources on 2026-12-17.
// Anything not confirmed on an official page is omitted, never guessed.
const STATES = {
  pennsylvania: {
    name: "Pennsylvania",
    title: "PA Contractor License Renewal — HIC Registration, Fee & Portal",
    answer:
      "Pennsylvania home improvement contractors renew their HIC registration with the PA Attorney General every 2 years. The renewal fee is $100, and renewal is done online through the PA-HICRS portal.",
    authority: "PA Office of Attorney General, Bureau of Consumer Protection (Home Improvement Contractor Registration under HICPA). Pennsylvania registers home improvement contractors; it is a registration, not a trade license.",
    rows: [
      ["Renewal cycle", "Every 2 years"],
      ["Renewal fee", "$100 (non-refundable)"],
      ["Where to renew", "PA-HICRS online portal"],
    ],
    portal: "https://hic.attorneygeneral.gov/",
    portalLabel: "Renew at hic.attorneygeneral.gov",
    notes: [
      "Keep your registration number on contracts and advertising as HICPA requires; an expired registration means you cannot legally sign home improvement contracts over $500.",
      "Set a reminder well before the 2-year mark — Permit Warden tracks license and registration expirations with email warnings.",
    ],
    sources: [
      ["PA Attorney General — Home Improvement Contractor Registration", "https://www.attorneygeneral.gov/businesses-and-organizations/home-improvement-contractor-registration/"],
      ["PA-HICRS portal", "https://hic.attorneygeneral.gov/"],
    ],
    faq: [
      ["How much is PA contractor license renewal?", "The HIC registration renewal fee is $100 every 2 years, paid through the PA-HICRS portal."],
      ["Is Pennsylvania contractor registration the same as a license?", "No. Pennsylvania requires home improvement contractors to register with the Attorney General under HICPA. Some cities, like Philadelphia, have their own licensing on top of state registration."],
    ],
  },
  california: {
    name: "California",
    title: "Contractor License Renewal California — CSLB Fees & Deadlines",
    answer:
      "California contractor licenses renew with the CSLB every 2 years if active (4 years if inactive). Timely active renewal is $450 for a sole owner or $700 for other entities; renew online through CSLB Online Payments.",
    authority: "Contractors State License Board (CSLB), California Department of Consumer Affairs.",
    rows: [
      ["Renewal cycle", "Active: every 2 years. Inactive: every 4 years"],
      ["Active renewal fee (timely)", "$450 sole owner / $700 non-sole"],
      ["Inactive renewal fee (timely)", "$300 sole owner / $500 non-sole"],
      ["Delinquent active fee", "$675 sole owner / $1,050 non-sole"],
      ["Delinquent inactive fee", "$450 sole owner / $750 non-sole"],
      ["Late renewal window", "Renewable within 5 years of expiration; 90-day retroactive reinstatement may apply"],
    ],
    portal: "https://cslb.ca.gov/OnlineServices/OnlinePayments/",
    portalLabel: "Renew at CSLB Online Payments",
    notes: [
      "Online renewal is available for licenses with a single qualifier; card payments carry a 2.99% processing fee.",
      "C-10 Electrical licenses carry an additional $20 active fee per the CSLB fee list.",
      "Working with an expired license can void contract rights in California — track the expiration with reminders before it lapses.",
    ],
    sources: [
      ["CSLB — General renewal information", "https://www.cslb.ca.gov/contractors/maintain_license/renew_license/general_renewal_information.aspx"],
      ["CSLB — Fee list", "https://www.cslb.ca.gov/About_Us/Library/Fees.aspx"],
    ],
    faq: [
      ["How much does it cost to renew a California contractor license?", "Timely active renewal is $450 for a sole owner or $700 for a corporation/partnership. Delinquent active renewal rises to $675 or $1,050."],
      ["What happens if my CSLB license expires?", "You can still renew within 5 years of expiration, at the delinquent fee. After 5 years the license cannot be renewed and you must reapply and re-examine."],
    ],
  },
  tennessee: {
    name: "Tennessee",
    title: "Renew Contractor License Tennessee — Fee, CE & CORE Portal",
    answer:
      "Tennessee contractor licenses renew every 2 years through the CORE portal. The renewal fee is $200, renewal opens 90 days before expiration, and the Board asks you to file at least 30 days early.",
    authority: "Tennessee Board for Licensing Contractors, Department of Commerce and Insurance.",
    rows: [
      ["Renewal cycle", "Every 2 years; opens 90 days before expiration"],
      ["Renewal fee", "$200"],
      ["Continuing education", "BC-A and BC-A/r classifications: 8 hours every renewal"],
      ["Grace period", "12 months, $20 per month late fee (home improvement license: 3 months, $10/month)"],
      ["Required with renewal", "Financial statement, general liability certificate of insurance, workers' comp proof, Secretary of State status"],
    ],
    portal: "https://core.tn.gov/",
    portalLabel: "Renew at core.tn.gov",
    notes: [
      "File at least 30 days before expiration so document review does not push you into the grace period.",
      "Your monetary limit is tied to your financial statement — a weaker statement can lower the limit on renewal.",
    ],
    sources: [
      ["TN Board for Licensing Contractors — Renewal", "https://www.tn.gov/commerce/regboards/contractors/license/renewal.html"],
      ["TN Board — Fees", "https://www.tn.gov/commerce/regboards/contractors/license/fees.html"],
    ],
    faq: [
      ["How much is Tennessee contractor license renewal?", "The renewal fee is $200 every 2 years, filed through the CORE portal, plus a $20-per-month late fee inside the 12-month grace period."],
      ["Does Tennessee require continuing education for contractor renewal?", "BC-A and BC-A/r licensees need 8 hours of continuing education every renewal cycle, per the Board."],
    ],
  },
} as const;

type Slug = keyof typeof STATES;

export function generateStaticParams() {
  return Object.keys(STATES).map((state) => ({ state }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const s = STATES[state as Slug];
  if (!s) return {};
  const url = `https://permitwarden.com/tools/license-renewal/${state}`;
  return {
    title: s.title,
    description: s.answer,
    alternates: { canonical: url },
    openGraph: {
      title: s.title,
      description: s.answer,
      url,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${s.name} contractor license renewal` }],
    },
  };
}

export default async function LicenseRenewalPage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const s = STATES[state as Slug];
  if (!s) notFound();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <PublicPage
      eyebrow="License renewal"
      title={`${s.name} Contractor License Renewal`}
      intro={s.answer}
      updated="Facts verified against official sources on 17 December 2026"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <p className="text-gray-700 dark:text-gray-300">
        Renewal authority: {s.authority}
      </p>
      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 dark:border-white/10">
        <table className="w-full text-left text-sm">
          <tbody>
            {s.rows.map(([k, v]) => (
              <tr key={k} className="border-b border-gray-100 last:border-0 dark:border-white/5">
                <th className="bg-gray-50 px-4 py-3 font-semibold text-gray-900 dark:bg-white/5 dark:text-white">{k}</th>
                <td className="px-4 py-3 text-gray-700 dark:text-gray-300">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-6">
        <a
          href={s.portal}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25"
        >
          {s.portalLabel}
        </a>
      </p>
      {s.notes.map((n) => (
        <p key={n} className="mt-4 text-gray-700 dark:text-gray-300">{n}</p>
      ))}
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">Questions</h2>
      {s.faq.map(([q, a]) => (
        <div key={q} className="mt-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">{q}</h3>
          <p className="mt-1 text-gray-700 dark:text-gray-300">{a}</p>
        </div>
      ))}
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">Official sources</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-gray-700 dark:text-gray-300">
        {s.sources.map(([label, href]) => (
          <li key={href}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-sky-600 hover:text-sky-700 dark:text-sky-400">
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-gray-700 dark:text-gray-300">
        Never miss the deadline:{" "}
        <Link href="/signup" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
          track your license expiration free in Permit Warden
        </Link>{" "}
        and get email reminders before renewal is due. See also{" "}
        <Link href="/tools/license-lookup" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
          contractor license lookup by state
        </Link>
        .
      </p>
    </PublicPage>
  );
}
