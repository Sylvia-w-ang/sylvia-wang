import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DirectionalArrow } from "@/components/ui/directional-arrow";

export function DetailNavigation({ kind, slug, items }: {
  kind: "projects" | "notes";
  slug: string;
  items: readonly { slug: string; title: string }[];
}) {
  const index = items.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? items[index - 1] : undefined;
  const next = index >= 0 ? items[index + 1] : undefined;
  const noun = kind === "projects" ? "project" : "note";
  const destination = kind === "projects" ? "/projects/$slug" : "/notes/$slug";

  return <nav aria-label={kind === "projects" ? "Project navigation" : "Note navigation"} className="flex flex-wrap items-center justify-between gap-4">
    <Button asChild variant="link" className="px-0 text-muted-foreground hover:text-neon">
      <Link to="/" hash={kind}><DirectionalArrow direction="left" />All {kind}</Link>
    </Button>
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs tabular-nums text-muted-foreground">{index + 1} / {items.length}</span>
      {previous ? <Button asChild variant="outline" size="icon" title={`Previous ${noun}: ${previous.title}`}>
        <Link to={destination} params={{ slug: previous.slug }} aria-label={`Previous ${noun}: ${previous.title}`}><DirectionalArrow direction="left" /></Link>
      </Button> : <Button variant="outline" size="icon" disabled aria-label={`Previous ${noun}`} title={`Previous ${noun}`}><DirectionalArrow direction="left" /></Button>}
      {next ? <Button asChild variant="outline" size="icon" title={`Next ${noun}: ${next.title}`}>
        <Link to={destination} params={{ slug: next.slug }} aria-label={`Next ${noun}: ${next.title}`}><DirectionalArrow /></Link>
      </Button> : <Button variant="outline" size="icon" disabled aria-label={`Next ${noun}`} title={`Next ${noun}`}><DirectionalArrow /></Button>}
    </div>
  </nav>;
}