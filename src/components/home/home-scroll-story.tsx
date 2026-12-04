"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HomeAnchor } from "@/components/home/home-smooth-scroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HomeScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const beatsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const image = imageRef.current;
      const shade = shadeRef.current;
      const progress = progressRef.current;
      const beats = beatsRef.current
        ? Array.from(beatsRef.current.querySelectorAll<HTMLElement>("[data-story-beat]"))
        : [];

      if (!section || !image || !shade || !progress || beats.length !== 3) return;

      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        section.dataset.scrollStoryEnhanced = "";
        gsap.set([beats[1], beats[2]], { opacity: 0, filter: "blur(10px)", y: 24 });
        gsap.set(progress, { scaleY: 0 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(image, { scale: 1.18, filter: "blur(4px)", ease: "none" }, 0)
          .to(shade, { opacity: 0.86, ease: "none" }, 0)
          .to(progress, { scaleY: 1, ease: "none" }, 0)
          .to(
            beats[0],
            { opacity: 0, filter: "blur(10px)", y: -24, ease: "none", duration: 0.2 },
            0.23,
          )
          .fromTo(
            beats[1],
            { opacity: 0, filter: "blur(10px)", y: 24 },
            { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: 0.18 },
            0.27,
          )
          .to(
            beats[1],
            { opacity: 0, filter: "blur(10px)", y: -24, ease: "none", duration: 0.2 },
            0.57,
          )
          .fromTo(
            beats[2],
            { opacity: 0, filter: "blur(10px)", y: 24 },
            { opacity: 1, filter: "blur(0px)", y: 0, ease: "none", duration: 0.2 },
            0.62,
          );

        return () => {
          delete section.dataset.scrollStoryEnhanced;
        };
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="home-about-title"
      className="pion-home-story"
    >
      <div className="pion-home-story__stage">
        <div ref={imageRef} className="pion-home-story__image" aria-hidden="true" />
        <div ref={shadeRef} className="pion-home-story__shade" aria-hidden="true" />

        <div className="pion-home-story__content">
          <p className="pion-home-story__eyebrow">01 / About PION DIGITAL</p>
          <div ref={beatsRef} className="pion-home-story__beats">
            <h2 id="home-about-title" className="pion-home-story__beat" data-story-beat>
              Digital harus membuat bisnis bergerak.
            </h2>
            <p className="pion-home-story__beat" data-story-beat>
              Bukan sekadar hadir online—tetapi lebih mudah ditemukan, dipahami, dan dipilih.
            </p>
            <p className="pion-home-story__beat" data-story-beat>
              Kami menyatukan strategi, website, dan kreativitas dalam satu arah yang jelas.
            </p>
          </div>

          <div className="pion-home-story__footer">
            <HomeAnchor
              href="#services"
              className="pion-home-story__services-link"
            >
              Kenali layanan kami <span aria-hidden="true">↗</span>
            </HomeAnchor>
            <div className="pion-home-story__scroll-cue" aria-hidden="true">
              <span className="pion-home-story__progress-track">
                <span ref={progressRef} className="pion-home-story__progress-fill" />
              </span>
              <span>Scroll untuk melanjutkan</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
