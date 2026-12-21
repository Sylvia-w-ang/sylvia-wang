import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AwardCategories } from "@/components/award-categories";
import { awardCategories } from "@/data/awards";

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

function prepareScroll() {
  let current = 0;
  vi.stubGlobal("innerHeight", 1000);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { callback(0); return 0; });
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(function (this: HTMLElement) {
    const index = awardCategories.findIndex(category => this.id === `awards-${category.id}`);
    return { top: index < 0 ? 0 : (index - current) * 1200 + 100, left: 0, right: 500, bottom: 600, width: 500, height: 500 } as DOMRect;
  });
  return (index: number) => { current = index; act(() => window.dispatchEvent(new Event("scroll"))); };
}

describe("Planetary achievement navigation", () => {
  it.each(awardCategories)("keeps every $id award readable without opening a disclosure", category => {
    render(<AwardCategories />);
    const region = screen.getByRole("region", { name: `${category.title} awards` });
    for (const group of category.groups) for (const award of group.awards) {
      expect(within(region).getByText(award.title)).toBeVisible();
    }
  });

  it("tracks exactly one category as the reader scrolls forward and backward", () => {
    const scroll = prepareScroll();
    render(<AwardCategories />);
    for (const index of [0, 1, 2, 3, 4, 5, 2, 0]) {
      scroll(index);
      const category = awardCategories[index]!;
      expect(screen.getByTestId("achievement-universe")).toHaveAttribute("data-active-category", category.id);
      expect(screen.getByTestId("achievement-current")).toHaveTextContent(category.title);
      expect(screen.getByRole("button", { name: `Go to ${category.title} awards` })).toHaveAttribute("aria-current", "step");
      expect(document.querySelectorAll('[aria-current="step"]')).toHaveLength(1);
    }
  });

  it("offers direct category navigation without hiding other awards", () => {
    const scrollIntoView = vi.fn();
    HTMLElement.prototype.scrollIntoView = scrollIntoView;
    render(<AwardCategories />);
    fireEvent.click(screen.getByRole("button", { name: "Go to STEM awards" }));
    expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
    expect(screen.getByText("AP Scholar with Distinction")).toBeVisible();
  });

  it("preserves the athletics media and looping performance when its category is current", () => {
    const scroll = prepareScroll();
    render(<AwardCategories />);
    scroll(2);
    const collage = screen.getByRole("complementary", { name: "Athletics photo and performance collage" });
    expect(within(collage).getByAltText(/Basketball game/)).toBeInTheDocument();
    expect(within(collage).getByAltText(/Taekwondo competition/)).toBeInTheDocument();
    expect(within(collage).getByAltText(/Tchoukball match/)).toBeInTheDocument();
    const video = within(collage).getByLabelText("Taekwondo Poomsae performance");
    expect(video).toHaveAttribute("autoplay");
    expect(video).toHaveAttribute("loop");
    expect((video as HTMLVideoElement).muted).toBe(true);
    scroll(3);
    expect(screen.queryByLabelText("Taekwondo Poomsae performance")).not.toBeInTheDocument();
  });

  it("preserves all four artwork photos in the Arts collage", () => {
    const scroll = prepareScroll();
    render(<AwardCategories />);
    scroll(1);
    expect(within(screen.getByRole("complementary", { name: "Arts photo collage" })).getAllByRole("img")).toHaveLength(4);
  });
});
