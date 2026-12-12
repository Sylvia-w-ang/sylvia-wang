import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [morning, setMorning] = useState(false);

  useEffect(() => {
    document.documentElement.dataset["theme"] = morning ? "morning" : "night";
  }, [morning]);

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="size-8 shrink-0 sm:size-10"
      aria-label="Morning theme"
      aria-pressed={morning}
      title={morning ? "Switch to night theme" : "Switch to morning theme"}
      onClick={() => setMorning(value => !value)}
    >
      {morning ? <Moon aria-hidden="true" className="size-4" /> : <Sun aria-hidden="true" className="size-4" />}
    </Button>
  );
}