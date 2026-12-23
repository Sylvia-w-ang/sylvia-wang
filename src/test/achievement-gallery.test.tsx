import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AchievementGallery } from "@/components/achievement-gallery";

describe("Achievement photo gallery", () => {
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