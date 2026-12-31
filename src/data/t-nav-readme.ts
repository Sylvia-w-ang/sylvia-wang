import type { NoteSection } from "@/data/notes";

export const tnavReadme: NoteSection[] = [
  {
    id: "overview",
    title: "Overview",
    blocks: [
      {
        type: "paragraph",
        text: "A 3D walking map of the University of Toronto's three campuses: St. George, Mississauga and Scarborough. Search for a building, get a walking route, then fly along it or walk it yourself.",
      },
      { type: "link", label: "Open the map", url: "https://sylvia-w-ang.github.io/T-nav/" },
      { type: "paragraph", text: "It runs in the browser on computers and phones, with nothing to install." },
      {
        type: "paragraph",
        text: 'Important: This is an independent project. It is not affiliated with or endorsed by the University of Toronto. Routes come from open map data and can be wrong or out of date. "Fewest steps" is not an accessibility guarantee. See Known limits.',
      },
    ],
  },
  {
    id: "why-i-built-it",
    title: "Why I built it",
    blocks: [
      {
        type: "paragraph",
        text: "Inspired by ThurLoo for The University of Waterloo, I built an interactive map for University of Toronto's three campuses. Users can preview campus walks through personalized route recommendations, explore what different buildings look like, and discover nearby food and coffee spots.",
      },
    ],
  },
  {
    id: "what-it-does",
    title: "What it does",
    blocks: [
      { type: "subheading", text: "Plan a route" },
      {
        type: "bullets",
        items: [
          "Search by building code (BA), name, nickname (con hall), address or room (SS 2117)",
          "Visit up to eight destinations in one trip, and drag them into another order",
          "Choose the shortest route, more indoors, or fewest steps",
          "Start from your current location when you are on campus",
          "Copy a link to share a route",
        ],
      },
      { type: "subheading", text: "Explore" },
      {
        type: "bullets",
        items: [
          "Switch between a 2D and a 3D map",
          "Show me flies along the route, and Walk it lets you walk it",
          "Drop the walker anywhere on campus and set the walking speed, from 5 to 216 km/h",
          "Food and Coffee list the nearest places by walking time",
          "Indoor links shows tunnels, bridges and covered passages",
        ],
      },
      { type: "subheading", text: "Keyboard shortcuts" },
      {
        type: "table",
        headers: ["Key", "Action"],
        rows: [
          ["/", "Search"],
          ["M", "Switch between map and walk"],
          ["W A S D", "Walk (hold Shift to run)"],
          ["[ ]", "Walk slower or faster"],
          ["T", "Show or hide indoor links"],
          ["Space", "Pause or resume Show me"],
          ["Esc", "Go back"],
        ],
      },
      { type: "subheading", text: "Link formats" },
      {
        type: "paragraph",
        text: "Add one of these to the end of the site's address. Links with no campus open St. George.",
      },
      {
        type: "table",
        headers: ["Link", "Opens"],
        rows: [
          ["#UC", "One building"],
          ["#route-BA-to-SS-room-2117", "A route to a room"],
          ["#route-BA-to-SS-to-RL", "A route with several stops"],
          ["#route-WB-to-MS-covered", 'The "more indoors" route (-stepfree for fewest steps)'],
          ["#utm", "The Mississauga campus"],
          ["#utsc-route-IC-to-SW", "A route at Scarborough"],
        ],
      },
      {
        type: "paragraph",
        text: "Privacy: your location stays on your device. It is never put in a shared link.",
      },
    ],
  },
  {
    id: "how-it-works",
    title: "How it works",
    blocks: [
      {
        type: "paragraph",
        text: "T-nav is a static site in plain JavaScript. There is no server, account or build step.",
      },
      {
        type: "numbered",
        items: [
          "Collect. Python scripts download buildings, paths, doors and places to eat from OpenStreetMap and Overture Maps.",
          "Bake. scripts/bake.py combines them with building codes and hand corrections into one JSON file per campus.",
          'Route. The browser turns the paths into a network and finds the best route with Dijkstra\'s algorithm. Each route type weighs paths differently: "more indoors" favours covered paths, and "fewest steps" uses stairs only when there is no other way.',
          "Draw. three.js draws the campus in 2D or 3D from the same data.",
        ],
      },
      { type: "paragraph", text: "Walking time is distance at 1.35 m/s, plus 8 seconds for each street crossing." },
      {
        type: "table",
        headers: ["Path", "Contents"],
        rows: [
          ["js/main.js", "Interface and trip planning"],
          ["js/router.js", "Search, routes and directions"],
          ["js/scene.js, js/labels.js", "Drawing the map and its labels"],
          ["js/controls.js", "Camera, walking and touch controls"],
          ["js/nearby.js", "Food and coffee"],
          ["data/", "Campus data, settings and hand corrections"],
          ["scripts/", "Downloading and preparing the data"],
          ["test/", "Automated tests"],
        ],
      },
    ],
  },
  {
    id: "run-it-yourself",
    title: "Run it yourself",
    blocks: [
      { type: "paragraph", text: "Any web server works:" },
      { type: "code", language: "bash", code: "python3 -m http.server 8000" },
      {
        type: "paragraph",
        text: "Then open http://localhost:8000. To host your own copy, upload the folder to GitHub Pages, Netlify or similar. Live location needs HTTPS or localhost.",
      },
      { type: "paragraph", text: "Run the tests with Node.js:" },
      { type: "code", language: "bash", code: "node --test" },
      {
        type: "paragraph",
        text: "After changing anything in js/, data/ or style.css, run the command below. It updates the version in the file addresses, so browsers never mix old and new files.",
      },
      { type: "code", language: "bash", code: "node scripts/stamp.mjs" },
    ],
  },
  {
    id: "update-the-data",
    title: "Update the data",
    blocks: [
      {
        type: "code",
        language: "bash",
        code: `pip install pyarrow shapely requests
bash scripts/fetch_all.sh
for c in stg utm utsc; do python3 scripts/bake.py $c; done
node scripts/stamp.mjs`,
      },
      {
        type: "paragraph",
        text: "To do one campus, name it: bash scripts/fetch_all.sh utm, then python3 scripts/bake.py utm.",
      },
      {
        type: "bullets",
        items: [
          "data/overrides.json holds the corrections: building names, indoor links, and food and coffee places",
          "data/campuses.json holds each campus's area, starting view and suggested searches",
        ],
      },
      {
        type: "paragraph",
        text: "To fix a path, door or café for everyone, edit it on OpenStreetMap, then update the data.",
      },
    ],
  },
  {
    id: "known-limits",
    title: "Known limits",
    blocks: [
      { type: "subheading", text: "Indoors and doors" },
      {
        type: "bullets",
        items: [
          "There are no floor plans. Only a few buildings have mapped corridors, and floors are not told apart.",
          "Nine of the 15 hand-listed indoor links are unconfirmed. The app warns you when a route uses one.",
          "51 of 151 coded buildings at St. George, and 2 of 15 at Mississauga, have no mapped door. Those routes end at the nearest path, and the app says so.",
          'Floor hints such as "likely on floor 2" are guessed from the room number.',
        ],
      },
      { type: "subheading", text: "Accessibility" },
      {
        type: "bullets",
        items: [
          '"Fewest steps" only avoids stairs that are on the map. It does not check ramps, slopes, elevators or automatic doors.',
        ],
      },
      { type: "subheading", text: "Food and coffee" },
      {
        type: "bullets",
        items: [
          "The list is not complete, and some places may have moved or closed. Entries from a business directory say so.",
          "U of T's dining lists were added by hand in December 2026. Scarborough's came from a search summary of its page, so it is the least certain.",
        ],
      },
      { type: "subheading", text: "The 3D model" },
      {
        type: "bullets",
        items: [
          "The ground is flat, which matters most near the valleys at Mississauga and Scarborough.",
          "Some building heights are estimated, and trees inside the woods at those two campuses are placed at random.",
          "Building codes come from a 2017 list, with corrections added by hand.",
        ],
      },
    ],
  },
  {
    id: "credits",
    title: "Credits",
    blocks: [
      {
        type: "bullets",
        items: [
          "Map data: © OpenStreetMap contributors (ODbL), directly and through Overture Maps, release 2026-12-16",
          "Business listings: Overture Maps places",
          "Building codes: cobalt-uoft/datasets",
          "Dining lists: U of T St. George, Mississauga and Scarborough",
          "Software and type: three.js (MIT) and the Overpass typeface (OFL), both included here",
          "Inspiration: ThruLoo. None of its code or data is used.",
        ],
      },
    ],
  },
];
