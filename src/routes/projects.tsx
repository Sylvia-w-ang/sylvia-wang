import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { Reveal, ContactSection } from "@/components/site";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { SingleLineText } from "@/components/single-line-text";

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
        <div className="grid grid-cols-1 gap-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 100} className="h-full">
              <Link to="/projects/$slug" params={{ slug: p.slug }} aria-label={`Explore ${p.title}`} className="group grid h-full grid-cols-[minmax(0,1fr)_20px] items-center gap-x-4 gap-y-3 rounded-lg border border-border bg-surface/80 p-5 transition-colors duration-300 hover:border-neon/60 hover:bg-surface focus-visible:outline-2 focus-visible:outline-neon md:grid-cols-[minmax(0,1fr)_240px_20px] md:gap-x-8 md:px-6">
                <div className="min-w-0">
                  {p.sub && <p className="font-mono text-xs leading-relaxed text-lime">{p.sub}</p>}
                  <h2 className="mt-1 break-words text-xl font-semibold leading-tight transition-colors group-hover:text-neon md:text-2xl">{p.slug === "biomedical-wearable" ? <SingleLineText text={p.title} /> : p.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.slug === "biomedical-wearable" ? <SingleLineText text={p.tagline} /> : p.tagline}</p>
                  {p.award && <p className="mt-2 flex items-start gap-2 text-xs leading-5 text-amber"><Award className="mt-0.5 size-4 shrink-0" />{p.award}</p>}
                </div>
                <div className="col-start-1 row-start-2 min-w-0 border-t border-border pt-3 md:col-start-2 md:row-start-1 md:border-t-0 md:pt-0">
                  <p className="text-sm leading-relaxed text-foreground">{p.tag.split(" · ")[0]}</p>
                  <p className="mt-1 font-mono text-xs leading-relaxed text-muted-foreground">{p.tag.split(" · ")[1]}</p>
                </div>
                <ArrowRight aria-hidden="true" className="col-start-2 row-start-1 size-5 text-neon transition-transform motion-safe:group-hover:translate-x-1 md:col-start-3" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
