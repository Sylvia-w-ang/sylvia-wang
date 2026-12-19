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
    act(() => vi.advanceTimersByTime(3849));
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
    act(() => vi.advanceTimersByTime(4000));
    expect(done).toHaveBeenCalledOnce();
  });
});