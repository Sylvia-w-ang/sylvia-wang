import sdmLogo from "@/assets/shoppers-drug-mart.png.asset.json";
import uoftLogo from "@/assets/uoft.png.asset.json";
import ubcLogo from "@/assets/ubc.png.asset.json";
import cdlLogo from "@/assets/cdl.svg.asset.json";
import yellLogo from "@/assets/yell.png.asset.json";
import gogoLogo from "@/assets/gogolook.svg.asset.json";
import sfuLogo from "@/assets/sfu.png.asset.json";
import sfuMonoLogo from "@/assets/sfu-mono.png.asset.json";
import sdmMonoLogo from "@/assets/sdm-mono.png.asset.json";
import bebrasLogo from "@/assets/bebras-taiwan.png.asset.json";
import bcTaekwondoLogo from "@/assets/bc-taekwondo-crest.png.asset.json";
import mcgillLogo from "@/assets/mcgill.svg.asset.json";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sylvia Wang — Materials Engineer & Founder" },
      { name: "description", content: "Sylvia Wang: UofT Materials Science Engineering student, founder of PoomBot, builder of AI, biomedical and aerospace projects." },
      { property: "og:title", content: "Sylvia Wang — Materials Engineer & Founder" },
      { property: "og:description", content: "Engineering student, founder, and builder of AI, biomedical and aerospace projects." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const roles = ["Entrepreneur", "Innovator", "Creator"];

const projects = [
  { tag: "CEO · 2025—Now", title: "PoomBot", sub: "Martial arts AI startup", body: "AI/ML-powered digital twin platform for real-time motion analysis, technique feedback and expert mentorship — expanding access to skill development and reducing injury risk.", stack: ["AI/ML", "Motion Capture", "Digital Twin"] },
  { tag: "CPO · 2026", title: "DENTSTEIN", sub: "Reducing injuries for dentists", body: "Software interface integrating Fujitsu and Acer Medical's aiGait tech to monitor dentists' posture.", award: "Grand Unicorn Award (1st) + Acer Medical Special Award", stack: ["aiGait", "UX", "Health"], link: { href: "https://www.canva.com/design/DAHSUtnQrFA/u1bsSXEW3_bCK60u9q2INA/view", label: "View pitch deck" } },
  { tag: "CTO · 2025—26", title: "HandY", sub: "Bottle for Essential Tremors", body: "Prototyped a water bottle with a double rotational axis to accommodate tremors in multiple directions, with symptom-specific accessories.", award: "Top 3 · YELL Venture Challenge", stack: ["CAD", "Prototyping", "Mechanisms"], link: { href: "https://www.canva.com/design/DAG502QHeBI/Rnbcrn_uBd1v12UD1iWytQ/view", label: "View pitch deck" } },
  { tag: "UT BIOME · 2026—Now", title: "Biosignal Garment", sub: "ECG + GSR emotion sensing", body: "Building a cross-platform Flutter app that receives Bluetooth biosignal data and classifies emotional states in real time.", stack: ["Flutter", "Bluetooth", "Data Pipeline"] },
  { tag: "UTAT · 2026—Now", title: "Composite Aerobody", sub: "Aerospace design team", body: "Redesigning the non-structural composite aerobody — struts, panels, QD/holes, bulkheads and manufacturing techniques.", stack: ["Composites", "Aerospace", "Manufacturing"] },
];

const experience = [
  { role: "Head of Student Advisory", org: "iPerform Education", date: "2026 — Present", loc: "Vancouver, BC" },
  { role: "Ambassador", org: "YELL Canada", date: "2026 — Present", loc: "Vancouver, BC" },
  { role: "Operations Director & Staff Instructor", org: "University of Toronto Taekwondo Organization", date: "2026 — Present", loc: "Toronto, ON" },
  { role: "Sports and Wellness Director", org: "Materials Science and Engineering Club, University of Toronto ", date: "2026 — Present", loc: "Toronto, ON" },
  { role: "Apprentice", org: "Creative Destruction Lab Vancouver", date: "2026", loc: "Vancouver, BC" },
  { role: "Co-Founder & Co-President", org: "Business Club, Burnaby Mountain Secondary School", date: "2025 — 2026", loc: "Burnaby, BC" },
  { role: "CRA-Certified Tax Preparer", org: "Tax Clinic, Burnaby Mountain Secondary School ", date: "2025 — 2026", loc: "Burnaby, BC" },
  { role: "Math & Science Tutor", org: "Self-Employed", date: "2024 — 2026", loc: "Burnaby, BC" },
  { role: "Social Media Marketing Intern", org: "Gogolook", date: "2025", loc: "Taipei, Taiwan" },
  { role: "Summer Camp Leader", org: "SFU Camps", date: "2025", loc: "Burnaby, BC" },
  { role: "Pharmacist Assistant", org: "Shoppers Drug Mart", date: "2024", loc: "Burnaby, BC" },
];

const awards = [
  "Aspirations in Computing Canadian HS Award", "Top 1% · Intl. Challenge on Informatics", "McGill $20K Major Entrance Scholarship",
  "Taekwondo · 2026 Canadian Nationals Bronze", "5× BC Provincial Champion", "Piano · 2nd Place RCM Level 10", "Top Business Student Award", "Gold Cord Recipient",
];

const skills = ["Arduino", "Breadboarding", "Soldering", "CAD", "3D Printing", "Java", "C++", "Cursor", "GitHub", "Unity", "Adobe Photoshop", "Excel", "Canva"];

const stats = [
  { prefix: "Top", n: 1, suffix: "%", label: "International Challenge on Informatics & Computational Thinking", logo: { src: bebrasLogo.url, alt: "Bebras Taiwan logo" } },
  { prefix: "", n: 5, suffix: "×", label: "BC Taekwondo Provincial Champion", logo: { src: bcTaekwondoLogo.url, alt: "BC Taekwondo Federation logo" } },
  { prefix: "", n: 20, suffix: "K CAD", label: "McGill University Entrance Scholarship", logo: { src: mcgillLogo.url, alt: "McGill University logo" } },
  { prefix: "", n: 10, suffix: "+", label: "Illustrated Books Published" },
];

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext("2d")!;
    let w = 0, h = 0, raf = 0; const mouse = { x: -999, y: -999 };
    const css = getComputedStyle(document.documentElement);
    const neon = css.getPropertyValue("--neon").trim();
    const resize = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    resize();
    const pts = Array.from({ length: Math.min(110, Math.floor(innerWidth / 12)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 }));
    const move = (e: globalThis.MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    addEventListener("resize", resize); addEventListener("mousemove", move);
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 140) { p.x += dx / d * 1.5; p.y += dy / d * 1.5; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]!;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]!; const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.globalAlpha = 1 - d / 130; ctx.strokeStyle = neon; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.globalAlpha = .9; ctx.fillStyle = neon; ctx.fillRect(a.x - 1, a.y - 1, 2, 2);
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("mousemove", move); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 opacity-60" />;
}

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const m = (e: globalThis.MouseEvent) => { if (ref.current) ref.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`; };
    addEventListener("mousemove", m); return () => removeEventListener("mousemove", m);
  }, []);
  return <div ref={ref} className="pointer-events-none fixed left-0 top-0 -z-10 size-[500px] rounded-full bg-neon/10 blur-3xl transition-transform duration-300 ease-out" />;
}

function Typer() {
  const [i, setI] = useState(0); const [t, setT] = useState(""); const [del, setDel] = useState(false);
  useEffect(() => {
    const full = roles[i % roles.length]!;
    const id = setTimeout(() => {
      if (!del && t === full) return setDel(true);
      if (del && t === "") { setDel(false); return setI(i + 1); }
      setT(del ? full.slice(0, t.length - 1) : full.slice(0, t.length + 1));
    }, !del && t === full ? 1600 : del ? 35 : 70);
    return () => clearTimeout(id);
  }, [t, del, i]);
  return <span className="font-mono text-neon">{"> "}{t}<span className="animate-blink">▋</span></span>;
}

function SkillTicker() {
  return (
    <div className="ticker-fade relative w-full overflow-hidden border-y border-border bg-surface/80 py-5">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[...skills, ...skills, ...skills, ...skills].map((s, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`font-mono text-xl font-bold tracking-tight md:text-3xl ${i % 3 === 0 ? "text-neon" : i % 3 === 1 ? "text-lime" : "text-amber"}`}>{s}</span>
            <span className="text-xs text-muted-foreground">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

const orgs = [
  { name: "University of Toronto", src: uoftLogo.url, darkBrand: true },
  { name: "University of British Columbia", src: ubcLogo.url, darkBrand: true },
  { name: "Creative Destruction Lab", src: cdlLogo.url, darkBrand: true },
  { name: "Simon Fraser University", src: sfuLogo.url, monoSrc: sfuMonoLogo.url, darkBrand: true },
  { name: "Gogolook", src: gogoLogo.url, darkBrand: true },
  { name: "Shoppers Drug Mart", src: sdmLogo.url, monoSrc: sdmMonoLogo.url },
  { name: "YELL Canada", src: yellLogo.url },
];

function LogoTicker() {
  return (
    <div className="mt-16">
      <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Organizations I've been part of</p>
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

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => e?.isIntersecting && ref.current?.classList.add("in"), { threshold: .15 });
    o.observe(ref.current!); return () => o.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    ref.current!.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`;
    ref.current!.style.setProperty("--mx", `${(x + .5) * 100}%`); ref.current!.style.setProperty("--my", `${(y + .5) * 100}%`);
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => (ref.current!.style.transform = "")}
      className={`group relative overflow-hidden rounded-2xl glass transition-transform duration-200 ease-out hover:glow ${className}`}>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--mx) var(--my), color-mix(in oklab, var(--neon) 18%, transparent), transparent 60%)" }} />
      {children}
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

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-sm text-lime">// {label}</p>
        <h2 className="mt-2 text-4xl font-bold md:text-6xl">{title}</h2>
      </Reveal>
      <div className="mt-14">{children}</div>
    </section>
  );
}

function Index() {

  return (
    <div className="relative min-h-screen overflow-x-hidden text-foreground">
      <Particles />
      <CursorGlow />

      <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 font-mono text-sm">
          <a href="#top" className="flex items-center gap-2 font-semibold"><span className="size-2 animate-pulse rounded-full bg-lime" />SYLVIA.WANG</a>
          <div className="hidden gap-8 text-muted-foreground md:flex">
            {["projects", "experience", "awards", "contact"].map((s) => <a key={s} href={`#${s}`} className="transition-colors hover:text-neon">{s}</a>)}
          </div>
        </div>
      </nav>

      <header id="top" className="relative flex min-h-screen flex-col">
        <div className="grid-bg absolute inset-0 -z-10" />
        <div className="mx-auto flex w-full max-w-6xl flex-1 items-center px-6 pb-8 pt-24">
          <div className="grid w-full items-center gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal><p className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs text-lime"><span className="size-1.5 rounded-full bg-lime" />TORONTO, CANADA</p></Reveal>
            <Reveal delay={100}><h1 className="mt-6 text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl"><span className="animate-glitch inline-block">Sylvia</span><br /><span className="text-gradient">Wang.</span></h1></Reveal>
            <Reveal delay={200}><p className="mt-6 h-8 text-xl md:text-2xl"><Typer /></p></Reveal>
            <Reveal delay={300}><p className="mt-6 whitespace-nowrap text-[clamp(0.6rem,2.2vw,1.125rem)] text-muted-foreground">Materials Science &amp; Engineering @ University of Toronto<br />Aspiring Product Designer, Aerospace Engineer, Healthcare Innovator</p></Reveal>
            <Reveal delay={400}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#projects" className="rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground transition hover:scale-105 hover:glow">Explore my work →</a>
                <a href="#contact" className="rounded-full glass px-7 py-3 font-semibold transition hover:border-neon hover:text-neon">Connect</a>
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

      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="grid border-b border-r border-border/60 sm:grid-cols-2">
          {stats.map((s, i) => (
            <Stat key={s.label} {...s} delay={i * 100} />
          ))}
        </div>
        <LogoTicker />
      </section>

      <Section id="projects" label="projects.deploy()" title="Things I build">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}>
              {(() => { const card = (
              <Tilt className="h-full p-8">
                <div className="flex items-center justify-between font-mono text-xs"><span className="text-lime">{p.tag}</span><span className="text-muted-foreground">0{i + 1}</span></div>
                <h3 className="mt-4 text-3xl font-bold transition-colors group-hover:text-neon">{p.title}</h3>
                <p className="text-muted-foreground">{p.sub}</p>
                <p className="mt-4 leading-relaxed">{p.body}</p>
                {p.award && <p className="mt-4 rounded-lg border border-amber/40 px-3 py-2 font-mono text-xs text-amber">★ {p.award}</p>}
                <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">{s}</span>)}</div>
                {"link" in p && p.link && (
                  <span className="mt-6 inline-flex items-center gap-2 border-b border-neon/40 pb-1 font-mono text-xs uppercase tracking-widest text-neon transition-all group-hover:gap-3 group-hover:border-neon">
                    {p.link.label} <span aria-hidden>↗</span>
                  </span>
                )}
              </Tilt>);
              return "link" in p && p.link ? <a href={p.link.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} — ${p.link.label}`} className="block h-full focus-visible:outline-2 focus-visible:outline-neon">{card}</a> : card; })()}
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

      <Section id="contact" label="init_connection()" title="Let's build something.">
        <Reveal>
          <div className="text-center">
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Open to internships, research, collaborations, chats...
            </p>
            <a href="mailto:wangsylvia15@gmail.com" className="mt-8 inline-block rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground transition hover:scale-105 hover:glow">
              Shoot me an email →
            </a>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <Reveal delay={100}>
            <a href="mailto:wangsylvia15@gmail.com" className="group flex h-full items-center gap-4 rounded-xl border border-border bg-muted/40 p-5 transition hover:border-neon hover:glow">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-neon/40 bg-neon/10 text-neon">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</span>
                <span className="block truncate font-medium transition-colors group-hover:text-neon">wangsylvia15@gmail.com</span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={200}>
            <a href="https://www.linkedin.com/in/wang-sylvia" target="_blank" rel="noreferrer" className="group flex h-full items-center gap-4 rounded-xl border border-border bg-muted/40 p-5 transition hover:border-lime hover:glow">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-lime/40 bg-lime/10 text-lime">
                <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">LinkedIn</span>
                <span className="block truncate font-medium transition-colors group-hover:text-lime">linkedin.com/in/wang-sylvia</span>
              </span>
            </a>
          </Reveal>
          <Reveal delay={300}>
            <a href="tel:6049104935" className="group flex h-full items-center gap-4 rounded-xl border border-border bg-muted/40 p-5 transition hover:border-amber hover:glow">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-amber/40 bg-amber/10 text-amber">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">Phone</span>
                <span className="block truncate font-medium transition-colors group-hover:text-amber">604-910-4935</span>
              </span>
            </a>
          </Reveal>
        </div>
      </Section>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">© 2026 Sylvia Wang</footer>
    </div>
  );
}
