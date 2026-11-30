import { noteImages } from "@/data/note-images";
import { noteCovers, type NoteCover } from "@/data/note-covers";

export type NoteBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "link"; label: string; url: string }
  | { type: "table"; headers: string[]; rows: string[][] };

export type NoteSection = {
  id: string;
  title: string;
  speaker?: string;
  blocks: NoteBlock[];
};

export type EventNote = {
  slug: string;
  date: string;
  title: string;
  event: string;
  host?: string;
  eventUrl?: string;
  cover?: NoteCover;
  topics: string[];
  categories: NoteCategory[];
  summary?: string;
  takeaway?: string;
  sections: NoteSection[];
};

export const noteCategories = [
  "All",
  "Academics",
  "Careers",
  "Economics & Policy",
  "Engineering",
  "Entrepreneurship",
  "Networking",
  "Research",
] as const;
export type NoteCategory = Exclude<(typeof noteCategories)[number], "All">;

const noteEntries: EventNote[] = [
  {
    slug: "apex-business-case-competition",
    date: "MAR 8,2026",
    title: "APEX Business Case Competition",
    event: "APEX Business Case Competition",
    topics: ["Keynote takeaways", "Business strategy", "Market competition", "Energy choices"],
    categories: ["Entrepreneurship", "Economics & Policy"],

    sections: [
      {
        id: "keynote-takeaways",
        title: "Keynote takeaways",
        speaker: "Karan Kanwar",
        blocks: [
          {
            type: "bullets",
            items: [
              "The more you give, the more you get.",
              "Divide your time deliberately when working with multiple businesses.",
              "A benefit of holding several businesses is that money can move between them more easily to support each one.",
              "A saturated market signals high success, not low.",
              "Do research before starting.",
              "Always listen and take feedback.",
            ],
          },
        ],
      },
      {
        id: "reflections",
        title: "Reflections",
        blocks: [
          {
            type: "bullets",
            items: [
              "A personal trade-off can create a win–win.",
              "Politics are often short-term gain and long-term loss, not the other way around.",
              "Natural gas is better than burning coal.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "wegrow-economics-conference",
    cover: noteCovers.wegrow,
    date: "OCT 17,2026",
    title: "WEGrow Economics Conference",
    event: "WEGrow Economics Conference",
    host: "UofT Economics Club x Women in Economics",
    eventUrl: "https://www.linkedin.com/posts/womeconomics-organization_womeconomics-wegrow-careerconference2026-activity-7516534981331062784-R4Uq",
    topics: ["Personal finance", "Résumé & LinkedIn", "Career strategy", "Future of work"],
    categories: ["Economics & Policy", "Careers", "Entrepreneurship"],

    sections: [
      {
        id: "finance-workshop",
        title: "Finance workshop",
        blocks: [
          {
            type: "bullets",
            items: [
              "Money is a tool, much like a hammer: it is neither inherently positive nor negative. Its impact depends on how it is used.",
              "A simple budgeting framework: income − expenses = savings.",
              "When distinguishing a need from a want, ask whether a reasonable alternative exists.",
              "Set SMART financial goals: Specific, Measurable, Attainable, Relevant, and Timely.",
            ],
          },
        ],
      },
      {
        id: "resume-linkedin",
        title: "Résumé & LinkedIn workshop",
        speaker: "Victoria Oke",
        blocks: [
          {
            type: "bullets",
            items: [
              "Lead with role-relevant skills, clear evidence of contribution, and an application tailored to the position.",
              "Explain what you owned and how your work contributed to the team.",
              "A strong résumé can include: a clear name header; professional email and LinkedIn URL; education and relevant courses; technical skills; internships, research, employment, extracurriculars, and volunteer work; and awards or certifications.",
              "For technical roles, relevant tools might include Python, R, Excel, econometric modelling, statistical software, and data-analysis platforms.",
              "Use the STAR method—Situation, Task, Action, Result—to make experience specific and impact-oriented.",
              "A résumé should be tailored to a role; LinkedIn offers additional space to show other dimensions of your work and interests.",
            ],
          },
          {
            type: "paragraph",
            text: "Instead of “Responsible for research and preparing presentations,” a stronger STAR-style bullet is: “Analyzed 12 economic indicators and synthesized 15 research sources into a presentation evaluating three policy options for a five-person project team.”",
          },
          noteImages["linkedin-profile-overview"],
          noteImages["linkedin-profile-details"],
        ],
      },

      {
        id: "career-panel",
        title: "Career panel",
        blocks: [
          {
            type: "bullets",
            items: [
              "People skills matter: communicate efficiently, explain complex ideas clearly, and understand how your work contributes to the wider organization.",
              "Important economic signals include aging demographics and related healthcare needs, environmental industries, weak productivity in Canada, increasingly inward-looking supply chains, and growing demand for data skills.",
              "As AI makes data collection and processing more efficient, human work shifts toward advisory, judgement, synthesis, and critical thinking.",
              "Organizations often have abundant data but limited clarity. The valuable skill is turning information into a timely, defensible response.",
              "Prepare for repeated reinvention rather than a single fixed job. Build deep expertise beyond AI, stay curious, and keep asking questions.",
              "Develop soft skills through deliberate practice, trial, feedback, and revision.",
              "Time management requires prioritization and regular recalibration as goals change.",
              "Professional designations can open doors and signal self-discipline, technical knowledge, and commitment to skill development.",
              "A résumé also demonstrates attention to detail and can show an upward trajectory through improving grades or further education.",
              "When building a business alongside school, start small and improve incrementally.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "public-policy-issues-seminar",
    cover: noteCovers.fraser,
    date: "OCT 31,2026",
    title: "Explore Public Policy Issues Vancouver Seminar",
    event: "Explore Public Policy Issues Vancouver Seminar",
    host: "Fraser Institute",
    eventUrl: "https://www.fraserinstitute.org/events/post-secondary-seminars/explore-public-policy-issues-vancouver-seminar-oct-2026",
    topics: ["Notwithstanding Clause", "Markets as AI", "Indigenous finance", "Housing policy"],
    categories: ["Economics & Policy"],

    sections: [
      {
        id: "notwithstanding-clause",
        title: "Canada’s Notwithstanding Clause",
        speaker: "Lydia Miljan",
        blocks: [
          { type: "link", label: "Section 33 of the Canadian Charter of Rights and Freedoms", url: "https://www.justice.gc.ca/eng/csj-sjc/rfc-dlc/ccrf-ccdl/check/art33.html" },
          {
            type: "bullets",
            items: [
              "Section 33(1) allows Parliament or a provincial legislature to declare that legislation operates notwithstanding certain Charter provisions.",
              "It can apply to Section 2 fundamental freedoms and Sections 7–15 legal and equality rights.",
              "It cannot override democratic rights, mobility rights, or official and minority-language rights.",
              "The override is temporary and can remain in effect for a maximum of five years.",
            ],
          },
          {
            type: "table",
            headers: ["Jurisdiction", "Year", "Law / context", "Status", "Purpose & result"],
            rows: [
              [
                "Quebec",
                "1982–85",
                "Act respecting the Constitution Act, 1982 (Bill 62)",
                "Enacted",
                "Blanket invocation added the override to provincial laws in protest of the 1982 patriation; expired in 1985.",
              ],
              [
                "Yukon",
                "1982",
                "Land Planning and Development Act",
                "Never in force",
                "Received Royal Assent but was never proclaimed; historically the first geographic use of the clause text.",
              ],
              [
                "Yukon",
                "1982",
                "Language Ordinance Amendment",
                "Enacted",
                "Protected localized legislative language rules from Charter language-rights challenges.",
              ],
              [
                "Federal",
                "1983",
                "Bill C-671 (Clifford Olson Execution Bill)",
                "Ruled out of order",
                "A private member’s bill seeking mandatory execution; ruled an illegal bill of attainder.",
              ],
              [
                "Saskatchewan",
                "1986",
                "SGEU Dispute Settlement Act",
                "Enacted",
                "Back-to-work legislation; the Supreme Court later ruled the clause was not technically required to protect the strike ban.",
              ],
              [
                "Quebec",
                "1986–2005",
                "Restructuring Acts (approximately 15 education and pension laws)",
                "Enacted",
                "Shielded public-sector pension and secular education changes from equality challenges; several expired in early 2025.",
              ],
              [
                "Quebec",
                "1988",
                "Bill 178 (French Language Signs)",
                "Enacted",
                "Maintained French-only exterior commercial signage after Ford v. Quebec; dropped in 1993.",
              ],
              [
                "Alberta",
                "1998",
                "Institutional Confinement & Sterilization Compensation Act (Bill 26)",
                "Dropped",
                "Abandoned after public backlash over capping compensation for eugenics survivors.",
              ],
              [
                "Alberta",
                "2000",
                "Bill 202 (Marriage Amendment Act)",
                "Enacted; voided",
                "Attempted to ban same-sex marriage pre-emptively; marriage definition was ruled a federal jurisdiction.",
              ],
              [
                "Saskatchewan",
                "2018",
                "School Choice Protection Act",
                "Never in force",
                "Protected non-Catholic student funding at Catholic separate schools; an appeals decision made the clause redundant.",
              ],
              [
                "Ontario",
                "2018",
                "Bill 31 (Efficient Local Government Act)",
                "Dropped",
                "Introduced during a Toronto council reduction; a court stay allowed the change through ordinary legislation instead.",
              ],
              [
                "Quebec",
                "2019",
                "Bill 21 (Act Respecting the Laicity of the State)",
                "Enacted",
                "Banned religious symbols for public authority figures; renewed for another five-year block in 2024.",
              ],
              [
                "New Brunswick",
                "2019–20",
                "Bill 11 (Proof of Immunization)",
                "Defeated",
                "A pre-emptive clause addressed religious vaccine exemptions; the clause was removed and the bill defeated 22–20.",
              ],
              [
                "Ontario",
                "2021",
                "Bill 307 (Protecting Elections and Defending Democracy Act)",
                "Enacted",
                "Shielded a 12-month third-party election advertising spending cap; upheld on appeal.",
              ],
              [
                "Quebec",
                "2022",
                "Bill 96 (French Language Overhaul)",
                "Enacted",
                "Used a blanket invocation to insulate a comprehensive provincial language framework.",
              ],
              [
                "Ontario",
                "2022",
                "Bill 28 (Keeping Students in Class Act)",
                "Repealed",
                "Imposed education-worker contracts and banned strikes; repealed retroactively within days after widespread pushback.",
              ],
              [
                "Saskatchewan",
                "2023",
                "Bill 137 (Parents’ Bill of Rights)",
                "Enacted",
                "Mandated parental consent for students under 16 changing names or pronouns at school; challenged by the CCLA.",
              ],
              [
                "Alberta",
                "2025",
                "Back to School Act (Bill 2)",
                "Enacted",
                "Ended a three-week teachers’ strike by imposing a contract and limiting court review; in force October 28, 2025.",
              ],
              [
                "Quebec",
                "2025",
                "Bill 2 (Doctors’ Remuneration)",
                "Suspended",
                "Penalized non-compliance with regional family-patient targets; suspended after a labour compromise.",
              ],
              [
                "Quebec",
                "2025",
                "Bill 94 (Laicity in Schools)",
                "Enacted",
                "Expanded the religious-symbols ban to non-teaching staff and prohibited prayer spaces on school grounds.",
              ],
              [
                "Alberta",
                "2025",
                "Protecting Alberta’s Children Statutes Amendment Act (Bill 9)",
                "Enacted",
                "Applied Section 33 to laws governing trans-youth healthcare, sports, and school pronoun choices.",
              ],
              [
                "British Columbia",
                "2025",
                "Bill M216 (Protecting Minors from Gender Transition Act)",
                "Defeated",
                "An opposition private member’s bill seeking to block gender-affirming care; defeated 48–40 at first reading.",
              ],
              [
                "Quebec",
                "2026",
                "Bill 9 (Reinforcing State Laicity)",
                "Enacted",
                "Extended religious-symbols and prayer restrictions to the provincial childcare network; adopted April 9, 2026.",
              ],
              [
                "Quebec",
                "2026",
                "Bill 96 early renewal",
                "Introduced",
                "Proposed an early renewal of the language law’s five-year override; the session ended before passage.",
              ],
              [
                "British Columbia",
                "2026",
                "Bill M235 (Drug Recovery and Community Safety Act)",
                "Not enacted",
                "Sought to defund safe-consumption sites using a built-in override; ruled out of order.",
              ],
            ],
          },
          {
            type: "bullets",
            items: [
              "Use of the clause has become more normalized in Canada. Quebec’s invocations appear to receive less scrutiny than those by premiers outside Quebec.",
            ],
          },
          noteImages["notwithstanding-media-coverage"],
          {
            type: "bullets",
            items: [
              "Elections matter, but campaigns can matter even more when assessing political consequences.",
            ],
          },
          noteImages["notwithstanding-electoral-coverage"],
        ],
      },
      {
        id: "markets-as-ai",
        title: "Markets as AI",
        speaker: "Anthony Evans",
        blocks: [
          {
            type: "paragraph",
            text: "The central provocation: markets are not gods or weapons to worship or deploy, but sophisticated social tools—a form of virtual collective intelligence.",
          },
          {
            type: "bullets",
            items: [
              "Ask which institutions enable social cooperation and improve living standards for typical people.",
              "We do not always need to know what caused a signal; we need institutions that help people respond to it.",
            ],
          },
          noteImages["price-system"],
          {
            type: "bullets",
            items: [
              "Technological feasibility does not guarantee economic feasibility, especially when materials and resources are constrained.",
              "Markets offer a useful lens for anticipating our relationship with AI and the digital future.",
              "The poetry of economics is to marvel at the mundane; its science is to make the mundane intelligible.",
            ],
          },
          {
            type: "paragraph",
            text: "Recommended reading: “What Is Seen and What Is Not Seen,” “On the Origin of Money,” “The Use of Knowledge in Society,” and “I, Pencil.”",
          },
        ],
      },
      {
        id: "indigenous-finance",
        title: "Indigenous Access to Finances",
        speaker: "Lawrence Schembri",
        blocks: [
          noteImages["indigenous-economy-facts"],
          {
            type: "bullets",
            items: [
              "Natural-resource, electricity, and transportation projects contribute to Canadian prosperity and reflect comparative advantage.",
              "Indigenous communities have embraced economic development to restore prosperity, creating opportunities for partnerships based on faster approvals, fairer returns, better information sharing, and environmental protection.",
            ],
          },
          noteImages["indigenous-finance-barriers"],
          {
            type: "bullets",
            items: [
              "Limited access to market finance can create a vicious circle. Information gaps and perceptions contribute to the market failure.",
            ],
          },
          noteImages["indigenous-finance-vicious-circle"],
          {
            type: "bullets",
            items: [
              "Progress includes stronger property rights, greater jurisdiction over land, increased own-source revenue, improved access through conventional lenders, and Indigenous-led financial institutions.",
              "Remaining gaps include larger economic-development loans, housing finance, and Indigenous intermediation. Greater scale and coverage could lower costs and expand access.",
            ],
          },
          noteImages["indigenous-intermediation-gap"],
          noteImages["indigenous-financial-institutions"],
          {
            type: "bullets",
            items: [
              "Next-generation institutions should be scalable, technologically current, nationally accessible across heritage groups, Indigenous-led and operated, and eventually self-sustaining.",
              "Partnerships with other financial institutions can help finance Indigenous capital investment.",
            ],
          },
          {
            type: "paragraph",
            text: "Key message: Indigenous economic prosperity and self-determination go hand in hand. Indigenous-led finance, equity participation in major projects, and meaningful partnerships can support economic reconciliation and generate benefits beyond individual communities.",
          },
        ],
      },
      {
        id: "housing-development",
        title: "Housing Cost Consequences of Barriers to Development",
        speaker: "Austin Thompson",
        blocks: [
          {
            type: "paragraph",
            text: "Questions framing the discussion: What do we mean by a housing crisis? Is it a crisis for everyone? What do prices reveal about trade-offs, and which housing costs are avoidable?",
          },
          noteImages["housing-affordability-history"],
          noteImages["housing-cost-comparison"],
          noteImages["housing-equity-chart"],
          noteImages["housing-tradeoffs"],
          {
            type: "bullets",
            items: [
              "Policy brakes: restrictions on housing styles, restrictions on housing locations, and taxes on new homes.",
              "Policy accelerators: financial incentives for homeowners, public spending on housing, and immigration.",
              "The underlying analytical lens is the interaction of policies, choices, and trade-offs.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "changemaker-build-lab",
    cover: noteCovers.changemaker,
    date: "Nov 7, 2026",
    title: "ChangeMaker Build Lab",
    event: "ChangeMaker Build Lab",
    host: "Women in Science and Engineering UofT x Up4 The Challenge",
    eventUrl: "https://luma.com/jxevksf1",
    topics: ["Inclusive design", "Accessibility", "FemTech", "Pitch decks"],
    categories: ["Entrepreneurship", "Engineering"],

    sections: [
      {
        id: "inclusive-design",
        title: "Accessibility, trust & participation",
        speaker: "Negar Deilami",
        blocks: [
          {
            type: "paragraph",
            text: "Sometimes a solution is designed for you, not with you. The case studies showed why that distinction changes the final product.",
          },
          {
            type: "bullets",
            items: [
              "Sekond Skin Society: a fitness app for people with different disabilities, prompted by needs such as movement modifications for joint pain.",
              "Accessible shelter website: informed by the experience of someone who remained in an abusive relationship for ten more years because available shelters were inaccessible to people with disabilities.",
              "Web accessibility: design toward WCAG AA and AAA, recognizing that many visitors may have disabilities.",
              "Trauma-informed design: help people feel safe and establish trust. Features such as Get Help and Quick Exit belong on the first screen.",
              "Founder’s voice: explain the mission directly and make the organization’s purpose clear.",
              "Hospital Discharge Home: close the communication gap among patients, families, and hospital staff.",
            ],
          },
          noteImages["patient-journey"],
          {
            type: "bullets",
            items: [
              "Advocate for accessibility and inclusion, and involve affected people throughout the process rather than only at the end.",
            ],
          },
          { type: "link", label: "Pitch slide deck", url: "https://www.canva.com/design/DAHaQ4y_oi0/tz4Y-xw95EK1MXAJ8mrU1Q/edit?ui=eyJBIjp7fX0" },
        ],
      },
    ],
  },
  {
    slug: "biomedical-graduate-school",
    date: "NOV 20,2026",
    title: "Biomedical Engineering Grad School & Networking Night",
    event: "Biomedical Engineering Grad School & Networking Night",
    host: "Club for Undergraduate Biomedical Engineering",
    topics: ["Research opportunities", "Graduate admissions", "MEng & MASc", "Biomedical careers"],
    categories: ["Engineering", "Research", "Academics", "Networking", "Careers"],

    sections: [
      {
        id: "why-graduate-school",
        title: "Why graduate school?",
        blocks: [
          {
            type: "bullets",
            items: [
              "The University of Toronto offers research resources through hospital collaboration, clinical impact, physician shadowing, industry internships, and opportunities to work with patients.",
              "Motivations included brain–computer interfaces, chronic-pain research, medical devices, predictive medicine, and helping others.",
              "Some panelists wanted deeper computational knowledge or more specialized engineering training; others noted that their research field was too niche for immediate industry hiring.",
              "For one panelist, two years of biomedical specialization within Engineering Science did not feel sufficient.",
            ],
          },
        ],
      },
      {
        id: "first-research-opportunity",
        title: "Securing a first research opportunity",
        blocks: [
          {
            type: "bullets",
            items: [
              "Read the lab’s information carefully and tailor the email to its actual work.",
              "Send a thoughtful cold email in addition to submitting a formal application; CLNX was one application channel mentioned.",
              "Show genuine interest and explain specifically how you could fit into the team.",
              "Consider less popular labs, where there may be less competition for attention.",
            ],
          },
        ],
      },
      {
        id: "admissions",
        title: "Building a strong graduate application",
        blocks: [
          {
            type: "bullets",
            items: [
              "Supervisor support can be more important than the formal application alone, particularly in Canada.",
              "US admissions often begin with committees screening for thresholds such as GPA before applications reach supervisors.",
              "Identify a backup supervisor rather than depending on only one possible placement.",
              "Recent academic performance—especially the final two years—can matter significantly.",
              "Canadian graduate funding can differ substantially from expensive US master’s tuition.",
              "Regulations, technical testing, clinical testing, and guidelines are especially important for medical-device pathways.",
            ],
          },
        ],
      },
      {
        id: "graduate-experience",
        title: "What changes in graduate school?",
        blocks: [
          {
            type: "bullets",
            items: [
              "Graduate research can offer better work–life balance but much greater independence; supervisors cannot always answer every question.",
              "The experience strengthens independent problem solving.",
              "Biomedical engineering courses may be project-based rather than exam-based, and graduate classes can have higher averages.",
              "Undergraduates can consider mixed undergraduate–graduate classes when available.",
              "One MEng pathway discussed involved four courses plus research.",
            ],
          },
        ],
      },
      {
        id: "career-impact",
        title: "Career impact & advice to an undergraduate self",
        blocks: [
          {
            type: "bullets",
            items: [
              "An advanced degree can open doors, and many biomedical engineering roles prefer or require one.",
              "Use university opportunities such as summer research, exchanges, and conferences.",
              "Look beyond your immediate field to develop new perspectives.",
              "Work toward a clear goal while continuing to explore.",
            ],
          },
        ],
      },
      {
        id: "degrees-gpa",
        title: "MEng, MASc & GPA considerations",
        blocks: [
          {
            type: "bullets",
            items: [
              "The session described an MEng pathway as 12 months—eight months plus a four-month co-op—and a MASc as a less intensive two-year pathway.",
              "An upward GPA trend matters, but demonstrated understanding of the material is also important.",
              "GPA becomes especially influential in a large applicant pool.",
              "Transferring universities was discussed as a possible way to reset how earlier marks appear, with transferred courses sometimes recorded as pass/fail.",
              "Direct-entry PhD pathways can carry additional risk and deserve careful consideration.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "utek-networking",
    cover: noteCovers.utek,
    date: "NOV 22,2026",
    title: "Univesity of Toronto Engineering Kompetitions Networking",
    event: "Univesity of Toronto Engineering Kompetitions Networking",
    host: "University of Toronto Engineering Kompetitions",
    eventUrl: "https://utek.skule.ca/index.html",
    topics: ["Engineering specialization", "Global education", "Research commercialization"],
    categories: ["Networking", "Engineering", "Research", "Academics", "Entrepreneurship", "Careers"],
    sections: [
      {
        id: "networking-reflections",
        title: "Networking reflections",
        blocks: [
          {
            type: "bullets",
            items: [
              "Biomedical engineering can be less directly employable because it applies multiple engineering disciplines to medicine, while many openings seek one clearly defined specialization.",
              "Varied undergraduate experiences—industry work, research, and time abroad—are especially valuable.",
              "Canadian and US biomedical commercialization differ by research area and available capital: simpler research may begin in Canada, while high-tech commercialization and funding are often stronger in the US.",
              "Comparing Nigerian and Canadian education systems highlighted Canada’s relative consistency, stability, opportunities, and resources.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "reading-research-papers",
    cover: noteCovers.researchPaper,
    date: "NOV 25,2026",
    title: "How to Read a Research Paper",
    event: "How to Read a Research Paper",
    host: "Club for Undergraduate Biomedical Engineering x Journal Club",
    topics: ["Three-pass reading", "Critical analysis", "Lab outreach", "Research applications"],
    categories: ["Research", "Academics", "Engineering", "Careers"],

    sections: [
      {
        id: "paper-anatomy",
        title: "Anatomy of a research paper",
        blocks: [
          {
            type: "bullets",
            items: ["Title and abstract", "Introduction", "Methods", "Results and figures", "Discussion"],
          },
        ],
      },
      {
        id: "three-pass-approach",
        title: "The three-pass approach",
        blocks: [
          {
            type: "bullets",
            items: [
              "First pass—identify the big picture in 5–10 minutes: read the title, abstract, and final introduction paragraph; skim headings, figures, and the conclusion; identify the research gap and main claim.",
              "Second pass—understand the key evidence in 30–60 minutes: read results alongside figures and legends, and connect each finding to its experimental design.",
              "Third pass—think critically when needed: examine methods, statistics, and supplementary data; check assumptions, controls, and alternative explanations; consult relevant references.",
            ],
          },
        ],
      },
      {
        id: "first-pass-checklist",
        title: "A practical first-pass checklist",
        blocks: [
          {
            type: "bullets",
            items: [
              "Prioritize the title, abstract, final introduction paragraph, figures and legends, targeted methods, and discussion.",
              "Highlight unknown terms and resolve them during the second pass.",
              "Read out of order according to your goal rather than automatically moving from beginning to end.",
              "Connect results to methodology and summarize the findings in your own words.",
              "Optionally critique the paper; every study has limitations.",
              "Titles often communicate the result. Abstracts provide a high-level overview of methods, results, and motivation.",
              "The final introduction paragraph usually explains prior work, the research gap, and what is being tested.",
              "Methods can be scanned through four lenses: subjects, design, measures, and analysis.",
              "Read figures systematically: title and caption; axes and units; groups; sample sizes and error bars; result; and limitations.",
            ],
          },
        ],
      },
      {
        id: "research-applications",
        title: "Applying to research positions",
        blocks: [
          {
            type: "bullets",
            items: [
              "Before emailing a professor, complete a first-pass reading of a recent paper relevant to the lab’s active research.",
              "If invited to interview, read the full paper thoroughly.",
              "Create a reusable email template and a tracker for recipients, dates, and responses.",
              "Schedule emails intentionally; Monday mornings around 7–8 a.m. were suggested in the session.",
            ],
          },
        ],
      },
      {
        id: "outreach-template",
        title: "Research-outreach email structure",
        blocks: [
          {
            type: "bullets",
            items: [
              "Introduce yourself briefly and state what opportunity you are seeking.",
              "Show that you understand the lab by referring to its website and current work.",
              "Discuss the specific paper you read, what you learned, and what interested you.",
              "Ask whether the professor would be open to a brief conversation about completing a research project in the lab.",
              "Attach your CV or résumé.",
            ],
          },
        ],
      },
    ],
  },
];

export const eventNotes = [...noteEntries].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

export function getEventNote(slug: string) {
  return eventNotes.find((note) => note.slug === slug);
}

function sectionText(section: NoteSection) {
  return section.blocks
    .map((block) => {
      if (block.type === "paragraph") return block.text;
      if (block.type === "bullets") return block.items.join(" ");
      if (block.type === "image") return block.alt;
      if (block.type === "link") return block.label;
      return [block.headers.join(" "), ...block.rows.map((row) => row.join(" "))].join(" ");
    })
    .join(" ");
}

export function filterEventNotes(query: string, category: string) {
  const normalizedQuery = query.trim().toLowerCase();
  return eventNotes.filter((note) => {
    if (category !== "All" && !note.categories.some((item) => item === category)) return false;
    if (!normalizedQuery) return true;
    const searchable = [
      note.title,
      note.event,
      note.host,
      ...note.topics,
      ...note.categories,
      note.summary,
      note.takeaway,
      ...note.sections.flatMap((section) => [section.title, section.speaker ?? "", sectionText(section)]),
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}
