import { describe, expect, it } from "vitest";

import { eventNotes, filterEventNotes, getEventNote, noteCategories } from "@/data/notes";

describe("event notes", () => {
  it("uses the supplied UTEK website", () => {
    expect(getEventNote("utek-networking")?.eventUrl).toBe("https://utek.skule.ca/index.html");
  });

  it.each(["biomedical-graduate-school", "reading-research-papers"])("leaves %s without an event link", (slug) => {
    expect(getEventNote(slug)).toBeDefined();
    expect(getEventNote(slug)?.eventUrl).toBeUndefined();
  });

  it("merges media and electoral reflections into the first seminar section", () => {
    const sections = getEventNote("public-policy-issues-seminar")?.sections ?? [];
    expect(sections.map((section) => section.id)).toEqual(["notwithstanding-clause", "markets-as-ai", "indigenous-finance", "housing-development"]);
    const first = sections[0];
    const bullets = first?.blocks.flatMap((block) => block.type === "bullets" ? block.items : []) ?? [];
    expect(bullets).toContain("Elections matter, but campaigns can matter even more when assessing political consequences.");
    expect(bullets).toContain("Use of the clause has become more normalized in Canada. Quebec’s invocations appear to receive less scrutiny than those by premiers outside Quebec.");
  });

  it("includes all 15 source images in their corresponding event sections", () => {
    const counts = eventNotes.flatMap((note) => note.sections.map((section) => [section.id, section.blocks.filter((block) => block.type === "image").length]));
    expect(counts.filter(([, count]) => Number(count) > 0)).toEqual([
      ["inclusive-design", 1], ["notwithstanding-clause", 2], ["markets-as-ai", 1], ["indigenous-finance", 5], ["housing-development", 4], ["resume-linkedin", 2],
    ]);
  });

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
    expect(eventNotes.map((note) => new Date(note.date).toISOString().slice(0, 10))).toEqual(["2026-11-25", "2026-11-22", "2026-11-20", "2026-11-07", "2026-10-31", "2026-10-17", "2026-03-08"]);
  });

  it.each([
    ["Research", ["reading-research-papers", "utek-networking", "biomedical-graduate-school"]],
    ["Academics", ["reading-research-papers", "utek-networking", "biomedical-graduate-school"]],
    ["Economics & Policy", ["public-policy-issues-seminar", "wegrow-economics-conference", "apex-business-case-competition"]],
    ["Engineering", ["reading-research-papers", "utek-networking", "biomedical-graduate-school", "changemaker-build-lab"]],
    ["Entrepreneurship", ["utek-networking", "changemaker-build-lab", "wegrow-economics-conference", "apex-business-case-competition"]],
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
      undefined,
    ]);
  });

  it("records the edited APEX keynote and supplied event cover", () => {
    const note = getEventNote("apex-business-case-competition");
    expect(note?.date).toBe("MAR 8, 2026");
    expect(note?.sections.map((section) => section.id)).toEqual(["keynote-takeaways"]);
    expect(note?.cover?.src).toBeTruthy();
    expect(note?.cover?.width).toBe(402);
    expect(note?.cover?.height).toBe(544);
    expect(note?.sections[0]?.speaker).toBe("Karan Kanwar");
    expect(filterEventNotes("saturated market", "All").map((item) => item.slug)).toEqual(["apex-business-case-competition"]);
  });
});
