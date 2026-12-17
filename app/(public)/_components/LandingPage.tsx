import Image from "next/image";
import Link from "next/link";
import FineStats from "./FineStats";
import {
  DashboardMockup,
  HeroScene,
  ThemeToggle,
} from "@/lib/features/landing-redesign";

const FEATURES: [string, string][] = [
  ["Reminders before every deadline", "Permit, license, and inspection expirations with 30/14/7/1-day warnings — plus follow-ups until it's handled, so nothing slips twice."],
  ["Subcontractor COI tracking", "Certificates of insurance with expiry dates per sub. Get warned before a lapsed COI puts your job at risk."],
  ["186 official AHJ portals, all 50 states", "Direct links to the real permit portals for every state — no more hunting through county websites."],
  ["Snap a photo, skip the typing", "Upload a photo of a permit or license and the form pre-fills itself with OCR."],
  ["Google Calendar sync", "Deadlines land on your calendar automatically, alongside everything else."],
  ["One dashboard, every jurisdiction", "Permits across cities, counties, and states on a single screen — filter by what's expiring, not by folder."],
  ["Noise ordinance lookup", "Verified construction hours and residential noise limits for 20 major US cities, free."],
  ["Shed, fence & pergola permit checker", "Pick your city and see instantly whether your project needs a permit, with the official rule linked."],
];

const STEPS: [string, string][] = [
  ["1. Add your permits", "Log permits, licenses, inspections, and COIs per project — or snap a photo and let OCR fill the form."],
  ["2. Set your warning windows", "Choose how far ahead you want to be warned. Smart defaults handle renewal buffers per jurisdiction."],
  ["3. Get emailed before it's late", "Reminders land in your inbox before expirations — with follow-ups until it's handled."],
];

const FAQS: [string, string][] = [
  ["Is Permit Warden really free?", "Yes — you can create an account and start tracking permits, licenses, and inspections free. No credit card required."],
  ["How is this different from a spreadsheet?", "A spreadsheet can't email you. Permit Warden sends automatic reminders before deadlines, tracks COI expirations, and keeps every jurisdiction's deadlines on one dashboard. We even give away a free spreadsheet if that's all you need — see our honest comparison."],
  ["Which jurisdictions are covered?", "Our directory links 186 official permit portals across all 50 states. You can track deadlines from any city, county, or state in one place."],
  ["Can my whole team use it?", "Yes — the dashboard is shared, so office staff, project managers, and field crews all see the same deadlines and statuses."],
  ["Do you handle subcontractor compliance?", "Yes — track each subcontractor's certificate of insurance with expiry dates, and get reminded before coverage lapses."],
];

export const LANDING_FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function LandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(LANDING_FAQ_JSON_LD) }}
      />
      <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
        {/* Header */}
        <header className="sticky top-0 z-20 border-b border-white/20 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-gray-950/70">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src="/logo-mark.png" alt="Permit Warden" width={36} height={36} className="h-9 w-9 rounded-lg shadow" />
              <span className="text-lg font-bold tracking-tight">
                Permit <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Warden</span>
              </span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300 md:flex">
              <a href="#features" className="hover:text-gray-900 dark:hover:text-white">Features</a>
              <Link href="/ahj" className="hover:text-gray-900 dark:hover:text-white">AHJ directory</Link>
              <a href="#fines" className="hover:text-gray-900 dark:hover:text-white">Fines</a>
              <a href="#how" className="hover:text-gray-900 dark:hover:text-white">How it works</a>
              <a href="#faq" className="hover:text-gray-900 dark:hover:text-white">FAQ</a>
              <Link href="/blog" className="hover:text-gray-900 dark:hover:text-white">Blog</Link>
              <div className="group relative">
                <button className="flex cursor-pointer items-center gap-1 hover:text-gray-900 dark:hover:text-white" aria-haspopup="true">
                  Tools
                  <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
                <div className="invisible absolute right-0 top-full w-64 translate-y-1 pt-2 opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg dark:border-white/10 dark:bg-gray-900">
                    <Link href="/tools/permit-timeline-calculator" className="block px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="block font-semibold text-gray-900 dark:text-white">Permit timeline calculator</span>
                      <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">Predicted expiry &amp; renewal window</span>
                    </Link>
                    <Link href="/tools/permit-fee-calculator" className="block px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="block font-semibold text-gray-900 dark:text-white">Permit fee calculator</span>
                      <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">Fees &amp; cost of delay</span>
                    </Link>
                    <Link href="/tools/noise-ordinance-lookup" className="block px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="block font-semibold text-gray-900 dark:text-white">Noise ordinance lookup</span>
                      <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">Construction hours for 20 cities</span>
                    </Link>
                    <Link href="/tools/shed-permit-checker" className="block px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="block font-semibold text-gray-900 dark:text-white">Shed permit checker</span>
                      <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">Shed, fence and pergola rules by city</span>
                    </Link>
                    <Link href="/tools/license-lookup" className="block px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="block font-semibold text-gray-900 dark:text-white">License lookup</span>
                      <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">Verify a contractor license</span>
                    </Link>
                    <Link href="/tools/parcel-lookup" className="block px-4 py-2.5 hover:bg-gray-50 dark:hover:bg-white/5">
                      <span className="block font-semibold text-gray-900 dark:text-white">APN lookup</span>
                      <span className="block text-xs font-normal text-gray-500 dark:text-gray-400">Parcel details by APN</span>
                    </Link>
                  </div>
                </div>
              </div>
            </nav>
            <details className="relative md:hidden">
              <summary className="flex cursor-pointer list-none items-center rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium dark:border-white/20" aria-label="Open menu">Menu</summary>
              <nav className="absolute right-0 top-full z-30 mt-2 w-56 rounded-xl border border-gray-200 bg-white p-2 shadow-lg dark:border-white/10 dark:bg-gray-900">
                <a href="#features" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">Features</a>
                <Link href="/ahj" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">AHJ directory</Link>
                <Link href="/tools" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">Free tools</Link>
                <Link href="/tools/license-lookup" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">License lookup</Link>
                <Link href="/tools/parcel-lookup" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">APN lookup</Link>
                <Link href="/blog" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">Blog</Link>
                <Link href="/pricing" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">Pricing</Link>
                <a href="#faq" className="block rounded-lg px-3 py-2 text-sm hover:bg-gray-50 dark:hover:bg-white/5">FAQ</a>
              </nav>
            </details>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/signin" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                Sign in
              </Link>
              <Link href="/signup" className="pw-float-btn rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/25">
                Start free
              </Link>
            </div>
          </div>
        </header>

        {/* Hero */}
        <section className="relative overflow-hidden bg-blue-800 bg-gradient-to-br from-blue-800 via-blue-600 to-teal-600 dark:bg-blue-950 dark:from-blue-950 dark:via-blue-900 dark:to-teal-900">
          {/* decorative blobs — solid bg-blue-800 above guarantees the white text stays readable even if a mobile browser drops the gradient */}
          <div className="pointer-events-none absolute -top-32 right-0 h-44 w-44 rounded-full bg-teal-300/25 blur-3xl sm:h-96 sm:w-96" aria-hidden />
          <div className="pointer-events-none absolute bottom-0 -left-24 h-40 w-40 rounded-full bg-blue-300/25 blur-3xl sm:h-80 sm:w-80" aria-hidden />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 25%, white 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
            aria-hidden
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-2 lg:gap-12 lg:pb-24">
            <div className="text-center lg:text-left">
              <p className="inline-block rounded-full border border-white/30 bg-white/15 px-4 py-1 text-sm font-medium text-white backdrop-blur">
                Free to start — no credit card required
              </p>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                One missed permit deadline can cost you{" "}
                <span className="bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">$500 a day.</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-blue-50/90 lg:mx-0">
                Permit tracking software for contractors: Baltimore fines up
                to $500 per day, per violation. New York City: $800–$4,000 per
                violation. Permit Warden watches your permits, licenses,
                inspections, and subcontractor insurance — and emails you{" "}
                <em>before</em> they expire.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <Link
                  href="/signup"
                  className="pw-float-btn inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-white px-8 py-3.5 text-base font-bold text-blue-800 shadow-xl shadow-black/20"
                >
                  Start tracking free
                </Link>
                <a
                  href="#how"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl border border-white/40 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur hover:bg-white/20"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-5 text-sm font-medium text-blue-100/80">
                186 AHJ portals · All 50 states · Set up in minutes
              </p>
            </div>
            <div className="mx-auto w-full max-w-md lg:max-w-none">
              <DashboardMockup />
            </div>
          </div>
          {/* Merged 3D hero scene: skyline + orbit + permit deck */}
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <HeroScene />
          </div>
          {/* wave divider */}
          <svg className="relative block w-full text-white dark:text-gray-950" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden>
            <path d="M0,32 C240,64 480,0 720,32 C960,64 1200,0 1440,32 L1440,64 L0,64 Z" fill="currentColor" />
          </svg>
        </section>

        {/* Fine stats */}
        <div id="fines" className="mx-auto max-w-4xl px-4 sm:px-6">
          <FineStats />
        </div>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight">
            How it works
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map(([title, body]) => (
              <div key={title} className="rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-blue-50/50 p-6 shadow-sm dark:border-white/10 dark:from-gray-900 dark:to-blue-950/40">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-y border-gray-200 bg-gradient-to-b from-blue-50/60 to-teal-50/40 py-16 dark:border-white/10 dark:from-blue-950/40 dark:to-teal-950/20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Everything a busy shop needs, nothing it doesn&apos;t
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(([title, body]) => (
                <div key={title} className="flex gap-3 rounded-2xl border border-white/60 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-gray-900/70">
                  <svg className="mt-1 h-5 w-5 shrink-0 text-teal-600 dark:text-teal-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Compare teaser */}
        <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight">
            Still on a spreadsheet?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
            Spreadsheets are free and familiar — and for some shops, they&apos;re enough.
            Read our honest breakdown of where they fall short and when automated
            reminders earn their keep.
          </p>
          <Link href="/compare/permitwarden-vs-excel" className="mt-6 inline-flex items-center justify-center rounded-xl border border-gray-300 px-6 py-3 text-base font-semibold text-gray-700 hover:bg-gray-100 dark:border-white/20 dark:text-gray-200 dark:hover:bg-white/10">
            Permit Warden vs. Excel →
          </Link>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-gray-200 bg-gray-50 py-16 dark:border-white/10 dark:bg-gray-900/50">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-center text-3xl font-bold tracking-tight">
              Frequently asked questions
            </h2>
            <div className="mt-10 space-y-4">
              {FAQS.map(([question, answer]) => (
                <div key={question} className="rounded-xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-gray-900">
                  <h3 className="font-semibold">{question}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-blue-800 bg-gradient-to-br from-blue-800 via-blue-600 to-teal-600 dark:bg-blue-950 dark:from-blue-950 dark:via-blue-900 dark:to-teal-900">
          <div className="pointer-events-none absolute -top-24 left-1/3 h-36 w-36 rounded-full bg-teal-300/25 blur-3xl sm:h-72 sm:w-72" aria-hidden />
          <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
            <div className="pw-glass mx-auto rounded-3xl p-8 sm:p-10">
              <h2 className="text-3xl font-bold tracking-tight text-white">
                Your next deadline is already ticking
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-blue-50/90">
                Add your permits today — Permit Warden will make sure you never find out
                about an expiration the expensive way.
              </p>
              <Link href="/signup" className="pw-float-btn mt-8 inline-flex items-center justify-center rounded-xl bg-white px-8 py-3.5 text-base font-bold text-blue-800 shadow-xl shadow-black/20">
                Start tracking free
              </Link>
              <p className="mt-4 text-sm text-blue-100/70">No credit card · 186 AHJ portals built in</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-200 py-12 dark:border-white/10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 md:grid-cols-5">
              <div>
                <div className="flex items-center gap-2.5">
                  <Image src="/logo-mark.png" alt="Permit Warden" width={32} height={32} className="h-8 w-8 rounded-lg shadow" />
                  <span className="font-bold">Permit <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Warden</span></span>
                </div>
                <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                  Permit, license, and inspection deadline tracking for U.S. contractors.
                </p>
              </div>
              <nav aria-label="Product">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Product</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li><Link href="/features" className="hover:text-gray-900 dark:hover:text-white">Features</Link></li>
                  <li><Link href="/pricing" className="hover:text-gray-900 dark:hover:text-white">Pricing</Link></li>
                  <li><Link href="/compare/permitwarden-vs-excel" className="hover:text-gray-900 dark:hover:text-white">vs. Excel</Link></li>
                  <li><Link href="/templates/construction-permit-tracking-spreadsheet" className="hover:text-gray-900 dark:hover:text-white">Free template</Link></li>
                  <li><Link href="/signup" className="hover:text-gray-900 dark:hover:text-white">Sign up</Link></li>
                </ul>
              </nav>
              <nav aria-label="Free tools">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Free tools</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li><Link href="/tools" className="hover:text-gray-900 dark:hover:text-white">All tools</Link></li>
                  <li><Link href="/tools/license-lookup" className="hover:text-gray-900 dark:hover:text-white">License lookup</Link></li>
                  <li><Link href="/tools/license-renewal/california" className="hover:text-gray-900 dark:hover:text-white">License renewal</Link></li>
                  <li><Link href="/tools/parcel-lookup" className="hover:text-gray-900 dark:hover:text-white">APN lookup</Link></li>
                  <li><Link href="/tools/noise-ordinance-lookup" className="hover:text-gray-900 dark:hover:text-white">Noise ordinance lookup</Link></li>
                  <li><Link href="/tools/shed-permit-checker" className="hover:text-gray-900 dark:hover:text-white">Shed permit checker</Link></li>
                  <li><Link href="/tools/permit-fee-calculator" className="hover:text-gray-900 dark:hover:text-white">Permit fee calculator</Link></li>
                  <li><Link href="/tools/permit-timeline-calculator" className="hover:text-gray-900 dark:hover:text-white">Permit timeline calculator</Link></li>
                </ul>
              </nav>
              <nav aria-label="Resources">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Resources</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li><Link href="/ahj" className="hover:text-gray-900 dark:hover:text-white">AHJ directory</Link></li>
                  <li><Link href="/blog" className="hover:text-gray-900 dark:hover:text-white">Blog</Link></li>
                  <li><Link href="/glossary" className="hover:text-gray-900 dark:hover:text-white">Glossary</Link></li>
                  <li><Link href="/faq" className="hover:text-gray-900 dark:hover:text-white">FAQ</Link></li>
                  <li><Link href="/verified-sources" className="hover:text-gray-900 dark:hover:text-white">Verified sources</Link></li>
                  <li><Link href="/solutions/solar" className="hover:text-gray-900 dark:hover:text-white">Solar</Link></li>
                  <li><Link href="/solutions/roofing" className="hover:text-gray-900 dark:hover:text-white">Roofing</Link></li>
                  <li><Link href="/solutions/electrical" className="hover:text-gray-900 dark:hover:text-white">Electrical</Link></li>
                </ul>
              </nav>
              <nav aria-label="Company">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Company</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  <li><Link href="/about" className="hover:text-gray-900 dark:hover:text-white">About</Link></li>
                  <li><Link href="/contact" className="hover:text-gray-900 dark:hover:text-white">Contact</Link></li>
                  <li><Link href="/changelog" className="hover:text-gray-900 dark:hover:text-white">Changelog</Link></li>
                  <li><Link href="/privacy" className="hover:text-gray-900 dark:hover:text-white">Privacy</Link></li>
                  <li><Link href="/terms" className="hover:text-gray-900 dark:hover:text-white">Terms</Link></li>
                </ul>
              </nav>
            </div>
            <p className="mt-10 border-t border-gray-200 pt-6 text-sm text-gray-500 dark:border-white/10">
              © 2026 Permit Warden
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
