import sdmLogo from "@/assets/shoppers-drug-mart.png.asset.json";
import uoftLogo from "@/assets/uoft.png.asset.json";
import ubcLogo from "@/assets/ubc.png.asset.json";
import cdlLogo from "@/assets/cdl.svg.asset.json";
import yellLogo from "@/assets/yell.png.asset.json";
import gogoLogo from "@/assets/gogolook.svg.asset.json";
import sfuLogo from "@/assets/sfu.png.asset.json";
import sfuMonoLogo from "@/assets/sfu-mono-clean.png.asset.json";
import sdmMonoLogo from "@/assets/sdm-mono.png.asset.json";
import bebrasLogo from "@/assets/bebras-taiwan.png.asset.json";
import bcTaekwondoLogo from "@/assets/bc-taekwondo-crest.png.asset.json";
import mcgillLogo from "@/assets/mcgill.svg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Reveal, ContactSection } from "@/components/site";
import { SingleLineText } from "@/components/single-line-text";
import { ProjectsSection } from "@/components/projects-section";
import { ResumeSection } from "@/components/resume-section";
import { NotesSection } from "@/components/notes-section";
import sylviaCutout from "@/assets/sylvia-cutout.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sylvia Wang" },
      { name: "description", content: "Sylvia Wang’s engineering, design, research, and interdisciplinary explorations." },
      { property: "og:title", content: "Sylvia Wang" },
      { property: "og:description", content: "Sylvia Wang’s engineering, design, research, and interdisciplinary explorations." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const roles = ["Materials Engineering @ University of Toronto", "Research @ University of British Columbia"];

const stats = [
  { prefix: "Top", n: 1, suffix: "%", label: "BEBRAS INTERNATIONAL CHALLENGE ON INFORMATICS & COMPUTATIONAL THINKING", logo: { src: bebrasLogo.url, alt: "Bebras Taiwan logo" } },
  { prefix: "", n: 5, suffix: "×", label: "TAEKWONDO PROVINCIAL CHAMPION", logo: { src: bcTaekwondoLogo.url, alt: "BC Taekwondo Federation logo" } },
  { prefix: "", n: 20, suffix: "K CAD", label: "McGill University Entrance Scholarship", logo: { src: mcgillLogo.url, alt: "McGill University logo" } },
  { prefix: "", n: 10, suffix: "+", label: "Illustrated Books Published" },
];

const orgs = [
  { name: "University of Toronto", src: uoftLogo.url, darkBrand: true },
  { name: "University of British Columbia", src: ubcLogo.url, darkBrand: true },
  { name: "Creative Destruction Lab", src: cdlLogo.url, darkBrand: true },
  { name: "Simon Fraser University", src: sfuLogo.url, monoSrc: sfuMonoLogo.url, darkBrand: true },
  { name: "Gogolook", src: gogoLogo.url, darkBrand: true },
  { name: "Shoppers Drug Mart", src: sdmLogo.url, monoSrc: sdmMonoLogo.url },
  { name: "YELL Canada", src: yellLogo.url },
];

function Typer() {
  const [i, setI] = useState(0); const [t, setT] = useState(""); const [del, setDel] = useState(false);
  useEffect(() => {
    const full = roles[i % roles.length];
    if (full === undefined) return;
    const id = setTimeout(() => {
      if (!del && t === full) return setDel(true);
      if (del && t === "") { setDel(false); return setI(i + 1); }
      setT(del ? full.slice(0, t.length - 1) : full.slice(0, t.length + 1));
    }, !del && t === full ? 1600 : del ? 35 : 70);
    return () => clearTimeout(id);
  }, [t, del, i]);
  return <span className="block font-mono text-neon"><SingleLineText text={`> ${roles.reduce((longest, role) => role.length > longest.length ? role : longest, "")}▋`}>{"> "}{t}<span className="animate-blink">▋</span></SingleLineText></span>;
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0); const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return; o.disconnect(); const s = performance.now();
      const f = (t: number) => { const p = Math.min(1, (t - s) / 1500); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
    o.observe(ref.current!); return () => o.disconnect();
  }, [to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Stat({ prefix = "", n, suffix = "", label, logo, delay = 0 }: { prefix?: string; n: number; suffix?: string; label: string; logo?: { src: string; alt: string }; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div data-tactile className="tactile-surface group relative flex h-full min-h-[220px] flex-col justify-between border-l border-t bg-transparent p-7 transition-colors duration-300 hover:bg-neon/5 md:p-8">
        <span className="pointer-events-none absolute right-0 top-0 size-6 border-r-2 border-t-2 border-transparent transition-colors duration-300 group-hover:border-neon/70" />
        <span className="pointer-events-none absolute bottom-0 left-0 size-6 border-b-2 border-l-2 border-transparent transition-colors duration-300 group-hover:border-neon/70" />
        <p className="text-5xl font-bold leading-none text-foreground transition-colors duration-300 group-hover:text-neon md:text-6xl">
          {prefix && <span className="mr-3 align-middle font-mono text-lg font-semibold text-muted-foreground">{prefix}</span>}
          <Counter to={n} suffix={suffix} />
        </p>
        <div className="mt-6 flex items-center justify-between gap-5">
          <p className="min-w-0 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">{label}</p>
          {logo && <img src={logo.src} alt={logo.alt} loading="lazy" className="h-16 w-24 shrink-0 object-contain opacity-90 transition-opacity duration-300 group-hover:opacity-100" />}
        </div>
      </div>
    </Reveal>
  );
}

function LogoTicker() {
  return (
    <div className="intro-organizations" role="region" aria-label="Organizations I have been part of">
      <div className="ticker-fade relative w-full overflow-hidden py-4">
        <div className="logo-track flex w-max animate-marquee items-center gap-20 whitespace-nowrap">
          {[...orgs, ...orgs, ...orgs].map((o, i) => (
            <div key={i} className="group grid shrink-0 items-center" aria-hidden={i >= orgs.length ? true : undefined}>
              <img
                src={o.monoSrc ?? o.src}
                alt={`${o.name} logo`}
                loading="lazy"
                className={`col-start-1 row-start-1 h-12 w-auto max-w-[240px] object-contain opacity-60 transition-opacity duration-500 group-hover:opacity-0 md:h-14 ${o.monoSrc ? "" : "brightness-0 invert"}`}
              />
              <img
                src={o.src}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className={`col-start-1 row-start-1 h-12 w-auto max-w-[240px] object-contain opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:h-14 ${o.darkBrand ? "logo-brand-halo" : ""}`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


function IntroQuotes() {
  const quotes = [
    { quote: "Do not conform to the pattern of this world, but be transformed by the renewing of your mind.", author: "Romans 12:2" },
    { quote: "Nightmares are still dreams, and all dreams carry a message.", author: "Alan Walker, A World I Don't Know" },
    { quote: "I spend a lot of time in my head. It's not a bad place to be.", author: "Eileen Gu" },
  ];
  return <div className="intro-quotes" aria-label="Quotes that inspire me">
    {quotes.map((item, index) => <blockquote key={item.author} className={`intro-quote intro-quote--${index}`}>
      <p>“{item.quote}”</p><cite>{item.author}</cite>
    </blockquote>)}
  </div>;
}

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip text-foreground">
      <header id="top" className="professional-intro">
        <div className="intro-composition">
          <h1 className="intro-name">Sylvia Wang</h1>
          <IntroQuotes />
          <img src={sylviaCutout.url} alt="Portrait of Sylvia Wang" width={543} height={614} fetchPriority="high" className="intro-portrait" />
          <div className="intro-role"><Typer /></div>
        </div>
        <div className="intro-stats">
          {stats.map((s, i) => <Stat key={s.label} {...s} delay={i * 80} />)}
        </div>
        <LogoTicker />
      </header>

      <ProjectsSection />
      <ResumeSection />
      <NotesSection />

      <ContactSection />
    </div>
  );
}
