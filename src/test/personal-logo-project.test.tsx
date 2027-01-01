import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ProjectDetailContent } from "@/components/project-detail";
import { projects } from "@/data/projects";
import { projectCovers } from "@/data/project-covers";
import finalLogo from "@/assets/personal-logo-final.png.asset.json";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, hash, children, ...props }: { to: string; params?: { slug: string }; hash?: string; children: ReactNode }) =>
    <a {...props} href={params ? to.replace("$slug", params.slug) : `/#${hash}`}>{children}</a>,
}));
afterEach(cleanup);

function logoProject() {
  const project = projects.find((item) => item.slug === "personal-logo-design");
  if (!project) throw new Error("Personal Logo Design is missing");
  return project;
}

describe("Personal Logo Design case study", () => {
  it("is case study 13 with the final logo cover and no PDF link", () => {
    expect(projects[12]?.slug).toBe("personal-logo-design");
    expect(projects[11]?.slug).toBe("human-genome-project");
    expect(projectCovers["personal-logo-design"]?.src).toBe(finalLogo.url);
    expect(logoProject().links).toBeUndefined();
    expect(logoProject().notebook?.flatMap((section) => section.blocks).some((block) => block.type === "link")).toBe(false);
  });

  it("shows five described process pages and the final Illustrator logo in one continuous article", () => {
    const project = logoProject();
    render(<ProjectDetailContent project={project} />);
    const article = screen.getByRole("article");
    expect(within(article).getAllByRole("img")).toHaveLength(6);
    expect(project.notebook).toHaveLength(6);
    for (const section of project.notebook ?? []) {
      expect(within(article).getByRole("heading", { name: section.title })).toBeVisible();
      expect(section.blocks.filter((block) => block.type === "paragraph")).toHaveLength(1);
      expect(section.blocks.filter((block) => block.type === "image")).toHaveLength(1);
    }
    expect(within(article).getByRole("img", { name: /Final personal logo made in Adobe Illustrator/ })).toHaveAttribute("src", finalLogo.url);
    expect(screen.getByRole("link", { name: "Previous project: Human Genome Project Research" })).toHaveAttribute("href", "/projects/human-genome-project");
    expect(screen.getByRole("button", { name: "Next project" })).toBeDisabled();
  });
});