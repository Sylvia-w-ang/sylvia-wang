import { Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { BilingualProjectNotebook } from "@/components/bilingual-project-notebook";
import { DetailNavigation } from "@/components/detail-navigation";
import { NoteSectionNav } from "@/components/note-section-nav";
import { ProjectMedia } from "@/components/project-media";
import { ProjectNotebook } from "@/components/project-notebook";
import { ProjectParagraphs } from "@/components/project-paragraphs";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectDetailContent({ project }: { project: Project }) {
  const sections = project.details ?? (project.body && !project.notebook ? [{ heading: "Project overview", body: project.body }] : []);
  // A project with no separate detail sections lets its notebook carry the main description.
  const mainNotebook = project.notebook && sections.length === 0 ? project.notebook : undefined;

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-20">
        <div className="min-w-0">
          {mainNotebook
            ? <ProjectNotebook key={project.slug} sections={mainNotebook} title={project.notebookTitle ?? "Design notebook"} layout="main" />
            : <ProjectParagraphs key={project.slug} sections={sections} />}
        </div>
        <aside className={cn("space-y-10", mainNotebook && "lg:sticky lg:top-28 lg:self-start")}>
          {mainNotebook && project.links?.length && <div className="flex flex-wrap gap-3">
            {project.links.map((link) => <Button asChild key={link.href} variant="outline" className="border-neon/40 bg-surface text-neon hover:bg-neon/10 hover:text-neon">
              <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<DirectionalArrow direction="external" /></a>
            </Button>)}
          </div>}
          {mainNotebook && <NoteSectionNav key={project.slug} sections={mainNotebook} />}
          <section>
            <h2 className="font-mono text-xs uppercase tracking-wide text-muted-foreground">SKILLS APPLIED</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">{project.stack.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </section>
          {project.award && <section className="border-t border-border pt-6">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wide text-muted-foreground"><Award className="size-4 shrink-0" /> Recognition</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{project.award}</p>
          </section>}
        </aside>
      </div>
      {project.media && <ProjectMedia key={project.slug} items={project.media} layout={project.mediaLayout} />}
      {project.notebook && !mainNotebook && <ProjectNotebook key={project.slug} sections={project.notebook} title={project.notebookTitle ?? "Design notebook"} />}
      {project.bilingualNotebook && <BilingualProjectNotebook key={project.slug} notebook={project.bilingualNotebook} />}
      <div className="mt-12 border-t border-border pt-6"><DetailNavigation kind="projects" slug={project.slug} items={projects} /></div>
    </div>
  );
}
