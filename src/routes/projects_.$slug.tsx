import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal, ContactSection } from "@/components/site";
import { DetailNavigation } from "@/components/detail-navigation";
import { ProjectDetailContent } from "@/components/project-detail";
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
      { name: "description", content: loaderData?.body || "Explore engineering projects by Sylvia Wang." },
      { property: "og:title", content: loaderData ? `${loaderData.title} — Sylvia Wang` : "Project unavailable — Sylvia Wang" },
      { property: "og:description", content: loaderData?.body || "Explore engineering projects by Sylvia Wang." },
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

function ProjectDetailPage() {
  const project = Route.useLoaderData();
  const [role, tagDate] = (project.tag ?? "").split(" · ");
  const date = project.timeline ?? tagDate;
  const hasLinks = Boolean(project.links?.length);
  return (
    <main className="min-h-screen text-foreground">
      <header className="relative border-b border-border">
        <div className="mx-auto max-w-6xl px-6 pb-14 pt-28 md:pb-16 md:pt-32">
          <div className="mb-10"><DetailNavigation kind="projects" slug={project.slug} items={projects} /></div>
          <Reveal>
            {project.sub && <p className="font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">{project.sub}</p>}
            <h1 className="text-gradient mt-4 max-w-4xl break-words text-4xl font-bold leading-tight md:text-6xl">{project.title}</h1>
            {project.body && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.body}</p>}
          </Reveal>
          {(role || date || hasLinks) && <div className="mt-10 flex flex-wrap items-start justify-between gap-6 border-t border-border pt-6">
            {(role || date) && <dl className="flex flex-wrap gap-x-12 gap-y-5">
              {role && <div><dt className="font-mono text-xs uppercase text-muted-foreground">Role</dt><dd className="mt-2 text-sm">{role}</dd></div>}
              {date && <div><dt className="font-mono text-xs uppercase text-muted-foreground">Timeline</dt><dd className="mt-2 text-sm">{date}</dd></div>}
            </dl>}
            {hasLinks && <div className="flex flex-wrap gap-3">
              {project.links?.map((link) => <Button asChild key={link.href} variant="outline" className="border-neon/40 bg-surface text-neon hover:bg-neon/10 hover:text-neon">
                <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<DirectionalArrow direction="external" /></a>
              </Button>)}
            </div>}
          </div>}
        </div>
      </header>
      <ProjectDetailContent project={project} />
      <ContactSection showSkyline={false} />
    </main>
  );
}
