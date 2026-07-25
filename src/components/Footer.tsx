import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/asmitha-m-0a7424380/" },
  { label: "GitHub", href: "https://github.com/Asmitha-M-2006" },
  { label: "LeetCode", href: "https://leetcode.com/u/Ashh_2006/" },
  { label: "Email", href: "mailto:asmitha.devstudio@gmail.com" },
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.72], [0.55, 1]);

  return (
    <footer ref={ref} className="relative overflow-hidden pb-12 pt-24 md:pt-36">
      <div className="absolute inset-0 grain opacity-70" />
      <motion.div
        style={{ y, opacity }}
        className="absolute bottom-[-18%] left-1/2 h-[520px] w-[92vw] -translate-x-1/2 rounded-full bg-burgundy-1/28 blur-[165px]"
      />

      <div className="site-container relative">
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="cinematic-rule origin-left"
        />

        <div className="editorial-grid mt-16 md:mt-24">
          <Reveal className="col-span-6 md:col-span-8">
            <p className="font-display text-balance text-[clamp(2.85rem,7.8vw,7.9rem)] leading-[0.98] text-foreground">
              Built with motion, systems, and obsession for detail.
            </p>
          </Reveal>
          <Reveal
            delay={0.15}
            className="col-span-6 self-end text-[15px] leading-[1.72] text-foreground/68 md:col-span-3 md:col-start-10"
          >
            <p>A cinematic frontend portfolio for Asmitha Mallesh — creative signature Ashh.</p>
            <p className="mt-4 label-eyebrow">Bengaluru / Remote</p>
          </Reveal>
        </div>

        <div className="editorial-grid mt-16 md:mt-24">
          <div className="col-span-3 md:col-span-3 md:col-start-7">
            <div className="label-eyebrow mb-4">Index</div>
            <ul className="space-y-2 text-[14px] text-foreground/72">
              {[
                { label: "About", href: "#about" },
                { label: "Work", href: "#work" },
                { label: "Stack", href: "#skills" },
                { label: "Contact", href: "#contact" },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-burgundy-3"
                  >
                    <span className="h-px w-0 bg-burgundy-3 transition-all duration-500 group-hover:w-6" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-3 text-right md:col-span-3 md:col-start-10">
            <div className="label-eyebrow mb-4">Elsewhere</div>
            <ul className="space-y-2 text-[14px] text-foreground/72">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-burgundy-3"
                  >
                    {social.label}
                    <span className="opacity-55 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/8 pt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-foreground/42 md:mt-24">
            <span>© {new Date().getFullYear()} Asmitha Mallesh · Ashh</span>
            <span className="flex items-center gap-2 font-sans normal-case tracking-normal text-foreground/60">
              <span className="h-1.5 w-1.5 rounded-full bg-burgundy-3" />
              Available · 2026
            </span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
