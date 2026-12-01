import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { BilingualProjectNotebook } from "@/components/bilingual-project-notebook";
import { dentsteinNotebook } from "@/data/dentstein-notes";
import { projects } from "@/data/projects";

afterEach(cleanup);

describe("DENTSTEIN notebook language", () => {
  it("provides both languages only for DENTSTEIN with matching section identities", () => {
    expect(projects.find((project) => project.slug === "dentstein")?.bilingualNotebook).toBe(dentsteinNotebook);
    expect(projects.filter((project) => project.bilingualNotebook).map((project) => project.slug)).toEqual(["dentstein"]);
    expect(dentsteinNotebook.en.sections).toHaveLength(8);
    expect(dentsteinNotebook["zh-TW"].sections.map((section) => section.id)).toEqual(dentsteinNotebook.en.sections.map((section) => section.id));
  });

  it("switches the entire notebook between English and Mandarin without dropping sections", () => {
    render(<BilingualProjectNotebook notebook={dentsteinNotebook} />);
    expect(screen.getByRole("button", { name: "English" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: dentsteinNotebook.en.title })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "中文" }));
    expect(screen.getByRole("button", { name: "中文" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("heading", { name: dentsteinNotebook["zh-TW"].title })).toBeVisible();
    for (const section of dentsteinNotebook["zh-TW"].sections) {
      expect(screen.getByRole("heading", { name: section.title })).toBeVisible();
    }
    expect(screen.queryByRole("heading", { name: dentsteinNotebook.en.title })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "English" }));
    expect(screen.getByRole("heading", { name: dentsteinNotebook.en.title })).toBeVisible();
  });
});