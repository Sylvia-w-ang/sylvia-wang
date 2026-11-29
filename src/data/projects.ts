export type Project = {
  slug: string;
  tag: string;
  title: string;
  sub?: string;
  tagline: string;
  body: string;
  award?: string;
  stack: string[];
  link?: { href: string; label: string };
  details?: { heading: string; body: string; points?: string[] }[];
};

export const projects: Project[] = [
  {
    slug: "poombot",
    tag: "Founder & Chief Executive Officer · May 2025 — Now",
    title: "PoomBot",
    tagline: "Building the Khan Academy for form martial arts",
    sub: "Martial arts sports technology",
    body: "Computer vision and machine learning for personalized martial arts feedback and movement analysis.",
    stack: ["MediaPipe", "Machine Learning", "Digital Twin", "UI/UX Design"],
    details: [
      { heading: "Computer vision & motion analysis", body: "Developing a computer-vision-based digital twin using MediaPipe to extract skeletal landmarks and perform joint-angle and kinematic analysis from martial arts performance videos." },
      { heading: "Personalized feedback", body: "Developing machine learning models to generate personalized feedback and flag potentially injury-prone movements." },
      { heading: "Product development & commercialization", body: "Leading UI/UX design, user research, and product development, alongside branding, marketing, and investor relations to support commercialization." },
    ],
  },
  {
    slug: "handy",
    tag: "Chief Technology Officer · September 2025 — January 2026",
    title: "HandY",
    tagline: "Helping more people drink water independently",
    sub: "Assistive water bottle for essential tremors",
    body: "An adaptable water bottle designed to accommodate multidirectional tremors and support independent drinking.",
    award: "3rd Place @ YELL Venture Challenge",
    stack: ["CAD", "Prototyping", "User-Centered Design", "Design for Manufacturing"],
    link: { href: "https://www.canva.com/design/DAG502QHeBI/Rnbcrn_uBd1v12UD1iWytQ/view", label: "View pitch deck" },
    details: [
      { heading: "Mechanism design", body: "Designed and prototyped a water bottle featuring a dual-axis rotational mechanism to accommodate multidirectional tremors." },
      { heading: "Ergonomics & iterative prototyping", body: "Developed customizable accessories, optimizing degrees of freedom, ergonomics, and usability through iterative design." },
      { heading: "Manufacturing & business development", body: "Coordinated with manufacturers on DFM; conducted market analysis, financial modeling, and product pitching." },
    ],
  },
  {
    slug: "dentstein",
    tag: "Chief Product Officer · August 2026",
    title: "DENTSTEIN",
    tagline: "Solving dentists' biggest day-to-day pain",
    sub: "Dental ergonomics technology",
    body: "A software prototype for dentists’ posture assessment and musculoskeletal injury prevention.",
    award: "Grand Unicorn Award (1st Place) + Acer Medical Corporate Special Award @ WCA Entrepreneurship Competition",
    stack: ["Hardware-Software Integration", "UI/UX Design", "Go-To-Market Strategy"],
    link: { href: "https://www.canva.com/design/DAHSUtnQrFA/u1bsSXEW3_bCK60u9q2INA/view", label: "View pitch deck" },
    details: [
      { heading: "Software prototype", body: "Built a software prototype integrating Fujitsu technology and Acer Medical’s aiGait for dentists’ posture assessment and musculoskeletal injury prevention." },
      { heading: "Product strategy & commercialization", body: "Defined product requirements and features; proposed pilot testing and commercialization strategies based on user needs, product-market fit, and industry trends." },
    ],
  },
  {
    slug: "biomedical-wearable",
    tag: "Design Team Member · September 2026 — Now",
    title: "Biomedical Engineering Design Team, University of Toronto",
    tagline: "How does physiological signals correlate to stress and emotions?",
    sub: "ECG + GSR wearable",
    body: "Investigating how physiological signals correlate with stress and emotions through wearable sensing.",
    stack: ["Electrode Placement", "Sensor Integration", "IMU Positioning"],
  },
  {
    slug: "aerospace-aerobody",
    tag: "Design Team Member · September 2026 — Now",
    title: "Aerospace Design Team",
    tagline: "Redesigning struts, panels, QD/holes, bulkheads for rockets.",
    sub: "Non-structural composite aerobody",
    body: "Redesigning rocket struts, panels, quick-disconnect openings, and bulkheads for assembly and manufacturing.",
    stack: ["Component Testing", "Design for Assembly", "Design for Manufacturing"],
  },
  {
    slug: "utek-bridge",
    tag: "Competitor · November 2026",
    title: "UTEK Bridge",
    tagline: "Built a movable bridge",
    sub: "University of Toronto Engineering Kompetitions",
    body: "A hydraulically actuated movable bridge balancing deck transport, vessel clearance, and repeatable operation.",
    award: "Top 8 Finalist @ Junior Design Division",
    stack: ["Material Optimization", "Rapid Prototyping", "Hydraulics"],
    link: { href: "https://docs.google.com/presentation/d/1ZLId96ooJWw09JCEaGRMS_RWm5SoxXD8AsdU0A9U9b8/edit?slide=id.p#slide=id.p", label: "View presentation" },
    details: [
      { heading: "Bridge design & requirements", body: "Designed and built a movable bridge that:", points: [
        "Carries a bouncy ball completely across the deck.",
        "Uses a hydraulic system (syringes and tubing) to reposition the deck.",
        "Allows vessels to pass through both channels without contact.",
        "Returns to its original position without damage.",
      ] },
    ],
  },
];
