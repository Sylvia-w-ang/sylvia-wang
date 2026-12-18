import { useEffect, useRef, useState } from "react";
import { Plane } from "lucide-react";
import { Button } from "@/components/ui/button";

const cities = [
  { name: "Taipei", landmark: "\n", country: "TAIWAN", coordinates: "25.0330° N · 121.5654° E" },
  { name: "Vancouver", landmark: "\n", country: "CANADA", coordinates: "49.2827° N · 123.1207° W" },
  { name: "Toronto", landmark: "\n", country: "CANADA", coordinates: "43.6532° N · 79.3832° W" },
] as const;
type CityName = (typeof cities)[number]["name"];

function LandmarkLabel({ name, x, y, target, leader }: {
  name: string;
  x: number;
  y: number;
  target: readonly [number, number];
  leader: string;
}) {
  return (
    <g className="city-annotation">
      <path className="city-annotation-leader" d={leader} />
      <circle className="city-annotation-point" cx={target[0]} cy={target[1]} r="3" />
      <path className="city-annotation-rays" d={`M${target[0] - 7} ${target[1]}h14M${target[0]} ${target[1] - 7}v14`} />
      <g transform={`translate(${x} ${y})`}>
        <text className="sagittarius-heading" x="0" y="8">{name}</text>
        <path className="city-annotation-underline" d={`M0 17h${name.length * 7.2}`} />
      </g>
    </g>
  );
}

// Deterministic architectural drawing, not a repeating row of rectangles.
function CityBuildings({ city, distant = false }: { city: CityName; distant?: boolean }) {
  const count = distant ? 48 : 36;
  const seed = city === "Taipei" ? 7 : city === "Toronto" ? 13 : 19;
  return (
    <g className={distant ? "city-distant-buildings" : "city-buildings"}>
      {Array.from({ length: count }, (_, i) => {
        const x = i * (1440 / count) - 12;
        const width = 22 + ((i * 17 + seed) % 24);
        const central = x > 620 && x < 825;
        const height = central ? 30 + (i % 3) * 12 : 44 + ((i * 37 + seed * 11) % (city === "Toronto" ? 155 : 116));
        const y = (distant ? 382 : 400) - height;
        const roof = (i + seed) % 5;
        const shape = roof === 0
          ? `M${x} 400V${y + 12}L${x + width / 2} ${y}L${x + width} ${y + 12}V400Z`
          : roof === 1
            ? `M${x} 400V${y + 12}h5V${y + 5}h5V${y}h${width - 20}v5h5v7h5V400Z`
            : roof === 2
              ? `M${x} 400V${y + 8}h${width * 0.15}V${y}h${width * 0.7}v8h${width * 0.15}V400Z`
              : `M${x} 400V${y}h${width}V400Z`;
        return <g key={i}>
          <path d={shape} />
          {!distant && <>
            <path className="city-facade-shadow" d={`M${x + width * 0.77} ${y + 13}h${width * 0.23}V400h-${width * 0.23}Z`} />
            <path className="city-building-lines" d={`M${x + width * 0.77} ${y + 13}V400M${x + 4} ${y + 16}h${width - 8}`} />
            {roof === 2 && <path className="city-building-lines" d={`M${x + width / 2} ${y}v-9m-4 9v-4`} />}
            {Array.from({ length: Math.max(0, Math.floor((height - 24) / 9)) }, (_, row) => (
              <g key={row} className="city-windows">
                {Array.from({ length: Math.floor((width - 8) / 7) }, (_, col) => (
                  <path key={col} opacity={(row + col + i) % 4 === 0 ? 0.8 : 0.3} d={`M${x + 5 + col * 7} ${y + 23 + row * 9}h3v3h-3Z`} />
                ))}
              </g>
            ))}
          </>}
        </g>;
      })}
    </g>
  );
}

function Skyline({ city }: { city: CityName }) {
  return (
    <svg viewBox="0 0 1440 440" preserveAspectRatio="xMidYMax meet" role="img" aria-label={`${city} illustrated skyline`} className="city-skyline">
      <g className="city-mountains">
        {city === "Vancouver" ? <>
          <path d="M0 318 34 302 58 306 93 280 115 290 146 266 168 271 198 235 220 246 248 211 262 218 284 194 305 208 321 185 346 199 370 171 391 176 414 142 429 153 443 140 460 167 478 171 502 209 526 198 552 215 573 204 599 177 620 189 648 157 667 169 692 139 712 148 732 121 745 137 758 132 786 163 808 171 823 194 852 186 878 214 901 202 936 237 961 223 991 242 1016 231 1048 262 1070 254 1100 278 1134 260 1156 271 1185 252 1210 265 1244 288 1271 279 1302 303 1326 297 1355 318 1380 307 1440 327V440H0Z" />
          <path className="city-mountain-ridges" d="M414 142l-22 69-36 35m58-104 17 49 33 27M732 121l-16 54-37 39m53-93 20 63 35 25M648 157l-27 71-35 24M284 194l-20 53-40 33" />
        </> : city === "Taipei" ? <path d="M0 333Q45 301 91 314T179 298Q215 285 248 301Q292 315 325 285T404 278Q440 266 464 272Q493 245 518 261Q547 231 576 244Q619 251 647 273Q679 255 711 267Q751 249 789 276Q819 264 851 282Q887 253 916 265Q947 235 973 250Q1008 269 1040 278Q1084 264 1117 284Q1158 266 1197 295Q1231 288 1270 311Q1308 295 1340 319Q1383 306 1440 332V440H0Z" /> : null}
      </g>
      <CityBuildings city={city} distant />
      <CityBuildings city={city} />
      <g className="city-landmark">
        {city === "Taipei" && <>
          <path d="M677 400V345H684V327H736V345H743V400Z" />
          <path d="M694 143V126H701V111H706V88H711V55H713V88H718V111H723V126H730V143Z" />
          {Array.from({ length: 8 }, (_, i) => {
            const y = 143 + i * 23;
            const left = 682 - i * 0.5;
            const width = 56 + i;
            return <g key={i}>
              <path d={`M${left} ${y}h${width}l-5 19h-${width - 10}Z`} />
              <path className="city-facade-shadow" d={`M${left + width * 0.72} ${y}h${width * 0.28}l-5 19h-${width * 0.28 - 1}Z`} />
              <path className="city-landmark-lines" d={`M${left + 2} ${y + 4}h${width - 4}m-${width - 6} 4h${width - 8}m-${width - 10} 4h${width - 12}m-${width - 14} 4h${width - 16}M${left + width * 0.72} ${y}l-2 19`} />
              <path className="city-landmark-lines" d={`M${left + width / 2} ${y + 2}v15m-10-15v15m20-15v15`} />
            </g>;
          })}
          <path className="city-landmark-lines" d="M695 126h28m-22-15h17M682 351h56m-56 9h56m-56 9h56m-56 9h56M693 345v55m12-55v55m13-55v55m12-55v55" />
          <circle cx="711" cy="340" r="5" className="city-landmark-lines" />
        </>}
        {city === "Toronto" && <>
          {/* CN Tower: flared concrete shaft, curved main pod, small sky pod and antenna. */}
          <path d="M704 400Q714 352 717 240L720 116H725L728 240Q731 352 741 400Z" />
          <path d="M721 116V78L722 43H724L725 78V116Z" />
          <path d="M718 117Q722 112 727 117L729 123Q723 127 717 123Z" />
          <path d="M718 220Q700 217 696 228L695 235Q701 243 717 246H729Q745 243 751 235L750 228Q746 217 728 220Z" />
          <path className="city-landmark-lines" d="M698 228Q723 235 748 228m-51 7q26 9 52 0M720 248l-5 150m12-150 6 150M706 226v9m7-8v10m8-9v10m8-10v10m8-11v10m7-12v9" />
          <path d="M772 400V374Q781 354 806 348Q843 336 875 350Q901 361 907 374V400Z" />
          <path className="city-landmark-lines" d="M775 375Q841 333 904 375M788 368l5 20m13-29 4 29m16-33 2 33m18-34-1 34m19-29-3 29m19-20-5 20M777 388h125m-121 6h116" />
          <path d="M855 332V225H861V214H888V225H895V332Z" />
          <path className="city-landmark-lines" d="M861 235h27m-27 10h27m-27 10h27m-27 10h27m-27 10h27m-27 10h27m-27 10h27m-27 10h27M871 214v118m9-118v118" />
        </>}
        {city === "Vancouver" && <>
          {/* Canada Place's five tensioned fabric sails, with curved seams and masts. */}
          <path d="M571 400V365H970V400Z" />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 582 + i * 75;
            const peak = 272 + Math.abs(i - 2) * 14;
            return <g key={i}>
              <path d={`M${x} 365Q${x + 27} 345 ${x + 43} ${peak}Q${x + 49} 340 ${x + 72} 365Z`} />
              <path className="city-landmark-lines" d={`M${x + 43} ${peak - 7}V365M${x + 43} ${peak}Q${x + 24} 344 ${x + 8} 365M${x + 43} ${peak}Q${x + 53} 348 ${x + 66} 365`} />
            </g>;
          })}
          <path className="city-landmark-lines" d="M574 372h392m-392 7h392m-392 10h392M585 380v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19m18-19v19" />
          {/* Harbour Centre's cylindrical observation deck. */}
          <path d="M453 400V299H475V400Z" />
          <path d="M444 283Q464 274 484 283V293Q464 303 444 293Z" />
          <path d="M457 279V270H471V279Z" />
          <path className="city-landmark-lines" d="M445 286q19 9 38 0M459 302v95m9-95v95M449 287v7m7-5v8m8-7v8m8-9v8m7-9v7" />
        </>}
      </g>
      <g className="city-annotations">
        {city === "Taipei" && <>
          <LandmarkLabel name="TAIPEI 101" x={790} y={100} target={[726, 143]} leader="M790 116H758L726 143" />
          <LandmarkLabel name="ELEPHANT MOUNTAIN" x={350} y={200} target={[576, 244]} leader="M550 216H560L576 244" />
        </>}
        {city === "Vancouver" && <>
          <LandmarkLabel name="NORTH SHORE MOUNTAINS" x={830} y={90} target={[732, 121]} leader="M830 106H780L732 121" />
          <LandmarkLabel name="CANADA PLACE" x={790} y={220} target={[732, 272]} leader="M790 236H760L732 272" />
          <LandmarkLabel name="HARBOUR CENTRE" x={335} y={220} target={[464, 283]} leader="M510 236H490L464 283" />
        </>}
        {city === "Toronto" && <>
          <LandmarkLabel name="CN TOWER" x={470} y={75} target={[723, 78]} leader="M590 91H670L723 78" />
          <LandmarkLabel name="FIRST CANADIAN PLACE" x={860} y={160} target={[878, 214]} leader="M875 176V194L878 214" />
          <LandmarkLabel name="ROGERS CENTRE" x={930} y={290} target={[875, 350]} leader="M930 306H910L875 350" />
        </>}
      </g>
      <g className="city-shoreline">
        <path d="M0 400H1440V405H0Z" />
        {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${i * 64 + 8} ${410 + (i % 4) * 6}h${18 + (i * 13 % 54)}`} />)}
      </g>
    </svg>
  );
}

export function CityScenes() {
  const [selected, setSelected] = useState<CityName>("Toronto");
  const airplane = useRef<HTMLSpanElement>(null);
  const flightPosition = useRef((0.82 - 0.06) / 0.88);
  useEffect(() => {
    const element = airplane.current;
    if (!element) return;
    const destination = ((selected === "Taipei" ? 0.18 : selected === "Vancouver" ? 0.5 : 0.82) - 0.06) / 0.88;
    const origin = flightPosition.current;
    const direction = destination < origin ? -1 : 1;
    const duration = Math.abs(destination - origin) * 1500;
    let started: number | undefined;
    let frame = 0;
    const fly = (now: number) => {
      started ??= now;
      const progress = duration === 0 ? 1 : Math.min(1, (now - started) / duration);
      const eased = progress * progress * (3 - 2 * progress);
      const t = origin + (destination - origin) * eased;
      flightPosition.current = t;
      element.style.left = `${6 + 88 * t}%`;
      element.style.top = `${(130 - 400 * t + 400 * t * t) / 180 * 100}%`;
      const width = element.parentElement?.clientWidth ?? 1000;
      const height = element.parentElement?.clientHeight ?? 180;
      const tangent = Math.atan2((800 * t - 400) * height / 180, 880 * width / 1000) * 180 / Math.PI;
      // Lucide's airplane points diagonally up-right before rotation.
      element.style.transform = `translate(-50%, -50%) rotate(${tangent + 45 + (direction < 0 ? 180 : 0)}deg)`;
      element.dataset["flying"] = String(progress < 1);
      if (progress < 1) frame = requestAnimationFrame(fly);
    };
    frame = requestAnimationFrame(fly);
    return () => cancelAnimationFrame(frame);
  }, [selected]);
  const active = cities.find((city) => city.name === selected) ?? cities[2];
  return (
    <section aria-label="City views" className="city-background">
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-5 px-6 pt-8 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">PLACES I CALL HOME</p>
        <p aria-live="polite" aria-atomic="true" className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{active.landmark}</p>
      </div>
      <div className="city-panorama">
        {cities.map((city) => (
          <div key={city.name} className="city-layer" data-active={selected === city.name} aria-hidden={selected !== city.name}>
            <Skyline city={city.name} />
            <div className="city-location">
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <circle cx="16" cy="16" r="8" />
                <path d="M16 2v8m0 12v8M2 16h8m12 0h8" />
                <circle cx="16" cy="16" r="2" />
              </svg>
              <div>
                <p className="city-location-name">{city.name.toUpperCase()}, {city.country}</p>
                <p className="city-location-coordinates">{city.coordinates}</p>
              </div>
            </div>
          </div>
        ))}
        <div role="group" aria-label="Choose a city view" className="city-switch">
          <svg className="city-switch-arc" viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true">
            <path d="M60 130Q500 -70 940 130" />
          </svg>
          <span ref={airplane} className="city-airplane" data-testid="city-airplane" aria-hidden="true">
            <Plane size={18} strokeWidth={1.4} />
          </span>
          {cities.map((city) => (
            <Button key={city.name} type="button" size="sm" variant={selected === city.name ? "default" : "outline"} aria-pressed={selected === city.name} onClick={() => setSelected(city.name)} className="font-mono text-xs">
              {city.name}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
