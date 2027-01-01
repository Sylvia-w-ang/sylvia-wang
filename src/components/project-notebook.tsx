import { NoteBlockContent } from "@/components/note-article";
import { NoteSectionNav } from "@/components/note-section-nav";
import type { NoteBlock, NoteSection } from "@/data/notes";
import { Reveal } from "@/components/site";

function groupBlocks(blocks: NoteBlock[]) {
  const groups: NoteBlock[][] = [];
  for (const block of blocks) {
    const previous = groups.at(-1);
    if (block.type === "image" && previous?.[0]?.type === "image") previous.push(block);
    else groups.push([block]);
  }
  return groups;
}

function NotebookArticle({ sections }: { sections: NoteSection[] }) {
  return (
    <article className="min-w-0 space-y-14 [overflow-wrap:anywhere] md:space-y-20">
      {sections.map((section, index) => (
        <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-border pt-6">
          <p className="mb-3 font-mono text-xs text-neon">{String(index + 1).padStart(2, "0")}</p>
          <h3 className="mb-6 text-2xl font-semibold leading-tight">{section.title}</h3>
          <div className="space-y-7">
            {groupBlocks(section.blocks).map((group, groupIndex) => (
              <Reveal key={groupIndex} motion={group[0]?.type === "image" ? "photo" : "lift"} className={group.length > 1 && group[0]?.type === "image" ? "grid items-start gap-6 sm:grid-cols-2" : "space-y-7"}>
                {group.map((block, blockIndex) => <NoteBlockContent key={blockIndex} block={block} />)}
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </article>
  );
}

export function ProjectNotebook({ sections, title = "Design notebook", intro, controls, layout = "section" }: {
  sections: NoteSection[];
  title?: string;
  intro?: string;
  controls?: React.ReactNode;
  layout?: "section" | "main";
}) {
  if (layout === "main") {
    return (
      <section aria-labelledby="design-notebook-title" className="min-w-0">
        <h2 id="design-notebook-title" className="sr-only">{title}</h2>
        <NotebookArticle sections={sections} />
      </section>
    );
  }

  return (
    <section aria-labelledby="design-notebook-title" className="mt-16 border-t border-border pt-10 md:mt-20 md:pt-14">
      <div className="mb-10 flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0 flex-1 basis-64">
          <h2 id="design-notebook-title" className="text-gradient text-3xl font-semibold">{title}</h2>
          {intro && <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">{intro}</p>}
        </div>
        {controls}
      </div>
      <div className="grid gap-10 md:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <NoteSectionNav sections={sections} />
        <NotebookArticle sections={sections} />
      </div>
    </section>
  );
}
