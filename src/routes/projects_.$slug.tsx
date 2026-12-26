import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, ContactSection } from "@/components/site";
import { projects } from "@/data/projects";
import { ProjectParagraphs } from "@/components/project-paragraphs";
import { ProjectNotebook } from "@/components/project-notebook";
import { BilingualProjectNotebook } from "@/components/bilingual-project-notebook";
import { ProjectMedia } from "@/components/project-media";

export const Route = createFileRoute("/projects_/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} — Sylvia Wang` : "Project unavailable — Sylvia Wang" },
      { name: "description", content: loaderData?.body ?? "Explore engineering projects by Sylvia Wang." },
      { property: "og:title", content: loaderData ? `${loaderData.title} — Sylvia Wang` : "Project unavailable — Sylvia Wang" },
      { property: "og:description", content: loaderData?.body ?? "Explore engineering projects by Sylvia Wang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
    ],
  }),
  component: ProjectDetailPage,
  notFoundComponent: () => <ProjectUnavailable title="Project not found" />,
  errorComponent: () => <ProjectUnavailable title="This project couldn’t be loaded" />,
});

function ProjectUnavailable({ title }: { title: string }) {
  return <main className="mx-auto min-h-[65vh] max-w-6xl px-6 pb-20 pt-36">
    <h1 className="text-3xl font-bold">{title}</h1>
    <Button asChild variant="link" className="mt-6 px-0"><Link to="/" hash="projects"><DirectionalArrow direction="left" /> All projects</Link></Button>
  </main>;
}

function ProjectNavigation({ slug }: { slug: string }) {
  const index = projects.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index >= 0 ? projects[index + 1] : undefined;

  return <nav aria-label="Project navigation" className="flex flex-wrap items-center justify-between gap-4">
    <Button asChild variant="link" className="px-0 text-muted-foreground hover:text-neon">
      <Link to="/" hash="projects"><DirectionalArrow direction="left" /> All projects</Link>
    </Button>
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs text-muted-foreground">{index + 1} / {projects.length}</span>
      {previous ? <Button asChild variant="outline" size="icon" title={`Previous project: ${previous.title}`}>
        <Link to="/projects/$slug" params={{ slug: previous.slug }} aria-label={`Previous project: ${previous.title}`}><DirectionalArrow direction="left" /></Link>
      </Button> : <Button variant="outline" size="icon" disabled aria-label="Previous project" title="Previous project"><DirectionalArrow direction="left" /></Button>}
      {next ? <Button asChild variant="outline" size="icon" title={`Next project: ${next.title}`}>
        <Link to="/projects/$slug" params={{ slug: next.slug }} aria-label={`Next project: ${next.title}`}><DirectionalArrow /></Link>
      </Button> : <Button variant="outline" size="icon" disabled aria-label="Next project" title="Next project"><DirectionalArrow /></Button>}
    </div>
  </nav>;
}

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const [role, date] = (project.tag ?? "").split(" · ");
  const sections = project.details ?? (project.body && !project.notebook ? [{ heading: "Project overview", body: project.body }] : []);
  return (
    <main className="min-h-screen text-foreground">
      <header className="relative border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-28 md:pb-16 md:pt-32">
          <div className="mb-10"><ProjectNavigation slug={project.slug} /></div>
          <Reveal>
            <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-lime">{project.sub}</p>
            <h1 className="mt-4 max-w-4xl break-words text-4xl font-bold leading-tight md:text-6xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.body}</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap items-start justify-between gap-6 border-t border-border pt-6">
            {(role || date) && <dl className="flex flex-wrap gap-x-12 gap-y-5">
              {role && <div><dt className="font-mono text-xs uppercase text-muted-foreground">Role</dt><dd className="mt-2 text-sm">{role}</dd></div>}
              {date && <div><dt className="font-mono text-xs uppercase text-muted-foreground">Timeline</dt><dd className="mt-2 text-sm">{date}</dd></div>}
            </dl>}
            <div className="flex flex-wrap gap-3">
              {project.links?.map((link) => <Button asChild key={link.href} variant="outline" className="border-neon/40 bg-surface text-neon hover:bg-neon/10 hover:text-neon">
                <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<DirectionalArrow direction="external" /></a>
              </Button>)}
            </div>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-20">
          <ProjectParagraphs key={project.slug} sections={sections} />
          <aside className="space-y-10">
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wide text-lime">SKILLS APPLIED</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">{project.stack.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </section>
            {project.award && <section className="border-t border-border pt-6">
              <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-amber"><Award className="size-4 shrink-0" /> Recognition</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.award}</p>
            </section>}
          </aside>
        </div>
        {project.media && <ProjectMedia key={project.slug} items={project.media} layout={project.mediaLayout} />}
        {project.notebook && <ProjectNotebook key={project.slug} sections={project.notebook} title={project.notebookTitle ?? "Design notebook"} />}
        {project.bilingualNotebook && <BilingualProjectNotebook key={project.slug} notebook={project.bilingualNotebook} />}
        <div className="mt-12 border-t border-border pt-6"><ProjectNavigation slug={project.slug} /></div>
      </div>
      <ContactSection />
    </main>
  );
}