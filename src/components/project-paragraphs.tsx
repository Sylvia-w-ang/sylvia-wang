import type { Project } from "@/data/projects";
import { Reveal } from "@/components/site";

type ProjectSection = NonNullable<Project["details"]>[number];

export function ProjectParagraphs({ sections }: { sections: ProjectSection[] }) {
  if (sections.length === 0) return null;

  return (
    <section aria-label="Project details" className="min-w-0 border-b border-border pb-8">
      <div className="space-y-12 md:space-y-16">
        {sections.map((section, position) => (
          <Reveal key={`${position}-${section.heading}`} motion="lift" className="min-w-0">
            {section.heading && <h2 className="break-words text-xl font-semibold md:text-2xl">{section.heading}</h2>}
            {section.body && <p className="mt-4 max-w-prose text-base leading-8 text-muted-foreground">{section.body}</p>}
            {section.points && <ul className="mt-4 max-w-prose list-disc space-y-3 pl-5 text-base leading-8 text-muted-foreground marker:text-neon">
              {section.points.map((point) => <li key={point} className="pl-2">{point}</li>)}
            </ul>}
          </Reveal>
        ))}
      </div>
    </section>
  );
}