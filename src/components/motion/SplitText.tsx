import { motion } from "motion/react";

type SplitTextProps = {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "p" | "span";
};

export function SplitText({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.045,
  as = "span",
}: SplitTextProps) {
  const words = text.split(" ");
  const MotionTag = motion[as] as typeof motion.span;

  return (
    <MotionTag
      className={className}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: { transition: { delayChildren: delay, staggerChildren: stagger } },
      }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="split-word">
          <motion.span
            className={wordClassName}
            variants={{
              hidden: { y: "115%", opacity: 0, filter: "blur(10px)" },
              show: {
                y: "0%",
                opacity: 1,
                filter: "blur(0px)",
                transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {word}
          </motion.span>
          {index < words.length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </MotionTag>
  );
}
