import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, Section, ContactSection } from "@/components/site";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Sylvia Wang" },
      { name: "description", content: "Sylvia Wang's resume: tools, professional experience and awards across materials engineering, startups and community leadership." },
      { property: "og:title", content: "Resume — Sylvia Wang" },
      { property: "og:description", content: "Tools, experience and awards — Sylvia Wang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumePage,
});

const skills = ["Arduino", "Breadboarding", "Soldering", "CAD", "3D Printing", "Java", "C++", "Cursor", "GitHub", "Unity", "Adobe Photoshop", "Excel", "Canva"];

const experience = [
  { role: "Head of Student Advisory", org: "iPerform Education", date: "2026 — Present", loc: "Vancouver, BC" },
  { role: "Ambassador", org: "YELL Canada", date: "2026 — Present", loc: "Vancouver, BC" },
  { role: "Operations Director & Staff Instructor", org: "University of Toronto Taekwondo Organization", date: "2026 — Present", loc: "Toronto, ON" },
  { role: "Sports and Wellness Director", org: "Materials Science and Engineering Club, University of Toronto ", date: "2026 — Present", loc: "Toronto, ON" },
  { role: "Apprentice", org: "Creative Destruction Lab Vancouver", date: "2026", loc: "Vancouver, BC" },
  { role: "Co-Founder & Co-President", org: "Business Club, Burnaby Mountain Secondary School", date: "2025 — 2026", loc: "Burnaby, BC" },
  { role: "Income Tax Preparer", org: "Tax Clinic, Burnaby Mountain Secondary School ", date: "2025 — 2026", loc: "Burnaby, BC" },
  { role: "Math & Science Tutor", org: "Self-Employed", date: "2024 — 2026", loc: "Burnaby, BC" },
  { role: "Social Media Marketing Intern", org: "Gogolook", date: "2025", loc: "Taipei, Taiwan" },
  { role: "Summer Camp Leader", org: "SFU Camps", date: "2025", loc: "Burnaby, BC" },
  { role: "Pharmacist Assistant", org: "Shoppers Drug Mart", date: "2024", loc: "Burnaby, BC" },
];

const awards = [
  "Aspirations in Computing Canadian HS Award", "Top 1% · Intl. Challenge on Informatics", "McGill $20K Major Entrance Scholarship",
  "Taekwondo · 2026 Canadian Nationals Bronze", "5× BC Provincial Champion", "Piano · 2nd Place RCM Level 10", "Top Business Student Award", "Gold Cord Recipient",
];

function ResumePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <header className="relative flex min-h-[52vh] items-center">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-36">
          <Reveal>
            <p className="font-mono text-sm text-lime">// resume.log</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-4 text-5xl font-bold leading-[0.95] tracking-tight md:text-8xl">
              The <span className="text-gradient">résumé.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Materials Science &amp; Engineering @ University of Toronto. Tools, experience and awards.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-full glass px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:border-neon hover:text-neon">
              ← Back to home
            </Link>
          </Reveal>
        </div>
      </header>

      <Section id="tools" label="tools.list()" title="Tools">
        <div className="flex flex-wrap gap-3">
          {skills.map((s, i) => (
            <Reveal key={s} delay={(i % 4) * 60}>
              <span className="inline-block rounded-full border border-border px-5 py-2.5 font-mono text-sm text-muted-foreground transition-colors hover:border-neon hover:text-neon">{s}</span>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experience" label="experience.log" title="Where I've been">
        <div className="relative border-l border-neon/30 pl-8">
          {experience.map((e, i) => (
            <Reveal key={e.role} delay={i * 60} className="relative mb-10">
              <span className="absolute -left-[37px] top-2 size-3 rounded-full bg-neon glow" />
              <div className="flex justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold">{e.role}</h3>
                  <p className="text-muted-foreground">{e.org}</p>
                </div>
                <div className="shrink-0 text-right font-mono text-xs">
                  <p className="text-lime">{e.date}</p>
                  <p className="mt-1 text-muted-foreground">{e.loc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="awards" label="achievements.log" title="Trophies">
        <div className="grid gap-4 md:grid-cols-2">
          {awards.map((a, i) => (
            <Reveal key={a} delay={(i % 2) * 100}><div className="flex items-center gap-4 rounded-xl border border-border p-4 transition hover:bg-muted"><span className="font-mono text-amber">◆</span>{a}</div></Reveal>
          ))}
        </div>
      </Section>

      <ContactSection />
    </div>
  );
}
