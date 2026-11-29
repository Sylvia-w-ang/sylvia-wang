import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { ContactSection, Reveal } from "@/components/site";
import { Button } from "@/components/ui/button";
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
  const [category, setCategory] = useState("All");
  const filteredNotes = filterEventNotes("", category);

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
              My <span className="text-gradient">interdisciplinary exploration</span> notes
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              {"\n"}
            </p>
          </Reveal>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-28">
        <section aria-label="Find notes" className="mb-12">
          <div className="flex flex-wrap gap-2" aria-label="Filter notes by topic">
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
            {filteredNotes.map((note) => (
              <Link
                key={note.slug}
                to="/notes/$slug"
                params={{ slug: note.slug }}
                className="group grid items-center gap-5 border-t border-border py-7 transition-colors hover:bg-surface/40 focus-visible:outline-2 focus-visible:outline-neon md:grid-cols-[minmax(0,1fr)_200px_24px] md:gap-7"
              >
                {note.cover && <div className="overflow-hidden border-b-2 border-neon/40 md:col-start-2 md:row-start-1">
                  <img src={note.cover.src} alt={note.cover.alt} width={note.cover.width} height={note.cover.height} loading="lazy" className={`aspect-video w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 md:aspect-[4/3] ${note.cover.className}`} />
                </div>}
                <div className="min-w-0 md:col-start-1 md:row-start-1">
                  <div className="mb-3 font-mono text-xs uppercase tracking-wider text-lime">{note.date}</div>
                  <h2 className="max-w-3xl text-xl font-semibold leading-snug transition-colors group-hover:text-neon md:text-2xl">{note.event}</h2>
                  <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{note.topics.join(" · ")}</p>
                  <div className="mt-3 font-mono text-xs text-amber">
                    <span>{note.categories.join(" · ")}</span>
                  </div>
                </div>
                <ArrowUpRight aria-hidden="true" className="hidden size-6 text-neon transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:col-start-3 md:row-start-1 md:block" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="border-y border-border py-16 text-center">
            <p className="text-xl font-semibold">No notes found.</p>
            <p className="mt-2 text-muted-foreground">Choose a different topic.</p>
             <Button variant="outline"
              type="button"
              onClick={() => setCategory("All")}
              className="mt-6 border border-neon px-4 py-2 font-mono text-sm text-neon transition-colors hover:bg-neon/10 focus-visible:outline-2 focus-visible:outline-neon"
            >
              Reset filters
             </Button>
          </div>
        )}

        <p className="mt-8 max-w-3xl text-sm leading-6 text-muted-foreground">
          
        </p>
      </main>

      <ContactSection />
    </div>
  );
}
