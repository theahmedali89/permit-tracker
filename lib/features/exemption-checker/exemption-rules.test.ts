import { describe, expect, it } from "vitest";
import {
  checkFloridaExemption,
  fenceExemption,
  shedExemption,
  type FloridaCheckInput,
} from "./exemption-rules";

const base: FloridaCheckInput = {
  propertyType: "single-family",
  workType: "non-structural",
  costUsd: 5000,
  floodHazard: false,
  splitProject: false,
};

describe("checkFloridaExemption — the six required cases", () => {
  it("(a) FL single-family non-structural $5,000, not flood, not split = exempt", () => {
    const r = checkFloridaExemption(base);
    expect(r.verdict).toBe("exempt");
    expect(r.disqualifier).toBeNull();
  });

  it("(b) FL $7,500 exactly = borderline (NOT exempt) — statute says 'less than $7,500', Senate summary says '$7,500 or less'", () => {
    const r = checkFloridaExemption({ ...base, costUsd: 7500 });
    expect(r.verdict).toBe("borderline");
    expect(r.disqualifier).toBe("Boundary value — sources disagree");
  });

  it("(c) FL $7,501 = permit required", () => {
    const r = checkFloridaExemption({ ...base, costUsd: 7501 });
    expect(r.verdict).toBe("permit");
  });

  it("(d) FL electrical work $2,000 = permit required (excluded trade)", () => {
    const r = checkFloridaExemption({ ...base, workType: "electrical", costUsd: 2000 });
    expect(r.verdict).toBe("permit");
    expect(r.disqualifier).toContain("Electrical");
  });

  it("(e) FL flood-hazard property $3,000 = permit required", () => {
    const r = checkFloridaExemption({ ...base, costUsd: 3000, floodHazard: true });
    expect(r.verdict).toBe("permit");
    expect(r.disqualifier).toBe("Flood hazard area");
  });

  it("(f) FL split project = permit required", () => {
    const r = checkFloridaExemption({ ...base, splitProject: true });
    expect(r.verdict).toBe("permit");
    expect(r.disqualifier).toBe("Split project");
  });
});

describe("checkFloridaExemption — other disqualifiers", () => {
  it("non-single-family property = permit required", () => {
    expect(checkFloridaExemption({ ...base, propertyType: "other" }).verdict).toBe("permit");
  });

  it("plumbing, structural, mechanical, gas, roofing, water heater, furnace = permit required", () => {
    for (const workType of [
      "plumbing",
      "structural",
      "mechanical",
      "gas",
      "roofing",
      "water-heater",
      "furnace",
    ] as const) {
      expect(checkFloridaExemption({ ...base, workType }).verdict).toBe("permit");
    }
  });

  it("unknown flood status = check, not a guess", () => {
    const r = checkFloridaExemption({ ...base, floodHazard: null });
    expect(r.verdict).toBe("check");
  });

  it("$7,499 = exempt (one dollar under the threshold)", () => {
    expect(checkFloridaExemption({ ...base, costUsd: 7499 }).verdict).toBe("exempt");
  });
});

describe("general-path helpers (verified shed/fence data only)", () => {
  it("shed at or under the exemption = exempt; over = permit", () => {
    expect(shedExemption(120, 120, false, false)).toBe("exempt");
    expect(shedExemption(121, 120, false, false)).toBe("permit");
    expect(shedExemption(200, 200, true, false)).toBe("permit"); // strict less-than (Dallas)
    expect(shedExemption(199, 200, true, false)).toBe("exempt");
  });

  it("always-permit city = permit; no verified cutoff = check", () => {
    expect(shedExemption(10, 120, false, true)).toBe("permit");
    expect(shedExemption(10, null, false, false)).toBe("check");
  });

  it("fence at or under the no-permit height = exempt; over = permit", () => {
    expect(fenceExemption(6, 6, false)).toBe("exempt");
    expect(fenceExemption(7, 6, false)).toBe("permit");
    expect(fenceExemption(1, null, true)).toBe("permit");
  });
});
