import { DirectionalArrow } from "@/components/ui/directional-arrow";

import { useEffect, useRef, useState } from "react";
import { Reveal, SCROLL_STAR_PATH, Section } from "@/components/site";
import { SkillCategories } from "@/components/skill-categories";
import { AwardCategories } from "@/components/award-categories";
import { AchievementGallery } from "@/components/achievement-gallery";
import { Button } from "@/components/ui/button";
import cdlPhoto from "@/assets/cdl-apprentice.jpg.asset.json";

type Experience = {
  role: string;
  org?: string;
  website?: string;
  date: string;
  loc?: string;
  description?: string;
  photo?: { src: string; alt: string; caption: string };
};

const experienceData: Experience[] = [
  {
    role: "Undergraduate Research Assistant",
    org: "University of British Columbia",
    website: "https://barlab.psych.ubc.ca/lab-members/",
    date: "MAR 2026 — PRESENT",
    loc: "Vancouver, BC",
    description:
      "Overview: This research investigates the relationship between flow states, optimal psychological experiences characterized by complete absorption, effortless control, and intrinsic motivation, and performance quality in skilled martial artists.\n• Scored narrations from all 50 research participants, coding 750+ narration units across 5 dimensions: perspective, temporal locus, sentiment, immersion, and 6 flow facets (action-awareness merging, concentration on task, loss of self-consciousness, sense of control, intrinsic reward, and transformation of time); also conducted session-level ratings of flow facets.\n• Recruited to be 1/50 research participants based on Taekwondo experience.\n• Engaged in weekly meetings with research groups across industries, building an in-depth understanding of diverse research approaches and methods.",
  },
  {
    role: "Head of Student Advisory",
    org: "iPerform Education",
    website: "https://iperform.com/en/",
    date: "MAR 2026 — PRESENT",
    description:
      "• Co-founded an educational consulting company supporting families worldwide with academic planning and global education pathways.\n• Lead student advisory operations, mentorship programs, and event planning.",
  },
  {
    role: "Ambassador",
    org: "YELL Canada",
    website: "https://yellcanada.org/",
    date: "APR 2026 — PRESENT",
    description:
      "• Write sponsorship and funding letters to support organizational initiatives.\n• Promote entrepreneurship through classroom visits and event facilitation.",
  },
  {
    role: "Operations Director & Staff Instructor",
    org: "University of Toronto Taekwondo Organization",
    website: "https://sop.utoronto.ca/group/taekwondo-organization/",
    date: "JULY 2026 — PRESENT",
    loc: "Toronto, ON",
    description:
      "• Coordinate and manage CCR for executive team members. \n• Serve as supporting personnel when a given ask or project requires additional help. \n• Support and facilitate instruction through techinque demonstrating, target/pad holding, acting as sprring partners, providing tips and instructions for students, etc. ",
  },
  {
    role: "Sports and Wellness Director",
    org: "Materials Science and Engineering Club, University of Toronto",
    website: "https://sites.google.com/g.skule.ca/mse-club/home",
    date: "JULY 2026 — PRESENT",
    loc: "Toronto, ON",
    description:
      "• Leading the designing and building of MSE’s chariot for the annual faculty wide Chariot Race. \n• Organizing and promoting the department wide Torstein A. Unigard Ping Pong Tournament. \n• Coordinating interdisciplinary sports events. \n• Organizing a therapy dog event through the Skule Wellness Grant Program. ",
  },
  {
    role: "Apprentice",
    org: "Creative Destruction Lab Vancouver",
    website: "https://creativedestructionlab.com/locations/vancouver/",

    date: "JAN 2026 — APR 2026",
    loc: "Vancouver, BC",
    description:
      "• Selected as 1 of 5 apprentices for the 2025/2026 cohort, engaging with 14 startup teams and industry experts.\n• Delivered 2 individual presentations to the full assembly of peers, founders, and mentors.\n• Shadowed mentors in small-group meetings and large-room discussions while building knowledge in deep tech and entrepreneurship through workshops, case studies, and research projects.",
  },
  {
    role: "Co-Founder & Co-President",
    org: "Business Club, Burnaby Mountain Secondary School",
    website: "https://mountain.burnabyschools.ca/",
    date: "SEPT 2025 — JUNE 2026",
    loc: "Burnaby, BC",
    description:
      "• Recruited 30+ members and led weekly meetings. \n• Co-hosted the school's first entrepreneurship fair: created banners/posters, promoted the event, managed 15 booths, and ran a club booth.",
  },
  {
    role: "Taekwondo Poomsae Coach",
    org: "East Vancouver Taekwondo",
    website: "https://eastvancouvertaekwondo.com/",
    date: "MAY 2025 — JUNE 2026",
    loc: "Vancouver, BC",
    description: "• Coached 30+ athletes (ages 6–20) competing at provincial, national, and international levels.",
  },

  {
    role: "Income Tax Preparer",
    org: "Tax Clinic, Burnaby Mountain Secondary School",
    website: "https://burnabyschools.ca/students-help-peers-with-tax-clinic/",
    date: "FEB 2025 — APR 2026",
    loc: "Burnaby, BC",
    description:
      "• Participated in tax law and tax filing software seminars, promoted tax clinic, maintained confidentiality, scheduled and mentored volunteers, conducted client interviews, prepared tax returns, and corresponded with CRA and employers on questions.",
  },
  {
    role: "Math & Science Tutor",
    date: "NOV 2024 — AUG 2026",
    description: "• Delivered 1:1 in-person and online tutoring for elementary and high school students.",
  },
  {
    role: "Social Media Marketing Intern",
    org: "Gogolook",
    website: "https://www.gogolook.com/",
    date: "AUG 2025",
    loc: "Taipei, Taiwan",
    description:
      "• Drafted, revised, and published 30+ social media posts across Threads, Facebook, and Instagram, accumulating 300k+ engagements.\n• Analyzed 10+ market competitors and developed and presented 5+ engagement strategies.\n• Communicated progress through daily written reports and verbal presentations in Mandarin.\n• Contributed to short-form video ideation, script writing, and filming.",
  },
  {
    role: "Summer Camp Leader",
    org: "SFU Camps",
    website: "https://www.sfu.ca/camps.html",
    date: "JULY 2025 — AUG 2025",
    loc: "Burnaby, BC",
    description:
      "• Led 5 activities for 30+ kids weekly, mentored campers of ages 5-15, part of 4 different weekly camps. \n• Named Volunteer of the Week (3 of 70+ volunteers).",
  },
  {
    role: "Pharmacist Assistant",
    org: "Shoppers Drug Mart",
    website: "https://www.shoppersdrugmart.ca/",
    date: "AUG 2024",
    loc: "Burnaby, BC",
    description:
      " • Supported pharmacy operations through customer service, inventory management, and medication preparation assistance.",
  },
];

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function monthValue(token: string, year: number): number | null {
  const word = token.toLowerCase().replace(/[^a-z]/g, "");
  const index = MONTHS.findIndex((month) => word.startsWith(month));
  return index < 0 ? null : year * 12 + index;
}

// "March 2026", "Feburary 2025" and a lone "August 2025" all resolve to a month;
// an ongoing role sorts after every dated one.
function parseExperienceEndpoint(value: string): number | null {
  const text = value.trim();
  if (/^(present|now|current)$/i.test(text)) return Number.POSITIVE_INFINITY;
  const [monthToken, yearToken] = text.split(/\s+/);
  const year = Number.parseInt(yearToken ?? "", 10);
  if (!monthToken || Number.isNaN(year)) return null;
  return monthValue(monthToken, year);
}

function parseExperienceRange(date: string) {
  const [startText, endText] = date.split(/\s*(?:—|–|-)\s*/);
  const start = parseExperienceEndpoint(startText ?? "") ?? Number.NEGATIVE_INFINITY;
  const end = parseExperienceEndpoint(endText ?? "") ?? start;
  return { start, end };
}

// Reverse chronological: latest end date first, then the latest start date for
// roles that end together or are both ongoing.
export const experience: Experience[] = [...experienceData].sort((a, b) => {
  const first = parseExperienceRange(a.date);
  const second = parseExperienceRange(b.date);
  if (first.end !== second.end) return second.end - first.end;
  if (first.start !== second.start) return second.start - first.start;
  return 0;
});

export function ExperienceTimeline() {
  const [openRole, setOpenRole] = useState<string | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = timeline.getBoundingClientRect();
      // The reveal follows the reader, not the overall document scroll position.
      const progress = height > 0 ? Math.min(1, Math.max(0, (window.innerHeight * 0.65 - top) / height)) : 0;
      timeline.style.setProperty("--timeline-progress", `${progress * 100}%`);
      timeline.style.setProperty("--timeline-rotation", `${progress * 720}deg`);
      timeline.toggleAttribute("data-active", progress > 0 && progress < 1);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    observer?.observe(timeline);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={timelineRef} className="experience-timeline relative pl-6 md:pl-0">
      <span aria-hidden="true" className="experience-timeline-track">
        <span className="experience-timeline-fill" />
        <svg viewBox="0 0 24 24" className="experience-timeline-star">
          <path fill="currentColor" d={SCROLL_STAR_PATH} />
        </svg>
      </span>
      {experience.map((e, i) => {
        const isOpen = openRole === e.role;
        const detailsId = `experience-details-${i}`;
        const parts = (e.description ?? "Description coming soon.")
          .split(/\n+/)
          .map((part) => part.trim())
          .filter(Boolean);
        const paragraphs = parts.filter((part) => !part.startsWith("•"));
        const bullets = parts.filter((part) => part.startsWith("•")).map((part) => part.replace(/^•\s*/, ""));

        return (
          <div key={e.role} className="experience-reveal-row relative border-b border-border">
            <Reveal motion="rise" className="grid grid-cols-1 md:grid-cols-[224px_minmax(0,1fr)]">
              <div className="hidden min-w-0 pt-11 pr-8 text-right font-mono text-xs uppercase tracking-wider md:block">
                <span className="block text-lime">{e.date}</span>
                {e.loc && <span className="mt-2 block normal-case tracking-normal text-amber">{e.loc}</span>}
              </div>
              <div className="relative min-w-0 md:pl-8">
                <div className="py-7 md:py-9">
                  <Button
                    variant="disclosure"
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={detailsId}
                    aria-label={`${isOpen ? "Hide" : "Show"} details for ${e.role}${e.org ? ` at ${e.org}` : ""}`}
                    onClick={() => setOpenRole(isOpen ? null : e.role)}
                    className="items-start gap-4 py-0 md:py-0"
                  >
                    <span className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:gap-6">
                      <span className="min-w-0">
                        <span
                          className={`block text-xl font-semibold leading-snug transition-colors group-hover:text-neon md:text-2xl ${isOpen ? "text-neon" : "text-foreground"}`}
                        >
                          {e.role}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-xs uppercase tracking-wider sm:text-right md:hidden">
                        <span className="block text-lime">{e.date}</span>
                        {e.loc && <span className="mt-2 block normal-case tracking-normal text-amber">{e.loc}</span>}
                      </span>
                    </span>
                    <DirectionalArrow expanded={isOpen} className="mt-1 text-neon" />
                  </Button>
                  {e.org &&
                    (e.website ? (
                      <Button
                        asChild
                        variant="link"
                        className="group mt-2 h-auto max-w-full justify-start whitespace-normal p-0 text-left text-sm font-normal leading-relaxed text-muted-foreground hover:text-neon md:text-base"
                      >
                        <a
                          href={e.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${e.org} website (opens in a new tab)`}
                        >
                          <span>{e.org}</span>
                          <DirectionalArrow direction="external" className="shrink-0 text-neon" />
                        </a>
                      </Button>
                    ) : (
                      <span className="mt-2 block text-sm font-normal leading-relaxed text-muted-foreground md:text-base">
                        {e.org}
                      </span>
                    ))}
                </div>
                {isOpen && (
                  <div
                    id={detailsId}
                    role="region"
                    aria-label={`${e.role} details`}
                    className="flow-root space-y-5 pb-8 pr-2 text-base leading-7 text-foreground/80 md:pr-8"
                  >
                    {e.photo && (
                      <figure className="scrapbook-photo float-right mb-3 ml-5 w-[28%] max-w-[180px]">
                        <a
                          href={e.photo.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="View Creative Destruction Lab photo full size"
                          className="block focus-visible:outline-2 focus-visible:outline-neon"
                        >
                          <img
                            src={e.photo.src}
                            alt={e.photo.alt}
                            width={2000}
                            height={1500}
                            loading="lazy"
                            className="aspect-[4/3] w-full object-contain"
                          />
                        </a>
                      </figure>
                    )}
                    {paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                    {bullets.length > 0 && (
                      <ul className="list-disc space-y-4 pl-5 marker:text-neon/70">
                        {bullets.map((bullet, index) => (
                          <li key={index} className="pl-2">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
}

export function ResumeSection() {
  return (
    <div id="resume" className="relative scroll-mt-16 overflow-x-clip text-foreground">
      <section id="skills" className="portfolio-section mx-auto max-w-6xl px-6">
        <Reveal>
          <h2 className="section-heading text-gradient">Engineering Journey</h2>
        </Reveal>
        <div className="portfolio-section-content">
          <SkillCategories />
        </div>
      </section>

      <Section id="experience" label={"\n"} title="Experience" note="where I learned by doing">
        <ExperienceTimeline />
      </Section>

      <Section id="awards" label={"\n"} title="Achievements" note="milestones along the way">
        <AwardCategories />
        <AchievementGallery />
      </Section>
    </div>
  );
}
