export type ProjectMediaItem = {
  type: "image" | "video";
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  poster?: string;
};

export function ProjectMedia({ items }: { items: ProjectMediaItem[] }) {
  return <section aria-label="Project photos and demonstrations" className="mt-12 border-t border-border pt-8">
    <div className="grid gap-8">
      {items.map((item) => <figure key={item.src} className="min-w-0">
        {item.type === "video" ? <video
          src={item.src} poster={item.poster} aria-label={item.alt}
          width={item.width} height={item.height}
          autoPlay muted loop playsInline controls preload="metadata"
          className="mx-auto max-h-[560px] w-full border border-border bg-surface object-contain"
        /> : <img src={item.src} alt={item.alt} width={item.width} height={item.height}
          loading="lazy" className="max-h-[640px] w-full border border-border bg-surface object-contain" />}
        <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.caption}</figcaption>
      </figure>)}
    </div>
  </section>;
}