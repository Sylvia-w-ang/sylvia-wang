import { Code2, PenTool, Cpu, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";

const treatments = [
  { icon: Code2, accent: "text-neon" },
  { icon: PenTool, accent: "text-lime" },
  { icon: Cpu, accent: "text-amber" },
  { icon: Wrench, accent: "text-neon" },
] as const;

export function SkillCategories() {
  return (
    <div className="border-t border-border">
      {skillGroups.map((group, index) => {
        const treatment = treatments[index];
        if (!treatment) return null;
        const Icon = treatment.icon;
        return (
          <div key={group.name} className="grid grid-cols-[minmax(0,140px)_minmax(0,1fr)] items-start gap-4 border-b border-border py-6 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] md:gap-8 md:py-8 lg:grid-cols-[minmax(0,280px)_minmax(0,1fr)]">
            <h3 className="flex min-w-0 items-start gap-2 md:gap-4">
              <Icon aria-hidden="true" className={`mt-0.5 size-4 shrink-0 md:size-6 ${treatment.accent}`} />
              <span className="min-w-0 break-words text-sm font-semibold leading-snug sm:text-lg md:text-xl">{group.name}</span>
            </h3>
            <div role="region" aria-label={`${group.name} skills`} className="min-w-0">
              <ul className="flex flex-wrap gap-2">
                {group.items.map(skill => (
                  <li key={skill} className="topic-tag max-w-full [overflow-wrap:anywhere]">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}