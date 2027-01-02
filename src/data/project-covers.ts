import tnavCover from "@/assets/t-nav-cover.jpg.asset.json";
import poombotCover from "@/assets/poombot-cover.png.asset.json";
import handy from "@/assets/handy-cover.jpg.asset.json";
import dentstein from "@/assets/dentstein-award.jpg.asset.json";
import biomedical from "@/assets/biomedical-wearable-cover.png.asset.json";
import aerobody from "@/assets/aerospace-aerobody-cover.jpg.asset.json";
import bridge from "@/assets/utek-bridge-prototype.jpg.asset.json";
import airline from "@/assets/airline-stocks-cover.jpg.asset.json";
import luxury from "@/assets/sustainable-luxury-cover.jpg.asset.json";
import coffee from "@/assets/coffee-cover.jpg.asset.json";
import cpr from "@/assets/cpr-cover.jpg.asset.json";
import humanGenome from "@/assets/human-genome-paper-cover.jpg.asset.json";
import personalLogo from "@/assets/personal-logo-final.png.asset.json";
import dragRacerSide from "@/assets/drag-racer-side.jpg.asset.json";

export type ProjectCover = { src: string; alt: string; height?: number; heightSmall?: number };

/** Cover images for overview cards: an existing project photo, or the first slide of the linked deck. */
export const projectCovers: Record<string, ProjectCover> = {
  "t-nav": { src: tnavCover.url, alt: "T-nav 3D route from the Bahen Centre to Robarts Library and Hart House" },
  poombot: { src: poombotCover.url, alt: "PoomBot title graphic beside a skeletal pose-estimation figure" },
  handy: { src: handy.url, alt: "HandY pitch deck cover slide" },
  dentstein: { src: dentstein.url, alt: "DENTSTEIN team receiving awards at the 2026 WCA competition" },
  "biomedical-wearable": { src: biomedical.url, alt: "3D model of a wearable sensor wristband with an adjustable strap and sensor modules" },
  "aerospace-aerobody": { src: aerobody.url, alt: "SOLIDWORKS assembly of a cylindrical rocket aerobody with bulkheads and internal mounts" },
  "utek-bridge": { src: bridge.url, alt: "Wooden movable bridge prototype" },
  "aerospace-investment": { src: airline.url, alt: "EVA Air and China Airlines stock analysis cover slide" },
  "sustainable-luxury": { src: luxury.url, alt: "Sustainable Luxury pitch deck cover slide" },
  "coffee-andradas": { src: coffee.url, alt: "The Coffee of Andradas pitch deck cover slide" },
  "femtech-cpr": { src: cpr.url, alt: "CPR4All pitch deck cover slide" },
  "human-genome-project": { src: humanGenome.url, alt: "First page of Sylvia Wang's paper, The Impact of the Human Genome Project on People's Lives", height: 210, heightSmall: 150 },
  "personal-logo-design": { src: personalLogo.url, alt: "Sylvia Wang’s final personal logo made in Adobe Illustrator", height: 210, heightSmall: 150 },
  "drag-racer": { src: dragRacerSide.url, alt: "Side view of Sylvia Wang’s blue and white motorized drag racer" },
};
