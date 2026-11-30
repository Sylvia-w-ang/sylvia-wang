import wegrow from "@/assets/wegrow-event.jpg.asset.json";
import changemaker from "@/assets/changemaker-event.jpg.asset.json";
import researchPaper from "@/assets/research-paper-event.jpg.asset.json";
import utek from "@/assets/utek-networking-event.jpg.asset.json";
import fraser from "@/assets/fraser-seminar.jpg.asset.json";
import apex from "@/assets/apex-event.png.asset.json";

export type NoteCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
};

export const noteCovers = {
  apex: { src: apex.url, alt: "Welcome sign for the 2026 APEX Business Case Competition", width: 402, height: 544, className: "note-cover-apex" },
  fraser: { src: fraser.url, alt: "Attendees gathered at the Fraser Institute public policy seminar in Vancouver", width: 2000, height: 1500, className: "note-cover-fraser" },
  wegrow: { src: wegrow.url, alt: "WEGrow Economics Conference welcome display at the University of Toronto", width: 2000, height: 1500, className: "note-cover-wegrow" },
  changemaker: { src: changemaker.url, alt: "ChangeMaker Build Lab presentation in the workshop room", width: 1500, height: 2000, className: "note-cover-changemaker" },
  researchPaper: { src: researchPaper.url, alt: "How to Read a Research Paper crash course presentation hosted by CUBE", width: 1500, height: 2000, className: "note-cover-research" },
  utek: { src: utek.url, alt: "Engineering Everyday Life presentation and audience at UTEK Networking", width: 1500, height: 2000, className: "note-cover-utek" },
} satisfies Record<string, NoteCover>;