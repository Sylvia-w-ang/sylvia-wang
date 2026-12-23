import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { awardCategories, type AwardPhoto } from "@/data/awards";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { DirectionalArrow } from "@/components/ui/directional-arrow";

const collections = ["athletics", "arts"].map((id) => {
  const category = awardCategories.find((item) => item.id === id)!;
  return { id, title: category.title, photos: category.groups.flatMap((group) => group.photos ?? []) };
});

export function AchievementGallery() {
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<AwardPhoto | null>(null);

  return (
    <section aria-label="Athletics and Arts photo gallery" className="achievement-gallery" data-paused={paused || selected !== null}>
      <header className="achievement-gallery-header">
        <div>
          <p className="font-mono text-xs text-lime">// beyond.the.awards</p>
          <h3 className="mt-3 text-2xl font-semibold text-gradient md:text-3xl">Athletics &amp; Arts</h3>
        </div>
        <Button variant="outline" size="sm" onClick={() => setPaused((current) => !current)}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {paused ? "Play gallery" : "Pause gallery"}
        </Button>
      </header>
      {collections.map((collection) => (
        <div key={collection.id} className="achievement-gallery-row" data-collection={collection.id}>
          <div className="achievement-gallery-label">
            <h4 className="font-mono text-xs text-muted-foreground">{collection.title}</h4>
            <span className="font-mono text-xs text-muted-foreground">{String(collection.photos.length).padStart(2, "0")} photos</span>
          </div>
          <div className="achievement-gallery-window">
            <div className="achievement-gallery-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="achievement-gallery-group" aria-hidden={copy === 1 ? true : undefined}>
                  {[0, 1].flatMap((repeat) => collection.photos.map((photo) => {
                    const decorative = copy === 1 || repeat === 1;
                    const image = <img src={photo.src} alt={decorative ? "" : photo.alt} width={photo.width} height={photo.height} loading="lazy" draggable={false} />;
                    return decorative ? (
                      <button key={`${repeat}-${photo.src}`} type="button" tabIndex={-1} aria-hidden="true" className="achievement-gallery-photo" onClick={() => setSelected(photo)}>
                        {image}
                        <span className="achievement-gallery-caption">{photo.label}<DirectionalArrow /></span>
                      </button>
                    ) : (
                      <button key={`${repeat}-${photo.src}`} type="button" className="achievement-gallery-photo" aria-label={`View ${photo.label}`} onClick={() => setSelected(photo)}>
                        {image}
                        <span className="achievement-gallery-caption">{photo.label}<DirectionalArrow /></span>
                      </button>
                    );
                  }))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="achievement-gallery-dialog">
          {selected && <>
            <DialogTitle className="pr-8 text-foreground">{selected.label}</DialogTitle>
            <DialogDescription className="sr-only">{selected.alt}</DialogDescription>
            <img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} className="achievement-gallery-original" />
          </>}
        </DialogContent>
      </Dialog>
    </section>
  );
}