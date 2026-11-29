import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Reveal, Section, ContactSection } from "@/components/site";
import { SkillCategories } from "@/components/skill-categories";
import { AwardCategories } from "@/components/award-categories";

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
    description:
      "Overview: This research investigates the relationship between flow states, optimal psychological experiences characterized by complete absorption, effortless control, and intrinsic motivation, and performance quality in skilled martial artists.\n• Scored narrations from all 50 research participants, coding 750+ narration units across 5 dimensions: perspective, temporal locus, sentiment, immersion, and 6 flow facets (action-awareness merging, concentration on task, loss of self-consciousness, sense of control, intrinsic reward, and transformation of time); also conducted session-level ratings of flow facets.\n• Recruited to be 1/50 research participants based on Taekwondo experience.\n• Engaged in weekly meetings with research groups across industries, building an in-depth understanding of diverse research approaches and methods.",
  },
  {
    role: "Head of Student Advisory",
    org: "iPerform Education",
    date: "March 2026 — Present",
    description:
      "• Co-founded an educational consulting company supporting families worldwide with academic planning and global education pathways.\n• Lead student advisory operations, mentorship programs, and event planning.",
  },
  {
    role: "Ambassador",
    org: "YELL Canada",
    date: "April 2026 — Present",
    description:
      "• Write sponsorship and funding letters to support organizational initiatives.\n• Promote entrepreneurship through classroom visits and event facilitation.",
  },
  {
    role: "Operations Director & Staff Instructor",
    org: "University of Toronto Taekwondo Organization",
    date: "July 2026 — Present",
    loc: "Toronto, Canada",
    description: "\n",
  },
  {
    role: "Sports and Wellness Director",
    org: "Materials Science and Engineering Club, University of Toronto",
    date: "July 2026 — Present",
    loc: "Toronto, ON",
    description:
      "Designing MSE’s chariot for the annual Chariot Race; organizing and promoting the Torstein A. Unigard Ping Pong Tournament; coordinating interdisciplinary sports events; proposing and organizing a wellness event through the Skule Wellness Grant Program.",
  },
  {
    role: "Apprentice",
    org: "Creative Destruction Lab Vancouver",
    date: "January 2026 — April 2026",
    loc: "Vancouver, BC",
    description:
      "• Selected as 1 of 5 apprentices for the 2025/2026 cohort, engaging with 14 startup teams and industry experts.\n• Delivered 2 individual presentations to the full assembly of peers, founders, and mentors.\n• Shadowed mentors in small-group meetings and large-room discussions while building knowledge in deep tech and entrepreneurship through workshops, case studies, and research projects.",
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
    description:
      "Participated in tax law and tax filing software seminars. Promoted tax clinic, maintained confidentiality, scheduled and mentored volunteers, conducted client interviews, prepared tax returns, and corresponded with CRA and employers on questions.",
  },
  {
    role: "Math & Science Tutor",
    date: "November 2024 — August 2026",
    description: "Delivered 1:1 in-person and online tutoring for elementary and high school students.",
  },
  {
    role: "Social Media Marketing Intern",
    org: "Gogolook",
    date: "August 2025",
    loc: "Taipei, Taiwan",
    description:
      "• Drafted, revised, and published 30+ social media posts across Threads, Facebook, and Instagram, accumulating 300k+ engagements.\n• Analyzed 10+ market competitors and developed and presented 5+ engagement strategies.\n• Communicated progress through daily written reports and verbal presentations in Mandarin.\n• Contributed to short-form video ideation, script writing, and filming.",
  },
  {
    role: "Summer Camp Leader",
    org: "SFU Camps",
    date: "July 2025 — August 2025",
    loc: "Burnaby, BC",
    description:
      "Led 5 activities for 30+ kids weekly; named Volunteer of the Week (3 of 70+ volunteers); mentored campers of ages 5-15; part of 4 different weekly camps.",
  },
  {
    role: "Pharmacist Assistant",
    org: "Shoppers Drug Mart",
    date: "August 2024",
    loc: "Burnaby, BC",
    description:
      " Supported pharmacy operations through customer service, inventory management, and medication preparation assistance.",
  },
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
        </div>
      </header>

      <Section id="skills" label="skills.list()" title="Skills">
        <SkillCategories />
      </Section>

      <Section id="experience" label="experience.log" title="Where I've been">
        <ExperienceTimeline />
      </Section>

      <Section id="awards" label="achievements.log" title="Achievements">
        <AwardCategories />
      </Section>

      <ContactSection />
    </div>
  );
}
