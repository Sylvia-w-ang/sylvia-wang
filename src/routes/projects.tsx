import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, Tilt, ContactSection } from "@/components/site";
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
      <header className="relative flex min-h-[52vh] items-center">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-36">
          <Reveal>
            <p className="font-mono text-sm text-lime">// projects.deploy()</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 text-5xl font-bold leading-[0.95] tracking-tight md:text-8xl">
              Things I <span className="text-gradient">build.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Startups, prototypes and competition builds across AI, biomedical, aerospace and hardware.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full glass px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:border-neon hover:text-neon">
              ← Back to home
            </Link>
          </Reveal>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}>
              {(() => {
                const card = (
                  <Tilt className="h-full p-8">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-lime">{p.tag}</span>
                      <span className="text-muted-foreground">0{i + 1}</span>
                    </div>
                    <h3 className="mt-4 text-3xl font-bold transition-colors group-hover:text-neon">{p.title}</h3>
                    <p className="text-muted-foreground">{p.sub}</p>
                    <p className="mt-4 leading-relaxed">{p.body}</p>
                    {p.award && <p className="mt-4 rounded-lg border border-amber/40 px-3 py-2 font-mono text-xs text-amber">★ {p.award}</p>}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((s) => <span key={s} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">{s}</span>)}
                    </div>
                    {p.link && (
                      <span className="mt-6 inline-flex items-center gap-2 border-b border-neon/40 pb-1 font-mono text-xs uppercase tracking-widest text-neon transition-all group-hover:gap-3 group-hover:border-neon">
                        {p.link.label} <span aria-hidden>↗</span>
                      </span>
                    )}
                  </Tilt>
                );
                return p.link ? (
                  <a href={p.link.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — ${p.link.label}`} className="block h-full focus-visible:outline-2 focus-visible:outline-neon">
                    {card}
                  </a>
                ) : card;
              })()}
            </Reveal>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
