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
  { tag: "CPO · 2026", title: "DENTSTEIN", sub: "Reducing injuries for dentists", body: "Software interface integrating Fujitsu and Acer Medical's aiGait tech to monitor dentists' posture.", award: "Grand Unicorn Award (1st) + Acer Medical Special Award", stack: ["aiGait", "UX", "Health"] },
  { tag: "CTO · 2025—26", title: "HandY", sub: "Bottle for Essential Tremors", body: "Prototyped a water bottle with a double rotational axis to accommodate tremors in multiple directions, with symptom-specific accessories.", award: "Top 3 · YELL Venture Challenge", stack: ["CAD", "Prototyping", "Mechanisms"] },
  { tag: "UT BIOME · 2026—Now", title: "Biosignal Garment", sub: "ECG + GSR emotion sensing", body: "Building a cross-platform Flutter app that receives Bluetooth biosignal data and classifies emotional states in real time.", stack: ["Flutter", "Bluetooth", "Data Pipeline"] },
  { tag: "UTAT · 2026—Now", title: "Composite Aerobody", sub: "Aerospace design team", body: "Redesigning the non-structural composite aerobody — struts, panels, QD/holes, bulkheads and manufacturing techniques.", stack: ["Composites", "Aerospace", "Manufacturing"] },
];

const experience = [
  { role: "Head of Student Advisory", org: "iPerform Education", date: "2026 — Present", loc: "Vancouver, BC" },
  { role: "Ambassador", org: "YELL Canada", date: "2026 — Present", loc: "Vancouver, BC" },
  { role: "Operations Director & Staff Instructor", org: "University of Toronto Taekwondo Organization", date: "2026 — Present", loc: "Toronto, ON" },
  { role: "Sports and Wellness Director", org: "University of Toronto Materials Science and Engineering Club", date: "2026 — Present", loc: "Toronto, ON" },
  { role: "Apprentice", org: "Creative Destruction Lab", date: "2026", loc: "Vancouver, BC" },
  { role: "Co-Founder & Co-President", org: "Burnaby Mountain Secondary School Business Club", date: "2025 — 2026", loc: "Burnaby, BC" },
  { role: "CRA-Certified Tax Preparer", org: "Burnaby Mountain Secondary School Tax Clinic", date: "2025 — 2026", loc: "Burnaby, BC" },
  { role: "Math & Science Tutor", org: "Self-Employed", date: "2024 — 2026", loc: "Burnaby, BC" },
  { role: "Social Media Marketing Intern", org: "Gogolook", date: "2025", loc: "Taipei, Taiwan" },
  { role: "Summer Camps Leader", org: "SFU Camps", date: "2025", loc: "Burnaby, BC" },
  { role: "Pharmacist Assistant", org: "Shoppers Drug Mart", date: "2024", loc: "Burnaby, BC" },
];

const awards = [
  "Aspirations in Computing Canadian HS Award", "Top 1% · Intl. Challenge on Informatics", "McGill $20K Major Entrance Scholarship",
  "Taekwondo · 2026 Canadian Nationals Bronze", "5× BC Provincial Champion", "Piano · 2nd Place RCM Level 10", "Top Business Student Award", "Gold Cord Recipient",
];

const skills = ["Arduino", "Breadboarding", "Soldering", "CAD", "3D Printing", "Java", "C++", "Cursor", "GitHub", "Unity", "Adobe Photoshop", "Excel", "Canva"];

const stats = [
  { prefix: "Top", n: 1, suffix: "%", label: "International Challenge on Informatics & Computational Thinking" },
  { prefix: "", n: 5, suffix: "×", label: "BC Taekwondo Provincial Champion" },
  { prefix: "", n: 20, suffix: "K CAD", label: "McGill University Entrance Scholarship" },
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

function Stat({ prefix = "", n, suffix = "", label, delay = 0 }: { prefix?: string; n: number; suffix?: string; label: string; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="group relative flex h-full min-h-[220px] flex-col justify-between border-l border-t bg-transparent p-7 transition-colors duration-300 hover:bg-neon/5 md:p-8">
        <span className="pointer-events-none absolute right-0 top-0 size-6 border-r-2 border-t-2 border-transparent transition-colors duration-300 group-hover:border-neon/70" />
        <span className="pointer-events-none absolute bottom-0 left-0 size-6 border-b-2 border-l-2 border-transparent transition-colors duration-300 group-hover:border-neon/70" />
        <p className="text-5xl font-bold leading-none text-foreground transition-colors duration-300 group-hover:text-neon md:text-6xl">
          {prefix && <span className="mr-3 align-middle font-mono text-lg font-semibold text-muted-foreground">{prefix}</span>}
          <Counter to={n} suffix={suffix} />
        </p>
        <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-wide text-muted-foreground">{label}</p>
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
  const [block, setBlock] = useState(4910604);
  useEffect(() => { const id = setInterval(() => setBlock((b) => b + 1), 2200); return () => clearInterval(id); }, []);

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
          <span className="hidden text-muted-foreground lg:block">block #{block.toLocaleString()}</span>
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
            <Stat key={s.label} prefix={s.prefix} n={s.n} suffix={s.suffix} label={s.label} index={i} delay={i * 100} />
          ))}
        </div>
      </section>

      <Section id="projects" label="projects.deploy()" title="Things I build">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 120} className={i === 0 ? "md:col-span-2" : ""}>
              <Tilt className="h-full p-8">
                <div className="flex items-center justify-between font-mono text-xs"><span className="text-lime">{p.tag}</span><span className="text-muted-foreground">0{i + 1}</span></div>
                <h3 className="mt-4 text-3xl font-bold transition-colors group-hover:text-neon">{p.title}</h3>
                <p className="text-muted-foreground">{p.sub}</p>
                <p className="mt-4 leading-relaxed">{p.body}</p>
                {p.award && <p className="mt-4 rounded-lg border border-amber/40 px-3 py-2 font-mono text-xs text-amber">★ {p.award}</p>}
                <div className="mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted-foreground">{s}</span>)}</div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experience" label="experience.log" title="Where I've been">
        <div className="relative border-l border-neon/30 pl-8">
          {experience.map(([r, o, d, l], i) => (
            <Reveal key={r} delay={i * 80} className="relative mb-10">
              <span className="absolute -left-[37px] top-2 size-3 rounded-full bg-neon glow" />
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-2xl font-bold">{r}</h3><span className="font-mono text-xs text-lime">{d}</span>
              </div>
              <p className="text-muted-foreground">{o} · {l}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          {["Business Club — Co-Founder & Co-President", "Taekwondo UofT — Operations Director & Instructor", "MSE Club · CRA-Certified Tax Preparer"].map((t) => (
            <Tilt key={t} className="p-5 font-mono text-sm">{t}</Tilt>
          ))}
        </Reveal>
      </Section>

      <Section id="awards" label="achievements.log" title="Trophies">
        <div className="grid gap-4 md:grid-cols-2">
          {awards.map((a, i) => (
            <Reveal key={a} delay={(i % 2) * 100}><div className="flex items-center gap-4 rounded-xl border border-border p-4 transition hover:bg-muted"><span className="font-mono text-amber">#{String(i + 1).padStart(2, "0")}</span>{a}</div></Reveal>
          ))}
        </div>
      </Section>

      <Section id="contact" label="init_connection()" title="Let's build something.">
        <Reveal>
          <Tilt className="p-10 md:p-14">
            <p className="max-w-xl text-lg text-muted-foreground">Open to internships, research, collaborations and startup conversations.</p>
            <div className="mt-8 grid gap-4 font-mono md:grid-cols-3">
              <a href="mailto:wangsylvia15@gmail.com" className="rounded-xl border border-border p-4 transition hover:border-neon hover:text-neon">✉ wangsylvia15@gmail.com</a>
              <a href="https://www.linkedin.com/in/wang-sylvia" target="_blank" rel="noreferrer" className="rounded-xl border border-border p-4 transition hover:border-lime hover:text-lime">in/ wang-sylvia</a>
              <a href="tel:6049104935" className="rounded-xl border border-border p-4 transition hover:border-amber hover:text-amber">☏ 604-910-4935</a>
            </div>
          </Tilt>
        </Reveal>
      </Section>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">© 2026 Sylvia Wang · built with curiosity · block #{block}</footer>
    </div>
  );
}
