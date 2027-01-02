import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ProjectDetailContent } from "@/components/project-detail";
import { projects } from "@/data/projects";
import { projectCovers } from "@/data/project-covers";
import sidePhoto from "@/assets/drag-racer-side.jpg.asset.json";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, hash, children, ...props }: { to: string; params?: { slug: string }; hash?: string; children: ReactNode }) =>
    <a {...props} href={params ? to.replace("$slug", params.slug) : `/#${hash}`}>{children}</a>,
}));
afterEach(cleanup);

function dragRacerProject() {
  const project = projects.find((item) => item.slug === "drag-racer");
  if (!project) throw new Error("Drag Racer is missing");
  return project;
}

describe("Drag Racer case study", () => {
  it("is case study 14 with the side profile as its cover", () => {
    expect(projects[13]?.slug).toBe("drag-racer");
    expect(projects[12]?.slug).toBe("personal-logo-design");
    expect(projectCovers["drag-racer"]?.src).toBe(sidePhoto.url);
  });

  it("shows five captioned images without adding a detailed write-up", () => {
    const project = dragRacerProject();
    expect(project.body).toBe("");
    expect(project.details).toEqual([]);
    expect(project.notebook).toBeUndefined();
    expect(project.links).toBeUndefined();
    render(<ProjectDetailContent project={project} />);
    const gallery = screen.getByRole("region", { name: "Project photos and demonstrations" });
    expect(within(gallery).getAllByRole("img")).toHaveLength(5);
    for (const caption of ["Side profile", "Initial body sketches", "Motor and gear layout", "Chassis and wheel assembly", "Motor and battery connector"]) {
      expect(within(gallery).getByText(caption)).toBeVisible();
    }
    expect(screen.queryByRole("region", { name: "Project details" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "SKILLS APPLIED" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous project: Personal Logo Design" })).toHaveAttribute("href", "/projects/personal-logo-design");
    expect(screen.getByRole("button", { name: "Next project" })).toBeDisabled();
  });
});
