import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { Button } from "@/components/ui/button";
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
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Reveal, ContactSection } from "@/components/site";
import { flatSkills } from "@/data/skills";
import { SingleLineText } from "@/components/single-line-text";
import sylviaCutout from "@/assets/sylvia-cutout.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sylvia Wang" },
      { property: "og:title", content: "Sylvia Wang" },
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

function SkillTicker() {
  return (
    <div className="ticker-fade relative w-full overflow-hidden border-y border-border bg-surface/80 py-5">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...flatSkills, ...flatSkills, ...flatSkills, ...flatSkills].map((s, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`font-mono text-xl font-bold tracking-tight md:text-3xl ${i % 3 === 0 ? "text-neon" : i % 3 === 1 ? "text-lime" : "text-amber"}`}>{s}</span>
            <span className="text-xs text-muted-foreground">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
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
      <div className="group relative flex h-full min-h-[220px] flex-col justify-between border-l border-t bg-transparent p-7 transition-colors duration-300 hover:bg-neon/5 md:p-8">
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
    <div className="mt-16">
      <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">{"\n"}</p>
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

const categories = [
  {
    to: "/projects" as const,
    index: "01",
    label: "projects.deploy()",
    title: "Projects",
    meta: "engineering · consulting",
    accent: "text-neon",
  },
  {
    to: "/resume" as const,
    index: "02",
    label: "resume.log",
    title: "Resume",
    meta: "skills · experience · awards",
    accent: "text-lime",
  },
];

function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <header id="top" className="relative flex min-h-screen flex-col">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 pb-8 pt-24">
          <div className="grid w-full items-center gap-12 md:grid-cols-[1.4fr_1fr]">
            <div className="min-w-0">
              <Reveal><p className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs text-lime"><span className="size-1.5 rounded-full bg-lime" />TORONTO, CANADA</p></Reveal>
              <Reveal delay={100}><h1 className="mt-6 text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl"><span className="animate-glitch inline-block">Sylvia</span><br /><span className="text-gradient">Wang.</span></h1></Reveal>
              <Reveal delay={200}><p className="mt-6 h-8 text-xl md:text-2xl"><Typer /></p></Reveal>
              <Reveal delay={300}><p className="mt-6 text-lg text-muted-foreground"><SingleLineText text="Aspiring Product Designer, Aerospace Engineer, Healthcare Innovator" /></p></Reveal>
              <Reveal delay={400}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Button asChild size="lg" className="group hover:glow"><Link to="/projects">Explore my work <DirectionalArrow animate /></Link></Button>
                  <Button asChild variant="outline" size="lg"><Link to="/resume">View resume</Link></Button>
                </div>
              </Reveal>
            </div>
            <Reveal delay={300} className="relative mx-auto hidden aspect-square w-full max-w-sm md:block">
              <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-neon/40" />
              <div className="absolute inset-8 animate-spin-slow rounded-full border border-lime/30 [animation-direction:reverse]" />
              <div className="absolute inset-16 animate-floaty rounded-3xl glass glow flex flex-col items-center justify-center gap-2 rotate-6">
                <span className="font-mono text-xs text-muted-foreground">UofT · BASc</span>
                <span className="text-5xl font-bold text-gradient">MSE</span>
                <span className="font-mono text-xs text-lime">2026 ~ 2031</span>
              </div>
              {["🚀", "🏀", "🎹", "🎨", "⚙", "⚡", "🥋", "🧬"].map((e, i) => (
                <span key={e} className="absolute animate-floaty text-3xl" style={{ animationDelay: `${i * 0.7}s`, top: `${[4, 18, 76, 84, 30, 62, 88, 8][i]}%`, left: `${[68, 2, 86, 8, 88, 0, 46, 26][i]}%` }}>{e}</span>
              ))}
            </Reveal>
          </div>
        </div>
        <SkillTicker />
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid items-end gap-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,2fr)] md:gap-6">
          <Reveal className="relative mx-auto w-56 sm:w-64 md:mx-0 md:w-full md:-mr-10 md:translate-y-4">
            <div aria-hidden className="absolute inset-x-6 bottom-0 top-1/4 -z-10 rounded-full bg-primary/20 blur-3xl" />
            <img
              src={sylviaCutout.url}
              alt="Portrait of Sylvia Wang"
              width={543}
              height={614}
              loading="lazy"
              className="relative h-auto w-full -rotate-3 drop-shadow-[0_18px_30px_color-mix(in_oklab,var(--primary)_35%,transparent)] transition-transform duration-500 hover:rotate-0 hover:scale-[1.02]"
            />
          </Reveal>
          <div className="grid border-b border-r border-border/60 sm:grid-cols-2 md:ml-6">
            {stats.map((s, i) => (
              <Stat key={s.label} {...s} delay={i * 100} />
            ))}
          </div>
        </div>
        <LogoTicker />
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <p className="font-mono text-sm text-lime">// select_category()</p>
          <h2 className="mt-2 text-4xl font-bold md:text-6xl">Dive in.</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {categories.map((c, i) => (
            <Reveal key={c.to} delay={i * 120}>
              <Link
                to={c.to}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-none glass p-9 transition-all duration-300 hover:glow md:p-11"
              >
                <span className="pointer-events-none absolute right-0 top-0 size-8 border-r-2 border-t-2 border-transparent transition-colors duration-300 group-hover:border-neon/70" />
                <span className="pointer-events-none absolute bottom-0 left-0 size-8 border-b-2 border-l-2 border-transparent transition-colors duration-300 group-hover:border-neon/70" />
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className={c.accent}>{c.label}</span>
                  <span className="text-muted-foreground">{c.index}</span>
                </div>
                <h3 className="mt-6 text-4xl font-bold transition-colors group-hover:text-neon md:text-5xl">{c.title}</h3>
                <div className="mt-8 flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{c.meta}</span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neon">
                    <DirectionalArrow animate />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
