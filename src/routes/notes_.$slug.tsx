import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { NoteArticle } from "@/components/note-article";
import { NoteSectionNav } from "@/components/note-section-nav";
import { Button } from "@/components/ui/button";
import { eventNotes, getEventNote } from "@/data/notes";

export const Route = createFileRoute("/notes_/$slug")({
  loader: ({ params }) => {
    const note = getEventNote(params.slug);
    if (!note) throw notFound();
    return note;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.event} — Sylvia Wang` : "Event Note — Sylvia Wang" },
      { name: "description", content: loaderData?.summary ?? "An event note from Sylvia Wang's learning journal." },
      { property: "og:title", content: loaderData ? `${loaderData.event} — Sylvia Wang` : "Event Note — Sylvia Wang" },
      { property: "og:description", content: loaderData?.summary ?? "Notes and ideas from an event attended by Sylvia Wang." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventNotePage,
});

function EventNotePage() {
  const note = Route.useLoaderData();
  const index = eventNotes.findIndex((item) => item.slug === note.slug);
  const previous = eventNotes[index - 1];
  const next = eventNotes[index + 1];

  return (
    <div className="relative min-h-screen overflow-x-clip text-foreground">
      <header className="relative border-b border-border">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-28 md:pb-20 md:pt-32">
          <Link to="/notes" className="inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-neon focus-visible:outline-2 focus-visible:outline-neon">
            <ArrowLeft className="size-4" /> All notes
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-lime">
            <span>{note.date}</span>
            <span aria-hidden="true" className="text-border">/</span>
            <span>{note.categories.join(" · ")}</span>
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.1] md:text-6xl">{note.title}</h1>
          <p className="mt-4 max-w-3xl font-mono text-xs uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
            <span className="text-foreground">{note.host}</span>
          </p>
          {note.summary && <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{note.summary}</p>}
          {note.eventUrl && <Button asChild variant="link" className="mt-5 h-auto p-0 font-mono text-xs text-neon"><a href={note.eventUrl} target="_blank" rel="noopener noreferrer">Event page<ArrowUpRight aria-hidden="true" className="size-4" /></a></Button>}
          {note.cover && <figure className="mt-10 overflow-hidden border-b-2 border-neon/50">
            <img src={note.cover.src} alt={note.cover.alt} width={note.cover.width} height={note.cover.height} fetchPriority="high" className={`aspect-[4/3] w-full object-cover md:aspect-[16/7] ${note.cover.className}`} />
          </figure>}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-[240px_minmax(0,1fr)] md:gap-12 lg:gap-16">
          <NoteSectionNav key={note.slug} sections={note.sections} />

          <NoteArticle note={note} />
        </div>

        <nav aria-label="More event notes" className="mt-20 grid border-y border-border md:grid-cols-2">
          {previous ? (
            <Link to="/notes/$slug" params={{ slug: previous.slug }} className="group border-b border-border py-6 pr-6 md:border-b-0 md:border-r">
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground"><ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> Previous notes</span>
              <span className="mt-3 block font-semibold leading-6 transition-colors group-hover:text-neon">{previous.event}</span>
            </Link>
          ) : <span className="hidden md:block" />}
          {next ? (
            <Link to="/notes/$slug" params={{ slug: next.slug }} className="group py-6 md:pl-6 md:text-right">
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground md:justify-end">Next notes <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              <span className="mt-3 block font-semibold leading-6 transition-colors group-hover:text-neon">{next.event}</span>
            </Link>
          ) : (
            <Link to="/notes" className="group py-6 md:pl-6 md:text-right">
              <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground md:justify-end">Back to the notebook <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              <span className="mt-3 block font-semibold transition-colors group-hover:text-neon">Explore all six events</span>
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
