import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "@/components/site";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

describe("restrained content entrances", () => {
  it.each(["lift", "photo", "ink"] as const)("replays %s on re-entry without hiding already-read content", (motion) => {
    let notify: IntersectionObserverCallback = () => {};
    let observer: IntersectionObserver;
    vi.stubGlobal("innerHeight", 1000);
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: IntersectionObserverCallback) { notify = callback; observer = this as unknown as IntersectionObserver; }
      observe() {}
      disconnect() {}
    });
    render(<Reveal motion={motion}><button>Read section</button></Reveal>);
    const el = screen.getByRole("button").parentElement!;
    const enter = (isIntersecting: boolean, top: number) => act(() => notify([
      { isIntersecting, boundingClientRect: { top } } as IntersectionObserverEntry,
    ], observer));
    expect(el.classList.contains("in")).toBe(false);
    enter(true, 800);
    expect(el.classList.contains("in")).toBe(true);
    enter(false, -1200);
    expect(el.classList.contains("in")).toBe(true);
    enter(false, 945);
    expect(el.classList.contains("in")).toBe(false);
    act(() => screen.getByRole("button").focus());
    expect(el.classList.contains("in")).toBe(true);
    enter(false, 1200);
    expect(el.classList.contains("in")).toBe(true);
    act(() => screen.getByRole("button").blur());
    enter(false, 1200);
    enter(true, 850);
    expect(el.classList.contains("in")).toBe(true);
  });
});

describe("scroll-driven Skills and Experience reveals", () => {
  it.each(["fade", "rise"] as const)("updates %s on scrolling and resets for another pass", (motion) => {
    let top = 900;
    vi.stubGlobal("innerHeight", 1000);
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { callback(0); return 0; });
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => ({ top } as DOMRect));
    render(<div><Reveal motion={motion}><button>Read milestone</button></Reveal></div>);
    const el = screen.getByRole("button").parentElement!;
    expect(el.style.getPropertyValue("--reveal-progress")).toBe("0");
    top = 740;
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(el.style.getPropertyValue("--reveal-progress")).toBe("0.5");
    expect(el.style.getPropertyValue("--reveal-offset")).toBe("32px");
    top = 580;
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(el.style.getPropertyValue("--reveal-progress")).toBe("1");
    top = 1100;
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(el.style.getPropertyValue("--reveal-progress")).toBe("0");
    act(() => screen.getByRole("button").focus());
    expect(el.style.getPropertyValue("--reveal-progress")).toBe("1");
    vi.restoreAllMocks();
  });
  it("still rises when a device asks for reduced motion", () => {
    let top = 740;
    vi.stubGlobal("innerHeight", 1000);
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => { callback(0); return 0; });
    vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(() => ({ top } as DOMRect));
    render(<div><Reveal motion="rise"><button>Read milestone</button></Reveal></div>);
    const el = screen.getByRole("button").parentElement!;
    expect(el.style.getPropertyValue("--reveal-progress")).toBe("0.5");
    expect(el.style.getPropertyValue("--reveal-offset")).toBe("32px");
    top = 580;
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(el.style.getPropertyValue("--reveal-progress")).toBe("1");
    expect(el.style.getPropertyValue("--reveal-offset")).toBe("0px");
    vi.restoreAllMocks();
  });
});