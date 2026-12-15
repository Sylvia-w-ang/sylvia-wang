import { useState } from "react";
import { Button } from "@/components/ui/button";

const cities = [
  { name: "Taipei", landmark: "Taipei 101 · mountain skyline" },
  { name: "Vancouver", landmark: "Canada Place · North Shore mountains" },
  { name: "Toronto", landmark: "CN Tower · Lake Ontario" },
] as const;
type CityName = (typeof cities)[number]["name"];

// Original vector silhouettes: transparent sky, shared horizon, theme-aware ink.
function Skyline({ city }: { city: CityName }) {
  return (
    <svg viewBox="0 0 1440 440" preserveAspectRatio="xMidYMax meet" role="img" aria-label={`${city} illustrated skyline`} className="city-skyline">
      <g className="city-mountains">
        {city === "Vancouver" ? <path d="M0 310 90 260 140 280 250 170 300 215 410 115 485 200 570 150 650 225 745 125 845 230 920 195 1050 275 1140 220 1280 285 1360 245 1440 310V440H0Z" /> : city === "Taipei" ? <path d="M0 330 130 270 230 300 350 235 430 270 560 200 650 255 750 220 840 275 930 210 1060 285 1180 240 1300 310 1440 270V440H0Z" /> : <path d="M0 355H1440V440H0Z" />}
      </g>
      <g className="city-distant-buildings">
        {[40, 115, 195, 285, 380, 480, 590, 690, 810, 900, 995, 1085, 1180, 1300, 1380].map((x, i) => (
          <path key={x} d={`M${x} 390V${280 - (i % 4) * 26}h${38 + (i % 3) * 12}V390Z`} />
        ))}
      </g>
      <g className="city-buildings">
        <path d="M0 400V355H65V320H108V370H165V285H213V350H265V310H310V365H355V265H398V345H450V320H492V380H545V340H595V400H865V340H910V285H956V350H1010V250H1060V330H1110V300H1155V355H1205V280H1250V350H1300V320H1355V375H1400V345H1440V440H0Z" />
        <path className="city-building-lines" d="M178 300h22m-22 14h22m-22 14h22m170-47h28m-28 16h28m-28 16h28m642-45h28m-28 16h28m-28 16h28m172-5h25m-25 16h25" />
      </g>
      <g className="city-landmark">
        {city === "Taipei" && <>
          <path d="M686 400V331H679V313H684V284H676V266H682V237H674V219H680V190H672V172H679V145H686V130H694V104H704V79H708V48H712V79H716V104H726V130H734V145H741V172H748V190H740V219H746V237H738V266H744V284H736V313H741V331H734V400Z" />
          <path className="city-landmark-lines" d="M686 145h48m-55 27h62m-61 47h60m-58 47h56m-54 47h52M704 104h12M697 350v50m26-50v50" />
        </>}
        {city === "Toronto" && <>
          <path d="M708 400 715 184H704L697 173V161L709 153H717L721 65 725 153H733L745 161V173L738 184H727L734 400Z" />
          <path className="city-landmark-lines" d="M704 164h34m-34 8h34M721 184v208" />
          <path d="M773 400v-26Q820 316 867 374v26Z" />
          <path className="city-landmark-lines" d="M781 376q39-42 78 0" />
        </>}
        {city === "Vancouver" && <>
          <path d="M575 393V362H585L620 268 642 362H663L698 245 720 362H741L776 257 798 362H819L854 278 876 362H897L932 297 950 362H966V393Z" />
          <path className="city-landmark-lines" d="M585 362h365M620 268v94m78-117v117m78-105v105m78-84v84m78-65v65" />
          <path d="M438 400V300H462V287H478V300H502V400Z" />
        </>}
      </g>
      <path className="city-waterline" d="M0 400H1440M160 416h150m180 8h145m140-9h180m130 10h200" />
    </svg>
  );
}

export function CityScenes() {
  const [selected, setSelected] = useState<CityName>("Toronto");
  const active = cities.find((city) => city.name === selected) ?? cities[2];
  return (
    <section aria-label="City views" className="city-background">
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 pt-8 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">// a little piece of home</p>
        <div role="group" aria-label="Choose a city view" className="flex flex-wrap justify-center gap-2">
          {cities.map((city) => (
            <Button key={city.name} type="button" size="sm" variant={selected === city.name ? "default" : "outline"} aria-pressed={selected === city.name} onClick={() => setSelected(city.name)} className="font-mono text-xs">
              {city.name}
            </Button>
          ))}
        </div>
        <p aria-live="polite" aria-atomic="true" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{active.landmark}</p>
      </div>
      <div className="city-panorama">
        {cities.map((city) => (
          <div key={city.name} className="city-layer" data-active={selected === city.name} aria-hidden={selected !== city.name}>
            <Skyline city={city.name} />
          </div>
        ))}
      </div>
    </section>
  );
}
