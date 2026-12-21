import { motion } from "motion/react";
import { Reveal } from "./Reveal";

type StackRow = {
  items: string[];
  dir: "l" | "r";
  speed: "slow" | "fast";
  depth: number;
  opacity: number;
  blur: number;
};

const rows: StackRow[] = [
  {
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion", "Motion One"],
    dir: "l",
    speed: "slow",
    depth: 40,
    opacity: 1,
    blur: 0,
  },
  {
    items: ["Figma", "Design Systems", "UI / UX", "Interaction Design", "Accessibility"],
    dir: "r",
    speed: "fast",
    depth: 12,
    opacity: 0.85,
    blur: 0.2,
  },
  {
    items: ["FastAPI", "Firebase", "MongoDB", "Supabase", "Vercel", "GitHub Actions"],
    dir: "l",
    speed: "fast",
    depth: -20,
    opacity: 0.75,
    blur: 0.45,
  },
  {
    items: ["OpenAI", "Gemini API", "Three.js", "GSAP", "Python", "Java", "C++"],
    dir: "r",
    speed: "slow",
    depth: -42,
    opacity: 0.65,
    blur: 0.65,
  },
];

const groups = [
  ["Interface", "React, Next.js, TypeScript, Tailwind, responsive systems"],
  ["Motion", "Framer Motion, Motion One, timing systems, scroll choreography"],
  ["Product", "Firebase, MongoDB, FastAPI, deployment, content structure"],
  ["Design", "Figma, design systems, accessibility, interaction detail"],
];

function StackPill({ label }: { label: string }) {
  return (
    <motion.span
      whileHover={{ scale: 1.06, y: -3 }}
      transition={{ type: "spring", stiffness: 210, damping: 21 }}
      className="inline-flex cursor-grab items-center gap-2.5 rounded-full border border-foreground/[0.08] bg-foreground/[0.035] px-4 py-2.5 text-[13px] tracking-tight text-foreground/82 backdrop-blur-xl transition-colors hover:border-foreground/22 hover:bg-foreground/[0.07] hover:text-foreground active:cursor-grabbing md:gap-3 md:px-6 md:py-3 md:text-[15px]"
    >
      <span className="h-1 w-1 rounded-full bg-burgundy-3" />
      {label}
    </motion.span>
  );
}

export function Skills() {
  return (
    <section id="skills" className="section-shell relative overflow-hidden">
      <div className="site-container">
        <div className="editorial-grid mb-16 md:mb-24">
          <Reveal className="col-span-6 md:col-span-2">
            <span className="label-eyebrow">(03) — Stack</span>
          </Reveal>
          <Reveal delay={0.1} className="col-span-6 md:col-span-7 md:col-start-4">
            <h2 className="font-display text-balance text-[clamp(2.55rem,5.8vw,5.8rem)] leading-[1.03] text-foreground">
              A moving system of tools, not a checklist.
            </h2>
          </Reveal>
          <Reveal
            delay={0.18}
            className="hidden text-[13px] leading-relaxed text-foreground/58 md:col-span-2 md:col-start-11 md:block md:self-end"
          >
            Drag a row, hover a pill, feel the stack respond with restraint.
          </Reveal>
        </div>
      </div>

      <div className="marquee-perspective relative py-5 md:py-8 [mask-image:linear-gradient(to_right,transparent,black_9%,black_91%,transparent)]">
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-foreground/8" />
        <div className="space-y-3 md:space-y-5">
          {rows.map((row, index) => {
            const animation =
              row.dir === "l"
                ? row.speed === "fast"
                  ? "animate-marquee-l-fast"
                  : "animate-marquee-l"
                : row.speed === "fast"
                  ? "animate-marquee-r-fast"
                  : "animate-marquee-r";
            const repeated = [...row.items, ...row.items, ...row.items, ...row.items];

            return (
              <div
                key={`${row.dir}-${index}`}
                className="flex whitespace-nowrap overflow-visible"
                style={{
                  opacity: row.opacity,
                  filter: `blur(${row.blur}px)`,
                  transform: `translateZ(${row.depth}px) rotateX(${
                    index % 2 === 0 ? "3deg" : "-3deg"
                  })`,
                }}
              >
                {/* Drag lives on a wrapper: the CSS marquee animation owns the inner
                    element's transform and would otherwise override the drag offset. */}
                <motion.div
                  drag="x"
                  dragElastic={0.08}
                  dragMomentum
                  whileDrag={{ scale: 1.012 }}
                  className="will-change-transform"
                >
                  <div
                    className={`marquee-accelerate flex gap-2.5 pr-2.5 will-change-transform md:gap-4 md:pr-4 ${animation}`}
                    style={{ animationDelay: `${index * -5}s` }}
                  >
                    {repeated.map((item, itemIndex) => (
                      <StackPill key={`${item}-${itemIndex}`} label={item} />
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="site-container mt-20 md:mt-28">
        <div className="editorial-grid">
          <div className="col-span-6 divide-y divide-foreground/8 border-y border-foreground/8 md:col-span-9 md:col-start-4">
            {groups.map(([label, value], index) => (
              <Reveal key={label} delay={index * 0.07}>
                <div className="group grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-6 md:py-7">
                  <div className="font-mono text-[11px] text-foreground/38 md:col-span-1">
                    0{index + 1}
                  </div>
                  <div className="font-display text-2xl text-foreground transition-all duration-500 group-hover:text-burgundy-3 md:col-span-3 md:text-3xl">
                    {label}
                  </div>
                  <p className="text-[14px] leading-[1.65] text-foreground/65 md:col-span-8">
                    {value}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
