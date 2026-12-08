import { skillJourney } from "@/data/skills";
import { Reveal } from "@/components/site";
import { useEffect, useRef, useState } from "react";

export function SkillCategories() {
  const journeyRef = useRef<HTMLOListElement>(null);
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
      rows.forEach((row, index) => {
        y += row.getBoundingClientRect().height;
        if (index === 0) {
          path = `M ${left + radius} ${y} H ${right - radius}`;
        } else if (index % 2 === 1) {
          path += ` Q ${right} ${y - row.getBoundingClientRect().height} ${right} ${y - row.getBoundingClientRect().height + radius} V ${y - radius} Q ${right} ${y} ${right - radius} ${y} H ${left + radius}`;
        } else {
          path += ` Q ${left} ${y - row.getBoundingClientRect().height} ${left} ${y - row.getBoundingClientRect().height + radius} V ${y - radius} Q ${left} ${y} ${left + radius} ${y} H ${right - radius}`;
        }
      });
      setGeometry({ width, height: y, path });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(journey);
    Array.from(journey.children).forEach((child) => observer.observe(child));
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <ol ref={journeyRef} aria-label="Skills learning journey" className="skills-journey">
      {geometry.width > 0 && (
        <svg aria-hidden="true" className="skills-journey-road" width={geometry.width} height={geometry.height} viewBox={`0 0 ${geometry.width} ${geometry.height}`}>
          <path d={geometry.path} fill="none" />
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