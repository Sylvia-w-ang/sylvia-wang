import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { useEffect, useState } from "react";
import { ListTree } from "lucide-react";

import type { NoteSection } from "@/data/notes";
import { cn } from "@/lib/utils";

export function NoteSectionNav({ sections }: { sections: NoteSection[] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      let current = sections[0]?.id ?? "";
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= 160) current = section.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections.at(-1)?.id ?? current;
      }
      setActiveId(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [sections]);

  const navigate = (id: string) => {
    setActiveId(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };
  const activeIndex = sections.findIndex((section) => section.id === activeId);

  return (
    <div className="min-w-0 self-start md:sticky md:top-28">
      <div className="md:hidden">
        <label htmlFor="note-section" className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neon">
          <ListTree aria-hidden="true" className="size-4" /> On this page
        </label>
        <select id="note-section" value={activeId} onChange={(event) => navigate(event.target.value)}
          className="h-12 w-full border border-border bg-surface px-3 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-neon">
          {sections.map((section, index) => <option key={section.id} value={section.id}>{String(index + 1).padStart(2, "0")} — {section.title}</option>)}
        </select>
      </div>

      <nav aria-label="On this page" className="hidden border-t border-neon/40 pt-5 md:block">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-neon"><ListTree aria-hidden="true" className="size-4" /> On this page</p>
          <span className="font-mono text-[10px] tabular-nums text-muted-foreground">{String(activeIndex + 1).padStart(2, "0")} / {String(sections.length).padStart(2, "0")}</span>
        </div>
        <div aria-hidden="true" className="mt-4 flex gap-1">
          {sections.map((section, index) => <span key={section.id} className={cn("h-0.5 flex-1 transition-colors", index <= activeIndex ? "bg-neon" : "bg-border")} />)}
        </div>
        <ol className="mt-6 border-l border-border">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a href={`#${section.id}`} aria-current={activeId === section.id ? "location" : undefined}
                onClick={(event) => { event.preventDefault(); window.history.replaceState(window.history.state, "", `#${section.id}`); navigate(section.id); }}
                className={cn("group -ml-px grid grid-cols-[22px_minmax(0,1fr)_20px] items-start gap-2 border-l-2 py-3 pl-3 pr-2 text-sm leading-5 transition-colors focus-visible:outline-2 focus-visible:outline-neon", activeId === section.id ? "border-neon bg-neon/5 font-medium text-foreground" : "border-transparent text-muted-foreground hover:border-neon/40 hover:bg-surface/60 hover:text-foreground")}>
                <span className={cn("pt-0.5 font-mono text-[10px] tabular-nums", activeId === section.id ? "text-neon" : "text-muted-foreground")}>{String(index + 1).padStart(2, "0")}</span>
                <span>{section.title}</span>
                <DirectionalArrow className={cn("text-neon transition-opacity", activeId === section.id ? "opacity-100" : "opacity-0 group-hover:opacity-100")} />
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}