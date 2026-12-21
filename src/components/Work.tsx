import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./motion/MagneticButton";

type Project = {
  n: string;
  name: string;
  tag: string;
  year: string;
  purpose: string;
  problem: string;
  contribution: string;
  outcome: string;
  stack: string[];
  live: string;
  repo: string;
  tone: string;
};

const projects: Project[] = [
  {
    n: "01",
    name: "Fab-LabCode",
    tag: "AI-assisted fabrication workflow",
    year: "2025",
    purpose:
      "A clearer workspace for learners moving between fabrication concepts, code, and AI-assisted iteration.",
    problem: "Disconnected tools made feedback slow and AI responses difficult to trust.",
    contribution:
      "Designed the browser dashboard, structured AI response patterns, live preview surfaces, and FastAPI orchestration flow.",
    outcome:
      "Shorter iteration loops and a more legible developer workflow for fabrication learning.",
    stack: ["React", "FastAPI", "MongoDB", "OpenAI"],
    live: "https://fablabcode.vercel.app/",
    repo: "https://github.com/Asmitha-M-2006",
    tone: "from-burgundy-3/36 via-burgundy-2/16 to-transparent",
  },
  {
    n: "02",
    name: "Kairo",
    tag: "Internship workflow platform",
    year: "2025",
    purpose:
      "A shared product surface for students managing internship workflows, resources, and cohort communication.",
    problem:
      "125+ students needed a structured system that stayed responsive and easy to maintain.",
    contribution:
      "Built reusable interface primitives, JSON-driven content, responsive layouts, and frontend handoff patterns.",
    outcome:
      "Adopted by a full cohort with a cleaner resource flow and maintainable interface architecture.",
    stack: ["Next.js", "Tailwind", "Firebase"],
    live: "https://www.kairo-nstsvyasa.in/",
    repo: "https://github.com/Asmitha-M-2006",
    tone: "from-burgundy-2/34 via-burgundy-1/18 to-transparent",
  },
  {
    n: "03",
    name: "Vidhyadhama",
    tag: "Freelance education landing",
    year: "2024",
    purpose:
      "A high-trust web presence for an education brand that needed clarity, warmth, and accessible navigation.",
    problem: "The brand needed a credible marketing surface without heavy framework overhead.",
    contribution:
      "Created a hand-built responsive site with reusable sections, clear hierarchy, JSON content, and accessible interactions.",
    outcome:
      "A performance-first landing page that can serve as a durable brand and enquiry surface.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://vidhyadhama.vercel.app/index.html",
    repo: "https://github.com/Asmitha-M-2006",
    tone: "from-burgundy-1/38 via-burgundy-3/12 to-transparent",
  },
];

function ShowreelPanel({ project, index }: { project: Project; index: number }) {
  const pointerX = useSpring(useMotionValue(0), { stiffness: 120, damping: 22, mass: 0.4 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 120, damping: 22, mass: 0.4 });
  const rotateX = useTransform(pointerY as MotionValue<number>, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(pointerX as MotionValue<number>, [-0.5, 0.5], [-4, 4]);
  const lightX = useTransform(pointerX as MotionValue<number>, [-0.5, 0.5], ["20%", "80%"]);
  const lightY = useTransform(pointerY as MotionValue<number>, [-0.5, 0.5], ["18%", "82%"]);
  const spotlight = useMotionTemplate`radial-gradient(circle at ${lightX} ${lightY}, rgb(236 227 220 / 0.12), transparent 38%)`;

  return (
    <article
      data-panel-index={index}
      className="group relative w-[86vw] shrink-0 snap-center overflow-hidden rounded-[26px] depth-plane md:w-[74vw] lg:w-[62vw]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const rect = event.currentTarget.getBoundingClientRect();
          pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
          pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
        }}
        onPointerLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
        }}
        data-cursor="view"
        data-cursor-label="View"
        className="relative flex min-h-[62vh] flex-col justify-between p-6 will-change-transform md:min-h-[68vh] md:p-10"
      >
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        />
        <div
          className={`pointer-events-none absolute -right-24 -top-32 h-[440px] w-[440px] rounded-full bg-gradient-to-br ${project.tone} blur-3xl opacity-80`}
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(236,227,220,0.1),transparent_40%),radial-gradient(circle_at_75%_18%,rgba(107,34,48,0.5),transparent_36%),linear-gradient(180deg,rgba(18,6,8,0.12),rgba(7,3,4,0.94))]" />

        <div className="relative flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/45">
          <span>Case {project.n}</span>
          <span>{project.year}</span>
        </div>

        <div className="relative">
          <p className="label-eyebrow text-burgundy-3">{project.tag}</p>
          <h3 className="mt-4 font-display text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.94] text-foreground">
            {project.name}
          </h3>
          <p className="mt-5 max-w-[34rem] text-[14px] leading-[1.7] text-foreground/76 md:text-[15px]">
            {project.purpose}
          </p>

          <div className="mt-8 grid gap-5 border-y border-foreground/10 py-6 md:grid-cols-3">
            {[
              ["Problem", project.problem],
              ["Contribution", project.contribution],
              ["Outcome", project.outcome],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="label-eyebrow mb-2">{label}</div>
                <p className="text-[13px] leading-[1.6] text-foreground/64">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-foreground/12 px-3 py-1 text-[11px] text-foreground/68 transition-colors group-hover:border-foreground/22 group-hover:text-foreground/86"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton href={project.live} external data-cursor="link">
                Live
              </MagneticButton>
              <MagneticButton href={project.repo} variant="ghost" external data-cursor="link">
                GitHub
              </MagneticButton>
            </div>
          </div>
        </div>
      </motion.div>
    </article>
  );
}

function ArrowButton({ direction, onClick }: { direction: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-cursor="link"
      aria-label={direction === "left" ? "Previous project" : "Next project"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/14 text-foreground/70 transition-all hover:border-foreground/32 hover:text-foreground active:scale-95 md:h-12 md:w-12"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d={direction === "left" ? "M10 3L4 8l6 5" : "M6 3l6 5-6 5"}
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function Showreel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const panel = scroller.querySelector<HTMLElement>(`[data-panel-index="${index}"]`);
    panel?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const panels = Array.from(scroller.querySelectorAll<HTMLElement>("[data-panel-index]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
            const idx = Number(entry.target.getAttribute("data-panel-index"));
            setActive(idx);
          }
        });
      },
      { root: scroller, threshold: [0.6] },
    );

    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  // React registers wheel listeners as passive, so preventDefault() inside an
  // onWheel prop is ignored and the page scrolls vertically at the same time.
  // Attach a native non-passive listener instead.
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const handleWheel = (event: WheelEvent) => {
      // Leave real horizontal gestures (trackpad swipes, shift+wheel) to the browser.
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      // Only hijack when there's horizontal room left to travel, so page scroll
      // still works once the reel is exhausted.
      const { scrollLeft, scrollWidth, clientWidth } = scroller;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll <= 0) return;

      const wantsRight = event.deltaY > 0;
      const atStart = scrollLeft <= 1;
      const atEnd = scrollLeft >= maxScroll - 1;
      if ((wantsRight && atEnd) || (!wantsRight && atStart)) return;

      event.preventDefault();
      scroller.scrollBy({ left: event.deltaY, behavior: "auto" });
    };

    scroller.addEventListener("wheel", handleWheel, { passive: false });
    return () => scroller.removeEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[var(--gutter)] pb-4 md:gap-8"
      >
        {projects.map((project, index) => (
          <ShowreelPanel key={project.name} project={project} index={index} />
        ))}
        <div className="w-px shrink-0" aria-hidden="true" />
      </div>

      <div className="site-container mt-8 flex items-center justify-between md:mt-10">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/50">
          <span className="text-foreground">{String(active + 1).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-foreground/20" />
          <span>{String(projects.length).padStart(2, "0")}</span>
        </div>
        <div className="flex items-center gap-3">
          <ArrowButton direction="left" onClick={() => scrollToIndex(Math.max(0, active - 1))} />
          <ArrowButton
            direction="right"
            onClick={() => scrollToIndex(Math.min(projects.length - 1, active + 1))}
          />
        </div>
      </div>
    </div>
  );
}

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "start 0.3"] });
  const ruleScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="work" ref={sectionRef} className="section-shell overflow-hidden">
      <div className="site-container">
        <div className="editorial-grid mb-16 md:mb-20">
          <Reveal className="col-span-6 md:col-span-2">
            <span className="label-eyebrow">(02) — Selected Work</span>
          </Reveal>
          <Reveal delay={0.1} className="col-span-6 md:col-span-7 md:col-start-4">
            <h2 className="font-display text-balance text-[clamp(2.55rem,5.8vw,5.8rem)] leading-[1.03] text-foreground">
              Product stories shaped through interface, motion, and systems.
            </h2>
          </Reveal>
          <Reveal
            delay={0.18}
            className="hidden text-[13px] leading-relaxed text-foreground/58 md:col-span-2 md:col-start-11 md:block md:self-end"
          >
            Scroll or drag the reel — each piece is framed by purpose, contribution, and outcome.
          </Reveal>
        </div>
        <motion.div
          style={{ scaleX: ruleScale }}
          className="cinematic-rule mb-12 origin-left md:mb-16"
        />
      </div>

      <Showreel />
    </section>
  );
}
