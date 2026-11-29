import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillCategories } from "@/components/skill-categories";
import { skillGroups } from "@/data/skills";

describe("Skill category controls", () => {
  it.each(skillGroups)("toggles $name without closing another group", group => {
    render(<SkillCategories />);
    const trigger = screen.getByRole("button", { name: new RegExp(`^${group.name}`) });
    const wasOpen = trigger.getAttribute("aria-expanded") === "true";
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", String(!wasOpen));
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", String(wasOpen));
  });
});