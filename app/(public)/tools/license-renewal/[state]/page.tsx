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
  utah: {
    name: "Utah",
    title: "Utah Contractor License Renewal — DOPL Fee, CE & Deadline",
    answer:
      "Utah contractor licenses renew with DOPL every 2 years and expire November 30 of odd years. Renewal is $129 and requires 6 hours of continuing education per cycle.",
    authority: "Division of Professional Licensing (DOPL), Utah Department of Commerce.",
    rows: [
      ["Renewal cycle", "Every 2 years; expires November 30 of odd-numbered years"],
      ["Renewal fee", "$129 total ($128 renewal + $1 e-library fee)"],
      ["Continuing education", "6 hours per 2-year cycle: 3 core + 3 core/professional, max 3 online"],
      ["If you miss the deadline", "No practice grace. Reinstate within 30 days +$20/license; 30 days to 2 years +$50/license; after 2 years, new application"],
    ],
    portal: "https://utahdoc.mylicenseone.com/",
    portalLabel: "Renew at DOPL MyLicenseOne",
    notes: [
      "Every Utah contractor license shares the same November 30 odd-year deadline, so CE courses fill up in the fall — finish hours early.",
      "Permit Warden can warn you before the deadline so reinstatement fees never apply.",
    ],
    sources: [["Utah DOPL — Contractor licensing", "https://dopl.utah.gov/contracting/"]],
    faq: [
      ["When does a Utah contractor license expire?", "November 30 of odd-numbered years, on a 2-year cycle."],
      ["How much CE does Utah require for contractor renewal?", "6 hours per cycle: 3 core hours plus 3 core or professional hours, with at most 3 hours online."],
    ],
  },
  florida: {
    name: "Florida",
    title: "Florida Contractor License Renewal — DBPR Fee, CE & Deadline",
    answer:
      "Florida certified contractor licenses renew with DBPR every 2 years by August 31 of even years. Active renewal is $205 and requires 14 hours of continuing education per biennium.",
    authority: "Construction Industry Licensing Board, Florida Department of Business and Professional Regulation (DBPR).",
    rows: [
      ["Renewal cycle", "Every 2 years; certified by Aug 31 even years, registered by Aug 31 odd years"],
      ["Certified active renewal fee", "$205 ($255 with a qualified business)"],
      ["Certified inactive renewal fee", "$55"],
      ["Continuing education", "14 hours per biennium, including safety, workers' comp, business, advanced, and laws/rules topics"],
      ["Late renewal", "Delinquent licensees may not practice; $25 late fee applies"],
    ],
    portal: "https://www2.MyFloridaLicense.com/",
    portalLabel: "Renew at MyFloridaLicense.com",
    notes: [
      "Specified trades also need wind mitigation hours inside the 14-hour requirement.",
      "Registered contractor renewal fees are set locally in some cases — confirm yours in the DBPR portal before paying.",
    ],
    sources: [["Florida DBPR — Construction Industry Licensing Board", "https://www2.myfloridalicense.com/construction-industry/"]],
    faq: [
      ["How much is Florida certified contractor renewal?", "Active certified renewal is $205, or $255 with a qualified business. Inactive renewal is $55."],
      ["How many CE hours does Florida require?", "14 hours per biennium for certified contractors."],
    ],
  },
  georgia: {
    name: "Georgia",
    title: "Georgia Contractor License Renewal — Fee, CE & June 30 Deadline",
    answer:
      "Georgia residential and commercial general contractor licenses renew biennially by June 30 of even years. The renewal fee is $100, with CE required for residential classifications.",
    authority: "State Licensing Board for Residential and Commercial General Contractors, Georgia Secretary of State.",
    rows: [
      ["Renewal cycle", "Every 2 years; due June 30 of even-numbered years"],
      ["Renewal fee", "$100"],
      ["Continuing education", "Residential Basic: 3 hrs/yr. Residential-Light Commercial: 6 hrs/yr"],
      ["Late renewal", "Late window through December 31 (6 months); unrenewed after that, the license is revoked in effect"],
    ],
    portal: "https://goals.sos.ga.gov/",
    portalLabel: "Renew at GOALS (SOS)",
    notes: [
      "CE completion is reported through CE Broker from January 1, 2026 — confirm your hours show before you renew.",
      "The 6-month late window is not a grace to keep working; renew before June 30 to stay clean.",
    ],
    sources: [["Georgia SOS — Contractor licensing board", "https://sos.ga.gov/state-licensing-board-residential-and-commercial-general-contractors"]],
    faq: [
      ["When is Georgia contractor license renewal due?", "June 30 of even-numbered years, every 2 years, with a $100 renewal fee."],
      ["Does Georgia require CE for contractor renewal?", "Residential Basic needs 3 hours per year and Residential-Light Commercial 6 hours per year."],
    ],
  },
  "new-jersey": {
    name: "New Jersey",
    title: "NJ Home Improvement Contractor Registration Renewal — Fee & Deadline",
    answer:
      "New Jersey home improvement contractors renew their HICB registration annually by March 31. The renewal fee is $90 through the NJ MyLicense portal. It is a registration, not a license.",
    authority: "Division of Consumer Affairs, NJ Office of the Attorney General (Home Improvement Contractor registration).",
    rows: [
      ["Renewal cycle", "Annual; renew by March 31"],
      ["Renewal fee", "$90 (non-refundable)"],
      ["Late renewal", "April: +$25 late fee ($115 total). Unrenewed by about May 1, registration expires; reinstatement $140"],
    ],
    portal: "https://newjersey.mylicense.com/",
    portalLabel: "Renew at NJ MyLicense",
    notes: [
      "Calling NJ registration a 'license' is officially deceptive per the Division of Consumer Affairs — advertise your registration number as registration.",
      "Annual renewal sneaks up fast; set a February reminder every year.",
    ],
    sources: [["NJ Division of Consumer Affairs — Home improvement contractors", "https://www.njconsumeraffairs.gov/hic/Pages/default.aspx"]],
    faq: [
      ["How much is NJ home improvement contractor renewal?", "$90 per year, due by March 31, with a $25 late fee in April."],
      ["Is New Jersey contractor registration a license?", "No. New Jersey registers home improvement contractors; it does not license them."],
    ],
  },
  washington: {
    name: "Washington",
    title: "Washington Contractor Registration Renewal — L&I Fee & Portal",
    answer:
      "Washington contractors renew their L&I registration every 2 years. The renewal fee is $150.20, paid online with your 12-digit registration number and UBI.",
    authority: "Washington State Department of Labor & Industries (L&I). Washington registers contractors; it does not license general contractors.",
    rows: [
      ["Renewal cycle", "Every 2 years"],
      ["Renewal fee", "$150.20"],
      ["Reinstatement fee", "$70.90 if the registration has lapsed"],
      ["Where to renew", "L&I online renewal with 12-digit number + UBI"],
    ],
    portal: "https://secure.lni.wa.gov/verify/",
    portalLabel: "Renew and verify at L&I",
    notes: [
      "Keep your bond and insurance current — L&I registration depends on both staying active.",
      "Verify any Washington contractor's registration status free through the L&I lookup before hiring.",
    ],
    sources: [["WA L&I — Contractor registration", "https://www.lni.wa.gov/licensing-permits/contractors/"]],
    faq: [
      ["How much is Washington contractor registration renewal?", "$150.20 every 2 years through L&I."],
      ["Does Washington license general contractors?", "No. Washington registers contractors with L&I and requires a bond and insurance."],
    ],
  },
  iowa: {
    name: "Iowa",
    title: "Iowa Contractor Registration Renewal — DIAL Fee & Options",
    answer:
      "Iowa contractors renew their DIAL registration for $50 per year or $150 for a 3-year term, online through Iowa DIAL.",
    authority: "Iowa Department of Inspections, Appeals, and Licensing (DIAL), Contractor Registration.",
    rows: [
      ["Renewal options", "1-year term $50, or 3-year term $150"],
      ["Where to renew", "DIAL online contractor registration"],
      ["Note", "Plumbing/mechanical licensing is a separate PMSB credential with its own fees"],
    ],
    portal: "https://dial.iowa.gov/",
    portalLabel: "Renew at Iowa DIAL",
    notes: [
      "The 3-year option removes two renewal deadlines — fewer chances to lapse mid-project.",
      "If you do plumbing or mechanical work, track the separate PMSB license on its own cycle.",
    ],
    sources: [["Iowa DIAL — Contractor registration", "https://dial.iowa.gov/"]],
    faq: [
      ["How much is Iowa contractor registration renewal?", "$50 for 1 year or $150 for a 3-year term through DIAL."],
    ],
  },
  wisconsin: {
    name: "Wisconsin",
    title: "Wisconsin Dwelling Contractor Renewal — DSPS Fees & CE",
    answer:
      "Wisconsin dwelling contractor business credentials renew yearly for $25; the qualifier credential renews every 2 years for $30 with 12 hours of continuing education.",
    authority: "Wisconsin Department of Safety and Professional Services (DSPS).",
    rows: [
      ["Business credential", "Renews yearly, $25"],
      ["Qualifier credential", "Renews every 2 years, $30"],
      ["Continuing education", "Qualifier: 12 hours per cycle"],
      ["Late items", "Late CE fee $25; reinstatement $200"],
      ["Where to renew", "DSPS LicensE portal"],
    ],
    portal: "https://license.wi.gov/",
    portalLabel: "Renew at DSPS LicensE",
    notes: [
      "Business and qualifier credentials run on different cycles — track both dates separately.",
      "A lapsed qualifier can block permits even when the business credential is current.",
    ],
    sources: [["Wisconsin DSPS — Dwelling contractor", "https://dsps.wi.gov/Pages/Professions/DwellingContractor/Default.aspx"]],
    faq: [
      ["How much is Wisconsin dwelling contractor renewal?", "Business credential $25 yearly; qualifier $30 every 2 years with 12 hours of CE."],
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
