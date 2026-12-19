// Equatorial positions of the principal Sagittarius stars, projected with east
// to the left as on a sky chart. The connected asterism is the familiar Teapot.
export const sagittariusStars = [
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

export const sagittariusConnections = [
  ["gamma", "delta"], ["gamma", "epsilon"], ["delta", "epsilon"],
  ["delta", "lambda"], ["lambda", "phi"], ["phi", "delta"],
  ["phi", "zeta"], ["zeta", "epsilon"], ["phi", "sigma"],
  ["sigma", "tau"], ["tau", "zeta"], ["sigma", "pi"],
  ["pi", "omicron"], ["omicron", "xi"], ["pi", "rho"],
];

export function sagittariusPosition(star: { ra: number; dec: number }) {
  return { x: 405 - (star.ra - 18) * 225, y: 90 + (-17 - star.dec) * 17 };
}

