import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { useState } from "react";
import { flushSync } from "react-dom";

import { Button } from "@/components/ui/button";
import { awardCategories } from "@/data/awards";
import { AthleticsCollage } from "@/components/athletics-collage";

export function AwardCategories() {
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set());
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [focusedCategory, setFocusedCategory] = useState<string | null>(null);
  const toggle = (id: string) => setOpenCategories(current => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="border-t border-border">
      {awardCategories.map(category => {
        const isOpen = openCategories.has(category.id) || hoveredCategory === category.id || focusedCategory === category.id;
        const panelId = `awards-${category.id}`;
        const video = category.groups.find(group => group.video)?.video;
        return (
          <div key={category.id} className="border-b border-border"
            onPointerEnter={(event) => { if (event.pointerType !== "touch") setHoveredCategory(category.id); }}
            onPointerLeave={(event) => {
              // Collapsing shrinks the page above whatever the pointer is now over;
              // keep the content below this row fixed in the viewport so nothing jumps.
              const row = event.currentTarget;
              const before = row.getBoundingClientRect().bottom;
              flushSync(() => setHoveredCategory(null));
              const shift = before - row.getBoundingClientRect().bottom;
              if (shift > 0 && row.getBoundingClientRect().top < 0) window.scrollBy({ top: -shift, behavior: "instant" });
            }}
            onFocus={() => setFocusedCategory(category.id)}
            onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusedCategory(null); }}>
            <h3>
              <Button variant="disclosure" aria-expanded={isOpen} aria-controls={panelId} onClick={() => { setFocusedCategory(null); toggle(category.id); }} className="justify-between gap-6">
                <span className="min-w-0 text-xl font-semibold leading-snug md:text-2xl">{category.title}</span>
                <DirectionalArrow expanded={isOpen} className="text-neon" />
              </Button>
            </h3>
            <div id={panelId} hidden={!isOpen} role="region" aria-label={`${category.title} awards`} className={video ? "grid items-start gap-10 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:gap-16" : "pb-8 md:pr-16"}>
              <div className="space-y-8">
                {category.groups.map((group, index) => (
                  <div key={group.heading ?? index}>
                    <div className="min-w-0">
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
                      {isOpen && group.photos && (
                        <div aria-label={`${group.heading ?? category.title} photos`} className={`mt-8 grid items-start gap-6 ${group.photos.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                          {group.photos.map(photo => (
                            <a key={photo.src} href={photo.src} target="_blank" rel="noopener noreferrer" aria-label={`View full image: ${photo.alt}`} className="block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" className="mx-auto block max-h-[480px] w-full border border-border bg-surface object-contain" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {isOpen && video && (
                <aside aria-label="Athletics photo and performance collage" className="min-w-0 md:sticky md:top-24">
                  <AthleticsCollage video={video} photos={category.photos} />
                </aside>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}