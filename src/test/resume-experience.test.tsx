import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";

import { ExperienceTimeline } from "@/routes/resume";

beforeAll(() => {
  vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    disconnect() {}
    unobserve() {}
  });
});

describe("Resume experience timeline", () => {
  it("makes all 12 roles expandable and collapsible for their descriptions", () => {
    render(<ExperienceTimeline />);

    expect(screen.getAllByRole("button")).toHaveLength(12);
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
});
