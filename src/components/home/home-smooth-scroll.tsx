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

gsap.registerPlugin(ScrollTrigger);

const anchorOffset = -120;

const lenisOptions = {
  autoRaf: false,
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
        : new ResizeObserver(() => lenis.resize());
    const content = contentRef.current;

    if (content) resizeObserver?.observe(content);

    const resizeFrame = requestAnimationFrame(() => lenis.resize());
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
    <div ref={contentRef} className="home-page">
      {children}
    </div>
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
    lenis.scrollTo(target, { offset: anchorOffset });
  };

  return <a {...props} href={href} onClick={handleClick} />;
}

export function HomeSmoothScroll({ children }: HomeSmoothScrollProps) {
  const lenisRef = useRef<LenisRef>(null);

  return (
    <ReactLenis ref={lenisRef} root options={lenisOptions}>
      <HomeScrollContent>{children}</HomeScrollContent>
    </ReactLenis>
  );
}
