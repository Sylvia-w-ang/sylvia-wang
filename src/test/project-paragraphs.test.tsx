import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectParagraphs } from "@/components/project-paragraphs";
import { projects } from "@/data/projects";

afterEach(cleanup);

describe("Biomedical design notebook", () => {
  it("includes all three source tabs and eleven source images directly in the project", () => {
    const notebook = projects.find((project) => project.slug === "biomedical-wearable")?.notebook;
    expect(notebook?.map((section) => section.id)).toEqual([
      "prototype-brief", "imu-placement", "wearable-references", "preliminary-designs",
      "dimensions-fit", "design-criteria-comparison", "ecg-gsr-literature",
    ]);
    const images = notebook?.flatMap((section) => section.blocks.filter((block) => block.type === "image")) ?? [];
    expect(images).toHaveLength(11);
    expect(new Set(images.map((block) => block.src)).size).toBe(11);
    const dimensions = notebook?.find((section) => section.id === "dimensions-fit")?.blocks.find((block) => block.type === "table");
    expect(dimensions?.rows).toContainEqual(["Finger clip", "Length: 50, 60, 70", "Keeps the electrode centred across different finger sizes."]);
  });
});

describe("Continuous case-study descriptions", () => {
  it.each(projects.filter((project) => project.details).map((project) => [project.slug]))("shows every description for %s without paragraph paging", (slug) => {
    const sections = projects.find((project) => project.slug === slug)?.details;
    if (!sections) throw new Error(`${slug} sections are missing`);
    render(<ProjectParagraphs sections={sections} />);
    for (const section of sections) {
      if (section.heading) expect(screen.getByRole("heading", { name: section.heading })).toBeVisible();
      if (section.body) expect(screen.getByText(section.body, { exact: true })).toBeVisible();
      for (const point of section.points ?? []) expect(screen.getByText(point, { exact: true })).toBeVisible();
    }
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders a single section and nothing for absent details", () => {
    const { rerender } = render(<ProjectParagraphs sections={[{ heading: "Overview", body: "Single section" }]} />);
    expect(screen.getByText("Single section")).toBeVisible();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    rerender(<ProjectParagraphs sections={[]} />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });
});
