import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";

export function Preloader() {
  const [done, setDone] = useState(false);
  const [skip, setSkip] = useState(false);
  const progress = useMotionValue(0);
  const smoothed = useSpring(progress, { stiffness: 90, damping: 24, mass: 0.6 });
  const display = useTransform(smoothed, (v) => Math.round(v));
  const barScale = useTransform(smoothed, (v) => v / 100);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = sessionStorage.getItem("ashh-intro-seen");
    if (reduceMotion || seen) {
      setSkip(true);
      setDone(true);
      return;
    }

    document.documentElement.classList.add("intro-locked");
    const start = performance.now();
    const duration = 2050;
    let raf = 0;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - pct, 3);
      progress.set(eased * 100);
      if (pct < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem("ashh-intro-seen", "1");
        finishTimer = setTimeout(() => {
          document.documentElement.classList.remove("intro-locked");
          setDone(true);
        }, 420);
      }
    };
    raf = requestAnimationFrame(tick);

    const unsub = display.on("change", (v) => setCount(v));

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(finishTimer);
      unsub();
      // Never leave the page scroll-locked if we unmount mid-intro.
      document.documentElement.classList.remove("intro-locked");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (skip) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 },
          }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden bg-background"
        >
          <motion.div
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
            style={{ originY: 0 }}
            className="absolute inset-0 bg-background"
          />
          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="label-eyebrow flex items-center gap-3"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-burgundy-3 shadow-[0_0_18px_currentColor]" />
              Ashh · Portfolio
            </motion.div>

            <div className="font-display text-[clamp(3.5rem,10vw,7rem)] leading-none text-foreground tabular-nums">
              {String(count).padStart(2, "0")}
            </div>

            <div className="h-px w-[min(60vw,320px)] overflow-hidden bg-foreground/10">
              <motion.div
                style={{ scaleX: barScale }}
                className="h-full w-full origin-left bg-foreground"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
