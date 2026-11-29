import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { Reveal, ContactSection } from "@/components/site";
import { Button } from "@/components/ui/button";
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
              Things I <span className="text-gradient">build.</span>
            </h1>
          </Reveal>
          <Reveal delay={300}>
            <Button asChild variant="link" className="mt-6 px-0 text-muted-foreground hover:text-neon"><Link to="/"><ArrowLeft /> Back to home</Link></Button>
          </Reveal>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 100} className="h-full">
              <Link to="/projects/$slug" params={{ slug: p.slug }} aria-label={`Explore ${p.title}`} className="group flex h-full flex-col rounded-lg border border-border bg-surface/80 p-6 transition-colors duration-300 hover:border-neon/60 hover:bg-surface focus-visible:outline-2 focus-visible:outline-neon md:p-8">
                <p className="font-mono text-xs leading-relaxed text-lime">{p.sub}</p>
                <h2 className="mt-3 break-words text-2xl font-semibold leading-tight transition-colors group-hover:text-neon md:text-3xl">{p.title}</h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground">{p.tagline}</p>
                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-sm leading-relaxed text-foreground">{p.tag.split(" · ")[0]}</p>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">{p.tag.split(" · ")[1]}</p>
                </div>
                {p.award && <p className="mt-4 flex items-start gap-2 text-xs leading-6 text-amber"><Award className="mt-1 size-4 shrink-0" />{p.award}</p>}
                <div className="mt-auto pt-7">
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-neon">Explore project<ArrowRight className="size-4 transition-transform motion-safe:group-hover:translate-x-1" /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
