import { skillJourney } from "@/data/skills";
import { Reveal } from "@/components/site";

export function SkillCategories() {
  return (
    <ol aria-label="Skills learning journey" className="border-t border-border">
      {skillJourney.map((entry, index) => (
        <li key={entry.date}>
          <Reveal className="grid grid-cols-1 gap-4 border-b border-border py-7 md:grid-cols-[192px_minmax(0,1fr)] md:gap-9 md:py-9">
            <div className="flex items-baseline gap-3 font-mono md:block md:text-right">
              <p className="text-sm text-lime">{entry.date}</p>
              <p className="text-xs text-muted-foreground md:mt-2">Age {entry.age}</p>
            </div>
            <div className="relative min-w-0 border-l border-border pl-5 md:pl-8">
              <span aria-hidden="true" className="absolute -left-px top-0 h-8 w-px bg-neon" />
              <div className="flex items-start justify-between gap-4">
                <h3 className="min-w-0 text-lg font-semibold leading-snug md:text-xl">{entry.tools.join(", ")}</h3>
                <span aria-hidden="true" className="shrink-0 font-mono text-xs text-muted-foreground/50">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">{entry.description}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}