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

export const skillJourney = [
  { date: "Jan. 2019", age: 10, tools: ["Micro:bit", "MakeCode"], description: "Assembled and programmed a dancing robot." },
  { date: "Oct. 2020", age: 11, tools: ["Scratch"], description: "Built my first games (Rock, Paper, Scissors, Soccer, Trivia)." },
  { date: "Sept. 2021", age: 12, tools: ["Tinkercad", "3D Printing"], description: "Made a keychain." },
  { date: "Sept. 2022", age: 13, tools: ["Arduino", "Breadboarding"], description: "Built a distance-sensing light box; played around with jumper wires, resistors, and sensors." },
  { date: "Oct. 2022", age: 13, tools: ["HTML", "CSS", "JavaScript"], description: "First time text-coding; built websites and experimented with UI design." },
  { date: "Feb. 2023", age: 14, tools: ["MIT App Inventor"], description: "Developed survey mobile apps." },
  { date: "Sept. 2023", age: 14, tools: ["Soldering", "PCB", "Arduino", "Breadboarding", "Woodworking"], description: "Built a race car, coin flipper, and RNG LED dice box; learned electrical fundamentals and used a drill press, bandsaw, and sanding machine." },
  { date: "Jan. 2024", age: 15, tools: ["Adobe Illustrator", "Photoshop", "InDesign"], description: "Took a break from engineering, made artworks, learned graphic design theory, and designed my personal logo." },
  { date: "Jan. 2025", age: 16, tools: ["C++", "Unity"], description: "Developed 2D/3D games (Space Invaders, Rolling Ball 3D, Flappy Bird) with custom sprites." },
  { date: "May 2025", age: 16, tools: ["Web Development", "MediaPipe", "GitHub"], description: "Built PoomBot." },
  { date: "Jan. 2026", age: 17, tools: ["Java"], description: "Scored 5/5 on AP Computer Science A." },
  { date: "Oct. 2026", age: 17, tools: ["SolidWorks", "Onshape", "Ansys Mechanical"], description: "Designed rocket components and conducted FEA simulations." },
] as const;
