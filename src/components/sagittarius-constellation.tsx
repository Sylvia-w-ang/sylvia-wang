import { useId, useState } from "react";
import { Button } from "@/components/ui/button";

// Equatorial positions of the principal Sagittarius stars, projected with east
// to the left as on a sky chart. The connected asterism is the familiar Teapot.
const stars = [
  { id: "gamma", name: "Alnasl", ra: 18.097, dec: -30.424, radius: 2.5 },
  { id: "delta", name: "Kaus Media", ra: 18.35, dec: -29.828, radius: 3 },
  { id: "epsilon", name: "Kaus Australis", ra: 18.403, dec: -34.384, radius: 3.8 },
  { id: "lambda", name: "Kaus Borealis", ra: 18.466, dec: -25.422, radius: 2.8 },
  { id: "phi", name: "", ra: 18.761, dec: -26.99, radius: 2.5 },
  { id: "sigma", name: "Nunki", ra: 18.921, dec: -26.297, radius: 3.5 },
  { id: "zeta", name: "Ascella", ra: 19.043, dec: -29.88, radius: 3.1 },
  { id: "tau", name: "", ra: 19.116, dec: -27.67, radius: 2.2 },
  { id: "pi", name: "Albaldah", ra: 19.163, dec: -21.024, radius: 2.6 },
  { id: "omicron", name: "", ra: 19.078, dec: -21.742, radius: 1.8 },
  { id: "xi", name: "", ra: 18.962, dec: -21.107, radius: 1.8 },
  { id: "rho", name: "", ra: 19.362, dec: -17.847, radius: 1.6 },
];

const connections = [
  ["gamma", "delta"], ["gamma", "epsilon"], ["delta", "epsilon"],
  ["delta", "lambda"], ["lambda", "phi"], ["phi", "delta"],
  ["phi", "zeta"], ["zeta", "epsilon"], ["phi", "sigma"],
  ["sigma", "tau"], ["tau", "zeta"], ["sigma", "pi"],
  ["pi", "omicron"], ["omicron", "xi"], ["pi", "rho"],
];

function position(star: { ra: number; dec: number }) {
  return { x: 405 - (star.ra - 18) * 225, y: 90 + (-17 - star.dec) * 17 };
}

const attributes = [
  { quote: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind.", author: "Romans 12:2" },
  { quote: "Nightmares are still dreams, and all dreams carry a message.", author: "Alan Walker, A World I Don't Know" },
  { quote: "I spend a lot of time in my head. It's not a bad place to be.", author: "Eileen Gu" },
];

export function SagittariusConstellation() {
  const id = useId();
  const [active, setActive] = useState<number | null>(null);
  const attribute = active === null ? undefined : attributes[active];
  return (
    <div className="sagittarius-art relative mx-auto aspect-square w-full max-w-[480px]">
      <svg viewBox="0 0 480 480" className="h-full w-full overflow-visible" role="img" aria-labelledby={`${id}-title ${id}-description`}>
        <title id={`${id}-title`}>Sagittarius constellation</title>
        <desc id={`${id}-description`}>An illuminated Sagittarius sky chart with a celestial bow, luminous stars, and three stars arcing along its right edge.</desc>
        <defs>
          <filter id={`${id}-glow`} x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        <g className="sagittarius-chart" fill="none" stroke="currentColor" strokeWidth="0.65">
          <path d="M35 310 Q210 60 455 170 M20 360 Q200 145 470 220 M50 410 Q245 240 463 284" />
          <path d="M127 42 Q45 240 175 440 M251 32 Q153 225 286 452 M377 62 Q280 253 390 417" />
          <path d="M38 72h16m-8-8v16 M423 379h16m-8-8v16" />
        </g>

        <g className="sagittarius-field" fill="currentColor">
          {Array.from({ length: 75 }, (_, i) => (
            <circle key={i} cx={24 + ((i * 137.51) % 432)} cy={28 + ((i * 79.73) % 410)} r={i % 9 === 0 ? 1.2 : 0.6} opacity={0.2 + (i % 4) * 0.13} />
          ))}
        </g>

        <g className="sagittarius-bow" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M96 111 Q326 218 103 390 Q183 270 96 111Z M103 390 281 172 M281 172l-26 8m26-8-6 27 M117 132 Q279 225 124 364 M154 190q37-20 46 14t-24 34q-23-6-4-19 M161 301q40 13 57-19t-13-37" />
        </g>
        <path className="sagittarius-orbit" d="M361 69 Q491 228 390 371" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <g transform="translate(-5 30) scale(0.79)">
        <g className="sagittarius-lines" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
          {connections.map(([from, to]) => {
            const first = stars.find((star) => star.id === from);
            const second = stars.find((star) => star.id === to);
            if (!first || !second) return null;
            const a = position(first);
            const b = position(second);
            return <path key={`${from}-${to}`} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} pathLength="1" />;
          })}
        </g>

        {stars.map((star, i) => {
          const { x, y } = position(star);
          return (
            <g key={star.id} className="sagittarius-star">
              <circle cx={x} cy={y} r={star.radius * 2.3} className="sagittarius-aura" filter={`url(#${id}-glow)`} />
              <circle cx={x} cy={y} r={star.radius + 4} fill="none" className="sagittarius-ring" strokeWidth="0.6" />
              <path d={`M${x - star.radius * 3} ${y}h${star.radius * 6} M${x} ${y - star.radius * 3}v${star.radius * 6}`} className="sagittarius-rays" fill="none" strokeWidth="0.75" />
              <circle cx={x} cy={y} r={star.radius} className="sagittarius-core" />
              <circle cx={x} cy={y} r={star.radius * 1.6} fill="none" className={`sagittarius-twinkle sagittarius-twinkle-${i % 3}`} strokeWidth="0.7" />
            </g>
          );
        })}

        </g>
        <g className="sagittarius-signature" transform="translate(254 360)">
          <path d="M57 60 73 44 M61 44h12v12 M57 48l12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="85" y="53" className="sagittarius-heading">SAGITTARIUS</text>
          <path d="M85 64h55" fill="none" stroke="currentColor" strokeWidth="0.7" />
        </g>
      </svg>
      <div className="sagittarius-attributes" onMouseLeave={() => setActive(null)}>
        {attributes.map((item, index) => (
          <Button key={item.author} variant="ghost" size="icon"
            className={`sagittarius-attribute sagittarius-attribute-${index}`}
            aria-label={`Quote by ${item.author}`} aria-expanded={active === index}
            aria-controls={`${id}-quote`}
            onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)}
            onBlur={() => setActive(null)} onClick={() => setActive(index)}>
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <circle className="attribute-ring" cx="24" cy="24" r="19" fill="none" stroke="currentColor" strokeWidth="0.7" />
              <path d="M24 6 28 20 42 24 28 28 24 42 20 28 6 24 20 20Z" fill="currentColor" />
              <circle cx="24" cy="24" r="3" className="sagittarius-core" />
            </svg>
          </Button>
        ))}
        <div id={`${id}-quote`} className="sagittarius-quote" data-visible={Boolean(attribute)} aria-live="polite">
          {attribute && <blockquote key={attribute.author}>
            <span className="quote-ornament" aria-hidden="true">✧</span>
            <p>“{attribute.quote}”</p>
            <cite>— {attribute.author}</cite>
          </blockquote>}
        </div>
      </div>
    </div>
  );
}