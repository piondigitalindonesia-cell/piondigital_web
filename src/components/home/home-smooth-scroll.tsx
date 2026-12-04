"use client";

import {
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, type LenisRef, useLenis } from "lenis/react";
import { MotionConfig } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

const anchorOffset = -104;

const lenisOptions = {
  lerp: 0.095,
  duration: 1.15,
  smoothWheel: true,
  anchors: { offset: anchorOffset },
  respectReducedMotion: true,
  stopInertiaOnNavigate: true,
};

type HomeSmoothScrollProps = {
  children: ReactNode;
};

type HomeAnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: `#${string}`;
};

function HomeScrollContent({ children }: HomeSmoothScrollProps) {
  const lenis = useLenis();
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lenis) return;

    const updateScrollTrigger = () => ScrollTrigger.update();
    const updateLenis = (time: number) => lenis.raf(time * 1000);
    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(() => {
            lenis.resize();
            ScrollTrigger.refresh();
          });
    const content = contentRef.current;

    if (content) resizeObserver?.observe(content);

    const resizeFrame = requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      cancelAnimationFrame(resizeFrame);
      resizeObserver?.disconnect();
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(updateLenis);
      gsap.ticker.lagSmoothing(500, 33);
    };
  }, [lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <div ref={contentRef} className="home-page relative">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-28 bg-gradient-to-b from-black/28 via-black/10 to-transparent backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,black_30%,transparent)]"
        />
        {children}
      </div>
    </MotionConfig>
  );
}

export function HomeAnchor({ href, onClick, ...props }: HomeAnchorProps) {
  const lenis = useLenis();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      !lenis
    ) {
      return;
    }

    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", href);
    lenis.scrollTo(target, { offset: anchorOffset, duration: 1.15 });
  };

  return <a {...props} href={href} onClick={handleClick} />;
}

export function HomeSmoothScroll({ children }: HomeSmoothScrollProps) {
  const lenisRef = useRef<LenisRef>(null);

  return (
    <ReactLenis ref={lenisRef} root autoRaf={false} options={lenisOptions}>
      <HomeScrollContent>{children}</HomeScrollContent>
    </ReactLenis>
  );
}
