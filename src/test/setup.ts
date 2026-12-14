import "@testing-library/jest-dom/vitest";

// jsdom has no layout observer; browser checks cover real row resizing.
Object.defineProperty(window, "ResizeObserver", {
  writable: true,
  value: class { observe() {} unobserve() {} disconnect() {} },
});

Object.defineProperty(window, "scrollTo", {
  writable: true,
  value: () => {},
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
});
