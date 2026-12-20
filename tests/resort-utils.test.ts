import { describe, expect, it } from "vitest";
import { seedResorts } from "../lib/catalog";
import { filterResorts, distanceMiles, isStale } from "../lib/resort-utils";

describe("resort helpers", () => {
  it("calculates meaningful distances", () => {
    const distance = distanceMiles(
      { latitude: 40.7128, longitude: -74.006 },
      seedResorts.find((resort) => resort.id === "mountain-creek")!,
    );
    expect(distance).toBeGreaterThan(35);
    expect(distance).toBeLessThan(60);
  });

  it("combines search, state, and favorites filters", () => {
    const results = filterResorts(
      seedResorts,
      "mountain",
      ["NJ"],
      ["mountain-creek"],
      true,
    );
    expect(results.map((resort) => resort.id)).toEqual(["mountain-creek"]);
  });

  it("flags absent and old source timestamps as stale", () => {
    const now = Date.parse("2026-08-27T12:00:00.000Z");
    expect(isStale(undefined, now)).toBe(true);
    expect(isStale("2026-08-27T03:59:00.000Z", now)).toBe(true);
    expect(isStale("2026-08-27T08:00:00.000Z", now)).toBe(false);
  });
});
