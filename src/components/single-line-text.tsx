import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fit the complete line to its container rather than clipping or wrapping it. */
export function SingleLineText({ text, children }: { text: string; children?: ReactNode }) {
  const container = useRef<HTMLSpanElement>(null);
  const measurement = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState<number>();

  useEffect(() => {
    const element = container.current;
    const probe = measurement.current;
    if (!element || !probe) return;
    const fit = () => {
      const baseSize = Number.parseFloat(getComputedStyle(probe).fontSize);
      const available = element.clientWidth;
      const required = probe.getBoundingClientRect().width;
      if (available > 0 && required > 0) {
        setFontSize(baseSize * Math.min(1, available / required));
      }
    };
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    observer.observe(probe);
    fit();
    let active = true;
    void document.fonts.ready.then(() => { if (active) fit(); });
    return () => { active = false; observer.disconnect(); };
  }, [text]);

  return (
    <span ref={container} className="relative block min-w-0 whitespace-nowrap">
      <span ref={measurement} aria-hidden="true" className="invisible absolute left-0 top-0 w-max whitespace-nowrap">{text}</span>
      <span style={fontSize === undefined ? undefined : { fontSize }}>{children ?? text}</span>
    </span>
  );
}