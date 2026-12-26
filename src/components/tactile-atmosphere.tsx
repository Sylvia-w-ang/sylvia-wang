import { useEffect, useRef } from "react";

/** One delegated pointer controller; the orbit and gallery retain their own motion. */
export function TactileAtmosphere() {
  const glow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const light = glow.current;
    if (!light) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let current: HTMLElement | null = null;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let initialized = false;
    const resetSurface = () => {
      if (!current) return;
      current.removeAttribute("data-tactile-active");
      for (const property of ["--tactile-rx", "--tactile-ry", "--tactile-x", "--tactile-y", "--tactile-light-x", "--tactile-light-y"]) current.style.removeProperty(property);
      current = null;
    };
    const stop = () => {
      resetSurface();
      light.removeAttribute("data-active");
      cancelAnimationFrame(frame);
      frame = 0;
      initialized = false;
    };
    const draw = () => {
      frame = 0;
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (current && current.isConnected) {
        const rect = current.getBoundingClientRect();
        if (rect.width && rect.height) {
          const px = Math.max(0, Math.min(1, (targetX - rect.left) / rect.width));
          const py = Math.max(0, Math.min(1, (targetY - rect.top) / rect.height));
          const dx = (px - 0.5) * 2, dy = (py - 0.5) * 2;
          current.style.setProperty("--tactile-rx", `${-dy * 3}deg`);
          current.style.setProperty("--tactile-ry", `${dx * 3}deg`);
          current.style.setProperty("--tactile-x", `${dx * 2}px`);
          current.style.setProperty("--tactile-y", `${dy * 2}px`);
          current.style.setProperty("--tactile-light-x", `${px * 100}%`);
          current.style.setProperty("--tactile-light-y", `${py * 100}%`);
          current.dataset["tactileActive"] = "true";
        }
      }
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.2) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !finePointer.matches || event.buttons || document.hidden) { stop(); return; }
      // Do not illuminate the page behind the opening scene or a modal.
      if ((event.target as Element | null)?.closest(".star-intro, [role='dialog']")) { stop(); return; }
      targetX = event.clientX; targetY = event.clientY;
      if (!initialized) { x = targetX; y = targetY; initialized = true; }
      const next = (event.target as Element | null)?.closest<HTMLElement>("[data-tactile]") ?? null;
      if (next !== current) { resetSurface(); current = next; }
      light.dataset["active"] = "true";
      if (!frame) frame = requestAnimationFrame(draw);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", stop, { passive: true });
    window.addEventListener("scroll", stop, { passive: true });
    window.addEventListener("blur", stop);
    document.addEventListener("pointerleave", stop);
    document.addEventListener("visibilitychange", stop);
    finePointer.addEventListener("change", stop);
    return () => {
      stop();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("scroll", stop);
      window.removeEventListener("blur", stop);
      document.removeEventListener("pointerleave", stop);
      document.removeEventListener("visibilitychange", stop);
      finePointer.removeEventListener("change", stop);
    };
  }, []);
  return <div ref={glow} aria-hidden="true" data-testid="tactile-spotlight" className="tactile-spotlight"><span /></div>;
}