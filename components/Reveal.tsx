"use client";
import { LazyMotion, m, useReducedMotion, MotionConfig } from "framer-motion";

const features = () => import("./motion-features").then((r) => r.default);

/** Furnizor Framer Motion (bundle redus) care respectă prefers-reduced-motion. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Reveal discret la scroll (opacitate + 18px). Fără mișcare dacă utilizatorul a cerut asta. */
export function Reveal({ children, delay = 0, className = "", as = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const reduce = useReducedMotion();
  const C = as === "li" ? m.li : m.div;
  return (
    <C
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </C>
  );
}
