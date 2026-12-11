<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- The organization ticker layers a complete monochrome asset over the original brand asset and crossfades on hover; keep both aligned to preserve logo details and avoid layout shifts.
- Achievement logos belong in the stat data and render in a fixed-size, unboxed area beside the description to keep tiles aligned without competing with their numbers.
- Store project summaries and detail sections together with stable slugs; use an unnested dynamic detail route so project pages work independently of the overview without duplicating content.
- Use the separate project tagline field on overview cards and the formal body and detail sections only on individual project pages, keeping short and long copy independent.
- Render project detail sections through a keyed paragraph navigator with shared grid sizing so changing paragraphs preserves layout and changing projects resets the selection.
- Project detail pages share previous/next project navigation at the top and bottom, following the overview order with typed links and disabled endpoints so visitors can browse without returning to the list.
- Use measured single-line text for the rotating intro role only; fit to container width and reserve the longest role so it stays complete without animation-driven resizing. The tagline under it and card descriptions keep their normal size and wrap instead of shrinking.
- Keep resume awards in grouped data and reveal unboxed rows on pointer hover or keyboard focus, retaining click toggles for touch; track the whole row so visitors can reach awards and media without collapse.
- Render résumé skills as a chronological winding journey with a resize-measured SVG road so wrapping text never crosses the path; keep ticker categories separate. Draw the road's progress overlay from frame-throttled scroll measurements mapped per row, so the line follows the reader at any wrap.
- Render experience descriptions as separate prose and semantic bullet lists from existing text; preserve supplied wording while making accomplishments scannable.
- Reveal the experience timeline's token-based gradient using frame-throttled scroll measurements and resize observation, so expanded descriptions keep progress aligned; disable smoothing for reduced motion.
- Keep event notes in structured data with an indexed overview and unnested detail routes; preserve the meaning while editing for clarity, and provide topic filtering, full-text search, and section navigation.
- Use event names and dedicated topic phrases on the Notes overview while retaining full titles and summaries on detail pages; topic filter buttons use the topic variant so hover preserves selected states without inheriting ghost colors.
- Show each event's hosting organization on its Notes detail page from the note's host field and keep hosts searchable; the overview stays limited to the event name and topic phrases.
- Treat note summaries and takeaways as optional and render them only when supplied, so editing them out preserves valid notes and search.
- Store note categories as an array and export notes sorted by descending event date so filtering and detail navigation share the same order.
- Use a keyed section navigator with scroll-tracked active state for note detail pages, sharing selection between the desktop index and mobile selector.
- Store source images and resource links as ordered note blocks, hosting images through asset pointers with intrinsic dimensions; only show verified external event URLs.
- Keep optional event covers in shared note data with asset pointers and photo-specific framing so the overview and detail banners show the same confirmed event photo.
- Attach résumé photos to experience data and performance videos to award-group data; render only when expanded with asset pointers, and place each clip in its own column beside the awards text so the list is never interrupted. Performance clips autoplay muted on a loop with controls so visitors can unmute or pause.
- Keep experience photos compact and floated beside prose; store athletics photos on the award category and compose them with its video in a separate, fixed-aspect collage using shared photo frames, shadows, and subtle rotations. Start with every media item unobstructed; use bounded pointer dragging, keyboard grips, and a reset control so rearranging never covers award text.

- Use DirectionalArrow for site arrows (right for internal links, diagonal for external links, rotated down for expanded rows), plus shared Button/disclosure variants; one source keeps sizing, strokes, focus, and states consistent.
- Store project notebooks as optional structured sections and reuse the note block renderer and section navigator; this preserves full source tables and hosted images without replacing concise case study summaries.
- Keep bilingual notebook sections paired by stable IDs with local language state; switching language preserves section selection and never changes unrelated project summaries.
- Keep case-study photos and demonstration clips in optional project media data, rendered without cropping in a shared detail-page gallery; use hosted pointers and browser-compatible video so original evidence remains inspectable.
- The Projects overview is a scroll-pinned horizontal carousel: vertical page scroll drives the card track while the section is sticky, then releases; ancestors use overflow-x-clip (not hidden) so sticky works. Covers live in src/data/project-covers.ts keyed by slug so card imagery stays separate from case-study content.
- Keep the home constellation in a standalone SVG component with projected star coordinates and semantic CSS tokens; its arcing quote stars use shared Buttons with hover, focus, and touch access so the artwork remains sharp and accessible at every width.
- Use the shared section-heading utility and gradient-heading token for home section titles so typography and accent treatment stay consistent.
- Store award-subject photos on their award group and render uncropped galleries only when expanded, so artwork and sport photos stay with their matching achievements without altering the athletics collage.

