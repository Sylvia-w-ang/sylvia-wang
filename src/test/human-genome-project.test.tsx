import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ProjectDetailContent } from "@/components/project-detail";
import { projects } from "@/data/projects";
import { projectCovers } from "@/data/project-covers";
import finalPaper from "@/assets/human-genome-final.pdf.asset.json";
import researchNotes from "@/assets/human-genome-research-streaming.pdf.asset.json";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, hash, children, ...props }: { to: string; params?: { slug: string }; hash?: string; children: ReactNode }) =>
    <a {...props} href={params ? to.replace("$slug", params.slug) : `/#${hash}`}>{children}</a>,
}));
afterEach(cleanup);

function genomeProject() {
  const project = projects.find((item) => item.slug === "human-genome-project");
  if (!project) throw new Error("Human Genome Project is missing");
  return project;
}

describe("Human Genome Project case study", () => {
  it("is case study 12 after CPR4All, with both supplied papers and a cover", () => {
    expect(projects[11]?.slug).toBe("human-genome-project");
    expect(projects[10]?.slug).toBe("femtech-cpr");
    expect(genomeProject().links).toEqual([
      { href: finalPaper.url, label: "Read final research project" },
      { href: researchNotes.url, label: "View research notes" },
    ]);
    expect(projectCovers["human-genome-project"]?.src).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("keeps skills and project navigation without transcribing the paper", () => {
    render(<ProjectDetailContent project={genomeProject()} />);
    expect(genomeProject().notebook).toBeUndefined();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Project details" })).not.toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "On this page" })).not.toBeInTheDocument();
    const aside = screen.getByRole("complementary");
    for (const skill of genomeProject().stack) expect(within(aside).getByText(skill)).toBeVisible();
    expect(screen.queryByRole("button", { name: "Next paragraph" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous project: CPR4All" })).toHaveAttribute("href", "/projects/femtech-cpr");
    expect(screen.getByRole("link", { name: "Next project: Personal Logo Design" })).toHaveAttribute("href", "/projects/personal-logo-design");
  });
});