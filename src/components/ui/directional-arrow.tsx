import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Direction = "right" | "left" | "down" | "external";

export function DirectionalArrow({ direction = "right", expanded, animate = false, className }: {
  direction?: Direction;
  expanded?: boolean;
  animate?: boolean;
  className?: string;
}) {
  const orientation = expanded === undefined ? direction : expanded ? "down" : "right";
  return (
    <span aria-hidden="true" data-directional-arrow className={cn("inline-flex size-5 shrink-0 items-center justify-center", animate && expanded === undefined && (
      orientation === "left" ? "motion-safe:group-hover:-translate-x-1" : orientation === "external" ? "motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" : "motion-safe:group-hover:translate-x-1"
    ), "transition-transform duration-200 motion-reduce:transition-none", className)}>
      <ArrowRight strokeWidth={1.75} className={cn("size-5 transition-transform duration-200 motion-reduce:transition-none", orientation === "left" && "rotate-180", orientation === "down" && "rotate-90", orientation === "external" && "-rotate-45")} />
    </span>
  );
}