"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Globe,
  Megaphone,
  Palette,
  Search,
  ShoppingCart,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLenis } from "lenis/react";
import DotGrid from "@/components/react-bits/DotGrid";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import { HomeReveal } from "@/components/home/home-reveal";

const services = [
  {
    number: "01",
    id: "service-website",
    title: "Website & Platform",
    tagline: "Fast, scalable & conversion-ready",
    description:
      "Website bisnis yang cepat, responsif, dan dirancang mengikuti arsitektur informasi yang jelas agar pengunjung langsung paham nilai bisnis Anda.",
    deliverables: ["Next.js & Modern Web", "CMS Integration", "Performance & Core Web Vitals"],
    icon: Globe,
  },
  {
    number: "02",
    id: "service-seo",
    title: "SEO & Content",
    tagline: "Organic visibility that compounds",
    description:
      "Fondasi pencarian teknis dan strategi konten terstruktur agar bisnis lebih mudah ditemukan calon pelanggan di saat mereka mencari solusi.",
    deliverables: ["Technical SEO Audit", "Search Architecture", "Editorial Content Engine"],
    icon: Search,
  },
  {
    number: "03",
    id: "service-ads",
    title: "Google Ads",
    tagline: "Intent-driven acquisition",
    description:
      "Kampanye berbayar yang terukur untuk menjangkau audiens dengan intensi beli tinggi, didukung landing page yang selaras dengan target konversi.",
    deliverables: ["Search & Display Setup", "Conversion Tracking", "Continuous Optimization"],
    icon: Megaphone,
  },
  {
    number: "04",
    id: "service-design",
    title: "Creative Design",
    tagline: "Distinctive brand systems",
    description:
      "Identitas visual, sistem desain, dan aset kreatif yang memperkuat cara bisnis Anda tampil konsisten di website maupun kanal kampanye.",
    deliverables: ["UI/UX Design System", "Visual Identity", "Campaign Creative Assets"],
    icon: Palette,
  },
  {
    number: "05",
    id: "service-ecommerce",
    title: "E-Commerce",
    tagline: "Frictionless digital storefront",
    description:
      "Pengalaman belanja digital yang mudah dijelajahi, cepat saat checkout, dan praktis dikelola oleh tim operasional Anda sehari-hari.",
    deliverables: ["Catalog & Checkout UX", "Payment & Shipping Flow", "Storefront Analytics"],
    icon: ShoppingCart,
  },
  {
    number: "06",
    id: "service-growth",
    title: "Growth Strategy",
    tagline: "Aligned roadmap & priorities",
    description:
      "Prioritas digital, peta jalan eksekusi, dan evaluasi metrik yang selaras langsung dengan target pertumbuhan bisnis jangka menengah dan panjang.",
    deliverables: ["Digital Audit & Roadmap", "Funnel Architecture", "Quarterly Growth Review"],
    icon: BarChart3,
  },
] as const;

function ServiceShowcaseCard({
  service,
  isActive,
}: {
  service: (typeof services)[number];
  isActive: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const Icon = service.icon;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.94", "end 0.08"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.85, 1], [0.2, 1, 1, 0.35]);
  const y = useTransform(scrollYProgress, [0, 0.22, 0.85, 1], [28, 0, 0, -16]);
  const scale = useTransform(scrollYProgress, [0, 0.22, 0.85, 1], [0.97, 1, 1, 0.98]);

  return (
    <motion.article
      ref={cardRef}
      id={service.id}
      data-service-card={service.id}
      style={reducedMotion ? undefined : { opacity, y, scale }}
      className={`group relative overflow-hidden rounded-3xl border p-6 transition-colors duration-300 sm:p-8 lg:p-10 ${
        isActive
          ? "border-[#ed1c2e]/55 bg-[#16181e]"
          : "border-white/12 bg-[#131419]/90 hover:border-white/25"
      }`}
    >
      {/* Loopsii-inspired architectural corner registration dots */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 size-1.5 bg-white/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 size-1.5 bg-white/25"
      />

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <span
            className={`grid size-12 shrink-0 place-items-center rounded-2xl border transition-colors duration-300 ${
              isActive
                ? "border-[#ed1c2e] bg-[#ed1c2e] text-white"
                : "border-white/15 bg-white/[0.03] text-[#ed1c2e] group-hover:border-[#ed1c2e] group-hover:bg-[#ed1c2e] group-hover:text-white"
            }`}
          >
            <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#ed1c2e]">
              {service.number} / {service.tagline}
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-[-0.045em] text-white sm:text-3xl">
              {service.title}
            </h3>
          </div>
        </div>

        <Link
          href="/layanan"
          aria-label={`Pelajari layanan ${service.title}`}
          className="grid size-11 shrink-0 place-items-center rounded-full border border-white/15 text-white/60 transition-all duration-300 hover:border-[#ed1c2e] hover:bg-[#ed1c2e] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e]"
        >
          <ArrowUpRight
            size={18}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      <p className="mt-5 max-w-[580px] text-sm leading-6 text-white/68 sm:text-base sm:leading-7">
        {service.description}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <ul className="flex flex-wrap gap-2">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="rounded-full border border-white/12 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-white/80"
            >
              {item}
            </li>
          ))}
        </ul>

        <Link
          href="/kontak"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-[#ed1c2e]"
        >
          Diskusikan
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}

export function HomeServicesShowcase() {
  const [activeId, setActiveId] = useState<string>(services[0].id);
  const reducedMotion = useReducedMotion();
  const lenis = useLenis();

  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-service-card]"),
    );
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const topId = visible[0]?.target.getAttribute("data-service-card");
        if (topId) setActiveId(topId);
      },
      {
        rootMargin: "-26% 0px -46% 0px",
        threshold: [0.15, 0.4, 0.7],
      },
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const scrollToService = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el, { offset: -120, duration: 0.95 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="home-services-title"
      className="relative isolate bg-[#101114] px-5 py-24 text-white sm:px-8 sm:py-28 lg:px-7 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <DotGrid
          className="h-full w-full"
          dotSize={3}
          gap={24}
          baseColor="#5a5b62"
          activeColor="#ed1c2e"
          proximity={140}
          strength={0.6}
          bounce={0.45}
          tension={0.25}
          returnDuration={0.8}
          shockRadius={260}
          shockStrength={2.8}
          swell={0.5}
          stretch={0.2}
          glow={0.28}
          fade={0.55}
          opacity={0.32}
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Square Kiosk-style Sticky Left Chapter Rail */}
        <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <HomeReveal effect="fade" exitOnScroll={false}>
            <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#ed1c2e]">
              <span aria-hidden="true" className="inline-block size-2 bg-[#ed1c2e]" />
              02 / Capabilities
            </p>
          </HomeReveal>

          <ScrollReveal
            id="home-services-title"
            effect="rise"
            baseOpacity={0.08}
            baseRotation={1.5}
            rotationEnd="top center"
            wordAnimationEnd="top center"
            blurStrength={10}
            baseOffset={16}
            stagger={0.05}
            containerClassName="!mt-6 !mb-0 max-w-[540px]"
            textClassName="!text-[clamp(2.5rem,4.6vw,4.6rem)] !leading-[0.94] !font-semibold !tracking-[-0.065em]"
          >
            One partner. A connected digital presence.
          </ScrollReveal>

          <HomeReveal className="mt-5 max-w-[440px]" delay={0.08} effect="rise" exitOnScroll={false}>
            <p className="text-sm leading-6 text-white/62 sm:text-base sm:leading-7">
              Dari fondasi website hingga SEO, iklan, dan desain kreatif—semua terhubung dalam satu
              sistem kerja yang jelas.
            </p>
          </HomeReveal>

          {/* Interactive Chapter Index */}
          <nav
            aria-label="Daftar layanan PionDigital"
            className="mt-9 hidden border-t border-white/12 pt-5 lg:block"
          >
            <ul className="space-y-1">
              {services.map((service) => {
                const isActive = activeId === service.id;
                return (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => scrollToService(service.id)}
                      className={`group relative flex w-full items-center justify-between rounded-xl px-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e] ${
                        isActive ? "text-white" : "text-white/45 hover:text-white/85"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="services-chapter-active-bg"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 320, damping: 30 }
                          }
                          className="absolute inset-0 -z-10 rounded-xl border border-white/12 bg-white/[0.06]"
                        />
                      )}
                      <span className="flex items-center gap-3.5">
                        <span
                          className={`font-mono text-[11px] font-bold tabular-nums ${
                            isActive ? "text-[#ed1c2e]" : "text-white/35"
                          }`}
                        >
                          {service.number}
                        </span>
                        <span className="text-base font-semibold tracking-[-0.03em]">
                          {service.title}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`size-2 rounded-full transition-all ${
                          isActive
                            ? "scale-100 bg-[#ed1c2e]"
                            : "scale-75 bg-white/15 group-hover:bg-white/40"
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-8">
            <Link
              href="/layanan"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:border-[#ed1c2e] hover:bg-[#ed1c2e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed1c2e]"
            >
              Lihat semua layanan
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Scrolling Right Editorial Cards */}
        <div className="space-y-5 lg:col-span-7 lg:space-y-6">
          {services.map((service) => (
            <ServiceShowcaseCard
              key={service.id}
              service={service}
              isActive={activeId === service.id}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
