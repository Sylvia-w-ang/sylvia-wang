import { describe, expect, it } from "vitest";

import { eventNotes, filterEventNotes } from "@/data/notes";

describe("event notes", () => {
  it("finds the WEGrow notes through the SMART framework", () => {
    expect(filterEventNotes("SMART", "All").map((note) => note.slug)).toEqual(["wegrow-economics-conference"]);
  });

  it("finds the ChangeMaker notes through accessibility guidance", () => {
    expect(filterEventNotes("WCAG", "All").map((note) => note.slug)).toEqual(["changemaker-build-lab"]);
  });

  it("returns both biomedical events for their topic filter", () => {
    expect(filterEventNotes("", "Biomedical Engineering")).toHaveLength(2);
  });

  it("returns no events when no content matches", () => {
    expect(filterEventNotes("quantum snorkeling", "All")).toEqual([]);
  });

  it("keeps section anchors unique within every event", () => {
    for (const note of eventNotes) {
      const ids = note.sections.map((section) => section.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});
