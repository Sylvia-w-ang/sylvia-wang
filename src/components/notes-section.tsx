import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { Link } from "@tanstack/react-router";

import { useState } from "react";

import { Reveal } from "@/components/site";
import { Button } from "@/components/ui/button";
import { filterEventNotes, noteCategories } from "@/data/notes";


export function NotesSection() {
  const [category, setCategory] = useState("All");
  const filteredNotes = filterEventNotes("", category);

  return (
    <div id="notes" className="relative scroll-mt-16 overflow-x-hidden text-foreground">
      <header className="relative">
        <div className="portfolio-section-heading mx-auto max-w-6xl px-6">
          <Reveal>
            <h2 className="section-heading text-gradient max-w-4xl">
              My Interdisciplinary Exploration
            </h2>
            <p className="margin-note">some notes</p>
          </Reveal>
        </div>
      </header>

      <main className="portfolio-section-bottom mx-auto max-w-6xl px-6">
        <section aria-label="Find notes" className="mb-12">
          <div className="notes-filters flex flex-wrap gap-1.5" aria-label="Filter notes by topic">
            {noteCategories.map((item) => (
              <Button variant="topic"
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </Button>
            ))}
          </div>
        </section>

        <div className="mb-5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <span></span>
          <span aria-live="polite">{filteredNotes.length} {filteredNotes.length === 1 ? "entry" : "entries"}</span>
        </div>

        {filteredNotes.length > 0 ? (
          <div className="border-b border-border">
            {filteredNotes.map((note, index) => (
              <Reveal key={note.slug} motion="lift" delay={Math.min(index % 3, 2) * 60} className="border-t border-border">
              <Link
                to="/notes/$slug"
                params={{ slug: note.slug }}
                className={`group grid grid-cols-[minmax(0,1fr)_20px] items-center gap-5 py-7 transition-colors hover:bg-surface/40 focus-visible:outline-2 focus-visible:outline-neon ${note.cover ? "md:grid-cols-[minmax(0,1fr)_200px_20px]" : "md:grid-cols-[minmax(0,1fr)_20px]"} md:gap-7`}
              >
                {note.cover && <div data-tactile className="tactile-surface scrapbook-photo col-span-2 row-start-1 md:col-span-1 md:col-start-2 md:row-start-1">
                  <img src={note.cover.src} alt={note.cover.alt} width={note.cover.width} height={note.cover.height} loading="lazy" className={`aspect-video w-full object-contain md:aspect-[4/3] ${note.cover.className}`} />
                </div>}
                <div className={`col-start-1 min-w-0 ${note.cover ? "row-start-2" : "row-start-1"} md:row-start-1`}>
                  <div className="mb-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">{note.date}</div>
                  <h2 className="max-w-3xl text-xl font-semibold leading-snug transition-colors group-hover:text-neon md:text-2xl">{note.event}</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{note.topics.join(" · ")}</p>
                  <div className="mt-3 font-mono text-xs text-muted-foreground">
                    <span>{note.categories.join(" · ")}</span>
                  </div>
                </div>
                <DirectionalArrow animate className={`col-start-2 text-neon ${note.cover ? "row-start-2 md:col-start-3" : "row-start-1 md:col-start-2"} md:row-start-1`} />
              </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border-y border-border py-16 text-center">
            <p className="text-xl font-semibold">No notes found.</p>
            <p className="mt-2 text-muted-foreground">Choose a different topic.</p>
             <Button variant="outline"
              type="button"
              onClick={() => setCategory("All")}
              className="mt-6 font-mono"
            >
              Reset filters
             </Button>
          </div>
        )}

      </main>

    </div>
  );
}
