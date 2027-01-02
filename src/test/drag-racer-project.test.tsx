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

  it("includes the standard basics and five captioned images without a detailed write-up", () => {
    const project = dragRacerProject();
    expect(project.tag).toBe("Designer & Builder · September 2023");
    expect(project.sub).toBe("Engineering Design Project");
    expect(project.tagline).toBe("From initial sketches to a motorized wooden racer.");
    expect(project.body).toBe("A motorized drag racer designed and built from initial sketches, with a wooden chassis, electric motor, gears, and battery connector.");
    expect(project.stack).toEqual(["Sketching", "Electronics Fundamentals", "Woodworking", "Mechanical Assembly", "Prototyping"]);
    expect(project.details).toEqual([]);
    expect(project.notebook).toBeUndefined();
    expect(project.links).toBeUndefined();
    render(<ProjectDetailContent project={project} />);
    expect(screen.getByRole("heading", { name: "SKILLS APPLIED" })).toBeVisible();
    for (const skill of project.stack) expect(screen.getByText(skill)).toBeVisible();
    const gallery = screen.getByRole("region", { name: "Project photos and demonstrations" });
    expect(within(gallery).getAllByRole("img")).toHaveLength(5);
    for (const caption of ["Side view", "Initial sketches", "Component layout", "Bottom view", "Top view"]) {
      expect(within(gallery).getByText(caption)).toBeVisible();
    }
    expect(screen.queryByRole("region", { name: "Project details" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Previous project: Personal Logo Design" })).toHaveAttribute("href", "/projects/personal-logo-design");
    expect(screen.getByRole("button", { name: "Next project" })).toBeDisabled();
  });
});
