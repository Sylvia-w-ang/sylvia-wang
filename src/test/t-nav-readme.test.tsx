import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ProjectDetailContent } from "@/components/project-detail";
import { tnavReadme } from "@/data/t-nav-readme";
import { projects } from "@/data/projects";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, hash, children, ...props }: { to: string; params?: { slug: string }; hash?: string; children: ReactNode }) =>
    <a {...props} href={params ? to.replace("$slug", params.slug) : `/#${hash}`}>{children}</a>,
}));

afterEach(cleanup);

function tnavProject() {
  const project = projects.find((item) => item.slug === "t-nav");
  if (!project) throw new Error("T-nav is missing from the project catalog");
  return project;
}

describe("T-nav README", () => {
  it("uses the selected README sections as the project's main description", () => {
    const project = tnavProject();
    expect(project.notebook).toBe(tnavReadme);
    expect(project.notebookTitle).toBe("README");
    expect(project.details).toBeUndefined();
    expect(tnavReadme.map((section) => section.id)).toEqual([
      "why-i-built-it", "what-it-does", "how-it-works",
      "known-limits", "credits",
    ]);
  });

  it("puts the README in the main description column with the section index and skills beside it", () => {
    render(<ProjectDetailContent project={tnavProject()} />);
    const article = screen.getByRole("article");
    for (const section of tnavReadme) {
      expect(article).toContainElement(screen.getByRole("heading", { name: section.title }));
    }
    const aside = screen.getByRole("complementary");
    expect(screen.queryByRole("heading", { name: /^Overview$/ })).not.toBeInTheDocument();
    expect(aside).toContainElement(screen.getByRole("heading", { name: "SKILLS APPLIED" }));
    expect(aside).toContainElement(screen.getByRole("navigation", { name: "On this page" }));
    for (const skill of tnavProject().stack) expect(aside).toContainElement(screen.getByText(skill));
  });

  it("renders the remaining README sections together without setup or data-update sections", () => {
    render(<ProjectDetailContent project={tnavProject()} />);
    expect(screen.queryByRole("button", { name: "Next paragraph" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("table")).toHaveLength(3);
    expect(screen.queryByRole("heading", { name: "Run it yourself", exact: true })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Update the data", exact: true })).not.toBeInTheDocument();
    expect(screen.getByText("51 of 151 coded buildings at St. George, and 2 of 15 at Mississauga, have no mapped door. Those routes end at the nearest path, and the app says so.", { exact: true })).toBeVisible();
  });
});
