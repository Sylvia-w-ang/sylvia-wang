import { useState } from "react";
import { Code2, PenTool, Cpu, Wrench, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { skillGroups } from "@/data/skills";

const treatments = [
  { icon: Code2, accent: "text-neon" },
  { icon: PenTool, accent: "text-lime" },
  { icon: Cpu, accent: "text-amber" },
  { icon: Wrench, accent: "text-neon" },
] as const;

export function SkillCategories() {
  const [open, setOpen] = useState<Set<string>>(new Set(["Software"]));
  return (
    <div className="border-t border-border">
      {skillGroups.map((group, index) => {
        const treatment = treatments[index];
        if (!treatment) return null;
        const Icon = treatment.icon;
        const isOpen = open.has(group.name);
        const panelId = `skill-group-${index}`;
        return (
          <div key={group.name} className="border-b border-border">
            <h3>
              <Button variant="ghost" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(current => {
                const next = new Set(current);
                if (next.has(group.name)) next.delete(group.name); else next.add(group.name);
                return next;
              })} className="group grid h-auto w-full grid-cols-[24px_minmax(0,1fr)_auto_20px] gap-4 whitespace-normal rounded-none px-0 py-6 text-left hover:bg-transparent hover:text-foreground md:gap-6 md:py-8">
                <Icon aria-hidden="true" className={`size-6 ${treatment.accent}`} />
                <span className="min-w-0 text-xl font-semibold leading-snug md:text-2xl">{group.name}</span>
                <span className="font-mono text-xs text-muted-foreground" aria-label={`${group.items.length} skills`}>{String(group.items.length).padStart(2, "0")}</span>
                {isOpen ? <Minus aria-hidden="true" className={treatment.accent} /> : <Plus aria-hidden="true" className={treatment.accent} />}
              </Button>
            </h3>
            <div id={panelId} role="region" aria-label={`${group.name} skills`} hidden={!isOpen} className="pb-8 pl-10 md:pl-12 md:pb-10">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3 lg:grid-cols-4 md:gap-x-10">
                {group.items.map(skill => (
                  <li key={skill} className="min-w-0 text-base font-medium leading-relaxed text-foreground/85 [overflow-wrap:anywhere] md:text-lg">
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