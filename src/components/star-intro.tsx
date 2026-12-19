import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const FLIGHT_MS = 3200;
const FADE_MS = 650;

/** A tilted spiral in world space, projected through a moving perspective camera. */
export function StarIntro({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const layer = layerRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !layer || !ctx) {
      onComplete();
      return;
    }
    let width = 0, height = 0, frame = 0;
    const start = performance.now();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const stars = Array.from({ length: innerWidth < 640 ? 650 : 1100 }, (_, index) => {
      const radius = 0.08 + Math.pow(Math.random(), 0.65) * 3.5;
      return {
        radius,
        angle: (index % 4) * Math.PI / 2 + radius * 1.7 + (Math.random() - 0.5) * 0.55,
        height: (Math.random() - 0.5) * (0.16 + radius * 0.18),
        size: 0.4 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        color: index % 5,
      };
    });
    let colors: string[] = [];
    const palette = () => {
      const style = getComputedStyle(document.documentElement);
      colors = ["--foreground", "--lime", "--amber", "--neon", "--foreground"].map(token => style.getPropertyValue(token).trim());
    };
    const resize = () => {
      width = innerWidth; height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = (now: number) => {
      const elapsed = now - start;
      const time = elapsed / 1000;
      const burst = Math.pow(Math.max(0, (elapsed - 2100) / 1100), 2);
      const entrance = Math.min(1, elapsed / 450);
      const focal = Math.min(width, height) * 0.7;
      ctx.clearRect(0, 0, width, height);
      const projected = stars.map(star => {
        const angle = star.angle + time * (0.55 + 0.22 / (star.radius + 0.4));
        const radius = star.radius * (1 + burst * 2.5);
        const x = Math.cos(angle) * radius;
        const flatY = Math.sin(angle) * radius;
        const tilt = 0.85 + Math.sin(time * 0.5) * 0.17;
        const y = flatY * Math.cos(tilt) - star.height * Math.sin(tilt);
        const z = flatY * Math.sin(tilt) + star.height * Math.cos(tilt);
        const depth = Math.max(0.35, 5.8 - time * 0.22 + z);
        const scale = focal / depth;
        return { star, x: width / 2 + x * scale, y: height * 0.48 + y * scale, depth, scale };
      }).sort((a, b) => b.depth - a.depth);
      for (const point of projected) {
        if (point.x < -30 || point.x > width + 30 || point.y < -30 || point.y > height + 30) continue;
        const { star, x, y, depth, scale } = point;
        const size = Math.min(4, star.size * scale / 100);
        const alpha = entrance * (0.45 + 0.55 * Math.pow(Math.sin(time * 1.8 + star.phase), 2)) * Math.min(1, 5 / depth);
        ctx.fillStyle = colors[star.color] ?? "transparent";
        ctx.strokeStyle = ctx.fillStyle;
        ctx.globalAlpha = alpha * 0.1;
        ctx.beginPath(); ctx.arc(x, y, size * 4, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.beginPath(); ctx.arc(x, y, size, 0, Math.PI * 2); ctx.fill();
        if (burst > 0) {
          ctx.globalAlpha = alpha * 0.5;
          ctx.lineWidth = Math.max(0.5, size * 0.6);
          ctx.beginPath(); ctx.moveTo(x, y);
          ctx.lineTo(x + (x - width / 2) * burst * 0.1, y + (y - height * 0.48) * burst * 0.1);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      layer.style.opacity = String(1 - Math.min(1, Math.max(0, (elapsed - FLIGHT_MS) / FADE_MS)));
      layer.dataset["phase"] = elapsed < 2100 ? "swirl" : elapsed < FLIGHT_MS ? "flight" : "reveal";
      frame = requestAnimationFrame(draw);
    };
    palette(); resize(); frame = requestAnimationFrame(draw);
    // A separate deadline guarantees entry even if animation frames are throttled.
    const deadline = window.setTimeout(onComplete, FLIGHT_MS + FADE_MS);
    const observer = new MutationObserver(palette);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame); clearTimeout(deadline);
      observer.disconnect(); removeEventListener("resize", resize);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div ref={layerRef} className="star-intro" data-testid="star-intro" data-phase="swirl">
      <canvas ref={canvasRef} className="star-intro-canvas" aria-hidden="true" />
      <div className="star-intro-halo" aria-hidden="true" />
      <div className="star-intro-caption" role="status">
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-lime">Sylvia Wang</span>
        <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Entering my universe</span>
      </div>
      <Button type="button" variant="ghost" className="star-intro-skip font-mono text-xs" onClick={onComplete}>Skip intro</Button>
    </div>
  );
}