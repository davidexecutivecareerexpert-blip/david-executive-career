import { describe, expect, it } from "vitest";
import { atsMatch, metrics } from "@/lib/career-content";

describe("Supplied career benchmarks", () => {
  it("keeps interview conversion at 94%", () => expect(metrics[0].value).toBe("94%"));
  it("keeps the compensation jump at +$48K", () => expect(metrics[1].value).toBe("+$48K"));
  it("keeps global leaders placed at 1,200+", () => expect(metrics[2].value).toBe("1,200+"));
  it("uses the requested 98% ATS preview match", () => expect(atsMatch).toBe(98));
});