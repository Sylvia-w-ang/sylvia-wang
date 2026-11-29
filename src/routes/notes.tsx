import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useState } from "react";

import { ContactSection, Reveal } from "@/components/site";
import { Input } from "@/components/ui/input";
import { filterEventNotes, noteCategories } from "@/data/notes";

export const Route = createFileRoute("/notes")({
  head: () => ({
    meta: [
      { title: "Event Notes — Sylvia Wang" },
      {
        name: "description",
        content: "Sylvia Wang's curated notes from events on economics, public policy, inclusive design, biomedical engineering, and research.",
      },
      { property: "og:title", content: "Event Notes — Sylvia Wang" },
      { property: "og:description", content: "Ideas worth remembering from rooms across engineering, research, policy, and design." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NotesPage,
});

function NotesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filteredNotes = filterEventNotes(query, category);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <header className="relative">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-6 pb-12 pt-28 md:pb-16 md:pt-32">
          <Reveal>
            <p className="font-mono text-sm text-lime">// learning.log</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] md:text-6xl">
              Notes from rooms <span className="text-gradient">worth remembering.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Ideas I’m collecting at the intersection of engineering, research, policy, and design—organized to be revisited, not forgotten.
            </p>
          </Reveal>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-28">
        <section aria-label="Find notes" className="mb-12">
          <div className="relative max-w-2xl">
            <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-neon" />
            <label htmlFor="notes-search" className="sr-only">Search all event notes</label>
            <Input
              id="notes-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by speaker, topic, or idea…"
              className="h-13 rounded-none border-y-0 border-l-2 border-l-neon border-r-0 bg-surface/70 py-4 pl-11 pr-11 font-mono text-sm focus-visible:ring-neon"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear note search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-muted-foreground transition-colors hover:text-neon focus-visible:outline-2 focus-visible:outline-neon"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter notes by topic">
            {noteCategories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`border px-3 py-2 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-neon ${
                  category === item
                    ? "border-neon bg-neon/10 text-neon"
                    : "border-border text-muted-foreground hover:border-neon/50 hover:text-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <div className="mb-5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <span>Event index</span>
          <span aria-live="polite">{filteredNotes.length} {filteredNotes.length === 1 ? "entry" : "entries"}</span>
        </div>

        {filteredNotes.length > 0 ? (
          <div className="border-b border-border">
            {filteredNotes.map((note) => (
              <Link
                key={note.slug}
                to="/notes/$slug"
                params={{ slug: note.slug }}
                className="group grid gap-4 border-t border-border py-7 transition-colors hover:bg-surface/40 focus-visible:outline-2 focus-visible:outline-neon md:grid-cols-[92px_minmax(0,1fr)_32px] md:gap-7 md:py-8"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-lime md:pt-1">{note.date}</div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{note.event}</p>
                  <h2 className="mt-2 max-w-3xl text-2xl font-semibold leading-tight transition-colors group-hover:text-neon md:text-3xl">{note.title}</h2>
                  <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">{note.summary}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-amber">
                    <span>{note.category}</span>
                    <span className="text-muted-foreground">{note.sections.length} {note.sections.length === 1 ? "section" : "sections"}</span>
                  </div>
                </div>
                <ArrowUpRight aria-hidden="true" className="hidden size-6 text-neon transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:block" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="border-y border-border py-16 text-center">
            <p className="text-xl font-semibold">No notes found.</p>
            <p className="mt-2 text-muted-foreground">Try a broader idea or choose a different topic.</p>
            <button
              type="button"
              onClick={() => { setQuery(""); setCategory("All"); }}
              className="mt-6 border border-neon px-4 py-2 font-mono text-sm text-neon transition-colors hover:bg-neon/10 focus-visible:outline-2 focus-visible:outline-neon"
            >
              Reset filters
            </button>
          </div>
        )}

        <p className="mt-8 max-w-3xl text-sm leading-6 text-muted-foreground">
          These are personal learning notes, edited for clarity. They summarize session ideas and speakers’ perspectives rather than serving as professional, legal, or financial advice.
        </p>
      </main>

      <ContactSection />
    </div>
  );
}
