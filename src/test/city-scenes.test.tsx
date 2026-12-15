import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CityScenes } from "@/components/city-scenes";
import taipeiImage from "@/assets/taipei-skyline.jpg.asset.json";
import vancouverImage from "@/assets/vancouver-canada-place.jpg.asset.json";
import torontoImage from "@/assets/toronto-cn-tower.jpg.asset.json";

describe("City background switch", () => {
  it("starts with Toronto and displays the selected city's famous view", () => {
    render(<CityScenes />);
    const toronto = screen.getByRole("button", { name: "Toronto" });
    const taipei = screen.getByRole("button", { name: "Taipei" });
    const vancouver = screen.getByRole("button", { name: "Vancouver" });

    expect(toronto).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("img", { name: "The CN Tower and Toronto skyline at dusk" })).toHaveAttribute("src", torontoImage.url);

    fireEvent.click(taipei);
    expect(taipei).toHaveAttribute("aria-pressed", "true");
    expect(toronto).toHaveAttribute("aria-pressed", "false");
    expect(screen.getByRole("img", { name: "Taipei 101 at sunset" })).toHaveAttribute("src", taipeiImage.url);

    fireEvent.click(vancouver);
    expect(vancouver).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("img", { name: "Canada Place and the downtown waterfront" })).toHaveAttribute("src", vancouverImage.url);
  });
});
