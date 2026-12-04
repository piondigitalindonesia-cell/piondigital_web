"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type HomeRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  effect?: "fade" | "rise" | "scale" | "slide-left" | "slide-right" | "blur";
};

export function HomeReveal({
  children,
  className,
  delay = 0,
  effect = "rise",
}: HomeRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const staggerOffset = Math.min(Math.max(delay, 0), 0.25) * 0.6;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${0.92 - staggerOffset}`, `start ${0.42 - staggerOffset}`],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [effect === "blur" ? 14 : 26, 0]);
  const x = useTransform(scrollYProgress, [0, 1], [effect === "slide-right" ? 36 : -36, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [effect === "scale" ? 0.92 : 0.985, 1]);
  const filter = useTransform(scrollYProgress, [0, 1], ["blur(8px)", "blur(0px)"]);
  const style = reducedMotion
    ? undefined
    : {
        opacity,
        y: effect === "rise" || effect === "blur" ? y : 0,
        x: effect === "slide-left" || effect === "slide-right" ? x : 0,
        scale: effect === "scale" ? scale : effect === "rise" ? scale : 1,
        filter: effect === "blur" ? filter : undefined,
      };

  return (
    <motion.div
      ref={ref}
      className={className}
      data-home-scroll-reveal=""
      style={style}
    >
      {children}
    </motion.div>
  );
}
