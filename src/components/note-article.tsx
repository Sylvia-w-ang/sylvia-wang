import type { NoteBlock, EventNote } from "@/data/notes";

function Block({ block }: { block: NoteBlock }) {
  if (block.type === "paragraph") {
    return <p className="max-w-3xl text-base leading-8 text-muted-foreground">{block.text}</p>;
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
    <div className="overflow-x-auto border-y border-border" tabIndex={0} role="region" aria-label="Historical uses of the Notwithstanding Clause">
      <table className="w-full min-w-[900px] border-collapse text-left text-sm">
        <thead className="bg-surface/80 font-mono text-xs uppercase tracking-wider text-lime">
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
      {note.takeaway && <div className="border-l-2 border-lime bg-surface/50 px-5 py-5 md:px-7">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">Key takeaway</p>
        <p className="mt-3 max-w-3xl text-lg font-medium leading-8 text-foreground">{note.takeaway}</p>
      </div>}

      <div className="mt-14 space-y-16 md:mt-20 md:space-y-20">
        {note.sections.map((section, index) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 border-t border-border pt-7">
            <div className="mb-7 grid gap-2 md:grid-cols-[44px_minmax(0,1fr)] md:gap-5">
              <span className="font-mono text-xs text-neon">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-2xl font-semibold leading-tight text-foreground md:text-3xl">{section.title}</h2>
                {section.speaker && <p className="mt-2 font-mono text-sm text-amber">{section.speaker}</p>}
              </div>
            </div>
            <div className="space-y-7 md:ml-[64px]">
              {section.blocks.map((block, blockIndex) => (
                <Block key={`${section.id}-${blockIndex}`} block={block} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
