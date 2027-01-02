import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { Link } from "@tanstack/react-router";
import { Award, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { projectCovers } from "@/data/project-covers";
import { Reveal } from "@/components/site";
import { projects } from "@/data/projects";

const pad = (n: number) => String(n).padStart(2, "0");
const step = 360 / projects.length;
const wrap = (n: number) => ((n % projects.length) + projects.length) % projects.length;

export function ProjectsSection() {
  const [angle, setAngle] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; angle: number; moved: boolean } | null>(null);
  const dragged = useRef(false);
  const active = wrap(Math.round(-angle / step));

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || held || !visible) return;
    let frame = 0, last = 0;
    const tick = (now: number) => {
      if (last && !document.hidden) setAngle((current) => current - Math.min(now - last, 50) * 0.004);
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, held, visible]);

  const select = (index: number) => {
    setPlaying(false);
    setAngle((current) => {
      const target = -wrap(index) * step;
      return current + ((target - current + 540) % 360 + 360) % 360 - 180;
    });
  };

  return (
    <section id="projects" aria-label="Selected work" className="project-exhibition portfolio-section relative scroll-mt-20 overflow-x-clip text-foreground">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Reveal><h2 className="section-heading text-gradient">Case Studies</h2><p className="margin-note">things I built, tested, and rebuilt</p></Reveal>
          </div>
          <div className="flex items-center gap-2" aria-label="Project orbit controls">
            <Button variant="outline" size="icon" aria-label="Previous project" onClick={() => select(active - 1)}><DirectionalArrow direction="left" /></Button>
            <Button variant="outline" aria-label={playing ? "Pause orbit rotation" : "Play orbit rotation"} onClick={() => setPlaying((current) => !current)}>
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}<span className="font-mono text-xs">{playing ? "PAUSE" : "PLAY"}</span>
            </Button>
            <Button variant="outline" size="icon" aria-label="Next project" onClick={() => select(active + 1)}><DirectionalArrow /></Button>
          </div>
        </div>
      </div>

      <div ref={stage} className="project-orbit-stage" data-dragging={Boolean(drag.current)} data-held={held ? "true" : "false"}
        onPointerLeave={() => { if (!drag.current) setHeld(false); }}
        onFocusCapture={() => setHeld(true)}
        onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false); }}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          dragged.current = false;
          drag.current = { x: event.clientX, angle, moved: false };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start) return;
          const delta = event.clientX - start.x;
          if (!start.moved && Math.abs(delta) < 8) return;
          start.moved = true;
          dragged.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          setPlaying(false);
          setAngle(start.angle + delta * 0.18);
        }}
        onPointerUp={(event) => {
          const moved = drag.current?.moved;
          drag.current = null;
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
          if (moved) setAngle((current) => Math.round(current / step) * step);
          if (event.pointerType === "mouse") {
            const under = document.elementFromPoint(event.clientX, event.clientY);
            setHeld(Boolean(under?.closest(".project-orbit-card")));
          } else {
            setHeld(false);
          }
        }}
        onPointerCancel={() => { drag.current = null; setHeld(false); }}
        onClickCapture={(event) => { if (dragged.current) { event.preventDefault(); event.stopPropagation(); dragged.current = false; } }}>
        <div className="project-orbit-ring">
          {projects.map((project, index) => {
            const rotation = angle + index * step;
            const depth = Math.cos(rotation * Math.PI / 180);
            const front = index === active;
            const cover = projectCovers[project.slug];
            const rad = rotation * Math.PI / 180;
            return <div key={project.slug} className="project-orbit-slot" data-active={front}
              style={{ "--orbit-angle": `${rotation}deg`, "--orbit-x": `calc(var(--orbit-spread) * ${Math.sin(rad).toFixed(4)})`, "--orbit-z": `calc(var(--orbit-depth) * ${(Math.cos(rad) - 1).toFixed(4)})`, zIndex: Math.round((depth + 1) * 50), opacity: Math.max(0, Math.min(1, (depth - 0.56) / 0.25)), pointerEvents: depth > 0.2 ? "auto" : "none" } as CSSProperties}>
              <Link to="/projects/$slug" params={{ slug: project.slug }} aria-label={`Explore ${project.title}`} tabIndex={front ? 0 : -1}
                draggable={false} data-tactile className="project-orbit-card tactile-surface group"
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setHeld(true); }}
                onPointerLeave={(event) => { if (event.pointerType === "mouse") setHeld(false); }}>
                <div className="project-card-cover scrapbook-photo relative aspect-video" data-light-cover={project.slug === "femtech-cpr" || project.slug === "handy"}
                  style={cover?.height ? { "--cover-height": `${cover.height}px`, "--cover-height-sm": `${cover.heightSmall ?? cover.height}px` } as CSSProperties : undefined}>
                  {cover && <img src={cover.src} alt={cover.alt} loading="lazy" draggable={false} className="size-full object-contain" />}
                </div>
                <div className="flex min-h-0 flex-1 flex-col p-5">
                  <span className="project-orbit-number mb-2 font-mono text-xs">{"\n"}</span>
                  <h3 className="text-xl font-semibold leading-tight group-hover:text-neon">{project.title}</h3>
                  {project.sub && <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">{project.sub}</p>}
                  {project.tagline && <p className="mt-4 text-sm leading-6 text-muted-foreground">{project.tagline}</p>}
                  {project.award && <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-amber"><Award className="mt-0.5 size-4 shrink-0" />{project.award}</p>}
                  <span className="mt-auto flex items-center justify-between border-t border-border pt-3 font-mono text-xs text-neon">VIEW CASE STUDY<DirectionalArrow animate /></span>
                </div>
              </Link>
            </div>;
          })}
        </div>
      </div>
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mb-5 text-center font-mono text-xs text-muted-foreground" aria-live={playing ? "off" : "polite"}>{pad(active + 1)} / {pad(projects.length)}</div>
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="Choose a project">
          {projects.map((project, index) => <Button key={project.slug} variant="outline" size="sm" className="project-orbit-choice" aria-label={`Show ${project.title}`} aria-pressed={active === index} onClick={() => select(index)}>
            <span className="font-mono text-xs opacity-60">{pad(index + 1)}</span><span>{project.title}</span>
          </Button>)}
        </div>
      </div>
    </section>
  );
}
