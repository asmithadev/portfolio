import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

type CursorState = "default" | "link" | "view" | "drag";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [label, setLabel] = useState<string | null>(null);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 340, damping: 32, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 340, damping: 32, mass: 0.5 });
  const dotX = useSpring(x, { stiffness: 900, damping: 46, mass: 0.28 });
  const dotY = useSpring(y, { stiffness: 900, damping: 46, mass: 0.28 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduceMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("cursor-none-desktop");

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (target) {
        setState((target.dataset.cursor as CursorState) || "link");
        setLabel(target.dataset.cursorLabel ?? null);
      } else {
        setState("default");
        setLabel(null);
      }
    };

    const down = () => setState((prev) => (prev === "drag" ? "drag" : prev));

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.documentElement.classList.remove("cursor-none-desktop");
    };
  }, [x, y]);

  if (!enabled) return null;

  const sizes: Record<CursorState, number> = {
    default: 14,
    link: 64,
    view: 84,
    drag: 56,
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-[999] hidden md:block">
      <motion.div
        style={{ x: dotX, y: dotY }}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground"
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: sizes[state],
          height: sizes[state],
          opacity: 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="fixed left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/35 bg-foreground/[0.04] backdrop-blur-[2px] mix-blend-difference"
      >
        {label && (
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-foreground">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
