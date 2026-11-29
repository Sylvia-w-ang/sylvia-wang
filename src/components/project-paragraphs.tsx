import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Project } from "@/data/projects";

type ProjectSection = NonNullable<Project["details"]>[number];

export function ProjectParagraphs({ sections }: { sections: ProjectSection[] }) {
  const [index, setIndex] = useState(0);
  if (sections.length === 0) return null;

  return (
    <section aria-label="Project details" className="min-w-0 border-b border-border pb-8">
      <div className="grid" aria-live="polite" aria-atomic="true">
        {sections.map((section, position) => (
          <div key={section.heading} aria-hidden={position !== index} className={`col-start-1 row-start-1 min-w-0 transition-opacity duration-300 motion-reduce:transition-none ${position === index ? "visible opacity-100" : "invisible opacity-0"}`}>
            <h2 className="break-words text-xl font-semibold md:text-2xl">{section.heading}</h2>
            <p className="mt-4 max-w-prose text-base leading-8 text-muted-foreground">{section.body}</p>
            {section.points && <ul className="mt-4 max-w-prose list-disc space-y-3 pl-5 text-base leading-8 text-muted-foreground marker:text-neon">
              {section.points.map((point) => <li key={point} className="pl-2">{point}</li>)}
            </ul>}
          </div>
        ))}
      </div>
      {sections.length > 1 && <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
        <span className="font-mono text-xs text-muted-foreground">{index + 1} / {sections.length}</span>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" aria-label="Previous paragraph" title="Previous paragraph" disabled={index === 0} onClick={() => setIndex((current) => Math.max(0, current - 1))}><DirectionalArrow direction="left" /></Button>
          <Button variant="outline" size="icon" aria-label="Next paragraph" title="Next paragraph" disabled={index === sections.length - 1} onClick={() => setIndex((current) => Math.min(sections.length - 1, current + 1))}><DirectionalArrow /></Button>
        </div>
      </div>}
    </section>
  );
}