import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { MagneticButton } from "./motion/MagneticButton";
import { SplitText } from "./motion/SplitText";
import { WebGLHero } from "./motion/WebGLHero";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mouseX = useSpring(useMotionValue(0), { stiffness: 70, damping: 24, mass: 0.45 });
  const mouseY = useSpring(useMotionValue(0), { stiffness: 70, damping: 24, mass: 0.45 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const atmosphereY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);
  const layerOneX = useTransform(mouseX, [-0.5, 0.5], [-18, 18]);
  const layerTwoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const layerTwoX = useTransform(mouseX, [-0.5, 0.5], [20, -20]);
  const ruleX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const titleX = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const fade = useTransform(scrollYProgress, [0, 0.82], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
      className="relative min-h-[100svh] w-full overflow-hidden grain vignette"
    >
      <WebGLHero />
      <motion.div
        style={{
          y: atmosphereY,
          x: layerOneX,
        }}
        className="absolute left-[8%] top-[18%] h-[48vh] w-[54vw] max-w-[720px] rounded-full bg-burgundy-1/34 blur-[150px]"
      />
      <motion.div
        style={{
          y: layerTwoY,
          x: layerTwoX,
        }}
        className="absolute right-[-18%] top-[4%] h-[62vh] w-[58vw] rounded-full bg-burgundy-2/32 blur-[170px]"
      />
      <motion.div
        style={{ y: titleY, x: ruleX }}
        className="absolute inset-x-[var(--gutter)] top-[32%] h-px bg-gradient-to-r from-transparent via-foreground/14 to-transparent"
      />

      <motion.div
        style={{ opacity: fade }}
        className="site-container relative z-10 flex min-h-[100svh] flex-col justify-between pb-16 pt-32 md:pb-20 md:pt-40"
      >
        <div className="flex items-start justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="label-eyebrow flex items-center gap-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-burgundy-3 shadow-[0_0_18px_currentColor]" />
            Portfolio · 2026
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="hidden max-w-[280px] text-right md:block"
          >
            <div className="label-eyebrow mb-2">aka Ashh</div>
            <p className="text-[13px] leading-relaxed text-foreground/72">
              Motion-led frontend engineering for polished product surfaces.
            </p>
          </motion.div>
        </div>

        <motion.div
          style={{
            y: titleY,
            x: titleX,
          }}
          className="relative py-12 md:py-14"
        >
          <div className="editorial-grid items-end">
            <div className="col-span-6 md:col-span-3 md:col-start-1 md:self-start">
              <div className="label-eyebrow mb-5">Creative Frontend Engineer</div>
              <div className="hidden h-24 w-px bg-gradient-to-b from-foreground/24 to-transparent md:block" />
            </div>

            <h1 className="col-span-6 font-display text-[clamp(4.15rem,11.8vw,12.2rem)] leading-[0.9] tracking-[-0.032em] text-foreground md:col-span-10 md:col-start-2">
              <span className="block">
                <SplitText text="Asmitha" as="span" delay={0.35} stagger={0.075} />
              </span>
              <span className="block md:pl-[18vw]">
                <SplitText text="Mallesh" as="span" delay={0.72} stagger={0.075} />
              </span>
            </h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 1.18, ease: [0.22, 1, 0.36, 1] }}
            className="ml-auto mt-8 max-w-[34rem] text-pretty text-[16px] leading-[1.72] text-foreground/72 md:mr-[8.5%] md:mt-[-0.4rem] md:text-[17px]"
          >
            Digital experiences by <span className="text-foreground">Ashh</span> — built with
            interface systems, cinematic motion, and product-minded frontend craft.
          </motion.p>
        </motion.div>

        <div className="editorial-grid items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 md:col-span-4"
          >
            <div className="cinematic-rule mb-5" />
            <p className="max-w-sm font-display text-[1.55rem] leading-[1.12] text-foreground md:text-[30px]">
              Interface systems, motion details, and high-trust product storytelling.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.48, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 flex flex-wrap items-center gap-3 md:col-span-4 md:col-start-9 md:justify-end"
          >
            <MagneticButton href="#work">View Work</MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Contact
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex label-eyebrow"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ scaleY: [0.24, 1, 0.24], opacity: [0.28, 1, 0.28] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-12 w-px origin-top bg-foreground"
        />
      </motion.div>
    </section>
  );
}
