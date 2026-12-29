import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { DetailNavigation } from "@/components/detail-navigation";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, params, hash, children, ...props }: { to: string; params?: { slug: string }; hash?: string; children: ReactNode }) =>
    <a {...props} href={params ? to.replace("$slug", params.slug) : `/#${hash}`}>{children}</a>,
}));
afterEach(cleanup);
const items = [{ slug: "first", title: "First" }, { slug: "middle", title: "Middle" }, { slug: "last", title: "Last" }];

describe.each(["projects", "notes"] as const)("%s detail navigation", (kind) => {
  const noun = kind === "projects" ? "project" : "note";
  it("keeps both neighboring pages in catalog order", () => {
    render(<DetailNavigation kind={kind} slug="middle" items={items} />);
    expect(screen.getByRole("link", { name: `Previous ${noun}: First` })).toHaveAttribute("href", `/${kind}/first`);
    expect(screen.getByRole("link", { name: `Next ${noun}: Last` })).toHaveAttribute("href", `/${kind}/last`);
    expect(screen.getByRole("link", { name: `All ${kind}` })).toHaveAttribute("href", `/#${kind}`);
  });
  it("disables previous at the first page", () => {
    render(<DetailNavigation kind={kind} slug="first" items={items} />);
    expect(screen.getByRole("button", { name: `Previous ${noun}` })).toBeDisabled();
  });
  it("disables next at the last page", () => {
    render(<DetailNavigation kind={kind} slug="last" items={items} />);
    expect(screen.getByRole("button", { name: `Next ${noun}` })).toBeDisabled();
  });
});