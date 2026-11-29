import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ProjectParagraphs } from "@/components/project-paragraphs";
import { projects } from "@/data/projects";

afterEach(cleanup);

describe("Project paragraph navigation", () => {
  it("browses PoomBot sections in both directions without passing the endpoints", () => {
    const sections = projects.find((project) => project.slug === "poombot")?.details;
    if (!sections) throw new Error("PoomBot sections are missing");
    render(<ProjectParagraphs sections={sections} />);
    const previous = screen.getByRole("button", { name: "Previous paragraph" });
    const next = screen.getByRole("button", { name: "Next paragraph" });
    expect(previous).toBeDisabled();
    expect(screen.getByRole("heading", { name: "Computer vision & motion analysis" })).toBeVisible();
    fireEvent.click(next);
    expect(screen.getByRole("heading", { name: "Personalized feedback" })).toBeVisible();
    fireEvent.click(next);
    expect(screen.getByRole("heading", { name: "Product development & commercialization" })).toBeVisible();
    expect(next).toBeDisabled();
    fireEvent.click(previous);
    expect(screen.getByRole("heading", { name: "Personalized feedback" })).toBeVisible();
    fireEvent.click(previous);
    expect(previous).toBeDisabled();
  });

  it.each(["aerospace-investment", "sustainable-luxury", "coffee-andradas", "femtech-cpr"])("presents %s as navigable headed sections", (slug) => {
    const sections = projects.find((project) => project.slug === slug)?.details;
    if (!sections) throw new Error(`${slug} sections are missing`);
    expect(sections).toHaveLength(4);
    expect(sections.every((section) => section.heading && section.body && !section.points)).toBe(true);
    render(<ProjectParagraphs sections={sections} />);
    expect(screen.getByRole("button", { name: "Previous paragraph" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "Next paragraph" }));
    expect(screen.getByRole("button", { name: "Previous paragraph" })).toBeEnabled();
    expect(screen.getByText("2 / 4")).toBeInTheDocument();
  });

  it("does not offer paragraph navigation for a single section or absent details", () => {
    const { rerender } = render(<ProjectParagraphs sections={[{ heading: "Overview", body: "Single section" }]} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    rerender(<ProjectParagraphs sections={[]} />);
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
  });
});