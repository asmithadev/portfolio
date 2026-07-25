import { motion, useMotionValue, useSpring } from "motion/react";
import type { ReactNode } from "react";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
  "data-cursor"?: string;
  "data-cursor-label"?: string;
};

export function MagneticButton({
  href,
  children,
  variant = "solid",
  external,
  className = "",
  ...rest
}: MagneticButtonProps) {
  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 18, mass: 0.45 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 18, mass: 0.45 });

  const base =
    "magnetic-link group relative inline-flex items-center justify-center gap-3 rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.22em] whitespace-nowrap transition-colors duration-500 will-change-transform";
  const variants = {
    solid:
      "bg-foreground text-background hover:bg-burgundy-3 hover:text-foreground shadow-[0_18px_60px_-35px_rgba(236,227,220,0.65)]",
    ghost:
      "border border-foreground/12 text-foreground/82 hover:border-foreground/28 hover:bg-foreground/[0.035] hover:text-foreground",
  };

  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      style={{ x, y }}
      whileHover={{ scale: 1.018 }}
      whileTap={{ scale: 0.985 }}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - bounds.left - bounds.width / 2) * 0.18);
        y.set((event.clientY - bounds.top - bounds.height / 2) * 0.18);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`${base} ${variants[variant]} ${className}`}
      data-cursor="link"
      {...rest}
    >
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        ↗
      </span>
    </motion.a>
  );
}
