import { Reveal } from "@/components/site";

export type ProjectMediaItem = {
  type: "image" | "video";
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  poster?: string;
};

export function ProjectMedia({ items, layout }: { items: ProjectMediaItem[]; layout?: "collage" | undefined }) {
  const collage = layout === "collage";
  return <section aria-label="Project photos and demonstrations" className="mt-12 border-t border-border pt-8">
    <Reveal motion="photo">
    <div className={collage ? "project-media-collage" : "grid gap-8"} data-count={items.length}>
      {items.map((item) => <figure key={item.src} className="scrapbook-photo min-w-0">
        {item.type === "video" ? <video
          src={item.src} poster={item.poster} aria-label={item.alt}
          width={item.width} height={item.height}
          autoPlay muted loop playsInline controls preload="metadata"
          className={collage ? "project-media-collage-content" : "mx-auto max-h-[560px] w-full object-contain"}
        /> : <img src={item.src} alt={item.alt} width={item.width} height={item.height}
          loading="lazy" className={collage ? "project-media-collage-content" : "max-h-[640px] w-full object-contain"} />}
        {item.caption && <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.caption}</figcaption>}
      </figure>)}
    </div>
    </Reveal>
  </section>;
}