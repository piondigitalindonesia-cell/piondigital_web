"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import ShapeGrid from "@/components/ShapeGrid";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import { HomeReveal } from "@/components/home/home-reveal";

export type WhyPillarItem = {
  number: string;
  category: string;
  title: string;
  description: string;
  detailsTitle: string;
  details: string[];
  actionLabel: string;
  actionHref: string;
};

function PillarCard({
  item,
  index,
}: {
  item: WhyPillarItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.96", "end 0.08"],
  });

  // Subtle column parallax rhythm (center card glides slightly differently)
  const yStart = index === 1 ? 44 : 24;
  const yEnd = index === 1 ? -22 : -10;
  const y = useTransform(scrollYProgress, [0, 0.25, 0.85, 1], [yStart, 0, 0, yEnd]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.86, 1], [0.15, 1, 1, 0.45]);

  return (
    <motion.div
      ref={cardRef}
      style={reducedMotion ? undefined : { y, opacity }}
      className="h-full"
    >
      <article
        aria-labelledby={`home-why-pillar-${item.number}`}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/12 bg-[#14161b]/92 p-7 backdrop-blur-sm transition-colors duration-300 hover:border-[#ed1c2e]/50 sm:p-8"
      >
        {/* Corner registration square */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 size-1.5 bg-white/25 transition-colors group-hover:bg-[#ed1c2e]"
        />

        <div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#ed1c2e]">
              {item.number}
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">
              {item.category}
            </span>
          </div>

          <h3
            id={`home-why-pillar-${item.number}`}
            className="mt-7 text-2xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-[1.7rem]"
          >
            {item.title}
          </h3>
          <p className="mt-4 text-sm leading-6 text-white/65 sm:text-[15px] sm:leading-7">
            {item.description}
          </p>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
            {item.detailsTitle}
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {item.details.slice(0, 4).map((detail) => (
              <li
                key={detail}
                className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs text-white/85"
              >
                {detail}
              </li>
            ))}
          </ul>

          <Link
            href={item.actionHref}
            className="group/link mt-7 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:text-[#ed1c2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
          >
            {item.actionLabel}
            <ArrowRight
              size={15}
              className="transition-transform group-hover/link:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </motion.div>
  );
}

export function HomeWhyBand({ pillars }: { pillars: WhyPillarItem[] }) {
  return (
    <section
      id="why-pion-digital"
      aria-labelledby="home-why-title"
      className="relative isolate overflow-hidden bg-[#0c0d10] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-7 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <ShapeGrid
          className="home-why-shape-grid"
          cellSize={48}
          lineWidth={1}
          speed={0.16}
          lineColor="#262530"
          hoverColor="#f4f3f5"
          fillOpacity={0.1}
          trail={0.42}
          glow={0.18}
          fade={0.45}
          clickCascade={false}
          intro={false}
          opacity={0.72}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1380px]">
        {/* Slate Teams-inspired Standout Statement Header */}
        <div className="mx-auto max-w-[1040px] text-center">
          <HomeReveal effect="fade" exitOnScroll={false}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#ed1c2e]">
              <Sparkles size={13} aria-hidden="true" />
              04 / Why Pion Digital
            </p>
          </HomeReveal>

          <ScrollReveal
            id="home-why-title"
            effect="rise"
            baseOpacity={0.08}
            baseRotation={1.5}
            rotationEnd="top center"
            wordAnimationEnd="top center"
            blurStrength={10}
            baseOffset={18}
            stagger={0.05}
            containerClassName="!mt-7 !mb-0 mx-auto max-w-[980px]"
            textClassName="!text-[clamp(2.8rem,6.4vw,6.2rem)] !leading-[0.94] !font-semibold !tracking-[-0.07em] !text-center"
          >
            Good digital work starts with a real partnership.
          </ScrollReveal>

          <HomeReveal
            className="mx-auto mt-6 max-w-[600px]"
            delay={0.1}
            effect="rise"
            exitOnScroll={false}
          >
            <p className="text-sm leading-6 text-white/65 sm:text-base sm:leading-7">
              Kami memosisikan klien sebagai partner—berkolaborasi erat dari perumusan arah hingga
              eksekusi agar setiap kanal digital bergerak untuk pertumbuhan bisnis Anda.
            </p>
          </HomeReveal>
        </div>

        {/* 3-Up Architectural Bento Showcase */}
        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3 lg:gap-6">
          {pillars.map((pillar, index) => (
            <PillarCard key={pillar.number} item={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
