import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AwardCategories, achievementPasses } from "@/components/award-categories";
import { awardCategories } from "@/data/awards";

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });
function prepareScroll() {
 let index = 0;
 vi.stubGlobal("innerHeight", 1000);
 vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { callback(0); return 0; });
 vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => ({ top: 80 - (index + 0.1) * 1000, height: achievementPasses.length * 1000 + 920, left: 0, width: 1000 } as DOMRect));
 return (next: number) => { index = next; act(() => window.dispatchEvent(new Event("scroll"))); };
}
describe("Pinned achievement scene", () => {
 it("replaces passes in the same scene and preserves every award across the journey", () => {
  const scroll = prepareScroll(); render(<AwardCategories />);
  const scene = screen.getByTestId("achievement-scene");
  achievementPasses.forEach((pass, index) => {
   scroll(index);
   const category = awardCategories[pass.categoryIndex]!;
   expect(screen.getByTestId("achievement-scene")).toBe(scene);
   expect(screen.getAllByRole("region")).toHaveLength(1);
   expect(screen.getByTestId("achievement-current")).toHaveTextContent(category.title);
   expect(screen.getAllByRole("listitem")).toHaveLength(pass.awards.length);
   pass.awards.forEach(award => expect(screen.getByText(award.title)).toBeVisible());
  });
  scroll(0);
  expect(screen.queryByText(achievementPasses.at(-1)!.awards[0]!.title)).not.toBeInTheDocument();
 });
 it("gives awards radial angles and never draws connectors", () => {
  prepareScroll(); render(<AwardCategories />);
  const awards = screen.getAllByRole("listitem");
  expect(awards[0]!.style.getPropertyValue("--award-angle")).toBe("-28deg");
  expect(awards[1]!.style.getPropertyValue("--award-angle")).toBe("0deg");
  expect(awards[2]!.style.getPropertyValue("--award-angle")).toBe("28deg");
  expect(screen.getByTestId("achievement-scene").querySelector("svg")).toBeNull();
 });
 it("uses page scrolling for direct category selection", () => {
  prepareScroll(); const scrollTo = vi.spyOn(window, "scrollTo");
  render(<AwardCategories />);
  fireEvent.click(screen.getByRole("button", { name: "Go to STEM awards" }));
  expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: "smooth", top: expect.any(Number) }));
 });
 it("retains category media and closes it when scrolling to another pass", () => {
  const scroll = prepareScroll(); render(<AwardCategories />);
  scroll(achievementPasses.findIndex(pass => pass.categoryIndex === 2));
  fireEvent.click(screen.getByRole("button", { name: "View Athletics media" }));
  expect(screen.getByLabelText("Taekwondo Poomsae performance")).toHaveAttribute("loop");
  expect(screen.getByAltText(/Basketball game/)).toBeInTheDocument();
  scroll(0);
  expect(screen.queryByLabelText("Taekwondo Poomsae performance")).not.toBeInTheDocument();
 });
 it("retains all four artworks", () => {
  const scroll = prepareScroll(); render(<AwardCategories />);
  scroll(achievementPasses.findIndex(pass => pass.categoryIndex === 1));
  fireEvent.click(screen.getByRole("button", { name: "View Arts media" }));
  expect(screen.getAllByRole("img")).toHaveLength(4);
 });
});
