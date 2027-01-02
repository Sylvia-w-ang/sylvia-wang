import { biomedicalDesignNotes } from "@/data/biomedical-design-notes";
import { tnavReadme } from "@/data/t-nav-readme";
import humanGenomeFinal from "@/assets/human-genome-final.pdf.asset.json";
import humanGenomeResearch from "@/assets/human-genome-research-streaming.pdf.asset.json";
import { dentsteinNotebook, type BilingualNotebook } from "@/data/dentstein-notes";
import type { NoteSection } from "@/data/notes";
import type { ProjectMediaItem } from "@/components/project-media";
import bridgePhoto from "@/assets/utek-bridge-prototype.jpg.asset.json";
import dentsteinPhoto from "@/assets/dentstein-award.jpg.asset.json";
import dentsteinSelfie from "@/assets/dentstein-team-selfie.jpg.asset.json";
import dentsteinTrophies from "@/assets/dentstein-team-trophies.jpg.asset.json";
import dentsteinCelebration from "@/assets/dentstein-award-celebration.jpg.asset.json";
import dentsteinCorporateAward from "@/assets/dentstein-corporate-award.jpg.asset.json";
import poombotVideo from "@/assets/poombot-motion.mp4.asset.json";
import poombotPoster from "@/assets/poombot-poster.jpg.asset.json";
import bridgeVideo from "@/assets/utek-bridge-demonstration.mp4.asset.json";
import bridgePoster from "@/assets/utek-bridge-demonstration-poster.jpg.asset.json";
import bridgeConstruction from "@/assets/utek-bridge-construction.jpg.asset.json";
import bridgeTeam from "@/assets/utek-bridge-team.webp.asset.json";
import utatFins from "@/assets/utat-parametric-sustainer-fins.png.asset.json";
import utatTube from "@/assets/utat-avionics-tube-manufacturing.jpg.asset.json";
import utatAssembly from "@/assets/utat-struts-bulkheads-assembly.jpg.asset.json";
import logoS from "@/assets/personal-logo-process-1.jpg.asset.json";
import logoW from "@/assets/personal-logo-process-2.jpg.asset.json";
import logoIdeaOne from "@/assets/personal-logo-process-3.jpg.asset.json";
import logoIdeaTwo from "@/assets/personal-logo-process-4.jpg.asset.json";
import logoIdeaThree from "@/assets/personal-logo-process-5.jpg.asset.json";
import logoFinal from "@/assets/personal-logo-final.png.asset.json";
import dragRacerSide from "@/assets/drag-racer-side.jpg.asset.json";
import dragRacerChassis from "@/assets/drag-racer-chassis.jpg.asset.json";
import dragRacerMotor from "@/assets/drag-racer-motor.jpg.asset.json";
import dragRacerSketchViews from "@/assets/drag-racer-sketch-views.png.asset.json";
import dragRacerSketchMechanism from "@/assets/drag-racer-sketch-mechanism.png.asset.json";

export type Project = {
  slug: string;
  tag?: string;
  timeline?: string;
  title: string;
  sub?: string;
  tagline: string;
  body: string;
  award?: string;
  stack: string[];
  links?: { href: string; label: string }[];
  details?: { heading: string; body: string; points?: string[] }[];
  notebook?: NoteSection[];
  notebookTitle?: string;
  bilingualNotebook?: BilingualNotebook;
  media?: ProjectMediaItem[];
  mediaLayout?: "collage";
};

export const projects: Project[] = [
  {
    slug: "t-nav",
    timeline: "December 2026 — Now",
    title: "T-nav",
    sub: "U of T Campus Navigation",
    tagline: "Helping students get to places on time.",
    body: "A 2D + 3D walking map of the University of Toronto's three campuses: St. George, Mississauga and Scarborough.",
    stack: ["JavaScript", "Three.js", "Dijkstra’s Algorithm", "OpenStreetMap", "Overture Maps", "Python"],
    links: [{ href: "https://sylvia-w-ang.github.io/T-nav/", label: "Open live map" }],
    notebook: tnavReadme,
    notebookTitle: "README",
  },
  {
    slug: "poombot",
    media: [
      {
        type: "video",
        src: poombotVideo.url,
        poster: poombotPoster.url,
        alt: "PoomBot skeletal landmark motion analysis demonstration",
        caption: "\n",
        width: 1050,
        height: 1878,
      },
    ],
    tag: "Founder & Chief Executive Officer · May 2025 — Now",
    title: "PoomBot",
    tagline: "Building the Khan Academy for form martial arts.",
    sub: "Martial arts sports technology",
    body: "Computer vision and machine learning for personalized martial arts feedback and movement analysis.",
    stack: [
      "MediaPipe",
      "Machine Learning",
      "Digital Twin",
      "UI/UX Design",
      "Web Development",
      "Artificial Intelligence",
    ],
    details: [
      {
        heading: "Computer vision & motion analysis",
        body: "Developing a computer-vision-based digital twin using MediaPipe to extract skeletal landmarks and perform joint-angle and kinematic analysis from martial arts performance videos.",
      },
      {
        heading: "Personalized feedback",
        body: "Developing machine learning models to generate personalized feedback and flag potentially injury-prone movements.",
      },
      {
        heading: "Product development & commercialization",
        body: "Leading UI/UX design, user research, and product development, alongside branding, marketing, partnerships, and investor relations to support commercialization.",
      },
    ],
  },
  {
    slug: "handy",
    tag: "Chief Technology Officer · September 2025 — January 2026",
    title: "HandY",
    tagline: "Helping more people drink water independently.",
    sub: "Ｗater bottle for Essential Tremors",
    body: "An assistive water bottle designed to adapt to people with Essential Tremors.",
    award: "3rd Place @ YELL Venture Challenge",
    stack: ["CAD", "Prototyping", "User-Centered Design", "Design for Manufacturing", "Design for Assembly"],
    links: [{ href: "https://www.canva.com/design/DAG502QHeBI/Rnbcrn_uBd1v12UD1iWytQ/view", label: "View pitch deck" }],
    details: [
      {
        heading: "Core mechanism",
        body: "Designed and prototyped a water bottle featuring a dual-axis rotational mechanism to accommodate multidirectional tremors.",
      },
      {
        heading: "Product design",
        body: "Developed customizable accessories, optimizing degrees of freedom, ergonomics, and usability through iterative design.",
      },
      {
        heading: "Manufacturing & business development",
        body: "Coordinated with manufacturers; conducted market analysis, financial modeling, and product pitching.",
      },
    ],
  },
  {
    slug: "dentstein",
    mediaLayout: "collage",
    media: [
      {
        type: "image",
        src: dentsteinPhoto.url,
        alt: "DENTSTEIN team receiving the Grand Unicorn and Acer Medical awards at the 2026 WCA competition",
        caption: "\n",
        width: 2000,
        height: 1333,
      },
      {
        type: "image",
        src: dentsteinCelebration.url,
        alt: "DENTSTEIN team celebrating on stage during the WCA award ceremony",
        caption: "",
        width: 1920,
        height: 1281,
      },
      {
        type: "image",
        src: dentsteinCorporateAward.url,
        alt: "DENTSTEIN team receiving the Acer Medical Corporate Special Award",
        caption: "",
        width: 1920,
        height: 1281,
      },
      {
        type: "image",
        src: dentsteinSelfie.url,
        alt: "DENTSTEIN team taking a selfie together at the WCA event",
        caption: "",
        width: 4032,
        height: 3024,
      },
      {
        type: "image",
        src: dentsteinTrophies.url,
        alt: "DENTSTEIN's Grand Unicorn and Corporate Special Award trophies",
        caption: "",
        width: 3024,
        height: 4032,
      },
    ],
    bilingualNotebook: dentsteinNotebook,
    tag: "Chief Product Officer · August 2026",
    title: "DENTSTEIN",
    tagline: "Solving dentists' biggest day-to-day pain.",
    sub: "Dental ergonomics technology",
    body: "Software for dentists’ posture assessment and musculoskeletal injury prevention.",
    award: "Grand Unicorn Award (1st Place) + Acer Medical Corporate Special Award @ WCA Entrepreneurship Competition",
    stack: ["Hardware-Software Integration", "UI/UX Design", "Go-To-Market Strategy"],
    links: [{ href: "https://www.canva.com/design/DAHSUtnQrFA/u1bsSXEW3_bCK60u9q2INA/view", label: "View pitch deck" }],
    details: [
      {
        heading: "Software prototype",
        body: "Built a software prototype integrating Fujitsu technology and Acer Medical’s aiGait for dentists’ posture assessment and musculoskeletal injury prevention.",
      },
      {
        heading: "Product strategy & commercialization",
        body: "Defined product requirements and features; proposed pilot testing and commercialization strategies based on user needs, product-market fit, and industry trends.",
      },
    ],
  },
  {
    slug: "biomedical-wearable",
    notebook: biomedicalDesignNotes,
    tag: "Design Team Member · September 2026 — Now",
    title: "UT BIOME",
    sub: "ECG + GSR Wearable",
    tagline: "How does physiological signals correlate to stress and emotions?",
    body: "",
    links: [
      {
        href: "https://docs.google.com/document/d/1k8unnhyC76nzmSt_q5CSfLBiI4e5rJ8zh0YEOJSLlAo/edit?tab=t.0",
        label: "View design notes",
      },
    ],
    details: [
      {
        heading: "",
        body: "",
        points: [
          "Recruited to design a wearable sensing garment integrating ECG (electrocardiogram) and GSR (galvanic skin response) sensors to analyze correlations between physiological signals, stress, and emotion.",
          "Optimizing sensor integration, electrode placement, and IMU (inertial measurement unit) positioning to balance signal quality and user comfort.",
          'Conducted literature review and co-authoring “How do wearables place and attach ECG and GSR electrodes, and how does that affect signal quality and comfort?"',
        ],
      },
    ],
    stack: ["Electrode Placement", "Sensor Integration", "IMU Positioning"],
  },
  {
    slug: "aerospace-aerobody",
    tag: "Design Team Member · September 2026 — Now",
    title: "UTAT Rocketry",
    tagline: "Building the outershell of rockets.",
    sub: "Non-structural composite aerobody",
    body: "",
    mediaLayout: "collage",
    media: [
      { type: "image", src: utatFins.url, alt: "UTAT parametric sustainer fin design in Onshape", caption: "Parametric sustainer fins design", width: 1304, height: 624 },
      { type: "image", src: utatAssembly.url, alt: "UTAT rocket strut and bulkhead assembly in SOLIDWORKS", caption: "Struts and bulkheads design and assembly", width: 4032, height: 3024 },
      { type: "image", src: utatTube.url, alt: "UTAT avionics tube manufacturing in the workshop", caption: "Avionics tube manufacturing", width: 3024, height: 4032 },
    ],
    links: [
      {
        href: "https://docs.google.com/presentation/d/1vA6hp3c1L3oKUh_TEYgUI7B4uQbPjxjuPC1V_NYXmNo/edit?slide=id.p#slide=id.p",
        label: "Introductory Presentation",
      },
    ],
    details: [
      {
        heading: "",
        body: "",
        points: [
          "Redesigning the Non-Structural Composite Aerobody for rockets, including struts, panels, quick-disconnect holes, and bulkheads.",
          "Optimizing material selection, component design, design for assembly (DFA) and design for manufacturing (DFM) to improve quality, prevent deformation, and facilitate internal adjustments.",
        ],
      },
    ],
    stack: ["CAD", "Component Testing", "Material Selection", "Design for Assembly", "Design for Manufacturing"],
  },
  {
    slug: "utek-bridge",
    mediaLayout: "collage",
    media: [
      {
        type: "image",
        src: bridgeTeam.url,
        alt: "UTEK team holding their hydraulic movable bridge prototype",
        caption: "",
        width: 1920,
        height: 1280,
      },
      {
        type: "image",
        src: bridgeConstruction.url,
        alt: "UTEK team assembling and testing the wooden bridge's hydraulic mechanism",
        caption: "",
        width: 1920,
        height: 1280,
      },
      {
        type: "image",
        src: bridgePhoto.url,
        alt: "Wooden movable bridge prototype with syringe-driven hydraulic mechanisms",
        caption: "",
        width: 1800,
        height: 1350,
      },
      {
        type: "video",
        src: bridgeVideo.url,
        poster: bridgePoster.url,
        alt: "Junior Design movable bridge prototype demonstration",
        caption: "",
        width: 1080,
        height: 1920,
      },
    ],
    tag: "Competitor · November 2026",
    title: "Back to Basics",
    tagline: "Built a movable bridge.",
    body: "A hydraulically actuated movable bridge prototype balancing deck transport, vessel clearance, and repeatable operation.",
    award: "Top 8 Finalist @ University of Toronto Engineering Kompetitions, Junior Design Division",
    stack: ["Material Optimization", "Rapid Prototyping", "Hydraulics"],
    links: [
      {
        href: "https://docs.google.com/presentation/d/1ZLId96ooJWw09JCEaGRMS_RWm5SoxXD8AsdU0A9U9b8/edit?slide=id.p#slide=id.p",
        label: "Presentation",
      },
      {
        href: "https://drive.google.com/file/d/1BXJykaWDyp26tZULjs_QOB0tmNnINwVq/view",
        label: "Problem Statement",
      },
    ],
    details: [
      {
        heading: "Bridge design & requirements",
        body: "Designed and built a movable bridge that:",
        points: [
          "Carries a bouncy ball completely across the deck.",
          "Uses a hydraulic system (syringes and tubing) to reposition the deck.",
          "Allows vessels to pass through both channels without contact.",
          "Returns to its original position without damage.",
        ],
      },
    ],
  },
  {
    slug: "aerospace-investment",
    tag: "Researcher & Analyst · June 2025",
    title: "Stock Analysis & Comparison",
    tagline: "How did Covid-19 impact the airline industry?",
    body: "The impact of Covid-19 Pandemic on EVA Air vs. China Airlines.",

    stack: ["Stock Analysis", "Stock Comparison", "Financial Ratios", "Investment"],
    links: [
      {
        href: "https://docs.google.com/presentation/d/1CRYaVTiX5mRLSAVCvz3yJSRtkO9tBhiGMTHo2UUAy8s/edit?slide=id.g1e122c60b65_0_13",
        label: "View presentation",
      },
    ],
    details: [
      {
        heading: "Research scope & comparative framework",
        body: "Investigated the impact of the COVID-19 pandemic on the aerospace industry from business and financial perspectives through a comparative study of EVA Air and China Airlines (2019–2023).",
      },
      {
        heading: "Financial statement analysis",
        body: "Analyzed annual financial reports, including income statements and balance sheets, to calculate profitability, liquidity, and solvency/leverage ratios.",
      },
      {
        heading: "Performance evaluation",
        body: "Evaluated the airlines' financial performance by interpreting trends in financial ratios and stock prices.",
      },
      {
        heading: "Industry context & investment recommendations",
        body: "Examined industry conditions and operational factors to identify drivers of differences in the airlines' performance and develop investment recommendations.",
      },
    ],
  },
  {
    slug: "sustainable-luxury",
    tag: "Consultant · April 2025",
    title: "Sustainable Luxury",
    tagline: "Making a luxury hotel more green.",
    body: "Making a luxury hotel more green.",

    stack: ["Idea Generation", "Idea Selection", "Solution Analysis", "Solution Proposal"],
    links: [
      {
        href: "https://docs.google.com/presentation/d/1KleAwx853CbIWEIJ5UPwphA_6z-4awxPkwzlzoeRiY4/edit?slide=id.g3493f84bc9f_0_0#slide=id.g3493f84bc9f_0_0",
        label: "View pitch slides",
      },
      {
        href: "https://www.thiswaytocpa.com/collectedmedia/files/473-sustainability-accounting-competition.pdf",
        label: "Case",
      },
    ],
    details: [
      {
        heading: "Sustainability evaluation",
        body: "Evaluated sustainability initiatives for a luxury hotel through environmental, social, and financial perspectives, balancing sustainability goals with operational feasibility and guest experience.",
      },
      {
        heading: "Energy audits & building automation",
        body: "Assessed performing energy audits and enhancing building automation systems as potential initiatives, evaluating implementation costs, operational considerations, and long-term energy savings.",
      },
      {
        heading: "Biophilic design proposal",
        body: "Developed a biophilic design proposal incorporating indoor green spaces and natural elements to enhance environmental sustainability, guest well-being, and the hotel's luxury brand identity.",
      },
      {
        heading: "Funding & impact measurement",
        body: "Explored funding opportunities through government grants and energy efficiency incentives, and established performance metrics to measure guest satisfaction, employee well-being, and business performance.",
      },
    ],
  },
  {
    slug: "coffee-andradas",
    tag: "Consultant · March 2026",
    title: "The Coffee of Andradas",
    tagline: "From commercial coffee sales to premium specialty markets.",
    sub: "Community branding project",
    body: "A community branding and go-to-market strategy for small family coffee farms in Minas Gerais, Brazil.",
    award: "Honorable Mention @ APEX Business Case Competition",
    stack: [
      "SWOT Analysis",
      "Consumer Segmentation",
      "Brand Positioning",
      "Unit Economics",
      "Go-To-Market Strategy",
      "Risk Mitigation",
    ],
    links: [
      {
        href: "https://www.canva.com/design/DAHDX8Sf9uU/0Q746BSEhb0r_-89XjUscg/view",
        label: "View pitch slides",
      },
      {
        href: "https://www.rsm.nl/fileadmin/CDC/SDG_12_Andradas_Case_formatted_final_corrected3.pdf",
        label: "Case",
      },
    ],
    details: [
      {
        heading: "Market analysis & SWOT",
        body: "Analyzed Andradas’ high-altitude volcanic terrain, 88/100 sensory score, and local heritage alongside limited financial resources, reliance on intermediaries, and competition from large coffee corporations. Assessed growing global demand and consumer price sensitivity as key opportunities and threats.",
      },
      {
        heading: "Consumer segmentation & brand positioning",
        body: "Segmented consumers into pragmatic drinkers, coffee laypeople, and coffee enthusiasts. Prioritized enthusiasts who value origin, flavor complexity, and sustainability, positioning Andradas around its distinctive terroir, specialty quality, and farming families’ heritage.",
      },
      {
        heading: "Unit economics & experience design",
        body: "Modeled a $2.00/lb retail price against $0.80/lb production costs, yielding $1.20/lb profit and a 60% profit margin. Proposed coffee-tree planting for honeymooners and volcanic-clay cup molding with tastings for families to create community-based experiences.",
      },
      {
        heading: "Go-to-market roadmap & risk mitigation",
        body: "Recommended a phased three-year roadmap: rebranding through a website and social media in year one, implementing marketing initiatives in year two, and exporting globally in year three. Proposed sending letters and coffee samples worldwide and hosting peak-season events to build awareness while mitigating capital and foot-traffic risks.",
      },
    ],
  },
  {
    slug: "femtech-cpr",
    title: "CPR4All",
    tagline: "Saving lives.",
    sub: "Modular CPR Manikin Attachments",
    tag: "Team Member · November 2026",
    body: "Modular CPR training attachments that simulate diverse people.",
    stack: [
      "FemTech",
      "Healthcare Equity",
      "Market Research",
      "Product Conceptualization",
      "Rapid Prototyping",
      "User-Centered Design",
    ],
    links: [
      {
        href: "https://www.canva.com/design/DAHaQ4y_oi0/jItNZA-XtDm_kGCB1JJ8bQ/view",
        label: "View pitch slides",
      },
    ],
    details: [
      {
        heading: "The gap in emergency response",
        body: "Identified a gap in FemTech and healthcare: only 39% of women receive bystander CPR in public compared with 45% of men, with survival dropping approximately 10% for every minute without CPR.",
      },
      {
        heading: "Existing manikin research",
        body: "Researched existing female manikins for CPR training — LifeSaveHer, Womanikin, and PreStan — and found gaps in security, availability, and cost.",
      },
      {
        heading: "Modular attachment concept",
        body: "Conceptualized modular manikin attachments, including breast, pregnant belly, and shoulder/chest forms, with a zipper closure that adapts a standard training manikin.",
      },
      {
        heading: "Low-fidelity prototype",
        body: "Built a low-fidelity prototype to demonstrate the concept and the attachment mechanism.",
      },
    ],
  },
  {
    slug: "human-genome-project",
    title: "Human Genome Project",
    sub: "Research Project",
    tag: "Author",
    tagline: "How has the human genome project impacted our lives?",
    body: "The Impact of the Human Genome Project on People's Lives — a research project exploring applications in medicine, biology, the environment, law, and social sciences, alongside ethical, legal, and social issues.",
    stack: ["Literature Review", "Scientific Writing", "Research Synthesis", "Bioethics"],
    links: [
      { href: humanGenomeFinal.url, label: "Read final research project" },
      { href: humanGenomeResearch.url, label: "View research notes" },
    ],
    details: [],
  },
  {
    slug: "personal-logo-design",
    title: "Personal Logo Design",
    sub: "Visual identity",
    tag: "Designer",
    tagline: "\n",
    body: "A personal logo developed through letterform exploration and three sketch concepts, with the final design made in Adobe Illustrator.",
    stack: ["Adobe Illustrator", "Logo Design", "Typography", "Visual Identity", "Concept Development", "Sketching"],
    notebookTitle: "Design process",
    notebook: [
      {
        id: "exploring-s",
        title: "Exploring the Letter S",
        blocks: [
          { type: "paragraph", text: "Using Christopher Rouleau’s ALPHABET100 worksheet, I explored variations of the letter S." },
          { type: "image", src: logoS.url, alt: "Hand-drawn S variations on the ALPHABET100 worksheet", width: 1369, height: 1800 },
        ],
      },
      {
        id: "exploring-w",
        title: "Exploring the Letter W",
        blocks: [
          { type: "paragraph", text: "Using Christopher Rouleau’s ALPHABET100 worksheet, I explored variations of the letter W." },
          { type: "image", src: logoW.url, alt: "Hand-drawn W variations on the ALPHABET100 worksheet", width: 1444, height: 1800 },
        ],
      },
      {
        id: "idea-one",
        title: "Idea 1",
        blocks: [
          { type: "paragraph", text: "\n" },
          { type: "image", src: logoIdeaOne.url, alt: "Idea 1", width: 1405, height: 1800 },
        ],
      },
      {
        id: "idea-two",
        title: "Idea 2",
        blocks: [
          { type: "paragraph", text: "\n" },
          { type: "image", src: logoIdeaTwo.url, alt: "Idea 2", width: 1426, height: 1800 },
        ],
      },
      {
        id: "idea-three",
        title: "Idea 3",
        blocks: [
          { type: "paragraph", text: "\n" },
          { type: "image", src: logoIdeaThree.url, alt: "Idea 3", width: 1401, height: 1800 },
        ],
      },
      {
        id: "final-logo",
        title: "Final Logo — Adobe Illustrator",
        blocks: [
          { type: "paragraph", text: "I made the final logo in Adobe Illustrator, refining idea 2." },
          { type: "image", src: logoFinal.url, alt: "Final logo", width: 634, height: 600 },
        ],
      },
    ],
  },
  {
    slug: "drag-racer",
    tag: "Designer & Builder · September 2023 — October 2023",
    title: "Drag Racer",
    sub: "Engineering Design Project",
    tagline: "From initial sketches to a motorized wooden racer.",
    body: "A motorized drag racer designed and built from initial sketches, with a wooden chassis, electric motor, gears, and battery connector.",
    stack: ["Sketching", "Electronics Fundamentals", "Woodworking", "Mechanical Assembly", "Prototyping"],
    details: [],
    mediaLayout: "collage",
    media: [
      {
        type: "image",
        src: dragRacerSide.url,
        alt: "Side view of the blue and white motorized drag racer",
        caption: "Side view",
        width: 1800,
        height: 1350,
      },
      {
        type: "image",
        src: dragRacerSketchViews.url,
        alt: "Hand-drawn drag racer body sketches from side and front views",
        caption: "Initial sketches",
        width: 324,
        height: 130,
      },
      {
        type: "image",
        src: dragRacerSketchMechanism.url,
        alt: "Annotated drag racer sketch labeling the switch, axles, motor, gears, battery connector, and straws",
        caption: "Component layout",
        width: 320,
        height: 206,
      },
      {
        type: "image",
        src: dragRacerChassis.url,
        alt: "Top view of the drag racer chassis, wheels, axles, and gears",
        caption: "Bottom view",
        width: 1800,
        height: 1350,
      },
      {
        type: "image",
        src: dragRacerMotor.url,
        alt: "Close-up of the drag racer motor, wiring, and battery connector",
        caption: "Top view",
        width: 1350,
        height: 1800,
      },
    ],
  },

];
