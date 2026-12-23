import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { awardCategories, type AwardPhoto } from "@/data/awards";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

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
        <Button variant="ghost" size="icon" aria-label={paused ? "Play gallery" : "Pause gallery"} onClick={() => setPaused((current) => !current)}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </Button>
      </header>
      {collections.map((collection) => (
        <div key={collection.id} className="achievement-gallery-row" data-collection={collection.id}>
          <div className="achievement-gallery-window">
            <div className="achievement-gallery-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="achievement-gallery-group" aria-hidden={copy === 1 ? true : undefined}>
                  {[0, 1].flatMap((repeat) => collection.photos.map((photo) => {
                    const decorative = copy === 1 || repeat === 1;
                    const image = <img src={photo.src} alt={decorative ? "" : photo.alt} width={photo.width} height={photo.height} loading="lazy" draggable={false} />;
                    return decorative ? (
                      <button key={`${repeat}-${photo.src}`} type="button" tabIndex={-1} aria-hidden="true" className="achievement-gallery-photo" style={{ aspectRatio: `${photo.width} / ${photo.height}` }} onClick={() => setSelected(photo)}>
                        {image}
                      </button>
                    ) : (
                      <button key={`${repeat}-${photo.src}`} type="button" className="achievement-gallery-photo" style={{ aspectRatio: `${photo.width} / ${photo.height}` }} aria-label={`View ${photo.label}`} onClick={() => setSelected(photo)}>
                        {image}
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
            <DialogTitle className="sr-only">{selected.label}</DialogTitle>
            <DialogDescription className="sr-only">{selected.alt}</DialogDescription>
            <img src={selected.src} alt={selected.alt} width={selected.width} height={selected.height} className="achievement-gallery-original" />
          </>}
        </DialogContent>
      </Dialog>
    </section>
  );
}