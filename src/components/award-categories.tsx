import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { awardCategories } from "@/data/awards";

export function AwardCategories() {
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());
  const toggle = (id: string) => setOpenCategories(current => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="border-t border-border">
      {awardCategories.map(category => {
        const isOpen = openCategories.has(category.id);
        const panelId = `awards-${category.id}`;
        return (
          <div key={category.id} className="border-b border-border">
            <h3>
              <Button variant="ghost" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(category.id)} className="group h-auto w-full justify-between gap-6 whitespace-normal rounded-none px-0 py-7 text-left hover:bg-transparent hover:text-neon">
                <span className="min-w-0 text-xl font-semibold leading-snug md:text-2xl">{category.title}</span>
                <ArrowRight aria-hidden="true" className={`size-5 shrink-0 text-neon transition-transform motion-reduce:transition-none ${isOpen ? "rotate-90" : "group-hover:translate-x-1"}`} />
              </Button>
            </h3>
            <div id={panelId} hidden={!isOpen} role="region" aria-label={`${category.title} awards`} className="pb-8 md:pr-16">
              <div className="space-y-8">
                {category.groups.map((group, index) => (
                  <div key={group.heading ?? index}>
                    {group.heading && <h4 className="mb-4 font-mono text-sm font-medium text-lime">{group.heading}</h4>}
                    {group.summary && <p className="mb-5 text-sm leading-6 text-amber">{group.summary}</p>}
                    <ul className="space-y-4">
                      {group.awards.map(award => (
                        <li key={award.title} className="flex items-start gap-3">
                          <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 bg-neon" />
                          <div className="min-w-0">
                            <p className="text-sm leading-6 text-foreground md:text-base">{award.title}</p>
                            {award.description && <p className="mt-1 text-sm leading-6 text-muted-foreground">{award.description}</p>}
                          </div>
                        </li>
                      ))}
                    </ul>
                    {isOpen && group.video && (
                      <figure className="mt-6 border-t border-border pt-6">
                        <video controls playsInline preload="none" poster={group.video.poster} aria-label="Taekwondo Poomsae performance" className="mx-auto aspect-[9/16] max-h-[640px] w-full max-w-[360px] bg-background object-contain">
                          <source src={group.video.src} type="video/mp4" />
                          <a href={group.video.src}>View Poomsae performance</a>
                        </video>
                        <figcaption className="mt-3 text-center font-mono text-xs text-muted-foreground">{group.video.caption}</figcaption>
                      </figure>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}