"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

type HomeWhyCopyTransitionProps = {
  copy: ReactNode;
  children: ReactNode;
};

export function HomeWhyCopyTransition({ copy, children }: HomeWhyCopyTransitionProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start 100%", "start 18%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.15]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const filter = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(14px)"]);

  return (
    <>
      <motion.div
        className="home-why-copy-sticky"
        style={
          reducedMotion
            ? { position: "relative", top: "auto", zIndex: 0 }
            : {
                position: "sticky",
                top: "18svh",
                zIndex: 0,
                opacity,
                scale,
                filter,
                transformOrigin: "center top",
              }
        }
      >
        {copy}
      </motion.div>
      <div ref={stackRef} className="home-reasons-stack-frame mt-10 sm:mt-14">
        {children}
      </div>
    </>
  );
}
