export const skillGroups = [
  {
    name: "Programming &\nSoftware",
    items: ["C++", "Java", "JavaScript", "HTML/CSS", "GitHub", "Cursor", "Unity", "MIT App Inventor"],
  },
  {
    name: "CAD & Design",
    items: ["SolidWorks", "Onshape", "Tinkercad", "Illustrator", "Photoshop", "Framer", "InDesign", "Canva"],
  },
  {
    name: "Hardware & Manufacturing",
    items: [
      "3D Printing",
      "Soldering",
      "Circuit Design",
      "Arduino",
      "Breadboarding",
      "Design for Manufacturing",
      "Design for Assembly",
      "Component Testing",
      "Material Selection",
      "Sensor Integration",
    ],
  },
  {
    name: "Tools",
    items: ["Microscopes", "Drill Press", "Bandsaw", "Sanding Machine", "Hand Tools", "Excel", "QuickBooks"],
  },
] as const;

export const flatSkills = skillGroups.flatMap((group) => group.items);
