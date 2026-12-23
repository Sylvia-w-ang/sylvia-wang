import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AwardCategories, achievementStops, layoutDome } from "@/components/award-categories";
import { awardCategories } from "@/data/awards";

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });
const totalWeight = achievementStops.reduce((sum, stop) => sum + stop.weight, 0);
const distance = 10000;
function prepareScroll() {
  let index = 0;
  vi.stubGlobal("innerHeight", 1000);
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { callback(0); return 0; });
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => {
    const before = achievementStops.slice(0, index).reduce((sum, stop) => sum + stop.weight, 0);
    return { top: 80 - ((before + 0.05) / totalWeight) * distance, height: distance + 920, left: 0, width: 1000 } as DOMRect;
  });
  return (next: number) => { index = next; act(() => { window.dispatchEvent(new Event("scroll")); }); };
}

describe("Pinned achievement scene", () => {
  it("shows every award of a category at once, one category at a time in the same scene", () => {
    const scroll = prepareScroll();
    render(<AwardCategories />);
    const scene = screen.getByTestId("achievement-scene");
    expect(achievementStops).toHaveLength(awardCategories.length);
    awardCategories.forEach((category, index) => {
      scroll(index);
      const awards = category.groups.flatMap((group) => group.awards);
      expect(screen.getByTestId("achievement-scene")).toBe(scene);
      expect(screen.getAllByRole("region")).toHaveLength(1);
      expect(screen.getByTestId("achievement-current")).toHaveTextContent(category.title);
      expect(screen.getAllByRole("listitem")).toHaveLength(awards.length);
      awards.forEach((award) => expect(screen.getByText(award.title)).toBeInTheDocument());
      category.groups.forEach((group) => { if (group.heading) expect(screen.getAllByText(group.heading)).toHaveLength(1); });
    });
  });
  it("never draws connectors or surface lines, and keeps the moon as the orbiting body", () => {
    prepareScroll();
    render(<AwardCategories />);
    const scene = screen.getByTestId("achievement-scene");
    expect(scene.querySelector("svg")).toBeNull();
    expect(scene.querySelector(".achievement-latitudes")).toBeNull();
    expect(screen.getByTestId("achievement-moon").parentElement).toHaveClass("achievement-moon-orbit");
  });
  it("uses page scrolling for direct category selection", () => {
    prepareScroll();
    const scrollTo = vi.spyOn(window, "scrollTo");
    render(<AwardCategories />);
    fireEvent.click(screen.getByRole("button", { name: "Go to STEM awards" }));
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "smooth", top: expect.any(Number) }));
  });
  it("moves the moon with scroll position, holds when unchanged, and reverses on scrolling back", () => {
    const scroll = prepareScroll();
    render(<AwardCategories />);
    const planet = screen.getByTestId("achievement-moon").parentElement!.parentElement!;
    const angle = () => planet.style.getPropertyValue("--moon-angle");
    const start = angle();
    scroll(1);
    const moved = angle();
    expect(parseFloat(moved)).toBeGreaterThan(parseFloat(start));
    act(() => { window.dispatchEvent(new Event("resize")); });
    expect(angle()).toBe(moved);
    scroll(1);
    expect(angle()).toBe(moved);
    scroll(0);
    expect(angle()).toBe(start);
  });
  it("retains category media and closes it when scrolling to another category", () => {
    const scroll = prepareScroll();
    render(<AwardCategories />);
    scroll(2);
    fireEvent.click(screen.getByRole("button", { name: "View Athletics media" }));
    expect(screen.getByLabelText("Taekwondo Poomsae performance")).toHaveAttribute("loop");
    expect(screen.getByAltText(/Basketball game/)).toBeInTheDocument();
    scroll(0);
    expect(screen.queryByLabelText("Taekwondo Poomsae performance")).not.toBeInTheDocument();
  });
  it("retains all four artworks", () => {
    const scroll = prepareScroll();
    render(<AwardCategories />);
    scroll(1);
    fireEvent.click(screen.getByRole("button", { name: "View Arts media" }));
    expect(screen.getAllByRole("img")).toHaveLength(4);
  });
});

describe("Dome layout", () => {
  const roomy = layoutDome({ heights: [24, 24, 24, 24, 24], textWidth: 400, half: 320, rx: 180, travel: 0 });
  it("forms a dome: the middle bulges outward and the ends curve back toward the planet", () => {
    expect(roomy[2]!.x).toBeGreaterThan(roomy[0]!.x);
    expect(roomy[2]!.x).toBeGreaterThan(roomy[4]!.x);
    expect(roomy[0]!.x).toBeCloseTo(roomy[4]!.x, 5);
    expect(roomy[0]!.y).toBeCloseTo(-roomy[4]!.y, 5);
  });
  it("keeps tilts gentle, symmetric and increasing from top to bottom", () => {
    const tilts = roomy.map((point) => point.tilt);
    expect(tilts[2]).toBeCloseTo(0, 5);
    expect(tilts[0]).toBeCloseTo(-tilts[4]!, 5);
    tilts.forEach((tilt, index) => {
      expect(Math.abs(tilt)).toBeLessThanOrEqual(14);
      if (index) expect(tilt).toBeGreaterThan(tilts[index - 1]!);
    });
    expect(Math.abs(tilts[0]!)).toBeGreaterThan(5);
  });
  it("shows a fitting list in full without sliding", () => {
    const moved = layoutDome({ heights: [24, 24, 24, 24, 24], textWidth: 400, half: 320, rx: 180, travel: 1 });
    expect(moved).toEqual(roomy);
    roomy.forEach((point) => expect(point.opacity).toBe(1));
  });
  it("slides an overlong list along the dome instead of paging it", () => {
    const heights = Array.from({ length: 30 }, () => 40);
    const start = layoutDome({ heights, textWidth: 220, half: 220, rx: 100, travel: 0 });
    const end = layoutDome({ heights, textWidth: 220, half: 220, rx: 100, travel: 1 });
    expect(start[0]!.opacity).toBe(1);
    expect(start.at(-1)!.opacity).toBe(0);
    expect(end[0]!.opacity).toBe(0);
    expect(end.at(-1)!.opacity).toBeCloseTo(1, 5);
    start.forEach((point) => expect(Math.abs(point.tilt)).toBeLessThanOrEqual(14));
  });
});
