import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AchievementGallery } from "@/components/achievement-gallery";

describe("Achievement photo gallery", () => {
  it("shows each photo exactly once, including all three new Taekwondo photos", () => {
    render(<AchievementGallery />);
    const gallery = screen.getByRole("region", { name: "Athletics and Arts photo gallery" });
    const images = within(gallery).getAllByRole("img");
    expect(images).toHaveLength(10);
    expect(new Set(images.map((image) => image.getAttribute("src"))).size).toBe(10);
    for (const label of ["Taekwondo Poomsae stance", "Taekwondo pair high kicks", "Taekwondo Poomsae side kick"]) {
      expect(within(gallery).getByRole("button", { name: new RegExp(`^View ${label}$`) })).toBeInTheDocument();
    }
  });
  it("pauses and resumes both photo strips with the gallery control", () => {
    render(<AchievementGallery />);
    const gallery = screen.getByRole("region", { name: "Athletics and Arts photo gallery" });
    expect(gallery).toHaveAttribute("data-paused", "false");
    fireEvent.click(screen.getByRole("button", { name: "Pause gallery" }));
    expect(gallery).toHaveAttribute("data-paused", "true");
    fireEvent.click(screen.getByRole("button", { name: "Play gallery" }));
    expect(gallery).toHaveAttribute("data-paused", "false");
  });

  it("opens the selected original and pauses motion until the viewer closes", () => {
    render(<AchievementGallery />);
    const gallery = screen.getByRole("region", { name: "Athletics and Arts photo gallery" });
    fireEvent.click(screen.getByRole("button", { name: /^View Robot illustration$/ }));
    expect(screen.getByRole("dialog", { name: "Robot illustration" })).toBeInTheDocument();
    expect(gallery).toHaveAttribute("data-paused", "true");
    fireEvent.click(screen.getByRole("button", { name: /^Close$/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Athletics and Arts photo gallery" })).toHaveAttribute("data-paused", "false");
  });
});