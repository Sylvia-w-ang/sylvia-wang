import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TactileAtmosphere } from "@/components/tactile-atmosphere";

afterEach(() => vi.restoreAllMocks());

describe("Tactile pointer treatment", () => {
  it("clears depth on scroll and ignores touch input", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
    let callback: FrameRequestCallback | undefined;
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((next) => { callback = next; return 1; });
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation(() => { callback = undefined; });
    const view = render(<><TactileAtmosphere /><div data-tactile data-testid="surface" /></>);
    const surface = view.getByTestId("surface");
    vi.spyOn(surface, "getBoundingClientRect").mockReturnValue({ left: 0, top: 0, width: 200, height: 200 } as DOMRect);
    const move = (pointerType: string) => {
      const event = new MouseEvent("pointermove", { bubbles: true, clientX: 180, clientY: 40 });
      Object.defineProperty(event, "pointerType", { value: pointerType });
      surface.dispatchEvent(event);
      callback?.(0);
    };
    move("mouse");
    expect(surface).toHaveAttribute("data-tactile-active", "true");
    expect(surface.style.getPropertyValue("--tactile-ry")).not.toBe("");
    window.dispatchEvent(new Event("scroll"));
    expect(surface).not.toHaveAttribute("data-tactile-active");
    expect(surface.style.getPropertyValue("--tactile-ry")).toBe("");
    expect(view.getByTestId("tactile-spotlight")).not.toHaveAttribute("data-active");
    move("touch");
    expect(surface).not.toHaveAttribute("data-tactile-active");
    view.unmount();
  });
});