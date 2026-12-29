import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { awardCategories, type AwardPhoto } from "@/data/awards";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import stancePhoto from "@/assets/taekwondo-poomsae-stance.jpg.asset.json";
import pairPhoto from "@/assets/taekwondo-pair-high-kicks.jpg.asset.json";
import sideKickPhoto from "@/assets/taekwondo-poomsae-side-kick.jpg.asset.json";
import frontKickPhoto from "@/assets/taekwondo-front-high-kick.jpg.asset.json";
import portraitPhoto from "@/assets/taekwondo-competition-portrait.jpg.asset.json";
import bowPhoto from "@/assets/taekwondo-competition-bow.jpg.asset.json";

const additionalPhotos: AwardPhoto[] = [
  { src: stancePhoto.url, alt: "Taekwondo competitor balancing on one leg during Poomsae", width: 960, height: 960, label: "Taekwondo Poomsae stance", slot: "a" },
  { src: pairPhoto.url, alt: "Two Taekwondo competitors performing synchronized high kicks", width: 1920, height: 1282, label: "Taekwondo pair high kicks", slot: "a" },
  { src: sideKickPhoto.url, alt: "Taekwondo competitor performing a high side kick", width: 1495, height: 1920, label: "Taekwondo Poomsae side kick", slot: "a" },
  { src: frontKickPhoto.url, alt: "Taekwondo competitor performing a high front kick", width: 1282, height: 1920, label: "Taekwondo front high kick", slot: "a" },
  { src: portraitPhoto.url, alt: "Taekwondo competitor standing in uniform at a competition", width: 1398, height: 1920, label: "Taekwondo competition portrait", slot: "a" },
  { src: bowPhoto.url, alt: "Taekwondo competitor bowing on the competition mat", width: 1282, height: 1920, label: "Taekwondo competition bow", slot: "a" },
];

const athletics = awardCategories.find((item) => item.id === "athletics")!;
const arts = awardCategories.find((item) => item.id === "arts")!.groups.flatMap((group) => group.photos ?? []);
const taekwondo = [...(athletics.groups[0]?.photos ?? []), ...additionalPhotos];
const otherSports = athletics.groups.slice(1).flatMap((group) => group.photos ?? []);
const contrasts = arts.flatMap((photo, index) => otherSports[index] ? [photo, otherSports[index]!] : [photo]);
const mixedPhotos = taekwondo.flatMap((photo, index) => contrasts[index] ? [photo, contrasts[index]!] : [photo]);
const uniquePhotos = mixedPhotos.filter((photo, index) => mixedPhotos.findIndex((item) => item.src === photo.src) === index);
const split = Math.ceil(uniquePhotos.length / 2);
const collections = [uniquePhotos.slice(0, split), uniquePhotos.slice(split)].map((photos, index) => {
  return { id: index === 0 ? "athletics" : "arts", photos };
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
              <div className="achievement-gallery-group">
                {collection.photos.map((photo) => (
                  <button key={photo.src} type="button" className="achievement-gallery-photo scrapbook-photo" style={{ aspectRatio: `${photo.width} / ${photo.height}` }} aria-label={`View ${photo.label}`} onClick={() => setSelected(photo)}>
                    <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" draggable={false} />
                  </button>
                ))}
              </div>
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