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

  it("fades stars completely out and brings them back without pointer input", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    const alphas: number[] = [];
    let frame: FrameRequestCallback | undefined;
    const context = {
      globalAlpha: 1,
      clearRect: vi.fn(), setTransform: vi.fn(), beginPath: vi.fn(), arc: vi.fn(),
      fill: vi.fn(() => alphas.push(context.globalAlpha)),
      moveTo: vi.fn(), lineTo: vi.fn(), stroke: vi.fn(),
    } as unknown as CanvasRenderingContext2D;
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
      frame = callback;
      return 1;
    });
    const view = render(<Particles />);
    expect(alphas.some((alpha) => alpha > 0)).toBe(true);

    let now = performance.now();
    const advance = (frames: number) => {
      for (let index = 0; index < frames; index += 1) {
        const callback = frame;
        frame = undefined;
        if (!callback) throw new Error("The star animation stopped scheduling frames");
        now += 50;
        callback(now);
      }
    };

    advance(120);
    const dormantFillCount = alphas.length;
    advance(5);
    expect(alphas.length).toBe(dormantFillCount);

    advance(120);
    expect(alphas.length).toBeGreaterThan(dormantFillCount);
    view.unmount();
  });
});