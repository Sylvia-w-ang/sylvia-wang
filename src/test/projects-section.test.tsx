import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { ProjectsSection } from "@/components/projects-section";
import { projects } from "@/data/projects";

vi.mock("@/components/site", () => ({ Reveal: ({ children }: { children: ReactNode }) => <>{children}</> }));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ to: _to, params, children, ...props }: { to: string; params: { slug: string }; children: ReactNode }) => <a {...props} href={`/projects/${params.slug}`}>{children}</a>,
}));
vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} });
afterEach(cleanup);

describe("Project orbit controls", () => {
  it("wraps previous/next around the full project catalog and pauses on selection", () => {
    render(<ProjectsSection />);
    const first = projects[0];
    const last = projects.at(-1);
    if (!first || !last) throw new Error("Projects missing");
    expect(screen.getByRole("button", { name: `Show ${first.title}` })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
    expect(screen.getByRole("button", { name: `Show ${last.title}` })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Play orbit rotation" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Next project" }));
    expect(screen.getByRole("button", { name: `Show ${first.title}` })).toHaveAttribute("aria-pressed", "true");
  });

  it("selects any project, preserves its detail link, and lets visitors resume or stop rotation", () => {
    render(<ProjectsSection />);
    for (const project of projects) {
      fireEvent.click(screen.getByRole("button", { name: `Show ${project.title}` }));
      expect(screen.getByRole("button", { name: `Show ${project.title}` })).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByRole("link", { name: `Explore ${project.title}` })).toHaveAttribute("href", `/projects/${project.slug}`);
    }
    fireEvent.click(screen.getByRole("button", { name: "Play orbit rotation" }));
    fireEvent.click(screen.getByRole("button", { name: "Pause orbit rotation" }));
    expect(screen.getByRole("button", { name: "Play orbit rotation" })).toBeVisible();
  });
});
