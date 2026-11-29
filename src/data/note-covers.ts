import wegrow from "@/assets/wegrow-event.jpg.asset.json";
import changemaker from "@/assets/changemaker-event.jpg.asset.json";
import researchPaper from "@/assets/research-paper-event.jpg.asset.json";
import utek from "@/assets/utek-networking-event.jpg.asset.json";

export type NoteCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
};

export const noteCovers = {
  wegrow: { src: wegrow.url, alt: "WEGrow Economics Conference welcome display at the University of Toronto", width: 2000, height: 1500, className: "note-cover-wegrow" },
  changemaker: { src: changemaker.url, alt: "ChangeMaker Build Lab presentation in the workshop room", width: 1500, height: 2000, className: "note-cover-changemaker" },
  researchPaper: { src: researchPaper.url, alt: "How to Read a Research Paper crash course presentation hosted by CUBE", width: 1500, height: 2000, className: "note-cover-research" },
  utek: { src: utek.url, alt: "Engineering Everyday Life presentation and audience at UTEK Networking", width: 1500, height: 2000, className: "note-cover-utek" },
} satisfies Record<string, NoteCover>;