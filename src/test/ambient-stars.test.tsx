import { fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Particles } from "@/components/site";

afterEach(() => vi.restoreAllMocks());

describe("Interactive background stars", () => {
  it("keeps animating on its own when a device asks for reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      media: "(prefers-reduced-motion: reduce)",
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    });
    const clearRect = vi.fn();
    const context = {
      clearRect, setTransform: vi.fn(), beginPath: vi.fn(), arc: vi.fn(),
      fill: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), stroke: vi.fn(),
    } as unknown as CanvasRenderingContext2D;
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
    const schedule = vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    const view = render(<Particles />);
    const initial = clearRect.mock.calls.length;
    expect(initial).toBeGreaterThan(0);
    expect(schedule).toHaveBeenCalled();
    view.unmount();
    fireEvent.scroll(window);
    expect(clearRect.mock.calls.length).toBe(initial);
  });
});