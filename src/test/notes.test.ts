import { describe, expect, it } from "vitest";

import { eventNotes, filterEventNotes, noteCategories } from "@/data/notes";

describe("event notes", () => {
  it("finds the WEGrow notes through the SMART framework", () => {
    expect(filterEventNotes("SMART", "All").map((note) => note.slug)).toEqual(["wegrow-economics-conference"]);
  });

  it("finds the ChangeMaker notes through accessibility guidance", () => {
    expect(filterEventNotes("WCAG", "All").map((note) => note.slug)).toEqual(["changemaker-build-lab"]);
  });

  it("offers the five requested topics in order", () => {
    expect(noteCategories).toEqual(["All", "Research & Academics", "Economics & Policy", "Engineering", "Entrepreneurship", "Networking"]);
  });

  it.each([
    ["Research & Academics", ["reading-research-papers"]],
    ["Economics & Policy", ["wegrow-economics-conference", "public-policy-issues-seminar"]],
    ["Engineering", ["biomedical-graduate-school"]],
    ["Entrepreneurship", ["changemaker-build-lab"]],
    ["Networking", ["utek-networking"]],
  ])("filters %s to the relevant events", (category, slugs) => {
    expect(filterEventNotes("", String(category)).map(note => note.slug)).toEqual(slugs);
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
