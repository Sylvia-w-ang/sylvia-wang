import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { awardCategories } from "@/data/awards";
import { MediaCollage } from "@/components/media-collage";

const EDGE = 0.85; // how far round the dome the outermost award sits
const MAX_TILT = 14;
const MIN_TILT = 6;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

/** One scroll stop per category; longer lists get a little more scroll to travel along the dome. */
export const achievementStops = awardCategories.map((category, categoryIndex) => {
  const awards = category.groups.flatMap((group) =>
    group.awards.map((award, index) => ({ ...award, heading: index === 0 ? group.heading : undefined })),
  );
  return { categoryIndex, awards, weight: 1 + Math.min(1.5, awards.length / 14) };
});
const totalWeight = achievementStops.reduce((sum, stop) => sum + stop.weight, 0);

export type DomeInput = { heights: number[]; textWidth: number; half: number; rx: number; travel: number };
export type DomePoint = { x: number; y: number; tilt: number; opacity: number };

/**
 * Places a whole category on a dome beside the planet: evenly spaced top to bottom,
 * bulging outward at the middle, with gentle tilts that grow toward the edges.
 * Lists taller than the scene slide along the dome with `travel` (0 to 1) instead of paging.
 */
export function layoutDome({ heights, textWidth, half, rx, travel }: DomeInput): DomePoint[] {
  const count = heights.length;
  if (!count) return [];
  const minGap = 3;
  const sum = heights.reduce((total, height) => total + height, 0);
  const tight = sum + minGap * (count - 1);
  // Tilted lines fan out; keep that fan inside the scene by easing the tilt for dense lists.
  let edgeTilt = MAX_TILT;
  if (textWidth > 0 && tight / 2 + textWidth * Math.sin(toRadians(MAX_TILT)) > half) {
    const fit = (Math.asin(clamp((half - tight / 2) / textWidth, 0, 1)) * 180) / Math.PI;
    edgeTilt = clamp(fit, MIN_TILT, MAX_TILT);
  }
  const usable = Math.max(40, half - textWidth * Math.sin(toRadians(edgeTilt)));
  const target = Math.min(2 * usable, 2 * EDGE * rx);
  const gap = count > 1 ? clamp((target - sum) / (count - 1), minGap, 36) : 0;
  const span = sum + gap * (count - 1);
  const overflow = Math.max(0, span - 2 * usable);
  const ry = clamp(span / 2 / EDGE, rx, Math.max(rx, usable / EDGE));
  let cursor = overflow ? -usable - clamp(travel, 0, 1) * overflow : -span / 2;
  return heights.map((height) => {
    const y = cursor + height / 2;
    cursor += height + gap;
    const position = clamp(y / ry, -1, 1);
    const beyond = Math.abs(y) + height / 2 - usable;
    return {
      x: rx * Math.sqrt(1 - position * position),
      y,
      tilt: clamp(position / EDGE, -1, 1) * edgeTilt,
      opacity: overflow ? clamp(1 - beyond / (Math.max(28, height) * 0.6), 0, 1) : 1,
    };
  });
}

export function AwardCategories() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const travelRef = useRef(0);
  const [active, setActive] = useState(0);
  const [showMedia, setShowMedia] = useState(false);
  const stop = achievementStops[active] ?? achievementStops[0]!;
  const category = awardCategories[stop.categoryIndex]!;
  const video = category.groups.find((group) => group.video)?.video;
  const photos = category.groups.flatMap((group) => group.photos ?? []);
  const density = stop.awards.length > 12 ? "dense" : stop.awards.length > 6 ? "medium" : "roomy";

  const arrange = useCallback(() => {
    const scene = sceneRef.current;
    const planet = planetRef.current;
    const list = listRef.current;
    if (!scene || !planet || !list) return;
    const sceneBox = scene.getBoundingClientRect();
    const planetBox = planet.getBoundingClientRect();
    const listBox = list.getBoundingClientRect();
    const centerX = planetBox.left + planetBox.width / 2 - listBox.left;
    const centerY = planetBox.top + planetBox.height / 2 - listBox.top;
    const rx = planetBox.width * 0.7;
    list.style.setProperty("--award-max", `${Math.max(140, sceneBox.width - centerX - rx)}px`);
    const items = Array.from(list.children) as HTMLElement[];
    const points = layoutDome({
      heights: items.map((item) => item.offsetHeight),
      textWidth: Math.max(0, ...items.map((item) => item.offsetWidth)),
      half: Math.min(centerY, listBox.height - centerY),
      rx,
      travel: travelRef.current,
    });
    items.forEach((item, index) => {
      const point = points[index];
      if (!point) return;
      item.style.transform = `translate(${centerX + point.x}px, ${centerY + point.y}px) translateY(-50%) rotate(${point.tilt}deg)`;
      item.style.opacity = String(point.opacity);
      item.dataset["tilt"] = point.tilt.toFixed(2);
    });
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    if (!root || !scene) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const distance = Math.max(1, rect.height - (innerHeight - 80));
      const progress = clamp((80 - rect.top) / distance, 0, 1);
      const moonAngle = progress * 1080;
      planetRef.current?.style.setProperty("--moon-angle", `${moonAngle}deg`);
      planetRef.current?.style.setProperty("--moon-depth", moonAngle % 360 < 180 ? "4" : "1");
      let remaining = Math.min(progress, 0.99999) * totalWeight;
      let index = 0;
      while (index < achievementStops.length - 1 && remaining >= achievementStops[index]!.weight) {
        remaining -= achievementStops[index]!.weight;
        index += 1;
      }
      travelRef.current = clamp((remaining / achievementStops[index]!.weight - 0.12) / 0.7, 0, 1);
      setActive(index);
      arrange();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(scene);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    void document.fonts?.ready.then(schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [arrange]);
  useLayoutEffect(arrange, [active, arrange]);
  useEffect(() => setShowMedia(false), [active]);

  function goTo(index: number) {
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const distance = rect.height - (innerHeight - 80);
    const before = achievementStops.slice(0, index).reduce((sum, item) => sum + item.weight, 0);
    window.scrollTo({ top: scrollY + rect.top - 80 + ((before + 0.05) / totalWeight) * distance, behavior: "smooth" });
  }

  return (
    <div ref={rootRef} className="achievement-universe" style={{ "--achievement-stops": totalWeight } as CSSProperties} data-testid="achievement-universe" data-active-category={category.id}>
      <div ref={sceneRef} className="achievement-scene" data-testid="achievement-scene">
        <div ref={planetRef} className="achievement-planet" aria-hidden="true">
          <span className="achievement-halo" />
          <span className="achievement-orbit-ring" />
          <div className="achievement-globe" />
          <span className="achievement-orbit-ring achievement-orbit-ring-front" />
          <span className="achievement-moon-orbit"><span className="achievement-moon" data-testid="achievement-moon" /></span>
        </div>
        <header className="achievement-scene-heading">
          <p className="font-mono text-xs text-muted-foreground">{String(active + 1).padStart(2, "0")} / {String(awardCategories.length).padStart(2, "0")}</p>
          <h3 className="mt-2 text-xl font-semibold text-gradient md:text-2xl" data-testid="achievement-current">{category.title}</h3>
          <p className="mt-2 font-mono text-xs text-muted-foreground">{"\n"}</p>
        </header>
        <section key={active} className="achievement-category" aria-label={`${category.title} awards`}>
          <ul ref={listRef} className="achievement-awards" data-density={density}>
            {stop.awards.map((award) => (
              <li key={award.title} className="achievement-award" data-group-start={award.heading ? "" : undefined}>
                {award.heading && <p className="achievement-award-heading font-mono text-lime">{award.heading}</p>}
                <p className="achievement-award-title text-foreground">{award.title}</p>
                {award.description && <p className="achievement-award-note text-muted-foreground">{award.description}</p>}
              </li>
            ))}
          </ul>
        </section>
        <footer className="achievement-scene-controls">
          <nav aria-label="Achievement categories" className="achievement-navigation">
            {awardCategories.map((item, index) => (
              <Button key={item.id} variant="ghost" size="icon" aria-label={`Go to ${item.title} awards`} aria-current={index === active ? "step" : undefined} onClick={() => goTo(index)}>
                <span aria-hidden="true" className="achievement-nav-dot" />
              </Button>
            ))}
          </nav>
          {(video || photos.length > 0) && <Button variant="outline" size="sm" aria-expanded={showMedia} onClick={() => setShowMedia((current) => !current)}>{showMedia ? "Close media" : `View ${category.title} media`}</Button>}
        </footer>
        {showMedia && <aside aria-label={`${category.title} ${video ? "photo and performance" : "photo"} collage`} className="achievement-scene-media">{category.groups.map((group) => group.summary && <p key={group.summary} className="mb-5 text-sm leading-6 text-amber">{group.summary}</p>)}<MediaCollage video={video} photos={photos} layout={category.collage ?? "gallery"} /></aside>}
      </div>
    </div>
  );
}
