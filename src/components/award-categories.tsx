import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { awardCategories } from "@/data/awards";
import { MediaCollage } from "@/components/media-collage";

export function AwardCategories() {
  const rootRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [spokes, setSpokes] = useState<string[]>([]);
  const category = awardCategories[active] ?? awardCategories[0]!;

  useEffect(() => {
    const root = rootRef.current;
    const planet = planetRef.current;
    if (!root || !planet) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const panels = [...root.querySelectorAll<HTMLElement>(".achievement-category")];
      const readingLine = innerHeight * 0.42;
      let index = 0;
      panels.forEach((panel, i) => { if (panel.getBoundingClientRect().top <= readingLine) index = i; });
      setActive(index);
      const bounds = root.getBoundingClientRect();
      const globe = planet.getBoundingClientRect();
      const x = globe.left + globe.width * 0.22 - bounds.left;
      const y = globe.top + globe.height * 0.5 - bounds.top;
      const awards = panels[index]?.querySelectorAll<HTMLElement>(".achievement-award") ?? [];
      setSpokes([...awards].flatMap(award => {
        const rect = award.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > innerHeight) return [];
        const endX = rect.right - bounds.left + 12;
        const endY = rect.top - bounds.top + 12;
        return [`M ${x} ${y} Q ${x - 45} ${endY} ${endX} ${endY}`];
      }));
      root.style.setProperty("--achievement-turn", `${index * 38 + Math.max(0, readingLine - (panels[index]?.getBoundingClientRect().top ?? 0)) * 0.04}deg`);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={rootRef} className="achievement-universe" data-testid="achievement-universe" data-active-category={category.id}>
      <svg className="achievement-spokes" aria-hidden="true">{spokes.map((d, i) => <path key={i} d={d} />)}</svg>
      <div className="achievement-chapters">
        {awardCategories.map((item, index) => {
          const video = item.groups.find(group => group.video)?.video;
          const photos = item.groups.flatMap(group => group.photos ?? []);
          return (
            <section key={item.id} id={`awards-${item.id}`} className="achievement-category" aria-label={`${item.title} awards`} data-current={active === index}>
              <p className="mb-4 font-mono text-xs tracking-[0.2em] text-lime">{String(index + 1).padStart(2, "0")} / {String(awardCategories.length).padStart(2, "0")}</p>
              <h3 className="mb-10 text-3xl font-semibold tracking-tight text-gradient md:text-4xl">{item.title}</h3>
              <div className="space-y-9">
                {item.groups.map((group, i) => (
                  <div key={group.heading ?? i}>
                    {group.heading && <h4 className="mb-4 font-mono text-sm text-lime">{group.heading}</h4>}
                    {group.summary && <p className="mb-6 text-sm leading-6 text-amber">{group.summary}</p>}
                    <ul className="achievement-awards">
                      {group.awards.map(award => (
                        <li key={award.title} className="achievement-award">
                          <p className="text-sm leading-6 text-foreground md:text-base">{award.title}</p>
                          {award.description && <p className="mt-2 text-sm leading-6 text-muted-foreground">{award.description}</p>}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {(video || photos.length > 0) && (
                <aside aria-label={`${item.title} ${video ? "photo and performance" : "photo"} collage`} className="mt-12 min-w-0">
                  {active === index ? <MediaCollage video={video} photos={photos} layout={item.collage ?? "gallery"} /> : <div aria-hidden="true" className={`achievement-media-placeholder achievement-media-placeholder--${item.collage ?? "gallery"}`} />}
                </aside>
              )}
            </section>
          );
        })}
      </div>
      <div className="achievement-orbit">
        <div className="achievement-observatory">
          <div ref={planetRef} className="achievement-planet" aria-hidden="true">
            <span className="achievement-orbit-ring" />
            <span className="achievement-orbit-ring achievement-orbit-ring-secondary" />
            <div className="achievement-globe"><span className="achievement-latitudes" /></div>
            <span className="achievement-moon" />
          </div>
          <p className="mt-5 font-mono text-xs tracking-[0.2em] text-lime">ACHIEVEMENT ORBIT</p>
          <p className="mt-3 text-lg font-medium text-foreground" data-testid="achievement-current">{category.title}</p>
          <nav aria-label="Achievement categories" className="achievement-navigation">
            {awardCategories.map((item, index) => (
              <Button key={item.id} variant="ghost" size="icon" aria-label={`Go to ${item.title} awards`} aria-current={index === active ? "step" : undefined}
                onClick={() => document.getElementById(`awards-${item.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                <span aria-hidden="true" className="achievement-nav-dot" />
              </Button>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
