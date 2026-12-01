import { useState } from "react";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectNotebook } from "@/components/project-notebook";
import type { BilingualNotebook, NotebookLanguage } from "@/data/dentstein-notes";

export function BilingualProjectNotebook({ notebook }: { notebook: BilingualNotebook }) {
  const [language, setLanguage] = useState<NotebookLanguage>("en");
  const content = notebook[language];
  return (
    <div lang={language}>
      <ProjectNotebook sections={content.sections} title={content.title} intro={content.intro} controls={
        <div role="group" aria-label="Notebook language" className="flex shrink-0 items-center gap-2">
          <Languages aria-hidden="true" className="mr-1 size-4 text-muted-foreground" />
          <Button variant="topic" aria-pressed={language === "en"} lang="en" onClick={() => setLanguage("en")}>English</Button>
          <Button variant="topic" aria-pressed={language === "zh-TW"} lang="zh-TW" onClick={() => setLanguage("zh-TW")}>中文</Button>
        </div>
      } />
    </div>
  );
}