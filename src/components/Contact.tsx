import { Reveal } from "./Reveal";
import { MagneticButton } from "./motion/MagneticButton";

const links = [
  {
    label: "Email",
    href: "mailto:asmitha.devstudio@gmail.com",
    handle: "asmitha.devstudio@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/asmitha-m-0a7424380/",
    handle: "in/asmitha-m",
  },
  {
    label: "GitHub",
    href: "https://github.com/Asmitha-M-2006",
    handle: "@Asmitha-M-2006",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Ashh_2006/",
    handle: "u/Ashh_2006",
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-shell overflow-hidden">
      <div className="absolute left-1/2 top-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-burgundy-2/18 blur-[170px]" />

      <div className="site-container relative">
        <div className="editorial-grid mb-14 md:mb-16">
          <Reveal className="col-span-6 md:col-span-2">
            <span className="label-eyebrow">(05) — Contact</span>
          </Reveal>
          <Reveal delay={0.1} className="col-span-6 md:col-span-9 md:col-start-4">
            <h2 className="font-display text-balance text-[clamp(3rem,8vw,8.3rem)] leading-[0.96] text-foreground">
              Let&apos;s build something that feels considered.
            </h2>
          </Reveal>
        </div>

        <div className="editorial-grid mb-18 md:mb-24">
          <Reveal delay={0.2} className="col-span-6 md:col-span-5 md:col-start-4">
            <p className="text-pretty text-[16px] leading-[1.72] text-foreground/74 md:text-[17px]">
              Open to internships, frontend roles, and collaborations where product clarity, motion,
              and visual craft matter.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="col-span-6 md:col-span-3 md:col-start-10 md:text-right">
            <MagneticButton href="mailto:asmitha.devstudio@gmail.com">
              Start a conversation
            </MagneticButton>
          </Reveal>
        </div>

        <div className="editorial-grid">
          <div className="col-span-6 divide-y divide-foreground/8 border-y border-foreground/8 md:col-span-9 md:col-start-4">
            {links.map((link, index) => (
              <Reveal key={link.label} delay={0.04 * index}>
                <a
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  data-cursor="view"
                  data-cursor-label="Open"
                  className="group flex items-center justify-between gap-5 py-5 transition-colors md:py-6"
                >
                  <span className="flex items-baseline gap-4 md:gap-5">
                    <span className="font-mono text-[11px] text-foreground/38">0{index + 1}</span>
                    <span className="font-display text-[2rem] text-foreground transition-all duration-500 group-hover:text-burgundy-3 md:text-5xl">
                      {link.label}
                    </span>
                  </span>
                  <span className="flex items-center gap-6 text-[13px] text-foreground/55">
                    <span className="hidden font-mono md:inline">{link.handle}</span>
                    <span className="text-foreground/70 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-burgundy-3">
                      ↗
                    </span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
