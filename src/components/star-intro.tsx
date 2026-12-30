import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const SIGN_MS = 3200;
const HOLD_MS = 450;
const FADE_MS = 750;

// Pen-order centerlines traced from Sylvia's supplied signature, not a font substitute.
const strokes = [
  { start: 120, duration: 850, d: "M324 180 C342 149 370 103 358 103 C344 95 296 148 280 175 C255 218 331 190 413 213 C466 227 485 248 426 282 C366 315 222 369 214 362 C192 347 283 282 371 253 C472 218 641 196 795 182" },
  { start: 1140, duration: 680, d: "M477 114 C476 146 475 191 490 205 C512 225 525 180 536 159 C550 143 550 181 579 178 C596 171 603 126 601 88 C600 58 584 38 565 21" },
  { start: 1860, duration: 330, d: "M648 134 C622 127 611 132 609 150 C604 170 613 179 627 178 C642 176 647 157 648 142 C651 168 659 186 673 194" },
  { start: 2220, duration: 280, d: "M684 160 C682 139 682 112 692 104 C706 91 706 131 706 155 L706 204" },
  { start: 2540, duration: 450, d: "M759 121 C735 107 735 125 740 136 C746 146 768 141 764 169 C755 217 685 253 634 272 C597 286 587 277 627 247 C707 187 849 123 950 70" },
  { start: 3030, duration: 100, d: "M469 196 L470 196" },
] as const;

/** A real pen-order signature, followed by a quiet dissolve into the portfolio. */
export function StarIntro({ onComplete }: { onComplete: () => void }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const signature = signatureRef.current;
    if (!layer || !signature) return;
    const paths = signature.querySelectorAll<SVGPathElement>(".signature-ink");
    const start = performance.now();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let frame = 0;
    const draw = (now: number) => {
      const elapsed = now - start;
      paths.forEach((path, index) => {
        const stroke = strokes[index];
        if (!stroke) return;
        const progress = Math.min(1, Math.max(0, (elapsed - stroke.start) / stroke.duration));
        // Gentle acceleration/deceleration at each pen lift, with no abrupt reveal.
        const eased = progress * progress * (3 - 2 * progress);
        path.style.strokeDashoffset = String(1 - eased);
        path.style.opacity = progress > 0 ? "1" : "0";
      });
      const fade = Math.min(1, Math.max(0, (elapsed - SIGN_MS - HOLD_MS) / FADE_MS));
      layer.style.opacity = String(1 - fade * fade * (3 - 2 * fade));
      layer.dataset["phase"] = elapsed < SIGN_MS ? "signing" : elapsed < SIGN_MS + HOLD_MS ? "hold" : "reveal";
      if (fade < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    // The deadline also releases visitors when a background tab throttles frames.
    const deadline = window.setTimeout(onComplete, SIGN_MS + HOLD_MS + FADE_MS);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div ref={layerRef} className="star-intro" data-testid="star-intro" data-phase="signing">
      <svg ref={signatureRef} viewBox="180 0 800 395" className="intro-signature" role="img" aria-label="Sylvia Wang’s handwritten signature">
        <g className="signature-guide" aria-hidden="true">
          {strokes.map((stroke, index) => <path key={index} d={stroke.d} />)}
        </g>
        {strokes.map((stroke, index) => (
          <path key={index} className="signature-ink" d={stroke.d} pathLength={1} strokeDasharray={1} strokeDashoffset={1} opacity={0} />
        ))}
      </svg>
      <span className="sr-only" role="status">Signing Sylvia Wang’s signature</span>
      <Button type="button" variant="ghost" className="star-intro-skip font-mono text-xs" onClick={onComplete}>
        Skip intro
      </Button>
    </div>
  );
}