import { describe, expect, it } from "vitest";
import { skillJourney } from "@/data/skills";

describe("Skills learning journey", () => {
  it("preserves the supplied chronological dates and ages", () => {
    expect(skillJourney.map(({ date, age }) => [date, age])).toEqual([
      ["Jan. 2019", 10], ["Oct. 2020", 11], ["Sept. 2021", 12],
      ["Sept. 2022", 13], ["Oct. 2022", 13], ["Feb. 2023", 14],
      ["Sept. 2023", 14], ["Jan. 2024", 15], ["Jan. 2025", 16],
      ["May 2025", 16], ["Jan. 2026", 17], ["Oct. 2026", 17],
    ]);
  });
});