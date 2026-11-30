import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillCategories } from "@/components/skill-categories";
import { skillGroups } from "@/data/skills";

describe("Always-visible skill categories", () => {
  it.each(skillGroups)("shows every $name skill without interaction", group => {
    render(<SkillCategories />);
    const region = screen.getByRole("region", { name: `${group.name} skills` });
    expect(region).toBeVisible();
    expect(within(region).getAllByRole("listitem")).toHaveLength(group.items.length);
    for (const skill of group.items) expect(within(region).getByText(skill)).toBeVisible();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});