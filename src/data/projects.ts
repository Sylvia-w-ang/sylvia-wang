export type Project = {
  tag: string;
  title: string;
  sub: string;
  body: string;
  award?: string;
  stack: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  { tag: "CEO · 2025—Now", title: "PoomBot", sub: "Martial arts AI startup", body: "AI/ML-powered digital twin platform for real-time motion analysis, technique feedback and expert mentorship — expanding access to skill development and reducing injury risk.", stack: ["AI/ML", "Motion Capture", "Digital Twin"] },
  { tag: "CPO · 2026", title: "DENTSTEIN", sub: "Reducing injuries for dentists", body: "Software interface integrating Fujitsu and Acer Medical's aiGait tech to monitor dentists' posture.", award: "Grand Unicorn Award (1st) + Acer Medical Special Award", stack: ["aiGait", "UX", "Health"], link: { href: "https://www.canva.com/design/DAHSUtnQrFA/u1bsSXEW3_bCK60u9q2INA/view", label: "View pitch deck" } },
  { tag: "CTO · 2025—26", title: "HandY", sub: "Bottle for Essential Tremors", body: "Prototyped a water bottle with a double rotational axis to accommodate tremors in multiple directions, with symptom-specific accessories.", award: "Top 3 · YELL Venture Challenge", stack: ["CAD", "Prototyping", "Mechanisms"], link: { href: "https://www.canva.com/design/DAG502QHeBI/Rnbcrn_uBd1v12UD1iWytQ/view", label: "View pitch deck" } },
  { tag: "UT BIOME · 2026—Now", title: "Biosignal Garment", sub: "ECG + GSR emotion sensing", body: "Building a cross-platform Flutter app that receives Bluetooth biosignal data and classifies emotional states in real time.", stack: ["Flutter", "Bluetooth", "Data Pipeline"] },
  { tag: "UTAT · 2026—Now", title: "Composite Aerobody", sub: "Aerospace design team", body: "Redesigning the non-structural composite aerobody — struts, panels, QD/holes, bulkheads and manufacturing techniques.", stack: ["Composites", "Aerospace", "Manufacturing"] },
];
