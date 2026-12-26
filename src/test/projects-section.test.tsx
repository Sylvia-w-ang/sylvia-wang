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

// jsdom ships no PointerEvent, so testing-library would drop the pointerType field
// that the orbit's hover handlers read.
class TestPointerEvent extends window.MouseEvent {
  pointerType: string;
  constructor(type: string, params: MouseEventInit & { pointerType?: string } = {}) {
    super(type, params);
    this.pointerType = params.pointerType ?? "mouse";
  }
}
window.PointerEvent = TestPointerEvent as unknown as typeof window.PointerEvent;

afterEach(cleanup);

describe("Project orbit controls", () => {
  it("opens with T-nav first and links only to its live map", () => {
    expect(projects[0]?.slug).toBe("t-nav");
    expect(projects[0]?.links).toEqual([{ href: "https://sylvia-w-ang.github.io/T-nav/", label: "Open live map" }]);
  });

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

  it("holds rotation only while the pointer is directly on a card", () => {
    const { container } = render(<ProjectsSection />);
    const first = projects[0];
    if (!first) throw new Error("Projects missing");
    const stage = container.querySelector<HTMLElement>(".project-orbit-stage");
    const card = screen.getByRole("link", { name: `Explore ${first.title}` });
    if (!stage) throw new Error("Orbit stage missing");

    expect(stage).toHaveAttribute("data-held", "false");
    fireEvent.pointerOver(stage, { pointerType: "mouse" });
    expect(stage).toHaveAttribute("data-held", "false");

    fireEvent.pointerOver(card, { pointerType: "mouse" });
    expect(stage).toHaveAttribute("data-held", "true");
    fireEvent.pointerOut(card, { pointerType: "mouse" });
    expect(stage).toHaveAttribute("data-held", "false");
  });
});
