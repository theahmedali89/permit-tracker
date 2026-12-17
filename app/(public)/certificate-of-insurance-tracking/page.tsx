import type { Metadata } from "next";
import Link from "next/link";
import { PublicPage } from "../_components/PublicPage";

const URL = "https://permitwarden.com/certificate-of-insurance-tracking";
export const metadata: Metadata = {
  title: "Certificate of Insurance Tracking — COI Expiry Alerts for Contractors",
  description:
    "Certificate of insurance tracking for contractors: log every subcontractor COI, get warned before coverage lapses, and keep additional insured and waiver status in one place.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Certificate of Insurance Tracking — COI Expiry Alerts",
    description:
      "Track subcontractor certificates of insurance with expiry alerts before a lapsed COI puts your job at risk.",
    url: URL,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "COI tracking in Permit Warden" }],
  },
};

const FAQ: Array<[string, string]> = [
  [
    "What is certificate of insurance tracking?",
    "It is the process of logging every subcontractor's certificate of insurance (COI), watching its expiration date, and collecting a renewed certificate before coverage lapses. Done well, it also records whether you are named as additional insured and whether a waiver of subrogation is in place.",
  ],
  [
    "How do you track COIs at scale?",
    "Give every subcontractor one record with the policy expiration date, coverage types, and certificate holder details, then automate reminders at 30, 14, 7, and 1 days before expiry. Spreadsheets break at scale because nobody checks them daily; automated alerts do the checking.",
  ],
  [
    "What happens if a subcontractor's COI expires?",
    "You can be held responsible for claims their policy would have covered, the owner or GC can stop their work, and your own insurer can dispute coverage. A lapsed COI discovered after an incident is the expensive way to learn about it.",
  ],
  [
    "Is a COI the same as a certificate of occupancy?",
    "No. A certificate of insurance proves insurance coverage. A certificate of occupancy is issued by the building department when a building passes final inspection. They share an abbreviation and nothing else.",
  ],
];

export default function CoiTrackingPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <PublicPage
      eyebrow="COI tracking"
      title="Certificate of Insurance Tracking"
      intro="Track every subcontractor's certificate of insurance in one place and get warned before coverage lapses — not after an incident makes it your problem."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Why COI tracking fails in spreadsheets</h2>
      <p className="mt-3 text-gray-700 dark:text-gray-300">
        A COI spreadsheet only works on the day someone opens it. Certificates expire on
        weekends, mid-project, and during staff turnover. Permit Warden stores each
        subcontractor&apos;s COI with its expiration date and emails you at 30, 14, 7, and 1
        days before it lapses, with follow-ups until a renewed certificate is logged.
      </p>
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">What to record for every COI</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
        <li>Subcontractor legal name, exactly as on the policy</li>
        <li>Coverage types: general liability, workers&apos; comp, auto, umbrella</li>
        <li>Policy expiration date for each coverage line</li>
        <li>Certificate holder and additional insured status</li>
        <li>Waiver of subrogation, where the contract requires it</li>
        <li>The ACORD 25 certificate itself, attached to the record</li>
      </ul>
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">COI tracking software vs. a template</h2>
      <p className="mt-3 text-gray-700 dark:text-gray-300">
        An Excel template is fine for a handful of subs. Once you pass a dozen active
        subcontractors across projects, manual checking becomes the failure point, and
        dedicated COI tracking software earns its keep through automated expiry alerts and a
        single compliance view per project. Permit Warden combines COI tracking with permit,
        license, and inspection deadlines, so subcontractor compliance lives next to the
        permits it affects.
      </p>
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">ACORD 25, additional insured, and waiver of subrogation</h2>
      <p className="mt-3 text-gray-700 dark:text-gray-300">
        Most construction COIs arrive on the ACORD 25 form. The certificate holder box only
        proves a certificate was issued; protection comes from the additional insured
        endorsement on the subcontractor&apos;s commercial general liability policy, and a
        waiver of subrogation stops their insurer from recovering a paid claim from you.
        Track all three separately: the ACORD 25 document, the endorsement status, and each
        policy&apos;s expiration date across general liability, workers&apos; compensation,
        commercial auto, and umbrella coverage. A certificate alone does not amend coverage,
        which is why expiry alerts must fire before the policy term ends, not when a claim
        arrives.
      </p>
      <h2 className="mt-10 text-2xl font-bold text-gray-900 dark:text-white">Questions</h2>
      {FAQ.map(([q, a]) => (
        <div key={q} className="mt-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">{q}</h3>
          <p className="mt-1 text-gray-700 dark:text-gray-300">{a}</p>
        </div>
      ))}
      <p className="mt-8 text-gray-700 dark:text-gray-300">
        <Link href="/signup" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
          Start tracking COIs free in Permit Warden
        </Link>{" "}
        or read the{" "}
        <Link href="/certificate-of-occupancy" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
          certificate of occupancy guide
        </Link>{" "}
        if that is the CO you meant.
      </p>
    </PublicPage>
  );
}
