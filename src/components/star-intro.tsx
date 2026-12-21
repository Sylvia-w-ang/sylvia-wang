import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { sagittariusStars, sagittariusConnections, sagittariusPosition } from "@/data/sagittarius";

const FLIGHT_MS = 5600;
const FADE_MS = 650;

/** A tilted spiral in world space, projected through a moving perspective camera. */
export function StarIntro({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const signRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const layer = layerRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !layer || !ctx) {
      onComplete();
      return;
    }
    let width = 0,
      height = 0,
      frame = 0;
    const start = performance.now();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const stars = Array.from({ length: innerWidth < 640 ? 650 : 1100 }, (_, index) => {
      const radius = 0.08 + Math.pow(Math.random(), 0.65) * 3.5;
      return {
        radius,
        angle: ((index % 4) * Math.PI) / 2 + radius * 1.7 + (Math.random() - 0.5) * 0.55,
        height: (Math.random() - 0.5) * (0.16 + radius * 0.18),
        size: 0.4 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        color: index % 5,
      };
    });
    let colors: string[] = [];
    const palette = () => {
      const style = getComputedStyle(document.documentElement);
      colors = ["--foreground", "--lime", "--amber", "--neon", "--foreground"].map((token) =>
        style.getPropertyValue(token).trim(),
      );
    };
    const resize = () => {
      width = innerWidth;
      height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = (now: number) => {
      const elapsed = now - start;
      const time = elapsed / 1000;
      const gatherProgress = Math.min(1, Math.max(0, (elapsed - 1800) / 1400));
      const gather = gatherProgress * gatherProgress * (3 - 2 * gatherProgress);
      const trace = Math.min(1, Math.max(0, (elapsed - 3200) / 1500));
      const chartSize = Math.min(width * 0.88, height * 0.58, 680);
      const chartScale = chartSize / 480;
      const chartX = width / 2 - chartSize / 2;
      const chartY = height * 0.45 - chartSize / 2;
      // Read the rendered SVG transform, including its responsive size and Reveal offset.
      const chart = document.querySelector<SVGSVGElement>(".sagittarius-art > svg");
      const matrix = chart?.querySelector<SVGGElement>(".sagittarius-lines")?.getScreenCTM?.();
      if (chart && signRef.current) {
        const bounds = chart.getBoundingClientRect();
        Object.assign(signRef.current.style, {
          left: `${bounds.left}px`,
          top: `${bounds.top}px`,
          width: `${bounds.width}px`,
          height: `${bounds.height}px`,
        });
      }
      const target = (index: number) => {
        const star = sagittariusStars[index % sagittariusStars.length]!;
        const point = sagittariusPosition(star);
        return matrix
          ? {
              x: matrix.a * point.x + matrix.c * point.y + matrix.e,
              y: matrix.b * point.x + matrix.d * point.y + matrix.f,
            }
          : { x: chartX + point.x * chartScale, y: chartY + point.y * chartScale };
      };
      const entrance = Math.min(1, elapsed / 450);
      const focal = Math.min(width, height) * 0.7;
      ctx.clearRect(0, 0, width, height);
      const projected = stars
        .map((star, index) => {
          const angle = star.angle + time * (0.55 + 0.22 / (star.radius + 0.4));
          const radius = star.radius;
          const x = Math.cos(angle) * radius;
          const flatY = Math.sin(angle) * radius;
          const tilt = 0.85 + Math.sin(time * 0.5) * 0.17;
          const y = flatY * Math.cos(tilt) - star.height * Math.sin(tilt);
          const z = flatY * Math.sin(tilt) + star.height * Math.cos(tilt);
          const depth = Math.max(0.35, 5.8 - time * 0.22 + z);
          const scale = focal / depth;
          const destination = target(index);
          const orbitX = width / 2 + x * scale;
          const orbitY = height * 0.48 + y * scale;
          return {
            star,
            index,
            x: orbitX + (destination.x - orbitX) * gather,
            y: orbitY + (destination.y - orbitY) * gather,
            depth,
            scale,
          };
        })
        .sort((a, b) => b.depth - a.depth);
      for (const point of projected) {
        if (point.x < -30 || point.x > width + 30 || point.y < -30 || point.y > height + 30) continue;
        const { star, x, y, depth, scale } = point;
        const size = Math.min(4, (star.size * scale) / 100);
        const alpha =
          entrance *
          (0.45 + 0.55 * Math.pow(Math.sin(time * 1.8 + star.phase), 2)) *
          Math.min(1, 5 / depth) *
          (point.index < sagittariusStars.length ? 1 : 1 - gather * 0.96);
        ctx.fillStyle = colors[star.color] ?? "transparent";
        ctx.strokeStyle = ctx.fillStyle;
        ctx.globalAlpha = alpha * 0.1;
        ctx.beginPath();
        ctx.arc(x, y, size * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
      if (trace > 0) {
        ctx.strokeStyle = colors[1] ?? "transparent";
        ctx.lineWidth = 1.2;
        ctx.globalAlpha = 0.8;
        sagittariusConnections.forEach(([from, to], index) => {
          const progress = Math.min(1, Math.max(0, trace * sagittariusConnections.length - index));
          if (!progress) return;
          const a = target(sagittariusStars.findIndex((star) => star.id === from));
          const b = target(sagittariusStars.findIndex((star) => star.id === to));
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(a.x + (b.x - a.x) * progress, a.y + (b.y - a.y) * progress);
          ctx.stroke();
        });
      }
      layer.style.setProperty("--intro-sign-trace", String(1 - Math.min(1, Math.max(0, (elapsed - 4700) / 650))));
      ctx.globalAlpha = 1;
      layer.style.opacity = String(1 - Math.min(1, Math.max(0, (elapsed - FLIGHT_MS) / FADE_MS)));
      layer.dataset["phase"] =
        elapsed < 1800
          ? "swirl"
          : elapsed < 3200
            ? "align"
            : elapsed < 4700
              ? "trace"
              : elapsed < FLIGHT_MS
                ? "sign"
                : "reveal";
      frame = requestAnimationFrame(draw);
    };
    palette();
    resize();
    frame = requestAnimationFrame(draw);
    // A separate deadline guarantees entry even if animation frames are throttled.
    const deadline = window.setTimeout(onComplete, FLIGHT_MS + FADE_MS);
    const observer = new MutationObserver(palette);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      observer.disconnect();
      removeEventListener("resize", resize);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div ref={layerRef} className="star-intro" data-testid="star-intro" data-phase="swirl">
      <canvas ref={canvasRef} className="star-intro-canvas" aria-hidden="true" />
      <div className="star-intro-halo" aria-hidden="true" />
      <svg ref={signRef} className="star-intro-sign" viewBox="0 0 480 480" aria-hidden="true">
        <path
          d="M311 420 327 404 M315 404h12v12 M311 408l12 12"
          pathLength="1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="star-intro-caption" role="status">
        <span className="font-mono text-xs uppercase tracking-[0.35em] text-lime">Sylvia Wang</span>
        <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Welcome to my universe
        </span>
      </div>
      <Button type="button" variant="ghost" className="star-intro-skip font-mono text-xs" onClick={onComplete}>
        Skip intro
      </Button>
    </div>
  );
}
