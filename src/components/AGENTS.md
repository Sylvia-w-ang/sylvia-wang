# Component conventions

- Store verified experience websites with each experience and render organization links outside the disclosure button, so navigation and expansion remain independent.
- Keep the theme toggle in the shared header and apply its palette through root semantic tokens; navigation preserves the selection without changing page content.
- Drive scoped Reveal variants from frame-throttled viewport scroll progress measured on stationary rows, so Skills fade and Experience rise again on every pass; keep borders still, reveal on focus, and under reduced motion keep the scroll-linked fade but drop all movement, so the sections never look static.

- Render ambient stars with depth-projected canvas points and root palette tokens, with eased pointer repulsion and brightening; cap pixel density and pause autonomous motion for reduced-motion or hidden tabs, but redraw gently on direct pointer, touch, or scroll input so interaction remains available.
