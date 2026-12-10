import type { ComponentType } from "react";
import { SiAnsys, SiArduino, SiCplusplus, SiCss, SiCursor, SiFramer, SiGithub, SiHtml5, SiJavascript, SiMediapipe, SiMicrobit, SiQuickbooks, SiScratch, SiTinkercad, SiUnity } from "react-icons/si";
import { DiIllustrator, DiPhotoshop } from "react-icons/di";
import { FaJava } from "react-icons/fa";
import { Blocks, Box, CircuitBoard, CodeXml, Cpu, Drill, FileSpreadsheet, Hammer, Layers, Microscope, MonitorSmartphone, Palette, PencilRuler, Printer, Settings, Smartphone, TestTubeDiagonal, Wrench } from "lucide-react";

// Official marks where available; matching line icons for physical tools and disciplines.
const skillMarks: Record<string, ComponentType<{ className?: string }>> = {
  "Micro:bit": SiMicrobit,
  MakeCode: Blocks,
  Scratch: SiScratch,
  Tinkercad: SiTinkercad,
  "3D Printing": Printer,
  Arduino: SiArduino,
  Breadboarding: CircuitBoard,
  HTML: SiHtml5,
  CSS: SiCss,
  "HTML/CSS": CodeXml,
  JavaScript: SiJavascript,
  "MIT App Inventor": Smartphone,
  Soldering: Wrench,
  PCB: CircuitBoard,
  Woodworking: Hammer,
  "Adobe Illustrator": DiIllustrator,
  Illustrator: DiIllustrator,
  Photoshop: DiPhotoshop,
  InDesign: Layers,
  "C++": SiCplusplus,
  Unity: SiUnity,
  "Web Development": CodeXml,
  MediaPipe: SiMediapipe,
  GitHub: SiGithub,
  Java: FaJava,
  SolidWorks: Box,
  Onshape: PencilRuler,
  "Ansys Mechanical": SiAnsys,
  Cursor: SiCursor,
  Framer: SiFramer,
  Canva: Palette,
  "Circuit Design": CircuitBoard,
  "Design for Manufacturing": Settings,
  "Design for Assembly": Blocks,
  "Component Testing": TestTubeDiagonal,
  "Material Selection": Layers,
  "Sensor Integration": Cpu,
  Microscopes: Microscope,
  "Drill Press": Drill,
  Bandsaw: Settings,
  "Sanding Machine": Settings,
  "Hand Tools": Hammer,
  Excel: FileSpreadsheet,
  QuickBooks: SiQuickbooks,
};

export function SkillMark({ tool }: { tool: string }) {
  const Mark = skillMarks[tool] ?? MonitorSmartphone;
  return (
    <span aria-hidden="true" data-tool={tool} className="skill-mark grid size-7 shrink-0 items-center justify-center sm:size-8">
      <Mark className="skill-mark-mono col-start-1 row-start-1 h-full w-full" />
      <Mark className="skill-mark-color col-start-1 row-start-1 h-full w-full" />
    </span>
  );
}