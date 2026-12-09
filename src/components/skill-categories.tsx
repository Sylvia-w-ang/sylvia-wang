import { skillJourney } from "@/data/skills";
import { Reveal, SCROLL_STAR_PATH } from "@/components/site";
import { useEffect, useRef, useState } from "react";

// A quadratic corner whose control point sits on the square corner is ~1.6232 radii long.
const CORNER_LENGTH = 1.6232;
// The road is drawn up to this fraction of the viewport height, so it tracks what is being read.
const READER_LINE = 0.6;

export function SkillCategories() {
  const journeyRef = useRef<HTMLOListElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<SVGGElement>(null);
  const gradientRef = useRef<SVGLinearGradientElement>(null);
  const rowLengthsRef = useRef<number[]>([]);
  const [geometry, setGeometry] = useState({ width: 0, height: 0, path: "" });

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey) return;
    const measure = () => {
      const width = journey.clientWidth;
      const rows = Array.from(journey.children).filter((child) => child.tagName === "LI");
      let y = 0;
      let path = "";
      const left = 2;
      const right = width - 2;
      const radius = width < 640 ? 18 : 32;
      const straight = Math.max(right - left - radius * 2, 0);
      const lengths: number[] = [];
      rows.forEach((row, index) => {
        const height = row.getBoundingClientRect().height;
        const top = y;
        y += height;
        if (index === 0) {
          path = `M ${left + radius} ${y} H ${right - radius}`;
          lengths.push(straight);
          return;
        }
        const side = index % 2 === 1 ? right : left;
        const inner = index % 2 === 1 ? right - radius : left + radius;
        const end = index % 2 === 1 ? left + radius : right - radius;
        path += ` Q ${side} ${top} ${side} ${top + radius} V ${y - radius} Q ${side} ${y} ${inner} ${y} H ${end}`;
        lengths.push(radius * CORNER_LENGTH * 2 + Math.max(height - radius * 2, 0) + straight);
      });
      rowLengthsRef.current = lengths;
      setGeometry({ width, height: y, path });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(journey);
    Array.from(journey.children).forEach((child) => observer.observe(child));
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const journey = journeyRef.current;
    if (!journey || geometry.width === 0) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const reader = window.innerHeight * READER_LINE;
      const lengths = rowLengthsRef.current;
      const rows = Array.from(journey.children).filter((child) => child.tagName === "LI");
      let drawn = 0;
      let total = 0;
      rows.forEach((row, index) => {
        const { top, height } = row.getBoundingClientRect();
        const travelled = height > 0 ? Math.min(Math.max((reader - top) / height, 0), 1) : 0;
        const length = lengths[index] ?? 0;
        drawn += travelled * length;
        total += length;
        row.toggleAttribute("data-reached", travelled > 0.2);
      });
      const progress = total > 0 ? drawn / total : 0;
      const road = progressRef.current;
      const marker = markerRef.current;
      if (!road) return;
      road.style.strokeDashoffset = String(1 - progress);
      if (marker && typeof road.getTotalLength === "function") {
        const point = road.getPointAtLength(progress * road.getTotalLength());
        // Like the header: the drawn line fades in from its start to full colour at the star, which turns slowly.
        gradientRef.current?.setAttribute("y2", String(Math.max(point.y, 1)));
        marker.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${progress * 720}) scale(${16 / 24}) translate(-12 -12)`);
        marker.style.opacity = progress > 0 && progress < 1 ? "1" : "0";
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // Content above can change height without a scroll (images loading, rows expanding).
    const pageObserver = new ResizeObserver(schedule);
    pageObserver.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      pageObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [geometry]);

  return (
    <ol ref={journeyRef} aria-label="Skills learning journey" className="skills-journey">
      {geometry.width > 0 && (
        <svg aria-hidden="true" className="skills-journey-road" width={geometry.width} height={geometry.height} viewBox={`0 0 ${geometry.width} ${geometry.height}`}>
          <defs>
            <linearGradient ref={gradientRef} id="skills-journey-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={geometry.height}>
              <stop offset="0" className="skills-journey-stop-start" />
              <stop offset="0.5" className="skills-journey-stop-middle" />
              <stop offset="1" className="skills-journey-stop-end" />
            </linearGradient>
          </defs>
          <path className="skills-journey-road-base" d={geometry.path} fill="none" />
          <path ref={progressRef} className="skills-journey-road-progress" d={geometry.path} fill="none" pathLength={1} stroke="url(#skills-journey-gradient)" />
          <g ref={markerRef} className="skills-journey-marker">
            <path d={SCROLL_STAR_PATH} />
          </g>
        </svg>
      )}
      {skillJourney.map((entry, index) => (
        <li key={entry.date} className="skills-journey-step">
          <Reveal className={`skills-journey-content ${index % 2 === 1 ? "skills-journey-content-right" : ""}`}>
            <div className="skills-journey-meta">
              <p className="skills-journey-date">{entry.date}</p>
              <p className="skills-journey-age">Age {entry.age}</p>
            </div>
            <h3 className="skills-journey-title">{entry.tools.join(", ")}</h3>
            <p className="skills-journey-description">{entry.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
