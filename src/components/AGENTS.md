# Component conventions

- Store verified experience websites with each experience and render organization links outside the disclosure button, so navigation and expansion remain independent.
- Keep the theme toggle in the shared header and apply its palette through root semantic tokens; navigation preserves the selection without changing page content.
- Use scoped Reveal motion variants for Skills fades and Experience rises; keep Experience borders outside the moving content, reveal on focus, and show content immediately for reduced motion.

- Render ambient stars with depth-projected canvas points and root palette tokens, with eased pointer repulsion and brightening; cap pixel density and pause autonomous motion for reduced-motion or hidden tabs, but redraw gently on direct pointer, touch, or scroll input so interaction remains available.
