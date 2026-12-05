import { useId } from "react";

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

export function SagittariusConstellation() {
  const id = useId();
  return (
    <div className="sagittarius-art relative mx-auto aspect-square w-full max-w-[480px]">
      <svg viewBox="0 0 480 480" className="h-full w-full overflow-visible" role="img" aria-labelledby={`${id}-title ${id}-description`}>
        <title id={`${id}-title`}>Sagittarius constellation</title>
        <desc id={`${id}-description`}>An illuminated sky chart of Sagittarius, with fine cyan connections, luminous stars and the Teapot asterism.</desc>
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

        <g className="sagittarius-lines" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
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
              {star.name && <text x={x + (star.id === "gamma" ? 12 : -12)} y={y + (star.id === "epsilon" || star.id === "zeta" ? 24 : -14)} textAnchor={star.id === "gamma" ? "start" : "end"} className="sagittarius-label">{star.name}</text>}
              <circle cx={x} cy={y} r={star.radius * 1.6} fill="none" className={`sagittarius-twinkle sagittarius-twinkle-${i % 3}`} strokeWidth="0.7" />
            </g>
          );
        })}

        <g className="sagittarius-signature">
          <path d="M57 60 73 44 M61 44h12v12 M57 48l12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="85" y="53" className="sagittarius-heading">SAGITTARIUS</text>
          <path d="M85 64h55" fill="none" stroke="currentColor" strokeWidth="0.7" />
        </g>
      </svg>
    </div>
  );
}