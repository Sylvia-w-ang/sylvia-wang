export type Project = {
  tag: string;
  title: string;
  sub?: string;
  body: string;
  award?: string;
  stack: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  { tag: "Founder & Chief Executive Officer · May 2025 — Now", title: "PoomBot", sub: "Martial arts sports-tech startup", body: "Building the Khan Academy for form martial arts", stack: ["AI/ML", "Motion Capture", "Digital Twin"] },
  { tag: "Chief Technology Officer · September 2025 — January 2026", title: "HandY", sub: "Water Bottle for Essential Tremors", body: "Helping more people drink water independently", award: "3rd Place @ YELL Venture Challenge", stack: ["CAD", "Prototyping", "User-Centered-Design"], link: { href: "https://www.canva.com/design/DAG502QHeBI/Rnbcrn_uBd1v12UD1iWytQ/view", label: "View pitch deck" } },
  { tag: "Chief Product Officer · August 2026", title: "DENTSTEIN", sub: "Dental Ergonomics Technology", body: "Solving dentists' biggest day-to-day pain", award: "Grand Unicorn Award (1st Place) + Acer Medical Corporate Special Award @ WCA Entrepreneurship Competition", stack: ["Hardware-Software Integration", "UI/UX Design", "Go-To-Market Strategy"], link: { href: "https://www.canva.com/design/DAHSUtnQrFA/u1bsSXEW3_bCK60u9q2INA/view", label: "View pitch deck" } },
  { tag: "Design Team Member · September 2026 — Now", title: "Biomedical Engineering Design Team, University of Toronto", sub: "ECG + GSR wearable", body: "How does physiological signals correlate to stress and emotions?", stack: ["Electrode Placement", "Sensor Integration", "IMU Positioning"] },
  { tag: "Design Team Member · September 2026 — Now", title: "Aerospace Design Team", sub: "Non-Structural Composite Aerobody", body: "Redesigning struts, panels, QD/holes, bulkheads for rockets.", stack: ["Component Testing", "Design for Assembly", "Design for Manufacturing"] },
    { tag: "Competitor · November 2026", title: "University of Toronto Engineering Kompetitions", body: "Built a movable bridge", award: "Top 8 Finalist @ Junior Design Division", stack: ["Material Optimization", "Rapid Prototyping", "Having Fun"], link: { href: "https://docs.google.com/presentation/d/1ZLId96ooJWw09JCEaGRMS_RWm5SoxXD8AsdU0A9U9b8/edit?slide=id.p#slide=id.p", label: "View pitch deck" }},
    
];
