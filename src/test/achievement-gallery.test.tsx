import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AchievementGallery } from "@/components/achievement-gallery";

describe("Achievement photo gallery", () => {
  it("shows each photo exactly once, including all six added Taekwondo photos", () => {
    render(<AchievementGallery />);
    const gallery = screen.getByRole("region", { name: "Athletics and Arts photo gallery" });
    const images = within(gallery).getAllByRole("img");
    expect(images).toHaveLength(13);
    expect(new Set(images.map((image) => image.getAttribute("src"))).size).toBe(13);
    for (const label of ["Taekwondo Poomsae stance", "Taekwondo pair high kicks", "Taekwondo Poomsae side kick", "Taekwondo front high kick", "Taekwondo competition portrait", "Taekwondo competition bow"]) {
      expect(within(gallery).getByRole("button", { name: new RegExp(`^View ${label}$`) })).toBeInTheDocument();
    }
  });
  it("mixes artworks and sports in both rows without adjacent Taekwondo shots", () => {
    const { container } = render(<AchievementGallery />);
    const rows = container.querySelectorAll(".achievement-gallery-row");
    expect(rows).toHaveLength(2);
    rows.forEach((row) => {
      const names = Array.from(row.querySelectorAll("button")).map((button) => button.getAttribute("aria-label") ?? "");
      expect(names.some((name) => name.includes("Taekwondo"))).toBe(true);
      expect(names.some((name) => /illustration|artwork/i.test(name))).toBe(true);
      names.forEach((name, index) => {
        if (name.includes("Taekwondo")) expect(names[index + 1] ?? "").not.toContain("Taekwondo");
      });
    });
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