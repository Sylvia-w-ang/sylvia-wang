import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { awardCategories } from "@/data/awards";
import { MediaCollage } from "@/components/media-collage";

// Long categories get several readable passes, without leaving the pinned scene.
export const achievementPasses = awardCategories.flatMap((category, categoryIndex) => {
  const awards = category.groups.flatMap(group => group.awards.map(award => ({ ...award, heading: group.heading, summary: group.summary })));
  return Array.from({ length: Math.ceil(awards.length / 3) }, (_, page) => ({ categoryIndex, page, pages: Math.ceil(awards.length / 3), awards: awards.slice(page * 3, page * 3 + 3) }));
});

export function AwardCategories() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activePass, setActivePass] = useState(0);
  const [showMedia, setShowMedia] = useState(false);
  const pass = achievementPasses[activePass] ?? achievementPasses[0]!;
  const category = awardCategories[pass.categoryIndex]!;
  const video = category.groups.find(group => group.video)?.video;
  const photos = category.groups.flatMap(group => group.photos ?? []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const distance = Math.max(1, rect.height - (innerHeight - 80));
      const progress = Math.max(0, Math.min(0.99999, (80 - rect.top) / distance));
      setActivePass(Math.floor(progress * achievementPasses.length));
      root.style.setProperty("--achievement-turn", `${progress * 540}deg`);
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
  useEffect(() => setShowMedia(false), [activePass]);

  function goTo(index: number) {
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const distance = rect.height - (innerHeight - 80);
    window.scrollTo({ top: scrollY + rect.top - 80 + (index + 0.15) / achievementPasses.length * distance, behavior: "smooth" });
  }

  return (
    <div ref={rootRef} className="achievement-universe" style={{ "--achievement-passes": achievementPasses.length } as CSSProperties} data-testid="achievement-universe" data-active-category={category.id}>
      <div className="achievement-scene" data-testid="achievement-scene">
        <div className="achievement-planet" aria-hidden="true">
          <span className="achievement-orbit-ring" />
          <span className="achievement-orbit-ring achievement-orbit-ring-secondary" />
          <div className="achievement-globe"><span className="achievement-latitudes" /></div>
          <span className="achievement-moon" />
        </div>
        <header className="achievement-scene-heading">
          <p className="font-mono text-xs tracking-[0.2em] text-lime">{String(pass.categoryIndex + 1).padStart(2, "0")} / {String(awardCategories.length).padStart(2, "0")}</p>
          <h3 className="mt-3 text-2xl font-semibold text-gradient md:text-3xl" data-testid="achievement-current">{category.title}</h3>
          <p className="mt-3 font-mono text-xs text-muted-foreground">{pass.page + 1} / {pass.pages} · Scroll to explore</p>
        </header>
        <section key={activePass} className="achievement-category" aria-label={`${category.title} awards`}>
          <ul className="achievement-awards">
            {pass.awards.map((award, index) => {
              const angle = pass.awards.length === 1 ? 0 : -28 + index * 56 / (pass.awards.length - 1);
              const radians = angle * Math.PI / 180;
              return (
                <li key={award.title} className="achievement-award" style={{ "--award-angle": `${angle}deg`, "--award-x": Math.cos(radians), "--award-y": Math.sin(radians), "--award-index": index } as CSSProperties}>
                  {award.heading && <p className="mb-2 font-mono text-xs text-lime">{award.heading}</p>}
                  <p className="text-sm leading-6 text-foreground md:text-base">{award.title}</p>
                  {award.description && <p className="mt-2 text-xs leading-5 text-muted-foreground md:text-sm">{award.description}</p>}
                </li>
              );
            })}
          </ul>
        </section>
        <footer className="achievement-scene-controls">
          <nav aria-label="Achievement categories" className="achievement-navigation">
            {awardCategories.map((item, index) => (
              <Button key={item.id} variant="ghost" size="icon" aria-label={`Go to ${item.title} awards`} aria-current={index === pass.categoryIndex ? "step" : undefined}
                onClick={() => goTo(achievementPasses.findIndex(step => step.categoryIndex === index))}>
                <span aria-hidden="true" className="achievement-nav-dot" />
              </Button>
            ))}
          </nav>
          {(video || photos.length > 0) && <Button variant="outline" size="sm" aria-expanded={showMedia} onClick={() => setShowMedia(current => !current)}>{showMedia ? "Close media" : `View ${category.title} media`}</Button>}
        </footer>
        {showMedia && <aside aria-label={`${category.title} ${video ? "photo and performance" : "photo"} collage`} className="achievement-scene-media">{category.groups.map(group => group.summary && <p key={group.summary} className="mb-5 text-sm leading-6 text-amber">{group.summary}</p>)}<MediaCollage video={video} photos={photos} layout={category.collage ?? "gallery"} /></aside>}
      </div>
    </div>
  );
}
