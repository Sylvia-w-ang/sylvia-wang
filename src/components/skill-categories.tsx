import { useState } from "react";
import { Code2, PenTool, Cpu, Wrench, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { skillGroups } from "@/data/skills";

const treatments = [
  { icon: Code2, accent: "text-neon", border: "border-neon", dot: "bg-neon" },
  { icon: PenTool, accent: "text-lime", border: "border-lime", dot: "bg-lime" },
  { icon: Cpu, accent: "text-amber", border: "border-amber", dot: "bg-amber" },
  { icon: Wrench, accent: "text-neon", border: "border-neon", dot: "bg-neon" },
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
            <div id={panelId} role="region" aria-label={`${group.name} skills`} hidden={!isOpen} className={`mb-7 border-l-2 pl-5 md:ml-12 md:pl-6 ${treatment.border}`}>
              <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-3 lg:grid-cols-4">
                {group.items.map(skill => (
                  <li key={skill} className="group flex min-w-0 items-center gap-3 border-b border-border/60 py-4">
                    <span aria-hidden="true" className={`size-1 shrink-0 ${treatment.dot}`} />
                    <span className="min-w-0 font-mono text-xs leading-5 text-muted-foreground transition-colors group-hover:text-foreground md:text-sm">{skill}</span>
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