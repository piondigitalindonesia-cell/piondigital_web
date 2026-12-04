"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Magnet from "@/components/react-bits/Magnet";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import { HomeReveal } from "@/components/home/home-reveal";

export type ShowcaseProjectItem = {
  index: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  services: string[];
  href: string;
  image: string;
  alt: string;
  objectPosition?: string;
};

function StickyProjectCard({
  item,
  index,
  total,
}: {
  item: ShowcaseProjectItem;
  index: number;
  total: number;
}) {
  const slotRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: slotRef,
    offset: ["start start", "end start"],
  });

  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.935]);
  const opacity = useTransform(scrollYProgress, [0, 0.85, 1], [1, 1, isLast ? 1 : 0.72]);
  const y = useTransform(scrollYProgress, [0, 1], [0, isLast ? 0 : -18]);

  const stickyTopOffset = 92 + index * 20;

  return (
    <div
      ref={slotRef}
      className={index < total - 1 ? "pb-8 sm:pb-12 lg:pb-16" : ""}
    >
      <motion.article
        style={
          reducedMotion
            ? undefined
            : {
                scale,
                opacity,
                y,
                top: `${stickyTopOffset}px`,
              }
        }
        className="relative overflow-hidden rounded-[26px] border border-black/12 bg-white shadow-[0_24px_60px_rgba(16,17,20,0.08)] md:sticky"
      >
        <div className="grid min-h-[460px] grid-cols-1 lg:min-h-[540px] lg:grid-cols-12">
          {/* Left Visual Showcase Frame (Huge Inc + Loopsii split) */}
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Explore ${item.name} website, opens in a new tab`}
            className="group relative block min-h-[280px] overflow-hidden bg-[#d7d6d3] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#ed1c2e] lg:col-span-7 lg:min-h-full"
          >
            <Image
              src={item.image}
              alt={item.alt}
              fill
              sizes="(max-width: 1023px) 94vw, 56vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              style={{ objectPosition: item.objectPosition ?? "center top" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-2xl border border-white/30"
            />

            <div className="absolute left-7 top-7 flex items-center gap-3">
              <span className="rounded-full bg-[#101114]/80 px-3 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-white backdrop-blur-md">
                {item.index} / {String(total).padStart(2, "0")}
              </span>
              <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#101114]">
                {item.category}
              </span>
            </div>

            <span
              aria-hidden="true"
              className="absolute bottom-6 left-7 right-7 text-[clamp(1.75rem,3.4vw,3.2rem)] font-semibold leading-[0.95] tracking-[-0.055em] text-white"
            >
              {item.summary}
            </span>
          </a>

          {/* Right Editorial Specification Panel */}
          <div className="relative flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-11">
            {/* Architectural registration dots */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 size-1.5 bg-black/20"
            />

            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#ed1c2e]">
                Selected Case {item.index}
              </p>
              <h3 className="mt-4 text-3xl font-semibold leading-[1.02] tracking-[-0.05em] text-[#101114] sm:text-4xl">
                {item.name}
              </h3>
              <p className="mt-4 text-sm leading-6 text-[#58595f] sm:text-base sm:leading-7">
                {item.description}
              </p>

              <div className="mt-7 border-t border-black/10 pt-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-black/45">
                  Scope of work
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full border border-black/12 bg-[#f5f4f0] px-3 py-1.5 text-xs font-semibold text-[#1d1e22]"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-black/10 pt-6">
              <Magnet padding={44} magnetStrength={3.5} maxOffset={8}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Kunjungi website ${item.name}, membuka tab baru`}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#101114] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#ed1c2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e]"
                >
                  Explore live site
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Magnet>

              <span className="font-mono text-xs font-semibold text-black/35">
                {item.index}
              </span>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function HomeProjectsDeck({ items }: { items: ShowcaseProjectItem[] }) {
  return (
    <section
      id="projects"
      aria-labelledby="home-projects-title"
      className="relative bg-[#f4f2ee] px-5 py-24 text-[#101114] sm:px-8 sm:py-28 lg:px-7 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1380px]">
        {/* Editorial Header Band */}
        <div className="grid gap-8 border-b border-black/12 pb-12 md:grid-cols-12 md:items-end lg:pb-16">
          <div className="md:col-span-8">
            <HomeReveal effect="slide-left" exitOnScroll={false}>
              <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#ed1c2e]">
                <span aria-hidden="true" className="inline-block size-2 bg-[#ed1c2e]" />
                03 / Featured Projects
              </p>
            </HomeReveal>
            <ScrollReveal
              id="home-projects-title"
              effect="rise"
              baseOpacity={0.08}
              baseRotation={1.5}
              rotationEnd="top center"
              wordAnimationEnd="top center"
              blurStrength={10}
              baseOffset={16}
              stagger={0.05}
              containerClassName="!mt-6 !mb-0 max-w-[780px]"
              textClassName="!text-[clamp(2.8rem,5.8vw,5.6rem)] !leading-[0.93] !font-semibold !tracking-[-0.07em]"
            >
              Real work. Built around real businesses.
            </ScrollReveal>
          </div>

          <HomeReveal
            className="flex flex-col justify-between gap-6 md:col-span-4 md:items-end md:text-right"
            delay={0.1}
            effect="rise"
            exitOnScroll={false}
          >
            <p className="max-w-[340px] text-sm leading-6 text-[#5d5e64] sm:text-base sm:leading-7">
              Pilihan karya digital dari company profile kami—lintas teknologi, pelatihan
              profesional, hingga industri maritim.
            </p>
            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-4 border-b border-black/35 pb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#101114] transition-colors hover:border-[#ed1c2e] hover:text-[#ed1c2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
            >
              View all projects
              <ArrowRight
                size={14}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </HomeReveal>
        </div>

        {/* Sticky Stacking Case-Study Deck */}
        <div className="mt-12 lg:mt-16">
          {items.map((item, index) => (
            <StickyProjectCard
              key={item.name}
              item={item}
              index={index}
              total={items.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
