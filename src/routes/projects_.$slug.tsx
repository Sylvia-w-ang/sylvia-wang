import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, ContactSection } from "@/components/site";
import { projects } from "@/data/projects";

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
    <Button asChild variant="link" className="mt-6 px-0"><Link to="/projects"><ArrowLeft /> All projects</Link></Button>
  </main>;
}

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const [role, date] = project.tag.split(" · ");
  const sections = project.details ?? [{ heading: "Project overview", body: project.body }];
  return (
    <main className="min-h-screen text-foreground">
      <header className="relative border-b border-border">
        <div className="grid-bg pointer-events-none absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-28 md:pb-16 md:pt-32">
          <Button asChild variant="link" className="mb-10 px-0 text-muted-foreground hover:text-neon">
            <Link to="/projects"><ArrowLeft /> All projects</Link>
          </Button>
          <Reveal>
            <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-lime">{project.sub}</p>
            <h1 className="mt-4 max-w-4xl break-words text-4xl font-bold leading-tight md:text-6xl">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.body}</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap items-start justify-between gap-6 border-t border-border pt-6">
            <dl className="flex flex-wrap gap-x-12 gap-y-5">
              <div><dt className="font-mono text-xs uppercase text-muted-foreground">Role</dt><dd className="mt-2 text-sm">{role}</dd></div>
              <div><dt className="font-mono text-xs uppercase text-muted-foreground">Timeline</dt><dd className="mt-2 text-sm">{date}</dd></div>
            </dl>
            {project.link && <Button asChild variant="outline" className="border-neon/40 bg-surface text-neon hover:bg-neon/10 hover:text-neon">
              <a href={project.link.href} target="_blank" rel="noopener noreferrer">{project.link.label}<ArrowUpRight /></a>
            </Button>}
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-20">
          <div className="min-w-0 space-y-10">
            {sections.map((section) => <Reveal key={section.heading}>
              <section className="border-b border-border pb-10">
                <h2 className="text-xl font-semibold md:text-2xl">{section.heading}</h2>
                <p className="mt-4 max-w-prose text-base leading-8 text-muted-foreground">{section.body}</p>
                {section.points && <ul className="mt-4 max-w-prose list-disc space-y-3 pl-5 text-base leading-8 text-muted-foreground marker:text-neon">
                  {section.points.map((point) => <li key={point} className="pl-2">{point}</li>)}
                </ul>}
              </section>
            </Reveal>)}
          </div>
          <aside className="space-y-10">
            <section>
              <h2 className="font-mono text-xs uppercase tracking-wide text-lime">Methods & tools</h2>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">{project.stack.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </section>
            {project.award && <section className="border-t border-border pt-6">
              <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-amber"><Award className="size-4 shrink-0" /> Recognition</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.award}</p>
            </section>}
          </aside>
        </div>
        <Button asChild variant="link" className="mt-12 px-0"><Link to="/projects"><ArrowLeft /> All projects</Link></Button>
      </div>
      <ContactSection />
    </main>
  );
}