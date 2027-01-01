import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ProjectDetailContent } from "@/components/project-detail";
import { humanGenomePaper } from "@/data/human-genome-paper";
import { projects } from "@/data/projects";
import { projectCovers } from "@/data/project-covers";
import finalPaper from "@/assets/human-genome-final.pdf.asset.json";
import researchNotes from "@/assets/human-genome-research.pdf.asset.json";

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
      { href: finalPaper.url, label: "Read final paper" },
      { href: researchNotes.url, label: "View research notes" },
    ]);
    expect(projectCovers["human-genome-project"]?.src).toMatch(/^\/__l5e\/assets-v1\//);
  });

  it("shows the entire final paper continuously with skills to its right", () => {
    render(<ProjectDetailContent project={genomeProject()} />);
    const article = screen.getByRole("article");
    expect(humanGenomePaper.map((section) => section.title)).toEqual([
      "Initial Goals and Principles", "Applications in Medicine, Biology, and Environment",
      "Applications in Law and Social Sciences", "Ethical, Legal, and Social Issues", "References",
    ]);
    expect(humanGenomePaper.slice(0, 4).flatMap((section) => section.blocks)).toHaveLength(10);
    for (const section of humanGenomePaper) {
      expect(within(article).getByRole("heading", { name: section.title })).toBeVisible();
      for (const block of section.blocks) {
        if (block.type === "paragraph") expect(within(article).getByText(block.text, { exact: true })).toBeVisible();
      }
    }
    const aside = screen.getByRole("complementary");
    for (const skill of genomeProject().stack) expect(within(aside).getByText(skill)).toBeVisible();
    expect(screen.queryByRole("button", { name: "Next paragraph" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous project: CPR4All" })).toHaveAttribute("href", "/projects/femtech-cpr");
    expect(screen.getByRole("button", { name: "Next project" })).toBeDisabled();
  });
});