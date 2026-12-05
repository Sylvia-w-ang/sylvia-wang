import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * On wide screens the complete line is fitted to its container. On narrow
 * screens the text keeps its normal size and wraps instead of shrinking.
 */
export function SingleLineText({
  text,
  children,
  fitAbove = 768,
}: {
  text: string;
  children?: ReactNode;
  fitAbove?: number;
}) {
  const container = useRef<HTMLSpanElement>(null);
  const measurement = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState<number>();
  const [fits, setFits] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${fitAbove}px)`);
    const update = () => setFits(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, [fitAbove]);

  useEffect(() => {
    const element = container.current;
    const probe = measurement.current;
    if (!element || !probe) return;
    if (!fits) {
      setFontSize(undefined);
      return;
    }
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
  }, [text, fits]);

  return (
    <span ref={container} className={`relative block min-w-0 ${fits ? "whitespace-nowrap" : "whitespace-normal"}`}>
      <span ref={measurement} aria-hidden="true" className="invisible absolute left-0 top-0 w-max whitespace-nowrap">{text}</span>
      <span style={fontSize === undefined ? undefined : { fontSize }}>{children ?? text}</span>
    </span>
  );
}
