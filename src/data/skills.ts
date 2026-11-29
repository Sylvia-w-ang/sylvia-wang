export const skillGroups = [
  {
    name: "Software",
    items: ["C++", "Java", "JavaScript", "HTML/CSS", "GitHub", "Cursor", "Unity", "MIT App Inventor"],
  },
  {
    name: "Design",
    items: ["SolidWorks", "Onshape", "Tinkercad", "DFM", "DFA", "Illustrator", "Photoshop", "Framer", "InDesign", "Canva"],
  },
  {
    name: "Hardware",
    items: ["3D Printing", "Soldering", "Circuit Design", "Arduino", "Breadboarding", "Material Selection"],
  },
  {
    name: "Tools",
    items: ["Microscopes", "Drill Press", "Bandsaw", "Sanding Machine", "Hand Tools", "Excel", "QuickBooks"],
  },
] as const;

export const flatSkills = skillGroups.flatMap((group) => group.items);
