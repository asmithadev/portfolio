import { Reveal } from "./Reveal";

const signals = [
  ["9.44", "CGPA / Newton SoT"],
  ["3+", "Shipped products"],
  ["Motion", "Interaction direction"],
];

export function About() {
  return (
    <section id="about" className="section-shell">
      <div className="site-container">
        <div className="editorial-grid">
          <Reveal className="col-span-6 md:col-span-2">
            <span className="label-eyebrow">(01) — About</span>
          </Reveal>

          <Reveal delay={0.1} className="col-span-6 md:col-span-8 md:col-start-4">
            <h2 className="font-display text-balance text-[clamp(2.55rem,5.8vw,5.8rem)] leading-[1.03] text-foreground">
              I build interfaces that feel composed before they feel decorated.
            </h2>
          </Reveal>
        </div>

        <div className="editorial-grid mt-16 md:mt-24">
          <Reveal
            delay={0.18}
            className="col-span-6 space-y-5 text-[15px] leading-[1.78] text-foreground/72 md:col-span-4 md:col-start-4"
          >
            <p>
              I&apos;m <span className="text-foreground">Asmitha Mallesh</span>, a computer science
              student and creative frontend engineer working at the intersection of product clarity,
              typography, and motion systems.
            </p>
            <p>
              My work leans toward practical elegance: responsive architecture, purposeful
              transitions, accessible interaction, and visual rhythm that helps a product feel
              trustworthy.
            </p>
          </Reveal>

          <Reveal delay={0.3} className="col-span-6 grid gap-3 md:col-span-4 md:col-start-9">
            {signals.map(([value, label]) => (
              <div key={label} className="depth-plane rounded-2xl p-5 md:p-6">
                <div className="font-display text-[clamp(2.6rem,4.5vw,4.4rem)] leading-none text-foreground">
                  {value}
                  <span className="text-burgundy-3">.</span>
                </div>
                <div className="mt-3 label-eyebrow">{label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
