import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StarIntro } from "@/components/star-intro";

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

describe("Star entrance", () => {
  function prepare() {
    vi.useFakeTimers();
    const ctx = {
      setTransform: vi.fn(), clearRect: vi.fn(), beginPath: vi.fn(),
      arc: vi.fn(), fill: vi.fn(), moveTo: vi.fn(), lineTo: vi.fn(), stroke: vi.fn(),
    } as unknown as CanvasRenderingContext2D;
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx);
    vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
    return ctx;
  }

  it("automatically completes even when animation frames do not run and restores scrolling", () => {
    prepare();
    const done = vi.fn();
    const view = render(<StarIntro onComplete={done} />);
    expect(document.body.style.overflow).toBe("hidden");
    act(() => vi.advanceTimersByTime(6249));
    expect(done).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(done).toHaveBeenCalledOnce();
    view.unmount();
    expect(document.body.style.overflow).toBe("");
  });

  it("offers immediate skipping and cancels the automatic completion on removal", () => {
    prepare();
    const done = vi.fn();
    const view = render(<StarIntro onComplete={done} />);
    fireEvent.click(screen.getByRole("button", { name: /^Skip intro$/ }));
    expect(done).toHaveBeenCalledOnce();
    view.unmount();
    act(() => vi.advanceTimersByTime(7000));
    expect(done).toHaveBeenCalledOnce();
  });

  it("aligns the stars before tracing the constellation and then the sign", () => {
    const ctx = prepare();
    let callback: FrameRequestCallback | undefined;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(next => { callback = next; return 1; });
    const start = performance.now();
    const view = render(<StarIntro onComplete={vi.fn()} />);
    const advance = (elapsed: number) => {
      if (!callback) throw new Error("Missing animation frame");
      act(() => callback?.(start + elapsed));
    };
    advance(2000);
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "align");
    expect(ctx.stroke).not.toHaveBeenCalled();
    advance(4000);
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "trace");
    expect(ctx.stroke).toHaveBeenCalled();
    advance(5100);
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "sign");
    expect(Number(screen.getByTestId("star-intro").style.getPropertyValue("--intro-sign-trace"))).toBeLessThan(1);
    view.unmount();
  });
});