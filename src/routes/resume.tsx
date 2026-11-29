import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal, Section, ContactSection } from "@/components/site";
import { skillGroups } from "@/data/skills";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Sylvia Wang" },
      {
        name: "description",
        content:
          "Sylvia Wang's resume: tools, professional experience and awards across materials engineering, startups and community leadership.",
      },
      { property: "og:title", content: "Resume — Sylvia Wang" },
      { property: "og:description", content: "Tools, experience and awards — Sylvia Wang." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumePage,
});

type Experience = {
  role: string;
  org?: string;
  date: string;
  loc?: string;
  description?: string;
};

const experience: Experience[] = [
  {
    role: "Undergraduate Research Assistant",
    org: "University of British Columbia",
    date: "March 2026 — Present ",
    loc: "Vancouver, BC",
  },
  { role: "Head of Student Advisory", org: "iPerform Education", date: "March 2026 — Present" },
  { role: "Ambassador", org: "YELL Canada", date: "April 2026 — Present" },
  {
    role: "Operations Director & Staff Instructor",
    org: "University of Toronto Taekwondo Organization",
    date: "July 2026 — Present",
    loc: "Toronto, Canada",
  },
  {
    role: "Sports and Wellness Director",
    org: "Materials Science and Engineering Club, University of Toronto",
    date: "July 2026 — Present",
    loc: "Toronto, ON",
  },
  {
    role: "Apprentice",
    org: "Creative Destruction Lab Vancouver",
    date: "January 2026 — April 2026",
    loc: "Vancouver, BC",
  },
  {
    role: "Co-Founder & Co-President",
    org: "Business Club, Burnaby Mountain Secondary School",
    date: "September 2025 — June 2026",
    loc: "Burnaby, BC",
  },
  {
    role: "Income Tax Preparer",
    org: "Tax Clinic, Burnaby Mountain Secondary School",
    date: "Feburary 2025 — April 2026",
    loc: "Burnaby, BC",
  },
  { role: "Math & Science Tutor", date: "November 2024 — August 2026" },
  { role: "Social Media Marketing Intern", org: "Gogolook", date: "August 2025", loc: "Taipei, Taiwan" },
  { role: "Summer Camp Leader", org: "SFU Camps", date: "July 2025 — August 2025", loc: "Burnaby, BC" },
  { role: "Pharmacist Assistant", org: "Shoppers Drug Mart", date: "August 2024", loc: "Burnaby, BC" },
];

const awards = [
  "Aspirations in Computing Canadian HS Award",
  "Top 1% · Intl. Challenge on Informatics",
  "McGill $20K Major Entrance Scholarship",
  "Taekwondo · 2026 Canadian Nationals Bronze",
  "5× BC Provincial Champion",
  "Piano · 2nd Place RCM Level 10",
  "Top Business Student Award",
  "Gold Cord Recipient",
];

export function ExperienceTimeline() {
  const [openRole, setOpenRole] = useState<string | null>(null);

  return (
    <div className="relative border-l border-neon/30 pl-6 md:pl-8">
      {experience.map((e, i) => {
        const isOpen = openRole === e.role;
        const detailsId = `experience-details-${i}`;

        return (
          <Reveal key={e.role} delay={i * 60} className="relative mb-4">
            <span
              className={`absolute -left-[31px] top-7 size-3 rounded-full transition-all duration-300 md:-left-[39px] ${isOpen ? "bg-lime glow" : "bg-neon"}`}
            />
            <div
              className={`rounded-xl border transition-colors duration-300 ${isOpen ? "border-neon/40 bg-muted/30" : "border-transparent hover:border-neon/25 hover:bg-muted/20"}`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                aria-label={`${isOpen ? "Hide" : "Show"} details for ${e.role}${e.org ? ` at ${e.org}` : ""}`}
                onClick={() => setOpenRole(isOpen ? null : e.role)}
                className="group flex w-full items-start gap-4 rounded-xl p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon"
              >
                <span className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:gap-6">
                  <span className="min-w-0">
                    <span className="block text-xl font-bold leading-snug transition-colors group-hover:text-neon md:text-2xl">
                      {e.role}
                    </span>
                    {e.org && <span className="mt-1 block leading-relaxed text-muted-foreground">{e.org}</span>}
                  </span>
                  <span className="shrink-0 font-mono text-xs sm:text-right">
                    <span className="block text-lime">{e.date}</span>
                    {e.loc && <span className="mt-1 block text-muted-foreground">{e.loc}</span>}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={`mt-1 size-5 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-neon" : "text-muted-foreground group-hover:text-neon"}`}
                />
              </button>
              {isOpen && (
                <div id={detailsId} className="border-t border-border/60 px-5 py-4">
                  <p className="leading-relaxed text-muted-foreground">{e.description ?? "Description coming soon."}</p>
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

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
          <Reveal delay={300}>
            <Link
              to="/"
              className="mt-8 inline-flex items-center gap-2 rounded-full glass px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:border-neon hover:text-neon"
            >
              ← Back to home
            </Link>
          </Reveal>
        </div>
      </header>

      <Section id="skills" label="skills.list()" title="Skills">
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <Reveal key={group.name} delay={groupIndex * 80}>
              <h3 className="font-mono text-sm uppercase tracking-[0.22em] text-neon">{group.name}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block rounded-full border border-border px-4 py-2 font-mono text-sm text-muted-foreground transition-colors hover:border-neon hover:text-neon"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experience" label="experience.log" title="Where I've been">
        <ExperienceTimeline />
      </Section>

      <Section id="awards" label="achievements.log" title="Trophies">
        <div className="grid gap-4 md:grid-cols-2">
          {awards.map((a, i) => (
            <Reveal key={a} delay={(i % 2) * 100}>
              <div className="flex items-center gap-4 rounded-xl border border-border p-4 transition hover:bg-muted">
                <span className="font-mono text-amber">◆</span>
                {a}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <ContactSection />
    </div>
  );
}
