import { DirectionalArrow } from "@/components/ui/directional-arrow";
import type { NoteBlock, EventNote } from "@/data/notes";
import { Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site";

export function NoteBlockContent({ block }: { block: NoteBlock }) {
  if (block.type === "image") {
    return (
      <figure className="scrapbook-photo scrapbook-document max-w-3xl">
        <a href={block.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${block.alt}`} title="Open full-size image"
          className="group relative block focus-visible:outline-2 focus-visible:outline-neon">
          <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" decoding="async" className="block h-auto w-full object-contain" />
          <span aria-hidden="true" className="absolute right-3 top-3 flex size-8 items-center justify-center border border-border bg-background/90 text-neon transition-colors group-hover:bg-surface"><Maximize2 className="size-4" /></span>
        </a>
        <figcaption className="mt-3 border-l border-neon/40 pl-3 text-xs leading-5 text-muted-foreground">{block.alt}</figcaption>
      </figure>
    );
  }

  if (block.type === "link") {
    return <Button asChild variant="link" className="h-auto max-w-full justify-start whitespace-normal p-0 text-left text-sm leading-6 text-neon"><a href={block.url} target="_blank" rel="noopener noreferrer">{block.label}<DirectionalArrow direction="external" /></a></Button>;
  }

  if (block.type === "subheading") {
    return <h4 className="max-w-3xl text-lg font-semibold text-foreground">{block.text}</h4>;
  }

  if (block.type === "paragraph") {
    return <p className="max-w-3xl text-base leading-8 text-muted-foreground">{block.text}</p>;
  }

  if (block.type === "numbered") {
    return <ol className="max-w-3xl list-decimal space-y-4 pl-6 text-base leading-8 text-muted-foreground marker:font-mono marker:text-neon">
      {block.items.map((item) => <li key={item} className="pl-2">{item}</li>)}
    </ol>;
  }

  if (block.type === "code") {
    return <pre className="max-w-3xl overflow-x-auto border border-border bg-surface p-5 font-mono text-sm leading-7 text-foreground" tabIndex={0} role="region" aria-label={block.language ? `${block.language} code` : "Code"}><code>{block.code}</code></pre>;
  }

  if (block.type === "bullets") {
    return (
      <ul className="max-w-3xl space-y-4">
        {block.items.map((item) => (
          <li key={item} className="grid grid-cols-[8px_minmax(0,1fr)] gap-4 text-base leading-7 text-muted-foreground">
            <span aria-hidden="true" className="mt-[11px] size-1.5 bg-neon" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="overflow-x-auto border-y border-border" tabIndex={0} role="region" aria-label={`Comparison: ${block.headers.join(", ")}`}>
      <table className={`w-full border-collapse text-left text-sm ${block.headers.length > 3 ? "min-w-[900px]" : "min-w-[560px]"}`}>
        <thead className="bg-surface/80 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <tr>
            {block.headers.map((header) => (
              <th key={header} scope="col" className="border-b border-border px-4 py-4 font-medium">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => (
            <tr key={`${row[0]}-${row[1]}-${row[2]}`} className="align-top transition-colors hover:bg-muted/30">
              {row.map((cell, index) => (
                <td key={`${index}-${cell}`} className="border-b border-border px-4 py-4 leading-6 text-muted-foreground last:text-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NoteArticle({ note }: { note: EventNote }) {
  return (
    <article className="min-w-0">
      {note.takeaway && <div className="border-l-2 border-border bg-surface/50 px-5 py-5 md:px-7">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Key takeaway</p>
        <p className="mt-3 max-w-3xl text-lg font-medium leading-8 text-foreground">{note.takeaway}</p>
      </div>}

      <div className="mt-14 space-y-16 md:mt-20 md:space-y-20">
        {note.sections.map((section, index) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-border pt-7">
            <Reveal motion="lift" className="mb-7 grid gap-2 md:grid-cols-[44px_minmax(0,1fr)] md:gap-5">
              <span className="font-mono text-xs text-neon">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-2xl font-semibold leading-tight text-foreground md:text-3xl">{section.title}</h2>
                {section.speaker && <p className="mt-2 font-mono text-sm text-muted-foreground">{section.speaker}</p>}
              </div>
            </Reveal>
            <div className="space-y-7 md:ml-[64px]">
              {section.blocks.map((block, blockIndex) => (
                <Reveal key={`${section.id}-${blockIndex}`} motion={block.type === "image" ? "photo" : "lift"}>
                  <NoteBlockContent block={block} />
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
