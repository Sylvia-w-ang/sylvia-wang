# Component conventions

- Store verified experience websites with each experience and render organization links outside the disclosure button, so navigation and expansion remain independent.
- Keep the theme toggle in the shared header and apply its palette through root semantic tokens; navigation preserves the selection without changing page content.
- Drive scoped Reveal variants from frame-throttled viewport scroll progress measured on stationary rows, so Skills fade and Experience rise again on every pass; keep borders still and reveal on focus.

- Render ambient stars with depth-projected canvas points and root palette tokens, with eased pointer repulsion and brightening; give every star an independent pulse and lifecycle that fades fully out, rests, and reappears; cap pixel density and pause the loop only for hidden tabs.
- Do not gate animations on prefers-reduced-motion anywhere in the site: the owner chose full animations for every visitor, so new effects must not add reduced-motion branches.
- Render the city selector as original SVG skyline cutouts in an unboxed full-width closing background; keep the sky transparent and use semantic palette tokens so both themes retain ambient stars.
- Label every highlighted city landmark with the shared Sagittarius heading size, color, and glow, plus fine leaders and star markers without its arrow emblem; keep coordinates at the panorama's bottom left and the city selector at its bottom right, raised above coordinates on narrow screens.
