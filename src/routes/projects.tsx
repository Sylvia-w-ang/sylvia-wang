import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { projectCovers } from "@/data/project-covers";
import { Reveal, ContactSection } from "@/components/site";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Sylvia Wang" },
      { name: "description", content: "Sylvia Wang's projects: PoomBot, DENTSTEIN, HandY, a biosignal garment and a composite aerobody — AI, biomedical, aerospace and hardware builds." },
      { property: "og:title", content: "Projects — Sylvia Wang" },
      { property: "og:description", content: "AI, biomedical, aerospace and hardware projects by Sylvia Wang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <header className="relative">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-28 md:pb-14 md:pt-32">
          <Reveal>
            <p className="font-mono text-sm text-lime">// projects.deploy()</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
              Case Studies.
            </h1>
          </Reveal>
        </div>
      </header>

      <ProjectCarousel />

      <ContactSection />
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

function ProjectCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const cards = () => Array.from(track.current?.children ?? []) as HTMLElement[];
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const items = cards();
    const start = el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft);
    let best = 0;
    items.forEach((item, i) => {
      if (Math.abs(item.getBoundingClientRect().left - start) < Math.abs(items[best]!.getBoundingClientRect().left - start)) best = i;
    });
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) best = items.length - 1;
    setActive(best);
  };
  const go = (i: number) => {
    const item = cards()[Math.max(0, Math.min(projects.length - 1, i))];
    item?.scrollIntoView({ inline: "start", block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <section aria-label="Selected work" className="pb-28">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-6">
        <p className="font-mono text-xs text-muted-foreground">swipe to explore →</p>
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm" aria-live="polite"><span className="text-neon">{pad(active + 1)}</span> <span className="text-muted-foreground">/ {pad(projects.length)}</span></span>
          <Button variant="outline" size="icon" aria-label="Previous project" disabled={active === 0} onClick={() => go(active - 1)}><DirectionalArrow direction="left" /></Button>
          <Button variant="outline" size="icon" aria-label="Next project" disabled={active === projects.length - 1} onClick={() => go(active + 1)}><DirectionalArrow /></Button>
        </div>
      </div>
      <div ref={track} onScroll={onScroll} className="project-track mt-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
        {projects.map((p, i) => {
          const cover = projectCovers[p.slug];
          return (
            <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} aria-label={`Explore ${p.title}`} className="group flex w-[82vw] shrink-0 snap-start flex-col rounded-lg border border-border bg-surface/80 p-4 transition-colors duration-300 hover:border-neon/60 focus-visible:outline-2 focus-visible:outline-neon sm:w-[420px] md:p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="min-w-0 text-xl font-semibold leading-tight transition-colors group-hover:text-neon md:text-2xl">{p.title}</h2>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{pad(i + 1)}</span>
              </div>
              {p.sub && <p className="mt-1 font-mono text-xs leading-relaxed text-lime">{p.sub}</p>}
              <div className="mt-4 aspect-video overflow-hidden rounded-md border border-border bg-background">
                {cover && <img src={cover.src} alt={cover.alt} loading={i < 3 ? "eager" : "lazy"} className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />}
              </div>
              <p className="mt-4 text-base font-semibold leading-snug">{p.tagline}</p>
              {p.award && <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-amber"><Award className="mt-0.5 size-4 shrink-0" />{p.award}</p>}
              <span className="mt-auto flex items-center gap-2 pt-5 font-mono text-xs text-neon">View case study <DirectionalArrow animate /></span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
