import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CityScenes } from "@/components/city-scenes";

describe("City background switch", () => {
  it("starts with Toronto and displays the selected city's famous view", () => {
    render(<CityScenes />);
    const toronto = screen.getByRole("button", { name: "Toronto" });
    const taipei = screen.getByRole("button", { name: "Taipei" });
    const vancouver = screen.getByRole("button", { name: "Vancouver" });

    expect(toronto).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("img", { name: "Toronto illustrated skyline" })).toBeInTheDocument();

    fireEvent.click(taipei);
    expect(taipei).toHaveAttribute("aria-pressed", "true");
    expect(toronto).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("img", { name: "Taipei illustrated skyline" })).toBeInTheDocument();

    fireEvent.click(vancouver);
    expect(vancouver).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("img", { name: "Vancouver illustrated skyline" })).toBeInTheDocument();
  });
});
