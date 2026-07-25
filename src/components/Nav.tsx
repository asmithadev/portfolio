import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";

const items = [
  { label: "About", href: "#about", n: "01" },
  { label: "Work", href: "#work", n: "02" },
  { label: "Stack", href: "#skills", n: "03" },
  { label: "Contact", href: "#contact", n: "04" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const width = useTransform(scrollY, [0, 260], ["min(1200px, 94vw)", "min(720px, 92vw)"]);
  const top = useTransform(scrollY, [0, 260], ["24px", "12px"]);
  const blur = useTransform(scrollY, [0, 260], ["blur(18px)", "blur(30px)"]);
  const background = useTransform(scrollY, [0, 260], ["rgb(13 5 7 / 0.42)", "rgb(13 5 7 / 0.76)"]);

  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const ids = items.map((i) => i.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.header style={{ width, top }} className="fixed left-1/2 z-50 -translate-x-1/2">
      <motion.nav
        style={{ backdropFilter: blur, WebkitBackdropFilter: blur, background }}
        className="flex items-center justify-between rounded-full border border-foreground/10 px-3 py-2 shadow-[0_20px_70px_-45px_rgba(0,0,0,0.9)] md:px-4"
      >
        <a
          href="#hero"
          data-cursor="link"
          className="flex items-baseline gap-2 rounded-full px-3 py-2 font-display text-[21px] tracking-tight text-foreground"
        >
          <span>AM</span>
          <span className="font-sans text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            Ashh
          </span>
        </a>
        <ul className="hidden items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground md:flex">
          {items.map((item) => {
            const isActive = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  data-cursor="link"
                  className="relative rounded-full px-3.5 py-2 transition-colors hover:text-foreground"
                >
                  <span className="mr-1.5 font-mono text-[9px] opacity-45">{item.n}</span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full border border-foreground/10 bg-foreground/[0.055]"
                      transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href="#contact"
          data-cursor="link"
          className="group flex items-center gap-2 rounded-full bg-foreground px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-background transition-colors hover:bg-burgundy-3 hover:text-foreground md:px-5 md:text-[11px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-burgundy-3 transition-colors group-hover:bg-foreground" />
          Available
        </a>
      </motion.nav>
    </motion.header>
  );
}
