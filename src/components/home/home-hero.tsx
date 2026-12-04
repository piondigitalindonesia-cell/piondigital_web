"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import FoldText from "@/components/react-bits/FoldText";
import CircularGallery from "@/components/CircularGallery";
import RippleGrid from "@/components/RippleGrid";
import "./home-hero.css";

const slides = [
  {
    label: "Creative & Digital Agency",
    galleryIndex: 0,
    heading: ["We turn digital", "possibilities into", "business"],
    emphasis: "opportunities.",
    description:
      "Kami membantu bisnis berkembang melalui strategi digital, teknologi website, dan kreativitas yang memberikan nilai nyata.",
  },
  {
    label: "Web Development",
    galleryIndex: 2,
    heading: ["Built for speed,", "made to"],
    emphasis: "grow.",
    description:
      "Kami membangun website bisnis yang cepat, responsif, dan mudah dikelola untuk mendukung pertumbuhan Anda.",
  },
  {
    label: "SEO",
    galleryIndex: 4,
    heading: ["Get found by"],
    emphasis: "the right people.",
    description:
      "Tingkatkan visibilitas organik dengan strategi SEO dan konten yang membantu pelanggan menemukan bisnis Anda.",
  },
  {
    label: "Google Ads",
    galleryIndex: 3,
    heading: ["Turn clicks into"],
    emphasis: "customers.",
    description:
      "Jangkau calon pelanggan yang tepat melalui kampanye iklan yang terukur dan berorientasi pada hasil.",
  },
  {
    label: "Creative Design",
    galleryIndex: 1,
    heading: ["Build a brand"],
    emphasis: "people remember.",
    description:
      "Ciptakan identitas visual dan aset kreatif yang konsisten, khas, dan mudah diingat.",
  },
];

export type HomeHeroGalleryItem = {
  image: string;
  text: string;
  description: string;
  alt: string;
};

type HomeHeroProps = {
  galleryItems: HomeHeroGalleryItem[];
};

export function HomeHero({ galleryItems }: HomeHeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const reducedMotion = useReducedMotion();
  const slide = slides[activeSlide];
  const activeGalleryIndex = galleryItems.length
    ? slide.galleryIndex % galleryItems.length
    : 0;

  const changeSlide = (direction: -1 | 1) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  const changeSlideFromGallery = (galleryIndex: number) => {
    const nextSlide = slides.findIndex(({ galleryIndex: index }) => index === galleryIndex);
    if (nextSlide !== -1) setActiveSlide(nextSlide);
  };

  return (
    <section
      className="home-hero relative isolate flex flex-col overflow-hidden bg-[#050506] text-white"
      aria-label="PionDigital — creative and digital agency"
      aria-roledescription="carousel"
    >
      <div className="home-hero__background absolute inset-0 z-[-2]" aria-hidden="true">
        <RippleGrid
          color="#ff3b4d"
          variant="lines"
          cellSize={42}
          lineWidth={2.2}
          glow={0.35}
          rippleStrength={1.45}
          rippleSpeed={1}
          rippleSize={1.15}
          rippleInterval={2.4}
          autoRipple="center"
          tilt={8}
          rotation={0}
          fade={0.12}
          opacity={1}
          mouseInteraction={!reducedMotion}
          clickRipple={!reducedMotion}
          intro
          dpr={1.5}
          className="h-full w-full"
        />
      </div>
      <div className="home-hero__shade absolute inset-0 z-[-1]" aria-hidden="true" />

      <div className="home-hero__layout relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center px-5 pt-12 pb-6 sm:px-8 lg:grid-cols-[0.84fr_1.16fr] lg:gap-4 lg:px-[2.6%] lg:pt-8 lg:pb-2">
        <div className="home-hero__copy relative z-10">
          <motion.p
            key={slide.label}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.13em] text-white/90 sm:mb-6 sm:text-xs"
          >
            <span className="home-hero__eyebrow-mark" aria-hidden="true" />
            {slide.label}
          </motion.p>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSlide}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.26 }}
            >
              <h1
                className="max-w-[660px] font-sans text-[clamp(2.55rem,5.25vw,4.7rem)] leading-[0.91] font-extrabold tracking-[-0.065em] text-white"
                aria-label={`${slide.heading.join(" ")} ${slide.emphasis}`}
              >
                {slide.heading.map((line) => (
                  <span className="block" key={line}>
                    <FoldText
                      text={line}
                      splitBy="word"
                      foldStyle="paper"
                      hinge="top"
                      foldAngle={54}
                      duration={0.6}
                      stagger={0.045}
                      fontSize="inherit"
                      fontWeight={800}
                      color="#f7f7f8"
                      className="font-sans leading-[0.91] tracking-[-0.065em]"
                    />
                  </span>
                ))}
                <span className="block">
                  <FoldText
                    text={slide.emphasis}
                    splitBy="word"
                    foldStyle="paper"
                    hinge="top"
                    foldAngle={54}
                    duration={0.6}
                    stagger={0.045}
                    fontSize="inherit"
                    fontWeight={800}
                    color="#ed1c2e"
                    className="font-sans leading-[0.91] tracking-[-0.065em]"
                  />
                </span>
              </h1>
              <p className="mt-5 max-w-[490px] text-[13px] leading-[1.55] text-white/72 sm:mt-6 sm:text-[14px] sm:leading-[1.6]">
                {slide.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="home-hero__stage relative mx-auto mt-8 w-full max-w-[830px] lg:mt-0 lg:ml-auto">
          <div className="home-hero__gallery-panel">
            <CircularGallery
              items={galleryItems}
              activeIndex={activeGalleryIndex}
              bend={2.2}
              textColor="#f7f7f8"
              borderRadius={0.06}
              font="700 30px Arial"
              fontUrl={undefined}
              scrollSpeed={1.4}
              scrollEase={0.06}
              itemSize={0.82}
              itemAspect={0.82}
              gap={0.18}
              wave={reducedMotion ? 0 : 0.15}
              fadeEdges={0.2}
              shadow={0.3}
              grayscale
              showTitles
              snap
              autoScroll={0}
              openOnClick
              intro={!reducedMotion}
              onItemClick={undefined}
              onActiveChange={changeSlideFromGallery}
              dpr={1.25}
              style={undefined}
              className="home-hero__gallery"
              aria-label="Explore our service gallery"
            />
          </div>
        </div>
      </div>

      <div className="home-hero__footer relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 pb-7 sm:px-8 lg:px-[3.2%] lg:pb-8">
        {/* Square Kiosk-inspired Hero Utility Dock */}
        <div className="flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-black/55 px-4 py-2 backdrop-blur-md">
          <span className="hidden text-xs font-medium text-white/75 sm:inline">
            Digital strategy, web &amp; growth partner
          </span>
          <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/20 sm:inline-block" />
          <Link
            href="/kontak"
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#ed1c2e] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#101114] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e]"
          >
            Mulai proyek
            <ArrowUpRight
              size={13}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="flex items-center gap-5 lg:gap-6">
          <span className="min-w-[48px] text-right text-[11px] font-semibold tabular-nums text-white">
            <span aria-live="polite">{String(activeSlide + 1).padStart(2, "0")}</span>
            <span className="mx-1 text-white/45">/</span>
            <span className="text-white/65">{String(slides.length).padStart(2, "0")}</span>
          </span>
          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { x: -2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              onClick={() => changeSlide(-1)}
              className="grid size-9 place-items-center rounded-full border border-white/40 text-white/70 transition-colors hover:border-white hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e]"
              aria-label="Previous hero slide"
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </motion.button>
            <motion.button
              type="button"
              whileHover={reducedMotion ? undefined : { x: 2 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              onClick={() => changeSlide(1)}
              className="grid size-9 place-items-center rounded-full bg-[#ed1c2e] text-white transition-colors hover:bg-[#c91022] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e]"
              aria-label="Next hero slide"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </motion.button>
          </div>
          <span className="sr-only">Use the previous and next slide buttons to browse featured services.</span>
        </div>
      </div>
    </section>
  );
}
