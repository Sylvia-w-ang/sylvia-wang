import { DirectionalArrow } from "@/components/ui/directional-arrow";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import sylviaLogo from "@/assets/sylvia-logo.png.asset.json";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";

/* ---------- Ambient background ---------- */

export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, raf = 0, previous = 0, time = 0;
    let colors: string[] = [], morning = false;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, clientX: 0, clientY: 0, active: false };
    let scroll = window.scrollY;
    const stars = Array.from({ length: Math.min(150, Math.max(65, Math.floor(innerWidth / 9))) }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: 0.35 + Math.random() * 1.65,
      size: 0.5 + Math.random() * 1.1,
      phase: Math.random() * Math.PI * 2,
      color: Math.floor(Math.random() * 4),
      sparkle: Math.random() > 0.86,
      offsetX: 0,
      offsetY: 0,
      highlight: 0,
    }));
    const palette = () => {
      const style = getComputedStyle(document.documentElement);
      colors = ["--foreground", "--lime", "--amber", "--neon"].map(token => style.getPropertyValue(token).trim());
      morning = document.documentElement.dataset["theme"] === "morning";
    };
    const resize = () => {
      width = innerWidth; height = innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const move = (event: PointerEvent) => {
      pointer.clientX = event.clientX;
      pointer.clientY = event.clientY;
      pointer.active = true;
      pointer.targetX = (event.clientX / width - 0.5) * 2;
      pointer.targetY = (event.clientY / height - 0.5) * 2;
      if (motion.matches || !raf) restart();
    };
    const leave = () => {
      pointer.active = false; pointer.targetX = 0; pointer.targetY = 0;
      if (motion.matches || !raf) restart();
    };
    const draw = (now: number) => {
      raf = 0;
      const delta = previous ? Math.min((now - previous) / 1000, 0.05) : 1 / 60;
      previous = now;
      if (!motion.matches) time += delta;
      const ease = motion.matches ? 1 : 1 - Math.exp(-delta * 7);
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;
      scroll += (window.scrollY - scroll) * ease;
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        if (!motion.matches) {
          star.z -= delta * 0.018;
          if (star.z < 0.35) star.z = 2;
        }
        const depth = 1 / star.z;
        const parallax = depth * (motion.matches ? 0.2 : 1);
        let x = width / 2 + star.x * width * 0.48 * depth + pointer.x * 100 * parallax;
        let y = height / 2 + star.y * height * 0.48 * depth + pointer.y * 80 * parallax - Math.sin(scroll / (height * 4)) * height * 0.1 * parallax;
        const dx = x - pointer.clientX, dy = y - pointer.clientY;
        const distance = Math.hypot(dx, dy);
        const influence = pointer.active ? Math.max(0, 1 - distance / 260) : 0;
        const response = motion.matches ? 1 : 1 - Math.exp(-delta * 10);
        const push = influence * influence * (motion.matches ? 12 : 110) * Math.min(depth, 1.6);
        star.offsetX += (dx / Math.max(distance, 1) * push - star.offsetX) * response;
        star.offsetY += (dy / Math.max(distance, 1) * push - star.offsetY) * response;
        star.highlight += (influence - star.highlight) * response;
        x += star.offsetX;
        y += star.offsetY;
        if (x < -30 || x > width + 30 || y < -30 || y > height + 30) continue;
        const highlight = star.highlight;
        const radius = Math.min(3.2, star.size * depth) * (1 + highlight * 0.35);
        const twinkle = 0.75 + Math.sin(time * 0.8 + star.phase) * 0.25;
        const alpha = Math.min(1, (morning ? 0.42 : 0.65) * twinkle * Math.min(1, depth) * (1 + highlight * 1.5));
        const color = colors[star.color] ?? colors[0] ?? "transparent";
        ctx.fillStyle = color; ctx.strokeStyle = color;
        ctx.globalAlpha = alpha * 0.12;
        ctx.beginPath(); ctx.arc(x, y, radius * 5, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = alpha * 0.22;
        ctx.beginPath(); ctx.arc(x, y, radius * 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = alpha;
        ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
        if (star.sparkle && depth > 0.75) {
          const reach = radius * (3 + twinkle);
          ctx.globalAlpha = alpha * 0.6; ctx.lineWidth = 0.65;
          ctx.beginPath(); ctx.moveTo(x - reach, y); ctx.lineTo(x + reach, y);
          ctx.moveTo(x, y - reach); ctx.lineTo(x, y + reach); ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (!motion.matches && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const restart = () => { cancelAnimationFrame(raf); raf = 0; previous = 0; draw(performance.now()); };
    const themeObserver = new MutationObserver(() => { palette(); if (motion.matches) restart(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onResize = () => { resize(); if (motion.matches) restart(); };
    const onScroll = () => { if (motion.matches || !raf) restart(); };
    palette(); resize(); restart();
    addEventListener("resize", onResize); addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", move, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", restart);
    motion.addEventListener("change", restart);
    return () => {
      themeObserver.disconnect(); cancelAnimationFrame(raf);
      removeEventListener("resize", onResize); removeEventListener("pointermove", move);
      removeEventListener("pointerdown", move); removeEventListener("scroll", onScroll);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", restart);
      motion.removeEventListener("change", restart);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" data-testid="ambient-stars" className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}

export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const m = (e: globalThis.MouseEvent) => { if (ref.current) ref.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`; };
    addEventListener("mousemove", m); return () => removeEventListener("mousemove", m);
  }, []);
  return <div ref={ref} className="pointer-events-none fixed left-0 top-0 -z-10 size-[500px] rounded-full bg-neon/10 blur-3xl transition-transform duration-300 ease-out" />;
}

/* ---------- Scroll reveal ---------- */

export function Reveal({ children, className = "", delay = 0, motion = "default" }: { children: ReactNode; className?: string; delay?: number; motion?: "default" | "fade" | "rise" }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (motion !== "default") {
      // Measure the stationary row, never the translated content itself.
      const row = el.parentElement ?? el;
      const preference = matchMedia("(prefers-reduced-motion: reduce)");
      let raf = 0;
      const sync = () => {
        raf = 0;
        const focused = el.contains(document.activeElement);
        const progress = focused ? 1 : Math.min(1, Math.max(0,
          (innerHeight * 0.9 - row.getBoundingClientRect().top) / (innerHeight * 0.32)));
        el.style.setProperty("--reveal-progress", String(progress));
        // Reduced motion keeps the scroll-linked fade but never moves content.
        el.style.setProperty("--reveal-offset", preference.matches ? "0px" : `${(1 - progress) * 64}px`);
      };
      const schedule = () => { if (!raf) raf = requestAnimationFrame(sync); };
      const resize = new ResizeObserver(schedule);
      resize.observe(row);
      resize.observe(document.body);
      sync();
      addEventListener("scroll", schedule, { passive: true });
      addEventListener("resize", schedule);
      preference.addEventListener("change", schedule);
      el.addEventListener("focusin", sync);
      el.addEventListener("focusout", schedule);
      return () => {
        cancelAnimationFrame(raf);
        resize.disconnect();
        removeEventListener("scroll", schedule);
        removeEventListener("resize", schedule);
        preference.removeEventListener("change", schedule);
        el.removeEventListener("focusin", sync);
        el.removeEventListener("focusout", schedule);
      };
    }
    const o = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting && ref.current) {
        ref.current.classList.add("in");
        o.unobserve(ref.current);
      }
    }, { threshold: motion === "default" ? .15 : .08, rootMargin: motion === "default" ? "0px" : "0px 0px -6% 0px" });
    o.observe(el); return () => o.disconnect();
  }, [motion]);
  return <div ref={ref} data-reveal={motion} onFocusCapture={() => ref.current?.classList.add("in")} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

/* ---------- 3D tilt card ---------- */

export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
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

/* ---------- Section shell ---------- */

export function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <Reveal>
        <p className="font-mono text-sm text-lime">// {label}</p>
        <h2 className="section-heading text-gradient mt-4">{title}</h2>
      </Reveal>
      <div className="mt-14">{children}</div>
    </section>
  );
}

/* ---------- Shared navigation: the two main categories ---------- */

const NAV_SECTIONS = ["projects", "resume", "notes"] as const;
type NavSection = (typeof NAV_SECTIONS)[number] | "home" | "contact";

function useScrollSpy() {
  const [active, setActive] = useState<NavSection>("home");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0);
      const line = innerHeight * 0.35;
      let current: NavSection = "home";
      for (const id of [...NAV_SECTIONS, "contact"] as const) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      if (max > 0 && scrollY >= max - 2 && document.getElementById("contact")) current = "contact";
      setActive(current);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); };
  }, []);
  return { active, progress };
}

// One star shape for every scroll-progress line (header, experience rail, skills road).
export const SCROLL_STAR_PATH = "M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z";

export function SiteNav() {
  const { active, progress } = useScrollSpy();
  const onHome = useRouterState({ select: (st) => st.location.pathname }) === "/";
  const cls = (id: NavSection) => `transition-colors hover:text-neon ${onHome && active === id ? "text-neon" : ""}`;
  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-background/60 backdrop-blur-xl">
      <div className="relative mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3 font-mono text-[10px] min-[380px]:text-xs sm:px-6 sm:text-sm">
        <Link to="/" hash="top" aria-label="Sylvia Wang home" className="size-8 justify-self-start overflow-hidden rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-10">
          <img src={sylviaLogo.url} alt="Sylvia Wang logo" width={40} height={40} className="h-full w-full object-contain" />
        </Link>
        <div className="flex items-center gap-3 text-muted-foreground min-[380px]:gap-5 sm:gap-6 md:gap-8">
          <Link to="/" className={cls("home")} aria-current={onHome && active === "home" ? "location" : undefined}>home</Link>
          {NAV_SECTIONS.map((id) => (
            <Link key={id} to="/" hash={id} className={cls(id)} aria-current={onHome && active === id ? "location" : undefined}>{id}</Link>
          ))}
        </div>
        <div className="flex items-center justify-self-end gap-2">
          <ThemeToggle />
          <Button asChild variant="outline" size="sm" className="hidden md:inline-flex">
            <Link to="/" hash="contact">Connect</Link>
          </Button>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-border" aria-hidden="true">
        <div className="absolute inset-y-0 left-0 bg-linear-to-r from-neon/0 via-neon to-lime" style={{ width: `${progress * 100}%` }} />
        <svg viewBox="0 0 24 24" className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 text-lime drop-shadow-[0_0_6px_var(--lime)]"
          style={{ left: `${progress * 100}%`, transform: `translate(-50%, -50%) rotate(${progress * 720}deg)` }}>
          <path fill="currentColor" d={SCROLL_STAR_PATH} />
        </svg>
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">© 2026 Sylvia Wang</footer>;
}

/* ---------- Contact (shared closing CTA) ---------- */

export function ContactSection() {
  return (
    <Section id="contact" label="init_connection()" title="Let's build together.">
      <Reveal>
        <div className="text-center">
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Open to internships, research, collaborations, chats...
          </p>
          <Button asChild size="lg" className="group mt-8 hover:glow"><a href="mailto:sylviajh.wang@mail.utoronto.ca">
            Shoot me an email <DirectionalArrow direction="external" animate />
          </a></Button>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        <Reveal delay={100}>
          <a href="mailto:sylviajh.wang@mail.utoronto.ca" className="group flex h-full items-center gap-4 rounded-none border border-border bg-muted/40 p-5 transition hover:border-neon hover:glow">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-none border border-neon/40 bg-neon/10 text-neon">
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">Email</span>
              <span className="block truncate font-medium transition-colors group-hover:text-neon">sylviajh.wang@mail.utoronto.ca</span>
            </span>
          </a>
        </Reveal>
        <Reveal delay={200}>
          <a href="https://www.linkedin.com/in/wang-sylvia" target="_blank" rel="noreferrer" className="group flex h-full items-center gap-4 rounded-none border border-border bg-muted/40 p-5 transition hover:border-lime hover:glow">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-none border border-lime/40 bg-lime/10 text-lime">
              <svg className="size-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" /></svg>
            </span>
            <span className="min-w-0">
              <span className="block font-mono text-xs uppercase tracking-widest text-muted-foreground">LinkedIn</span>
              <span className="block truncate font-medium transition-colors group-hover:text-lime">linkedin.com/in/wang-sylvia</span>
            </span>
          </a>
        </Reveal>
        <Reveal delay={300}>
          <a href="tel:6049104935" className="group flex h-full items-center gap-4 rounded-none border border-border bg-muted/40 p-5 transition hover:border-amber hover:glow">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-none border border-amber/40 bg-amber/10 text-amber">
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
  );
}
