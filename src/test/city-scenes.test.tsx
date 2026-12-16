import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CityScenes } from "@/components/city-scenes";

describe("City background switch", () => {
  it("starts with Toronto and displays the selected city's famous view", () => {
    render(<CityScenes />);
    const toronto = screen.getByRole("button", { name: "Toronto" });
    const taipei = screen.getByRole("button", { name: "Taipei" });
    const vancouver = screen.getByRole("button", { name: "Vancouver" });

    expect(toronto).toHaveAttribute("aria-pressed", "true");
    const torontoScene = screen.getByRole("img", { name: "Toronto illustrated skyline" });
    expect(within(torontoScene).getByText("CN TOWER")).toBeInTheDocument();
    expect(within(torontoScene).getByText("ROGERS CENTRE")).toBeInTheDocument();
    expect(within(torontoScene).getByText("FIRST CANADIAN PLACE")).toBeInTheDocument();
    expect(screen.getByText("43.6532° N · 79.3832° W")).toBeInTheDocument();

    fireEvent.click(taipei);
    expect(taipei).toHaveAttribute("aria-pressed", "true");
    expect(toronto).toHaveAttribute("aria-pressed", "false");
    const taipeiScene = screen.getByRole("img", { name: "Taipei illustrated skyline" });
    expect(within(taipeiScene).getByText("TAIPEI 101")).toBeInTheDocument();
    expect(within(taipeiScene).getByText("ELEPHANT MOUNTAIN")).toBeInTheDocument();
    expect(screen.getByText("25.0330° N · 121.5654° E")).toBeInTheDocument();

    fireEvent.click(vancouver);
    expect(vancouver).toHaveAttribute("aria-pressed", "true");
    const vancouverScene = screen.getByRole("img", { name: "Vancouver illustrated skyline" });
    expect(within(vancouverScene).getByText("CANADA PLACE")).toBeInTheDocument();
    expect(within(vancouverScene).getByText("HARBOUR CENTRE")).toBeInTheDocument();
    expect(within(vancouverScene).getByText("NORTH SHORE MOUNTAINS")).toBeInTheDocument();
    expect(screen.getByText("49.2827° N · 123.1207° W")).toBeInTheDocument();
  });
});
