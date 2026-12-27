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
    act(() => vi.advanceTimersByTime(2449));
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

  it("keeps the brief entrance free of constellation and zodiac tracing", () => {
    const ctx = prepare();
    let callback: FrameRequestCallback | undefined;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(next => { callback = next; return 1; });
    const start = performance.now();
    const view = render(<StarIntro onComplete={vi.fn()} />);
    act(() => callback?.(start + 1000));
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "swirl");
    expect(ctx.stroke).not.toHaveBeenCalled();
    expect(view.container.querySelector("svg")).toBeNull();
    act(() => callback?.(start + 2000));
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "reveal");
    view.unmount();
  });
});
