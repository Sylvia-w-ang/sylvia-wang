import { describe, expect, it } from "vitest";
import { skillJourney } from "@/data/skills";

describe("Skills learning journey", () => {
  it("preserves the supplied chronological dates and ages", () => {
    expect(skillJourney.map(({ date, age }) => [date, age])).toEqual([
      ["JAN 2019", 10], ["OCT 2020", 11], ["SEPT 2021", 12],
      ["SEPT 2022", 13], ["OCT 2022", 13], ["FEB 2023", 14],
      ["SEPT 2023", 14], ["JAN 2024", 15], ["JAN 2025", 16],
      ["May 2025", 16], ["JAN 2026", 17], ["OCT 2026", 17],
    ]);
  });
});