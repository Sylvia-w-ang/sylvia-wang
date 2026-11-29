import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { projects } from "@/data/projects";
import { eventNotes } from "@/data/notes";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(projects)("matches the detail page for $slug", ({ slug }) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(`/projects/${slug}`);
    expect(matches.at(-1)?.routeId).toBe("/projects_/$slug");
  });
  it.each(eventNotes)("matches the event note page for $slug", ({ slug }) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(`/notes/${slug}`);
    expect(matches.at(-1)?.routeId).toBe("/notes_/$slug");
  });
  it("matches the notes overview", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/notes").at(-1)?.routeId).toBe("/notes");
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
