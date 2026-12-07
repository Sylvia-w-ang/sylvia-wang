import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AwardCategories } from "@/components/award-categories";
import { awardCategories } from "@/data/awards";

describe("Award category navigation", () => {
  it.each(awardCategories)("opens $id on hover without a click and stays open over its awards", category => {
    render(<AwardCategories />);
    const trigger = screen.getByRole("button", { name: category.title });
    const row = trigger.closest("h3")?.parentElement;
    if (!row) throw new Error("Award row is missing");
    fireEvent.pointerEnter(row, { pointerType: "mouse" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const region = screen.getByRole("region", { name: `${category.title} awards` });
    fireEvent.pointerEnter(region, { pointerType: "mouse" });
    expect(region).toBeVisible();
    fireEvent.pointerLeave(row, { pointerType: "mouse" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens awards for keyboard focus without a click", () => {
    render(<AwardCategories />);
    const trigger = screen.getByRole("button", { name: "Academic" });
    fireEvent.focus(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.blur(trigger, { relatedTarget: document.body });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
  it.each(awardCategories)("opens and closes the $id award list", category => {
    render(<AwardCategories />);
    const trigger = screen.getByRole("button", { name: category.title });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("region", { name: `${category.title} awards` })).toBeVisible();
    fireEvent.click(trigger);
    expect(screen.queryByRole("region", { name: `${category.title} awards` })).not.toBeInTheDocument();
  });

  it("keeps an open category expanded when another category opens", () => {
    render(<AwardCategories />);
    const first = screen.getByRole("button", { name: "Academic" });
    const second = screen.getByRole("button", { name: "Arts" });
    fireEvent.click(first);
    fireEvent.click(second);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(second).toHaveAttribute("aria-expanded", "true");
  });

  it("autoplays the performance clip on repeat", () => {
    render(<AwardCategories />);
    fireEvent.click(screen.getByRole("button", { name: "Athletics" }));
    const video = screen.getByLabelText("Taekwondo Poomsae performance");
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("loop");
    expect((video as HTMLVideoElement).muted).toBe(true);
  });

  it("places the performance clip beside the Taekwondo awards text", () => {
    render(<AwardCategories />);
    fireEvent.click(screen.getByRole("button", { name: "Athletics" }));
    const clip = screen.getByLabelText("Taekwondo Poomsae performance").closest("aside");
    const awardsText = clip?.previousElementSibling;
    expect(awardsText).toHaveTextContent("3rd Place │ U30 Team @ 2026 Canadian National Championships");
    expect(awardsText?.querySelector("ul")).toBeTruthy();
    expect(awardsText?.parentElement).toBe(clip?.parentElement);
  });

  it("shows the basketball photo in the athletics collage with the other sport photos", () => {
    render(<AwardCategories />);
    fireEvent.click(screen.getByRole("button", { name: "Athletics" }));
    const collage = screen.getByRole("complementary", { name: "Athletics photo and performance collage" });
    expect(within(collage).getByAltText(/Basketball game/)).toBeInTheDocument();
    expect(within(collage).getByAltText(/Taekwondo competition/)).toBeInTheDocument();
    expect(within(collage).getByAltText(/Tchoukball match/)).toBeInTheDocument();
  });

  it("presents the four visual artworks as a collage", () => {
    render(<AwardCategories />);
    fireEvent.click(screen.getByRole("button", { name: "Arts" }));
    const collage = screen.getByRole("complementary", { name: "Arts photo collage" });
    expect(within(collage).getAllByRole("img")).toHaveLength(4);
  });
});