import { describe, expect, it } from "vitest";

import { eventNotes, filterEventNotes, noteCategories } from "@/data/notes";

describe("event notes", () => {
  it("finds the WEGrow notes through the SMART framework", () => {
    expect(filterEventNotes("SMART", "All").map((note) => note.slug)).toEqual(["wegrow-economics-conference"]);
  });

  it("finds the ChangeMaker notes through accessibility guidance", () => {
    expect(filterEventNotes("WCAG", "All").map((note) => note.slug)).toEqual(["changemaker-build-lab"]);
  });

  it("keeps All first and lists the seven categories alphabetically", () => {
    expect(noteCategories).toEqual(["All", "Academics", "Careers", "Economics & Policy", "Engineering", "Entrepreneurship", "Networking", "Research"]);
  });

  it("lists notes newest first", () => {
    expect(eventNotes.map((note) => note.date)).toEqual(["Nov 25, 2026", "Nov 22, 2026", "Nov 20, 2026", "Nov 7, 2026", "Oct 31, 2026", "Oct 17, 2026"]);
  });

  it.each([
    ["Research", ["reading-research-papers", "utek-networking", "biomedical-graduate-school"]],
    ["Academics", ["reading-research-papers", "utek-networking", "biomedical-graduate-school"]],
    ["Economics & Policy", ["public-policy-issues-seminar", "wegrow-economics-conference"]],
    ["Engineering", ["reading-research-papers", "utek-networking", "biomedical-graduate-school", "changemaker-build-lab"]],
    ["Entrepreneurship", ["utek-networking", "changemaker-build-lab", "wegrow-economics-conference"]],
    ["Networking", ["utek-networking", "biomedical-graduate-school"]],
    ["Careers", ["reading-research-papers", "utek-networking", "biomedical-graduate-school", "wegrow-economics-conference"]],
  ])("filters %s to the relevant events", (category, slugs) => {
    expect(filterEventNotes("", String(category)).map(note => note.slug)).toEqual(slugs);
  });

  it("returns no events when no content matches", () => {
    expect(filterEventNotes("quantum snorkeling", "All")).toEqual([]);
  });

  it("searches section content when a note omits its summary and takeaway", () => {
    const note = eventNotes.find((item) => item.slug === "public-policy-issues-seminar");
    expect(note).toBeDefined();
    expect(note?.summary).toBeUndefined();
    expect(note?.takeaway).toBeUndefined();
    expect(filterEventNotes("housing crisis", "All").map((item) => item.slug)).toEqual(["public-policy-issues-seminar"]);
  });

  it("keeps section anchors unique within every event", () => {
    for (const note of eventNotes) {
      const ids = note.sections.map((section) => section.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("keeps hosts paired with their events in newest-first order", () => {
    expect(eventNotes.map((note) => note.host)).toEqual([
      "Club for Undergraduate Biomedical Engineering x Journal Club",
      "University of Toronto Engineering Kompetitions",
      "Club for Undergraduate Biomedical Engineering",
      "Women in Science and Engineering UofT x Up4 The Challenge",
      "Fraser Institute",
      "UofT Economics Club x Women in Economics",
    ]);
  });
});
