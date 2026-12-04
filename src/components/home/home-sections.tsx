import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import DotField from "@/components/react-bits/DotField";
import Magnet from "@/components/react-bits/Magnet";
import MicroSlats from "@/components/react-bits/MicroSlats";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import { HomeApproachAccordion } from "@/components/home/home-approach-accordion";
import { HomeFaqList } from "@/components/home/home-faq";
import {
  HomeLatestInsights,
  LatestInsightsLoading,
} from "@/components/home/home-latest-insights";
import {
  HomeProjectsDeck,
  type ShowcaseProjectItem,
} from "@/components/home/home-projects-deck";
import { HomeReveal } from "@/components/home/home-reveal";
import { HomeServicesShowcase } from "@/components/home/home-services-showcase";
import { HomeWhyBand, type WhyPillarItem } from "@/components/home/home-why-band";
import mahakaPreview from "../../../profile-assets/asset-43-d223aed820.jpeg";

const showcaseProjects: ShowcaseProjectItem[] = [
  {
    index: "01",
    name: "Mahaka Institute",
    category: "Education & Training",
    summary: "Professional training",
    description:
      "Platform informasi program pelatihan profesional yang terstruktur, cepat diakses, dan dioptimalkan untuk pencarian organik.",
    services: ["Website Development", "SEO Architecture"],
    href: "https://mahakainstitute.com",
    image: mahakaPreview.src,
    alt: "Tampilan website Mahaka Institute dan layanan pelatihannya",
    objectPosition: "center top",
  },
  {
    index: "02",
    name: "Saranova Neola Energy",
    category: "Maritime & Energy",
    summary: "Maritime mining & exploration",
    description:
      "Identitas digital korporasi untuk layanan maritim dan eksplorasi energi dengan presentasi kapabilitas yang ringkas dan kredibel.",
    services: ["Website Development", "Brand Presentation"],
    href: "https://saranovaneola.com",
    image: "/profile-assets/saranova-neola-energy.jpeg",
    alt: "Tampilan website Saranova Neola Energy untuk layanan maritim dan eksplorasi",
    objectPosition: "center top",
  },
  {
    index: "03",
    name: "Indovisual",
    category: "B2B Technology",
    summary: "Digital signage solutions",
    description:
      "Penguatan visibilitas pencarian dan akuisisi prospek B2B melalui integrasi website, SEO berkelanjutan, serta kampanye Google Ads.",
    services: ["Website Development", "SEO", "Google Ads"],
    href: "https://indovisual.co.id",
    image: "/profile-assets/indovisual-seo.jpeg",
    alt: "Hasil pencarian digital signage yang menampilkan situs Indovisual",
    objectPosition: "center top",
  },
];

const whyPillars: WhyPillarItem[] = [
  {
    number: "01",
    category: "Partner in the process",
    title: "Kolaborasi dari awal sampai langkah berikutnya.",
    description:
      "Kami mendengarkan kebutuhan tim Anda dan membangun solusi bersama, bukan sekadar menyerahkan hasil akhir.",
    detailsTitle: "Cara kami bekerja",
    details: [
      "Memahami tantangan bisnis",
      "Menyepakati arah & prioritas",
      "Review & iterasi bersama",
    ],
    actionLabel: "Lihat pendekatan kami",
    actionHref: "#approach",
  },
  {
    number: "02",
    category: "Built around your business",
    title: "Setiap keputusan berangkat dari konteks bisnis Anda.",
    description:
      "Arah dan ruang lingkup pekerjaan disusun dari konteks bisnis, audiens, dan prioritas pertumbuhan yang nyata.",
    detailsTitle: "Yang menjadi dasar",
    details: [
      "Tujuan & tantangan bisnis",
      "Kebutuhan pengguna nyata",
      "Prioritas ruang lingkup",
    ],
    actionLabel: "Diskusikan kebutuhan",
    actionHref: "/kontak",
  },
  {
    number: "03",
    category: "Connected by design",
    title: "Kapabilitas digital bergerak dalam satu arah.",
    description:
      "Website, SEO, iklan, dan kreativitas direncanakan agar saling mendukung dalam satu pengalaman digital yang utuh.",
    detailsTitle: "Kapabilitas terhubung",
    details: [
      "Website & Platform",
      "SEO & Content",
      "Google Ads",
      "Creative Design",
    ],
    actionLabel: "Jelajahi layanan",
    actionHref: "#services",
  },
];

const approach = [
  {
    number: "01",
    title: "Understand",
    description: "Kami mulai dari tujuan, audiens, dan tantangan yang ingin diselesaikan.",
  },
  {
    number: "02",
    title: "Focus",
    description: "Kami menyepakati arah, ruang lingkup, dan prioritas sebelum produksi.",
  },
  {
    number: "03",
    title: "Create",
    description: "Tim merancang dan membangun solusi sesuai arah yang sudah disepakati.",
  },
  {
    number: "04",
    title: "Improve",
    description: "Kami meninjau hasil dan membicarakan langkah berikutnya bersama Anda.",
  },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#ed1c2e]">
      <span aria-hidden="true" className="inline-block size-2 bg-[#ed1c2e]" />
      <span className="tabular-nums">{number}</span>
      <span aria-hidden="true" className="text-current/40">/</span>
      {children}
    </p>
  );
}

export function HomeSections() {
  return (
    <>
      {/* 02 — Services: Square Kiosk Sticky Chapter Walkthrough + Loopsii Grid */}
      <HomeServicesShowcase />

      {/* 03 — Featured Projects: Huge Inc + Loopsii Sticky Stacking Deck */}
      <HomeProjectsDeck items={showcaseProjects} />

      {/* 04 — Why Pion Digital: Slate Teams Dark Standout Band + 3-Up Bento */}
      <HomeWhyBand pillars={whyPillars} />

      {/* 05 — Our Approach: Loopsii Architectural Light Band + Spring Accordion */}
      <section
        id="approach"
        aria-labelledby="home-approach-title"
        className="relative bg-[#fcfbf7] px-5 py-24 text-[#101114] sm:px-8 sm:py-28 lg:px-7 lg:py-36"
      >
        <div className="mx-auto w-full max-w-[1380px]">
          <div className="grid gap-8 border-b border-black/12 pb-12 md:grid-cols-12 md:items-end lg:pb-14">
            <div className="md:col-span-8">
              <HomeReveal effect="slide-right" exitOnScroll={false}>
                <SectionLabel number="05">Our approach</SectionLabel>
              </HomeReveal>
              <ScrollReveal
                id="home-approach-title"
                effect="rise"
                baseOpacity={0.08}
                baseRotation={1.5}
                rotationEnd="top center"
                wordAnimationEnd="top center"
                blurStrength={10}
                baseOffset={16}
                stagger={0.05}
                containerClassName="!mt-6 !mb-0 max-w-[820px]"
                textClassName="!text-[clamp(2.6rem,4.8vw,4.8rem)] !leading-[0.95] !font-semibold !tracking-[-0.065em]"
              >
                A clear path from idea to impact.
              </ScrollReveal>
            </div>
            <HomeReveal className="md:col-span-4" delay={0.1} effect="rise" exitOnScroll={false}>
              <p className="text-sm leading-6 text-[#5d5e64] sm:text-base sm:leading-7">
                Proses yang terbuka membantu setiap orang memahami apa yang sedang dikerjakan dan
                apa langkah berikutnya.
              </p>
            </HomeReveal>
          </div>

          <HomeReveal effect="rise" delay={0.08} exitOnScroll={false}>
            <HomeApproachAccordion steps={approach} />
          </HomeReveal>
        </div>
      </section>

      {/* 06 — FAQ: Loopsii Sticky Left Poster + Smooth Accordion Right */}
      <section
        id="faq"
        aria-labelledby="home-faq-title"
        className="relative isolate overflow-hidden bg-[#090909] px-5 py-24 text-[#f4f2ee] sm:px-8 sm:py-28 lg:px-7 lg:py-36"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <DotField
            className="pointer-events-none absolute inset-0 opacity-55"
            gradientFrom="#ef4444"
            gradientTo="#d72525"
            dotRadius={1.5}
            dotSpacing={14}
            cursorRadius={240}
            bulgeStrength={0.6}
            glowRadius={160}
          />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-[1380px] gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
          <div className="md:sticky md:top-28 md:col-span-4 md:self-start">
            <HomeReveal effect="fade" exitOnScroll={false}>
              <SectionLabel number="06">FAQ</SectionLabel>
            </HomeReveal>
            <ScrollReveal
              id="home-faq-title"
              effect="rise"
              splitBy="chars"
              baseOpacity={0.08}
              baseRotation={1.5}
              rotationEnd="top center"
              wordAnimationEnd="top center"
              blurStrength={10}
              baseOffset={16}
              stagger={0.04}
              containerClassName="!mt-7 !mb-0"
              textClassName="!text-[clamp(4.5rem,9vw,8rem)] !leading-[0.82] !font-extrabold !tracking-[-0.09em]"
            >
              FAQ
            </ScrollReveal>
            <HomeReveal className="mt-6" effect="rise" exitOnScroll={false}>
              <p className="text-sm font-medium leading-6 text-white/75 sm:text-base">
                Punya pertanyaan spesifik tentang proyek Anda?
              </p>
              <Link
                href="/kontak"
                className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-[#ed1c2e] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
              >
                Hubungi kami
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </HomeReveal>
          </div>
          <div className="md:col-span-8">
            <HomeFaqList />
          </div>
        </div>
      </section>

      {/* 07 — Latest Insights (WordPress CMS Server Component) */}
      <Suspense fallback={<LatestInsightsLoading />}>
        <HomeLatestInsights />
      </Suspense>

      {/* 08 — Closing CTA: Huge Inc Monumental Bookend + Magnetic CTA */}
      <section
        id="contact"
        aria-labelledby="home-contact-title"
        className="relative isolate overflow-hidden bg-black px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-7 lg:py-40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <MicroSlats
            className="h-full w-full"
            preset="swell"
            color="#d72525"
            glintColor="#d24040"
            backgroundColor="#000000"
            slatWidth={10}
            slatHeight={25}
            gap={3}
            roundness={0.75}
            interactive
            cursorStrength={1}
            cursorSize={40}
            swirl={0}
            trail={1.4}
            lean={0}
            intro
          />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-[1380px] gap-12 md:grid-cols-12 md:items-end lg:gap-16">
          <div className="md:col-span-8">
            <HomeReveal effect="scale" exitOnScroll={false}>
              <SectionLabel number="08">Closing CTA</SectionLabel>
            </HomeReveal>
            <ScrollReveal
              id="home-contact-title"
              effect="rise"
              baseOpacity={0.08}
              baseRotation={1.5}
              rotationEnd="top center"
              wordAnimationEnd="top center"
              blurStrength={10}
              baseOffset={18}
              stagger={0.05}
              containerClassName="!mt-7 !mb-0 max-w-[920px]"
              textClassName="!text-[clamp(3rem,7.2vw,7.4rem)] !leading-[0.89] !font-semibold !tracking-[-0.075em]"
            >
              Ready for your next digital move?
            </ScrollReveal>
            <HomeReveal className="mt-6" effect="rise" exitOnScroll={false}>
              <p className="max-w-[560px] text-base leading-7 text-white/78 sm:text-lg sm:leading-8">
                Ceritakan tantangan dan tujuan bisnis Anda. Mari susun langkah digital yang paling
                tepat bersama PION DIGITAL.
              </p>
            </HomeReveal>
          </div>
          <HomeReveal
            className="md:col-span-4 md:flex md:flex-col md:items-end"
            delay={0.1}
            effect="scale"
            exitOnScroll={false}
          >
            <Magnet padding={56} magnetStrength={3} maxOffset={10} wrapperClassName="w-full sm:w-auto">
              <Link
                href="/kontak"
                className="group flex min-h-16 w-full items-center justify-between gap-8 rounded-full bg-[#ed1c2e] px-7 text-sm font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#101114] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
              >
                Mulai percakapan
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Magnet>
            <a
              href="mailto:hello@piondigital.id"
              className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-white/75 underline decoration-white/35 underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              hello@piondigital.id
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </HomeReveal>
        </div>
      </section>
    </>
  );
}
