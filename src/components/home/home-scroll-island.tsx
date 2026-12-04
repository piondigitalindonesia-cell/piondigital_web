"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";

const chapters = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Work" },
  { id: "why-pion-digital", label: "Why Us" },
  { id: "approach", label: "Process" },
  { id: "insights", label: "Insights" },
] as const;

export function HomeScrollIsland() {
  const [activeId, setActiveId] = useState<string>("about");
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });

  useEffect(() => {
    const updateVisibility = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nearTop = scrollY < window.innerHeight * 0.55;
      const nearBottom = docHeight > 0 && scrollY > docHeight - window.innerHeight * 0.45;
      setVisible(!nearTop && !nearBottom);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (intersecting[0]?.target.id) {
          setActiveId(intersecting[0].target.id);
        }
      },
      {
        rootMargin: "-32% 0px -48% 0px",
        threshold: [0.05, 0.2, 0.45],
      },
    );

    chapters.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
      observer.disconnect();
    };
  }, []);

  const jumpTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: -96, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          aria-label="Homepage chapter navigation"
          initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.94 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 280, damping: 28 }
          }
          className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 overflow-hidden rounded-full border border-white/15 bg-[#101114]/88 p-1.5 shadow-[0_18px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl md:flex"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full bg-white/10"
          >
            <motion.span
              className="block h-full origin-left bg-[#ed1c2e]"
              style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
            />
          </span>

          {chapters.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpTo(chapter.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e] ${
                  isActive ? "text-white" : "text-white/55 hover:text-white/90"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="home-island-active-pill"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                    className="absolute inset-0 -z-10 rounded-full bg-[#ed1c2e]"
                  />
                )}
                {chapter.label}
              </button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
