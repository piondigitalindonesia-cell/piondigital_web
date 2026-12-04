"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type HomeRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  effect?: "fade" | "rise" | "scale" | "slide-left" | "slide-right" | "blur";
  /**
   * When true, element smoothly animates in as it enters the viewport
   * and gently fades/shifts out as it leaves the top of the viewport.
   */
  exitOnScroll?: boolean;
};

export function HomeReveal({
  children,
  className,
  delay = 0,
  effect = "rise",
  exitOnScroll = true,
}: HomeRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const staggerOffset = Math.min(Math.max(delay, 0), 0.25) * 0.45;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: exitOnScroll
      ? [`start ${0.95 - staggerOffset}`, `end ${0.06}`]
      : [`start ${0.94 - staggerOffset}`, `start ${0.46 - staggerOffset}`],
  });

  const opacity = useTransform(
    scrollYProgress,
    exitOnScroll ? [0, 0.22, 0.84, 1] : [0, 1],
    exitOnScroll ? [0, 1, 1, 0.25] : [0, 1],
  );

  const yDistance = effect === "blur" ? 18 : 30;
  const y = useTransform(
    scrollYProgress,
    exitOnScroll ? [0, 0.24, 0.84, 1] : [0, 1],
    exitOnScroll ? [yDistance, 0, 0, -18] : [yDistance, 0],
  );

  const xStart = effect === "slide-right" ? 36 : -36;
  const x = useTransform(
    scrollYProgress,
    exitOnScroll ? [0, 0.24, 0.84, 1] : [0, 1],
    exitOnScroll ? [xStart, 0, 0, 0] : [xStart, 0],
  );

  const scaleStart = effect === "scale" ? 0.93 : 0.975;
  const scale = useTransform(
    scrollYProgress,
    exitOnScroll ? [0, 0.24, 0.84, 1] : [0, 1],
    exitOnScroll ? [scaleStart, 1, 1, 0.985] : [scaleStart, 1],
  );

  const style = reducedMotion
    ? undefined
    : {
        opacity,
        y: effect === "rise" || effect === "blur" ? y : 0,
        x: effect === "slide-left" || effect === "slide-right" ? x : 0,
        scale: effect === "scale" || effect === "rise" ? scale : 1,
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
