"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HomeHero, type HomeHeroGalleryItem } from "@/components/home/home-hero";
import { HomeScrollStory } from "@/components/home/home-scroll-story";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type HomeOpeningTransitionProps = {
  galleryItems: HomeHeroGalleryItem[];
};

export function HomeOpeningTransition({ galleryItems }: HomeOpeningTransitionProps) {
  const openingRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const hero = heroRef.current?.querySelector<HTMLElement>(".home-hero");
      const story = openingRef.current?.querySelector<HTMLElement>("#about");
      const background = hero?.querySelector<HTMLElement>(".home-hero__background");
      const content = hero?.querySelector<HTMLElement>(".home-hero__layout");
      const footer = hero?.querySelector<HTMLElement>(".home-hero__footer");
      const storyStage = story?.querySelector<HTMLElement>(".pion-home-story__stage");
      if (!background || !content || !footer || !story || !storyStage) return;

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: story,
            start: "top bottom",
            end: "top top",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .fromTo(background, { scale: 1 }, { scale: 1.16, ease: "none" }, 0)
          .fromTo(
            [content, footer],
            { y: 0, opacity: 1 },
            { y: 72, opacity: 0, ease: "none" },
            0,
          )
          .fromTo(
            storyStage,
            { y: 32, opacity: 0 },
            { y: 0, opacity: 1, ease: "none" },
            0,
          );
      });

      const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        cancelAnimationFrame(refreshFrame);
        media.revert();
      };
    },
    { scope: openingRef },
  );

  return (
    <div ref={openingRef} className="pion-home-opening">
      <div ref={heroRef} className="pion-home-opening__hero">
        <HomeHero galleryItems={galleryItems} />
      </div>
      <HomeScrollStory />
    </div>
  );
}
