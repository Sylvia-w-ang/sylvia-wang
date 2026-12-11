import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { ExperienceTimeline, experience } from "@/components/resume-section";

beforeAll(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    disconnect() {}
    unobserve() {}
  });
});

describe("Resume experience timeline", () => {
  it("makes every role expandable and collapsible for its description", () => {
    render(<ExperienceTimeline />);

    expect(screen.getAllByRole("button")).toHaveLength(experience.length);
    expect(screen.queryByText("Description coming soon.")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Show details for Head of Student Advisory/ }));
    expect(screen.getByRole("region", { name: "Head of Student Advisory details" })).toBeVisible();
    expect(screen.getByRole("button", { name: /Hide details for Head of Student Advisory/ })).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(screen.getByRole("button", { name: /Hide details for Head of Student Advisory/ }));
    expect(screen.queryByRole("region", { name: "Head of Student Advisory details" })).not.toBeInTheDocument();
  });

  it("allows an experience without a company or location to expand", () => {
    render(<ExperienceTimeline />);

    fireEvent.click(screen.getByRole("button", { name: "Show details for Math & Science Tutor" }));
    expect(screen.getByRole("button", { name: "Hide details for Math & Science Tutor" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: "Math & Science Tutor details" })).toBeVisible();
  });

  it("opens organization websites independently from experience expansion", () => {
    render(<ExperienceTimeline />);
    const link = screen.getByRole("link", { name: "Visit iPerform Education website (opens in a new tab)" });
    expect(link).toHaveAttribute("href", "https://iperform.com/en/");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    expect(link.closest("button")).toBeNull();
    fireEvent.click(link);
    expect(screen.queryByRole("region", { name: "Head of Student Advisory details" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Show details for Head of Student Advisory/ }));
    expect(screen.getByRole("region", { name: "Head of Student Advisory details" })).toBeVisible();
    expect(screen.getAllByRole("link")).toHaveLength(12);
    expect(experience.find((entry) => entry.role === "Math & Science Tutor")?.website).toBeUndefined();
  });

  it("lists experiences newest first, ongoing roles above finished ones", () => {
    expect(experience.map((entry) => entry.role)).toEqual([
      "Operations Director & Staff Instructor",
      "Sports and Wellness Director",
      "Ambassador",
      "Undergraduate Research Assistant",
      "Head of Student Advisory",
      "Math & Science Tutor",
      "Co-Founder & Co-President",
      "Taekwondo Poomsae Coach",
      "Apprentice",
      "Income Tax Preparer",
      "Social Media Marketing Intern",
      "Summer Camp Leader",
      "Pharmacist Assistant",
    ]);
  });

  it("puts the later start date first when two roles end together", () => {
    const dates = experience.map((entry) => entry.date);

    expect(dates.indexOf("JULY 2026 — PRESENT")).toBeLessThan(dates.indexOf("APR 2026 — PRESENT"));
    expect(dates.indexOf("APR 2026 — PRESENT")).toBeLessThan(dates.indexOf("MAR 2026 — PRESENT"));
    expect(dates.indexOf("SEPT 2025 — JUNE 2026")).toBeLessThan(dates.indexOf("MAY 2025 — JUNE 2026"));
    expect(dates.indexOf("JAN 2026 — APR 2026")).toBeLessThan(dates.indexOf("FEB 2025 — APR 2026"));
    expect(dates.indexOf("AUG 2025")).toBeLessThan(dates.indexOf("JULY 2025 — AUG 2025"));
  });

  it("renders the timeline in the same order as the sorted list", () => {
    render(<ExperienceTimeline />);

    const rendered = screen
      .getAllByRole("button")
      .map((button) => button.getAttribute("aria-label")?.replace(/^(Show|Hide) details for /, ""));

    expect(rendered).toEqual(experience.map((entry) => `${entry.role}${entry.org ? ` at ${entry.org}` : ""}`));
  });
});
