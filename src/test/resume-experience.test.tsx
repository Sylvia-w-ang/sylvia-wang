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
  it("makes all 11 roles expandable and collapsible for their descriptions", () => {
    render(<ExperienceTimeline />);

    expect(screen.getAllByRole("button")).toHaveLength(11);
    expect(screen.queryByText("Description coming soon.")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Show details for Head of Student Advisory/ }));
    expect(screen.getByText("Description coming soon.")).toBeVisible();
    expect(screen.getByRole("button", { name: /Hide details for Head of Student Advisory/ })).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(screen.getByRole("button", { name: /Hide details for Head of Student Advisory/ }));
    expect(screen.queryByText("Description coming soon.")).not.toBeInTheDocument();
  });
});
