import { useState } from "react";
import { Button } from "@/components/ui/button";
import taipeiImage from "@/assets/taipei-skyline.jpg.asset.json";
import vancouverImage from "@/assets/vancouver-canada-place.jpg.asset.json";
import torontoImage from "@/assets/toronto-cn-tower.jpg.asset.json";

const cities = [
  {
    name: "Taipei",
    country: "Taiwan",
    landmark: "Taipei 101 at sunset",
    image: taipeiImage,
    width: 1920,
    height: 1016,
    photographer: "JΛCK VIΞW",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Taipei_101_sunset_2012.jpg",
  },
  {
    name: "Vancouver",
    country: "Canada",
    landmark: "Canada Place and the downtown waterfront",
    image: vancouverImage,
    width: 1920,
    height: 1080,
    photographer: "Spyder212",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Canada_Place_with_Downtown_Vancouver,_British_Columbia,_Canada_Masson.jpg",
  },
  {
    name: "Toronto",
    country: "Canada",
    landmark: "The CN Tower and Toronto skyline at dusk",
    image: torontoImage,
    width: 1920,
    height: 1346,
    photographer: "Wladyslaw",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Toronto_-_ON_-_Skyline_bei_Nacht.jpg",
  },
] as const;

type CityName = (typeof cities)[number]["name"];

export function CityScenes() {
  const [selected, setSelected] = useState<CityName>("Toronto");
  const active = cities.find((city) => city.name === selected) ?? cities[2];

  return (
    <section aria-label="City views" className="mx-auto max-w-6xl px-6 pb-20 md:pb-24">
      <div className="relative min-h-[440px] overflow-hidden border border-border bg-surface shadow-2xl sm:min-h-[480px]">
        {cities.map((city) => {
          const isActive = city.name === selected;
          return (
            <img
              key={city.name}
              src={city.image.url}
              alt={isActive ? city.landmark : ""}
              aria-hidden={isActive ? undefined : true}
              width={city.width}
              height={city.height}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-out ${isActive ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
            />
          );
        })}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-background/35 via-transparent to-background/35" />

        <div className="absolute left-4 top-4 border border-border bg-background/75 px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-lime backdrop-blur-md sm:left-6 sm:top-6 sm:text-xs">
          // city_views()
        </div>
        <div className="absolute right-4 top-4 max-w-[48%] bg-background/75 px-3 py-2 text-right text-[9px] leading-relaxed text-muted-foreground backdrop-blur-md sm:right-6 sm:top-6 sm:text-[10px]">
          Photo <a href={active.sourceUrl} target="_blank" rel="noreferrer" className="underline decoration-border underline-offset-2 transition-colors hover:text-neon">{active.photographer}</a>
          {" · "}
          <a href={active.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-border underline-offset-2 transition-colors hover:text-neon">{active.license}</a>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
          <div className="border border-border bg-background/85 p-4 backdrop-blur-xl sm:p-5">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
              <div aria-live="polite" aria-atomic="true" className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neon">{active.country}</p>
                <h2 className="mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{active.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{active.landmark}</p>
              </div>
              <div role="group" aria-label="Choose a city view" className="grid w-full grid-cols-3 gap-1 border border-border bg-surface/60 p-1 md:max-w-[370px]">
                {cities.map((city) => (
                  <Button
                    key={city.name}
                    type="button"
                    size="sm"
                    variant={selected === city.name ? "default" : "ghost"}
                    aria-pressed={selected === city.name}
                    onClick={() => setSelected(city.name)}
                    className="h-10 w-full px-2 font-mono text-[10px] uppercase tracking-wide sm:px-3 sm:text-xs"
                  >
                    {city.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
