"use client";

import { useState } from "react";
import {
  checkFloridaExemption,
  EXEMPTION_CITIES,
  EXEMPTION_REQUEST_STEPS,
  fenceExemption,
  FLORIDA_WORK_TYPES,
  GENERAL_VERIFIED_DATE,
  HB803_SOURCE_LABEL,
  HB803_SOURCE_URL,
  HB803_VERIFIED_DATE,
  shedExemption,
  type ExemptionCityRecord,
  type ExemptionResult,
  type ExemptionVerdict,
  type FloridaWorkType,
} from "@/lib/features/exemption-checker/exemption-rules";

type Mode = "florida" | "other";
type GeneralProject = "shed" | "fence" | "pergola" | "roof" | "water-heater" | "furnace";

const VERDICT_STYLE: Record<ExemptionVerdict, string> = {
  exempt:
    "border-green-200 bg-green-50 dark:border-green-800/60 dark:bg-green-950/40",
  permit:
    "border-red-200 bg-red-50 dark:border-red-800/60 dark:bg-red-950/40",
  borderline:
    "border-amber-200 bg-amber-50 dark:border-amber-800/60 dark:bg-amber-950/40",
  check:
    "border-amber-200 bg-amber-50 dark:border-amber-800/60 dark:bg-amber-950/40",
};

const VERDICT_TITLE: Record<ExemptionVerdict, string> = {
  exempt: "text-green-800 dark:text-green-300",
  permit: "text-red-800 dark:text-red-300",
  borderline: "text-amber-800 dark:text-amber-300",
  check: "text-amber-800 dark:text-amber-300",
};

const inputCls =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-white/15 dark:bg-gray-900 dark:text-white";

function ResultCard({ result }: { result: ExemptionResult }) {
  return (
    <div className={`mt-6 rounded-2xl border p-6 ${VERDICT_STYLE[result.verdict]}`}>
      <p className={`text-lg font-bold ${VERDICT_TITLE[result.verdict]}`}>
        {result.headline}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
        {result.detail}
      </p>
      {result.disqualifier && (
        <p className="mt-3 rounded-xl bg-white/70 px-4 py-3 text-sm text-gray-700 dark:bg-black/20 dark:text-gray-200">
          <strong>Reason:</strong> {result.disqualifier}
        </p>
      )}
      <div className="mt-4">
        <p className="text-sm font-semibold text-gray-900 dark:text-white">What to do next</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-gray-700 dark:text-gray-200">
          {result.nextSteps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </div>
      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        Source:{" "}
        <a
          href={result.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-sky-600 underline hover:text-sky-700 dark:text-sky-400"
        >
          {result.sourceLabel}
        </a>{" "}
        — verified {HB803_VERIFIED_DATE}. Rules change; always confirm with
        your local building department before starting work.
      </p>
    </div>
  );
}

function generalAnswer(
  city: ExemptionCityRecord,
  project: GeneralProject,
  size: number,
): ExemptionResult {
  const shedSource = {
    sourceUrl: city.shed.sourceUrl,
    sourceLabel: city.shed.sourceLabel,
  };
  if (project === "shed") {
    const v = shedExemption(size, city.shed.exemptUpToSqft, city.shed.strictLessThan, city.shed.alwaysPermit);
    if (v === "check") {
      return {
        verdict: "check",
        headline: "Not verified yet — confirm with your AHJ.",
        detail: `No verified simple size cutoff exists for sheds in ${city.city}. ${city.shed.detail}`,
        disqualifier: "No verified threshold",
        nextSteps: [
          `Confirm with the ${city.city} building department before building.`,
          "Find the office in the Permit Warden AHJ directory (/ahj).",
        ],
        ...shedSource,
      };
    }
    return {
      verdict: v,
      headline:
        v === "exempt"
          ? "No building permit needed for this size in this city."
          : "Yes — a permit is required in this city.",
      detail: `${size} sq ft. ${city.shed.detail}`,
      disqualifier: v === "permit" ? "Over the verified exemption" : null,
      nextSteps:
        v === "exempt"
          ? [
              "Double-check any extra conditions in the detail above, like height caps or utility restrictions, before you build.",
              "A zoning permit may still be required even when no building permit is.",
            ]
          : [
              "Apply for a building permit with the city before building.",
              "Find the office in the Permit Warden AHJ directory (/ahj).",
            ],
      ...shedSource,
    };
  }
  if (project === "fence") {
    const v = fenceExemption(size, city.fence.maxHeightFtNoPermit, city.fence.alwaysPermit);
    return {
      verdict: v,
      headline:
        v === "exempt"
          ? "No permit needed for this fence height in this city."
          : v === "check"
            ? "Not verified yet — confirm with your AHJ."
            : "Yes — a permit is required in this city.",
      detail: `${size} ft. ${city.fence.detail}`,
      disqualifier: v === "permit" ? "Over the verified no-permit height" : null,
      nextSteps:
        v === "exempt"
          ? ["Check any zoning height caps for your yard (front vs side vs rear) before building."]
          : [
              "Apply for a permit with the city before building.",
              "Find the office in the Permit Warden AHJ directory (/ahj).",
            ],
      sourceUrl: city.fence.sourceUrl,
      sourceLabel: city.fence.sourceLabel,
    };
  }
  if (project === "pergola") {
    if (city.pergolaRule) {
      return {
        verdict: "exempt",
        headline: "Pergola rule is published for this city.",
        detail: city.pergolaRule,
        disqualifier: null,
        nextSteps: ["Follow the shed rule above for this city, and confirm zoning before building."],
        ...shedSource,
      };
    }
    return {
      verdict: "check",
      headline: "Not verified yet — confirm with your AHJ.",
      detail:
        "No official pergola-specific permit threshold is published for this city. Most cities treat pergolas like accessory structures, so confirm with the local building office before building.",
      disqualifier: "No verified pergola rule",
      nextSteps: [
        `Confirm with the ${city.city} building department before building.`,
        "Find the office in the Permit Warden AHJ directory (/ahj).",
      ],
      ...shedSource,
    };
  }
  // Roof, water heater, furnace: no verified threshold exists in the
  // shed-permit-checker data, so the honest answer is "not verified yet".
  const labels: Record<string, string> = {
    roof: "roof replacement",
    "water-heater": "water heater replacement",
    furnace: "furnace installation",
  };
  return {
    verdict: "check",
    headline: "Not verified yet — confirm with your AHJ.",
    detail: `Permit Warden has no verified exemption threshold for ${labels[project]} in ${city.city}. Many cities require a permit for this work, but the rule was not verified from an official source, so this checker will not guess.`,
    disqualifier: "No verified threshold",
    nextSteps: [
      `Confirm with the ${city.city} building department before starting work.`,
      "Find the office in the Permit Warden AHJ directory (/ahj).",
      "If a permit is required, track it in Permit Warden so the deadline never sneaks up on you.",
    ],
    ...shedSource,
  };
}

export function ExemptionCheckerTool() {
  const [mode, setMode] = useState<Mode>("florida");

  // Florida path
  const [propertyType, setPropertyType] = useState<"single-family" | "other">("single-family");
  const [workType, setWorkType] = useState<FloridaWorkType>("non-structural");
  const [cost, setCost] = useState("");
  const [flood, setFlood] = useState<"no" | "yes" | "unknown">("no");
  const [split, setSplit] = useState<"no" | "yes">("no");

  // General path
  const [citySlug, setCitySlug] = useState("");
  const [project, setProject] = useState<GeneralProject>("shed");
  const [size, setSize] = useState("");

  const [result, setResult] = useState<ExemptionResult | null>(null);
  const [error, setError] = useState("");
  const [doneSteps, setDoneSteps] = useState<Set<number>>(new Set());

  const city = EXEMPTION_CITIES.find((c) => c.slug === citySlug);
  const needsSize = project === "shed" || project === "fence" || project === "roof" || project === "water-heater" || project === "furnace";
  const sizeLabel =
    project === "fence"
      ? "Planned fence height (ft)"
      : project === "shed"
        ? "Shed size (sq ft)"
        : "Project size (sq ft) — only used where a verified rule exists";

  function onCheckFlorida() {
    setError("");
    const n = Number(cost);
    if (!cost || Number.isNaN(n) || n <= 0) {
      setError("Enter the project value in dollars (labour + materials for the building portion).");
      return;
    }
    setResult(
      checkFloridaExemption({
        propertyType,
        workType,
        costUsd: n,
        floodHazard: flood === "unknown" ? null : flood === "yes",
        splitProject: split === "yes",
      }),
    );
  }

  function onCheckGeneral() {
    setError("");
    if (!city) {
      setError("Pick a city first.");
      return;
    }
    if (project === "shed" || project === "fence") {
      const n = Number(size);
      if (!size || Number.isNaN(n) || n <= 0) {
        setError(`Enter a valid ${project === "fence" ? "height" : "size"} greater than 0.`);
        return;
      }
      setResult(generalAnswer(city, project, n));
      return;
    }
    setResult(generalAnswer(city, project, 0));
  }

  const toggleStep = (i: number) => {
    setDoneSteps((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div className="mt-8">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-800/60 dark:bg-amber-950/40">
        <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
          Florida only: the $7,500 exemption below is a Florida law (HB 803). It is not a
          national rule.
        </p>
        <p className="mt-1 text-sm text-amber-700 dark:text-amber-200">
          Outside Florida, use the general check. It uses only thresholds already
          verified for 20 cities, and says “not verified yet” where no verified rule
          exists.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-white/60 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-gray-900/80">
        <div className="flex gap-2" role="tablist" aria-label="Checker mode">
          {(
            [
              ["florida", "Florida — HB 803 ($7,500)"],
              ["other", "Other states — general check"],
            ] as Array<[Mode, string]>
          ).map(([m, label]) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => {
                setMode(m);
                setResult(null);
                setError("");
              }}
              className={`flex-1 rounded-xl border px-3 py-3 text-sm font-medium transition ${
                mode === m
                  ? "border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200"
                  : "border-gray-300 bg-white text-gray-600 hover:border-gray-400 dark:border-white/15 dark:bg-gray-900 dark:text-gray-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === "florida" ? (
          <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Property type
                </span>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as "single-family" | "other")}
                  className={inputCls}
                >
                  <option value="single-family">Single-family home</option>
                  <option value="other">Duplex, condo, apartment, townhouse, or commercial</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Type of work
                </span>
                <select
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value as FloridaWorkType)}
                  className={inputCls}
                >
                  {FLORIDA_WORK_TYPES.map((w) => (
                    <option key={w.value} value={w.value}>
                      {w.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                Value of the building portion of the work (USD)
              </span>
              <input
                type="number"
                min="0"
                step="any"
                value={cost}
                onChange={(e) => setCost(e.target.value)}
                placeholder="e.g. 5000"
                className={inputCls}
              />
              <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">
                Labour plus materials for the building work only — not the total project
                cost including sub-trade work.
              </span>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Is any part of the property in a flood hazard area?
                </span>
                <select
                  value={flood}
                  onChange={(e) => setFlood(e.target.value as "no" | "yes" | "unknown")}
                  className={inputCls}
                >
                  <option value="no">No</option>
                  <option value="yes">Yes</option>
                  <option value="unknown">I don&apos;t know</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Was this project split into smaller pieces to stay under $7,500?
                </span>
                <select
                  value={split}
                  onChange={(e) => setSplit(e.target.value as "no" | "yes")}
                  className={inputCls}
                >
                  <option value="no">No — this is the whole project</option>
                  <option value="yes">Yes — it was split</option>
                </select>
              </label>
            </div>

            {error && (
              <p className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>
            )}
            <button
              type="button"
              onClick={onCheckFlorida}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-3 text-base font-semibold text-white shadow hover:opacity-95 sm:w-auto"
            >
              Check my project →
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  City
                </span>
                <select
                  value={citySlug}
                  onChange={(e) => {
                    setCitySlug(e.target.value);
                    setResult(null);
                  }}
                  className={inputCls}
                >
                  <option value="" disabled>
                    Choose a city…
                  </option>
                  {EXEMPTION_CITIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.city}, {c.stateCode}
                    </option>
                  ))}
                </select>
                <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">
                  Only these 20 cities have verified thresholds (verified {GENERAL_VERIFIED_DATE}).
                </span>
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Project
                </span>
                <select
                  value={project}
                  onChange={(e) => {
                    setProject(e.target.value as GeneralProject);
                    setResult(null);
                  }}
                  className={inputCls}
                >
                  <option value="shed">Shed</option>
                  <option value="fence">Fence</option>
                  <option value="pergola">Pergola</option>
                  <option value="roof">Roof replacement</option>
                  <option value="water-heater">Water heater replacement</option>
                  <option value="furnace">Furnace installation</option>
                </select>
              </label>
            </div>

            {needsSize && project !== "roof" && project !== "water-heater" && project !== "furnace" && (
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {sizeLabel}
                </span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  placeholder={project === "fence" ? "e.g. 6" : "e.g. 120"}
                  className={inputCls}
                />
              </label>
            )}
            {(project === "roof" || project === "water-heater" || project === "furnace") && (
              <p className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                No verified exemption threshold exists for this project in the
                shed-permit-checker data, so the checker will answer “not verified
                yet” rather than guess.
              </p>
            )}

            {error && (
              <p className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>
            )}
            <button
              type="button"
              onClick={onCheckGeneral}
              disabled={!city}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-3 text-base font-semibold text-white shadow hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              Check my project →
            </button>
          </div>
        )}

        {result && <ResultCard result={result} />}
      </div>

      <div className="mt-6 rounded-2xl border border-white/60 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-white/10 dark:bg-gray-900/80">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Exemption-request tracker — Florida HB 803
        </h2>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">
          The exemption is not automatic. Tick each step off as you complete it, and
          keep the paperwork. Source:{" "}
          <a
            href={HB803_SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-600 underline hover:text-sky-700 dark:text-sky-400"
          >
            {HB803_SOURCE_LABEL}
          </a>
          .
        </p>
        <ul className="mt-4 space-y-3">
          {EXEMPTION_REQUEST_STEPS.map((step, i) => (
            <li key={step.title}>
              <button
                type="button"
                onClick={() => toggleStep(i)}
                aria-pressed={doneSteps.has(i)}
                className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition ${
                  doneSteps.has(i)
                    ? "border-green-300 bg-green-50 dark:border-green-800/60 dark:bg-green-950/40"
                    : "border-gray-200 bg-white hover:border-gray-300 dark:border-white/10 dark:bg-gray-900"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                    doneSteps.has(i)
                      ? "border-green-600 bg-green-600 text-white"
                      : "border-gray-300 text-gray-400 dark:border-white/20"
                  }`}
                >
                  {doneSteps.has(i) ? "✓" : i + 1}
                </span>
                <span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {step.title}
                  </span>
                  <span className="mt-0.5 block text-gray-600 dark:text-gray-300">
                    {step.detail}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
          {doneSteps.size} of {EXEMPTION_REQUEST_STEPS.length} steps done. Exempt or
          not,{" "}
          <a href="/signup" className="font-medium text-sky-600 hover:text-sky-700 dark:text-sky-400">
            track the exemption in Permit Warden
          </a>{" "}
          so the approval and any related deadlines are in one place.
        </p>
      </div>
    </div>
  );
}
