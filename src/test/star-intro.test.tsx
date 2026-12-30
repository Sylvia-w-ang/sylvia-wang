import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { StarIntro } from "@/components/star-intro";

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });

describe("Signature entrance", () => {
  function prepare() {
    vi.useFakeTimers();
    vi.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
  }

  it("automatically completes even when animation frames do not run and restores scrolling", () => {
    prepare();
    const done = vi.fn();
    const view = render(<StarIntro onComplete={done} />);
    expect(document.body.style.overflow).toBe("hidden");
    act(() => vi.advanceTimersByTime(4399));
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

  it("draws the supplied signature in pen order, holds it, and fades into the site", () => {
    prepare();
    let callback: FrameRequestCallback | undefined;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation(next => { callback = next; return 1; });
    const start = performance.now();
    const view = render(<StarIntro onComplete={vi.fn()} />);
    const signature = screen.getByRole("img", { name: "Sylvia Wang’s handwritten signature" });
    const paths = signature.querySelectorAll<SVGPathElement>(".signature-ink");
    act(() => callback?.(start + 600));
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "signing");
    expect(Number(paths[0]?.style.strokeDashoffset)).toBeGreaterThan(0);
    expect(Number(paths[0]?.style.strokeDashoffset)).toBeLessThan(1);
    expect(paths[1]?.style.opacity).toBe("0");
    act(() => callback?.(start + 3000));
    expect(paths[4]?.style.strokeDashoffset).toBe("0");
    expect(paths[5]?.style.opacity).toBe("0");
    act(() => callback?.(start + 3080));
    expect(Number(paths[5]?.style.strokeDashoffset)).toBeGreaterThan(0);
    expect(Number(paths[5]?.style.strokeDashoffset)).toBeLessThan(1);
    expect(signature.querySelectorAll(".signature-guide path")).toHaveLength(paths.length);
    act(() => callback?.(start + 3400));
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "hold");
    paths.forEach(path => expect(path.style.strokeDashoffset).toBe("0"));
    expect(screen.getByTestId("star-intro").style.opacity).toBe("1");
    act(() => callback?.(start + 3800));
    expect(screen.getByTestId("star-intro")).toHaveAttribute("data-phase", "reveal");
    expect(Number(screen.getByTestId("star-intro").style.opacity)).toBeGreaterThan(0);
    expect(Number(screen.getByTestId("star-intro").style.opacity)).toBeLessThan(1);
    expect(view.container.querySelector("canvas")).toBeNull();
    view.unmount();
  });
});
