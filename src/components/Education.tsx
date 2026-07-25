import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="section-shell">
      <div className="site-container">
        <div className="editorial-grid mb-16 md:mb-20">
          <Reveal className="col-span-6 md:col-span-2">
            <span className="label-eyebrow">(04) — Education</span>
          </Reveal>
          <Reveal delay={0.1} className="col-span-6 md:col-span-7 md:col-start-4">
            <h2 className="font-display text-balance text-[clamp(2.4rem,5.3vw,5.15rem)] leading-[1.03] text-foreground">
              Studying systems, product logic, and interface craft at Newton.
            </h2>
          </Reveal>
        </div>

        <div className="editorial-grid items-end">
          <Reveal delay={0.15} className="col-span-6 md:col-span-5 md:col-start-4">
            <div className="mb-4 font-mono text-[11px] text-foreground/40">2023 — Present</div>
            <h3 className="font-display text-[clamp(1.8rem,3.2vw,2.85rem)] leading-[1.05] text-foreground">
              Newton School of Technology
            </h3>
            <p className="mt-3 text-[15px] text-foreground/70">
              BTech, Computer Science & Engineering
            </p>
            <p className="mt-6 max-w-md text-[14px] leading-[1.7] text-foreground/60">
              Building strong fundamentals across systems, algorithms and modern web architecture —
              with a focus on interface engineering and interaction design.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="col-span-6 md:col-span-3 md:col-start-10">
            <div className="depth-plane rounded-3xl p-7 text-left md:p-8 md:text-right">
              <div className="label-eyebrow">CGPA</div>
              <div className="mt-3 font-display text-[clamp(4.2rem,7vw,5.5rem)] leading-[0.9] text-foreground">
                9.44
              </div>
              <div className="mt-2 font-mono text-[11px] text-foreground/40">/ 10.00</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
