import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { Link } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { projectCovers } from "@/data/project-covers";
import { Reveal } from "@/components/site";
import { projects } from "@/data/projects";


export function ProjectsSection() {
  return (
    <div id="projects" className="relative scroll-mt-16 overflow-x-clip text-foreground">
      <header className="relative">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-6xl px-6 pb-4 pt-16 md:pb-6 md:pt-20">
          <Reveal>
            <p className="font-mono text-sm text-lime">// projects.deploy()</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-heading mt-4">
              <span className="text-gradient">Case Studies.</span>
            </h2>
          </Reveal>
        </div>
      </header>

      <ProjectCarousel />

    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

function ProjectCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const outer = useRef<HTMLDivElement>(null);
  const [extra, setExtra] = useState(0);

  // Vertical page scroll drives the horizontal track while the section is pinned.
  useEffect(() => {
    const el = track.current, wrap = outer.current;
    if (!el || !wrap) return;
    let raf = 0;
    const sync = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const start = wrap.getBoundingClientRect().top + scrollY - 64;
      const p = max > 0 ? Math.min(1, Math.max(0, (scrollY - start) / max)) : 0;
      el.scrollLeft = p * max;
      const items = Array.from(el.children) as HTMLElement[];
      const step = items.length > 1 ? max / (items.length - 1) : 1;
      setActive(Math.min(items.length - 1, Math.round((p * max) / step)));
    };
    const measure = () => { setExtra(Math.max(0, el.scrollWidth - el.clientWidth)); sync(); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sync); };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); };
  }, []);

  const go = (i: number) => {
    const el = track.current, wrap = outer.current;
    if (!el || !wrap) return;
    const n = projects.length;
    const target = Math.max(0, Math.min(n - 1, i));
    const max = el.scrollWidth - el.clientWidth;
    const start = wrap.getBoundingClientRect().top + scrollY - 64;
    window.scrollTo({ top: start + (n > 1 ? (target / (n - 1)) * max : 0), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div ref={outer} style={{ height: `calc(100vh - 4rem + ${extra}px)` }} className="relative">
    <section aria-label="Selected work" className="sticky top-16 flex h-[calc(100vh-4rem)] flex-col justify-start pt-6 md:pt-8">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-6">
        <p className="font-mono text-xs text-muted-foreground">{"\n"}</p>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm" aria-live="polite"><span className="text-neon">{pad(active + 1)}</span> <span className="text-muted-foreground">/ {pad(projects.length)}</span></span>
          <Button variant="outline" size="icon" aria-label="Previous project" disabled={active === 0} onClick={() => go(active - 1)}><DirectionalArrow direction="left" /></Button>
          <Button variant="outline" size="icon" aria-label="Next project" disabled={active === projects.length - 1} onClick={() => go(active + 1)}><DirectionalArrow /></Button>
        </div>
      </div>
      <div ref={track} className="project-track mt-6 flex gap-8 overflow-x-hidden px-6 pb-12 pt-4 md:mt-8 md:gap-12 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
        {projects.map((p, i) => {
          const cover = projectCovers[p.slug];
          return (
            <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} aria-label={`Explore ${p.title}`} className="project-card group flex w-[82vw] shrink-0 snap-start flex-col rounded-none focus-visible:outline-2 focus-visible:outline-neon sm:w-[460px]">
              <div className="project-card-cover aspect-video overflow-hidden bg-background">
                {cover && <img src={cover.src} alt={cover.alt} loading={i < 3 ? "eager" : "lazy"} className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.035] group-focus-visible:scale-[1.035] motion-reduce:transition-none" />}
              </div>
              <div className="flex flex-1 flex-col px-6 py-7 md:px-8 md:py-9">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="min-w-0 text-xl font-semibold leading-tight transition-colors group-hover:text-neon md:text-2xl">{p.title}</h2>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{pad(i + 1)}</span>
              </div>
              {p.sub && <p className="mt-2 font-mono text-xs leading-relaxed text-lime">{p.sub}</p>}
              <p className="mt-6 text-base font-normal leading-relaxed text-muted-foreground">{p.tagline}</p>
              {p.award && <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-amber"><Award className="mt-0.5 size-4 shrink-0" />{p.award}</p>}
              <span className="mt-auto flex items-center justify-between gap-2 pt-8 font-mono text-xs text-neon"><DirectionalArrow animate /></span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
    </div>
  );
}
