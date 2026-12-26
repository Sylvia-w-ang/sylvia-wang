import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectNotebook } from "@/components/project-notebook";
import { tnavReadme } from "@/data/t-nav-readme";
import { projects } from "@/data/projects";

afterEach(cleanup);

describe("T-nav README", () => {
  it("uses the complete README as a one-page notebook instead of summarized paragraphs", () => {
    const project = projects.find((item) => item.slug === "t-nav");
    expect(project?.notebook).toBe(tnavReadme);
    expect(project?.notebookTitle).toBe("README");
    expect(project?.details).toBeUndefined();
    expect(tnavReadme.map((section) => section.id)).toEqual([
      "overview", "why-i-built-it", "what-it-does", "how-it-works",
      "run-it-yourself", "update-the-data", "known-limits", "credits",
    ]);
  });

  it("renders every README section together with its tables and commands", () => {
    render(<ProjectNotebook sections={tnavReadme} title="README" />);
    for (const section of tnavReadme) {
      expect(screen.getByRole("heading", { name: section.title })).toBeVisible();
    }
    expect(screen.queryByRole("button", { name: "Next paragraph" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("table")).toHaveLength(3);
    expect(screen.getByText("node --test", { exact: true })).toBeVisible();
    expect(screen.getByText("51 of 151 coded buildings at St. George, and 2 of 15 at Mississauga, have no mapped door. Those routes end at the nearest path, and the app says so.", { exact: true })).toBeVisible();
    expect(screen.getByRole("link", { name: "Open the map" })).toHaveAttribute("href", "https://sylvia-w-ang.github.io/T-nav/");
  });
});
