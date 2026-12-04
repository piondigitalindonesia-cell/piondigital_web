import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Globe,
  Megaphone,
  Palette,
  Search,
  ShoppingCart,
} from "lucide-react";
import { Suspense } from "react";
import type { AccordionGalleryItem } from "@/components/react-bits/AccordionGallery";
import DotGrid from "@/components/react-bits/DotGrid";
import DotField from "@/components/react-bits/DotField";
import MicroSlats from "@/components/react-bits/MicroSlats";
import ShapeGrid from "@/components/ShapeGrid";
import ScrollReveal from "@/components/react-bits/ScrollReveal";
import ScrollStack, { ScrollStackItem } from "@/components/react-bits/ScrollStack";
import { HomeReveal } from "@/components/home/home-reveal";
import { HomeApproachAccordion } from "@/components/home/home-approach-accordion";
import { HomeWhyCopyTransition } from "@/components/home/home-why-copy-transition";
import { HomeFaqList } from "@/components/home/home-faq";
import {
  HomeLatestInsights,
  LatestInsightsLoading,
} from "@/components/home/home-latest-insights";
import mahakaPreview from "../../../profile-assets/asset-43-d223aed820.jpeg";

const services = [
  {
    title: "Website & Platform",
    description: "Website bisnis yang responsif, jelas, dan dirancang mengikuti kebutuhan pengguna.",
    icon: Globe,
  },
  {
    title: "SEO & Content",
    description: "Fondasi pencarian dan konten agar bisnis lebih mudah ditemukan calon pelanggan.",
    icon: Search,
  },
  {
    title: "Google Ads",
    description: "Kampanye berbayar untuk menjangkau audiens yang relevan dengan bisnis Anda.",
    icon: Megaphone,
  },
  {
    title: "Creative Design",
    description: "Identitas visual dan aset kreatif yang memperkuat cara bisnis Anda tampil.",
    icon: Palette,
  },
  {
    title: "E-Commerce",
    description: "Pengalaman belanja digital yang mudah dijelajahi, digunakan, dan dikelola.",
    icon: ShoppingCart,
  },
  {
    title: "Growth Strategy",
    description: "Prioritas digital dan langkah kerja yang selaras dengan tujuan bisnis.",
    icon: BarChart3,
  },
];

const projectGallery: AccordionGalleryItem[] = [
  {
    image: "/profile-assets/indovisual-seo.jpeg",
    label: "Indovisual",
    alt: "Hasil pencarian digital signage yang menampilkan situs Indovisual",
    objectPosition: "center top",
  },
  {
    image: mahakaPreview.src,
    label: "Mahaka Institute",
    alt: "Tampilan website Mahaka Institute dan layanan pelatihannya",
    objectPosition: "center top",
  },
  {
    image: "/profile-assets/saranova-neola-energy.jpeg",
    label: "Saranova Neola Energy",
    alt: "Tampilan website Saranova Neola Energy untuk layanan maritim dan eksplorasi",
    objectPosition: "center top",
  },
];

const projects = [
  {
    name: "Indovisual",
    summary: "Digital signage solutions",
    services: "Website development · SEO · Google Ads",
    href: "https://indovisual.co.id",
  },
  {
    name: "Mahaka Institute",
    summary: "Professional training",
    services: "Website development · SEO",
    href: "https://mahakainstitute.com",
  },
  {
    name: "Saranova Neola Energy",
    summary: "Maritime mining & exploration",
    services: "Website development",
    href: "https://saranovaneola.com",
  },
];

const featuredProjects = [
  { project: projects[1], media: projectGallery[1] },
  { project: projects[2], media: projectGallery[2] },
  { project: projects[0], media: projectGallery[0] },
];

const reasons = [
  {
    number: "01",
    category: "Partner in the process",
    title: "Kolaborasi dari awal sampai langkah berikutnya.",
    description:
      "Kami mendengarkan kebutuhan tim Anda dan membangun solusi bersama, bukan sekadar menyerahkan hasil akhir.",
    detailsTitle: "Cara kami bekerja",
    details: [
      "Memahami kebutuhan dan tantangan bisnis",
      "Menyepakati arah serta prioritas kerja",
      "Meninjau hasil dan langkah berikutnya bersama",
    ],
    actionLabel: "Lihat pendekatan kami",
    actionHref: "#approach",
    media: projectGallery[1],
    project: projects[1],
  },
  {
    number: "02",
    category: "Built around your business",
    title: "Setiap keputusan berangkat dari konteks bisnis Anda.",
    description:
      "Arah dan ruang lingkup pekerjaan disusun dari konteks bisnis, audiens, dan prioritas yang nyata.",
    detailsTitle: "Yang menjadi dasar",
    details: [
      "Tujuan dan tantangan bisnis",
      "Audiens serta kebutuhan pengguna",
      "Prioritas dan ruang lingkup kerja",
    ],
    actionLabel: "Diskusikan kebutuhan",
    actionHref: "/kontak",
    media: projectGallery[2],
    project: projects[2],
  },
  {
    number: "03",
    category: "Connected by design",
    title: "Kapabilitas digital bergerak dalam satu arah.",
    description:
      "Website, pemasaran, dan kreativitas direncanakan agar saling mendukung dalam satu pengalaman digital.",
    detailsTitle: "Kapabilitas yang dapat terhubung",
    details: services.map((service) => service.title),
    actionLabel: "Jelajahi layanan",
    actionHref: "#services",
    media: projectGallery[0],
    project: projects[0],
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
    <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#ed1c2e] sm:text-xs">
      <span className="tabular-nums text-current/70">{number}</span>
      <span aria-hidden="true" className="h-px w-8 bg-current/45" />
      {children}
    </p>
  );
}

export function HomeSections() {
  return (
    <>
      <section
        id="services"
        aria-labelledby="home-services-title"
        className="relative isolate bg-[#101114] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-7 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <DotGrid
            className="h-full w-full"
            dotSize={3}
            gap={22}
            baseColor="#65666c"
            activeColor="#ed1c2e"
            proximity={140}
            strength={0.65}
            bounce={0.45}
            tension={0.25}
            returnDuration={0.8}
            shockRadius={280}
            shockStrength={3}
            swell={0.55}
            stretch={0.2}
            glow={0.3}
            fade={0.55}
            opacity={0.38}
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          <div className="grid gap-8 md:grid-cols-12 md:items-end lg:gap-16">
            <div className="md:col-span-7">
              <HomeReveal effect="fade">
                <SectionLabel number="02">Our services</SectionLabel>
              </HomeReveal>
              <ScrollReveal
                id="home-services-title"
                effect="rise"
                baseOpacity={0.08}
                baseRotation={1.5}
                rotationEnd="top center"
                wordAnimationEnd="top center"
                blurStrength={12}
                baseOffset={16}
                stagger={0.06}
                containerClassName="!mt-8 !mb-0 max-w-[760px]"
                textClassName="!text-[clamp(2.8rem,6.3vw,6rem)] !leading-[0.94] !font-semibold !tracking-[-0.07em]"
              >
                One partner. A connected digital presence.
              </ScrollReveal>
            </div>
            <HomeReveal className="md:col-span-4 md:col-start-9" delay={0.1} effect="rise">
              <p className="text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
                Dari fondasi website hingga pemasaran dan kreativitas, pilih dukungan yang paling
                dibutuhkan bisnis Anda hari ini.
              </p>
            </HomeReveal>
          </div>

          <div className="mt-12 grid border-t border-white/15 sm:mt-16 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <HomeReveal
                  key={service.title}
                  className={`border-b border-white/15 ${index % 2 === 0 ? "md:border-r md:pr-7" : "md:pl-7"}`}
                  delay={index * 0.05}
                  effect="rise"
                >
                  <Link
                    href="/layanan"
                    className="group flex min-h-[150px] items-start gap-5 py-7 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#ed1c2e] sm:min-h-[164px] sm:gap-7 sm:py-8"
                  >
                    <span className="mt-1 grid size-11 shrink-0 place-items-center border border-white/15 text-[#ed1c2e] transition-colors group-hover:border-[#ed1c2e] group-hover:bg-[#ed1c2e] group-hover:text-white">
                      <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-4">
                        <span className="text-xl font-semibold tracking-[-0.035em] sm:text-2xl">
                          {service.title}
                        </span>
                        <ArrowUpRight
                          size={18}
                          className="shrink-0 text-white/40 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ed1c2e]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="mt-2 block max-w-[430px] text-sm leading-6 text-white/55">
                        {service.description}
                      </span>
                    </span>
                  </Link>
                </HomeReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="projects"
        aria-labelledby="home-projects-title"
        className="bg-[#f4f2ee] px-5 text-[#101114] sm:px-8 lg:px-7"
      >
        <div className="mx-auto grid w-full max-w-[1500px] md:grid-cols-2">
          <div className="py-20 sm:py-24 md:sticky md:top-20 md:flex md:h-[calc(100vh-5rem)] md:flex-col md:justify-center md:self-start md:py-0 md:pr-10 lg:pr-20">
            <div>
              <HomeReveal effect="slide-left">
                <SectionLabel number="03">Featured projects</SectionLabel>
              </HomeReveal>
              <ScrollReveal
                id="home-projects-title"
                effect="rise"
                baseOpacity={0.08}
                baseRotation={1.5}
                rotationEnd="top center"
                wordAnimationEnd="top center"
                blurStrength={12}
                baseOffset={16}
                stagger={0.06}
                containerClassName="!mt-8 !mb-0 max-w-[620px]"
                textClassName="!text-[clamp(2.8rem,5.2vw,5.25rem)] !leading-[0.94] !font-semibold !tracking-[-0.07em]"
              >
                Real work. Built around real businesses.
              </ScrollReveal>
            </div>
            <HomeReveal className="mt-6 max-w-[460px]" delay={0.1} effect="blur">
              <p className="text-sm leading-6 text-[#64656a] sm:text-base sm:leading-7">
                A selection of digital work from our company profile—across technology, training,
                and industry.
              </p>
            </HomeReveal>
            <HomeReveal className="mt-8" delay={0.16} effect="slide-left">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-8 border-b border-black/35 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#45464a] transition-colors hover:border-[#ed1c2e] hover:text-[#ed1c2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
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

          <div className="border-t border-black/15 py-12 md:border-l md:border-t-0 md:py-20 md:pl-10 lg:pl-16">
            {featuredProjects.map(({ project, media }, index) => (
              <HomeReveal
                key={project.name}
                className={index < featuredProjects.length - 1 ? "mb-12 sm:mb-16" : ""}
                delay={index * 0.08}
                effect="rise"
              >
                <article className="border-b border-black/15 pb-8 sm:pb-10">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Explore ${project.name} website, opens in a new tab`}
                    className="group relative block aspect-[1.25] overflow-hidden rounded-md bg-[#d7d6d3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e] md:aspect-[1.46]"
                  >
                    <Image
                      src={media.image}
                      alt={media.alt ?? `Tampilan proyek ${project.name}`}
                      fill
                      sizes="(max-width: 767px) 90vw, (max-width: 1499px) 47vw, 700px"
                      className="object-cover"
                      style={{ objectPosition: media.objectPosition ?? "center" }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-black/10"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-4 border border-white/35"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-7 top-7 text-[10px] font-bold uppercase tracking-[0.16em] text-white/85"
                    >
                      Project {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-5 left-6 right-6 max-w-[85%] text-[clamp(2rem,4vw,4.5rem)] font-medium leading-[0.92] tracking-[-0.06em] text-white"
                    >
                      {project.summary}
                    </span>
                  </a>
                  <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold tracking-[-0.04em] sm:text-2xl">
                        {project.name}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[#6d6e73] sm:text-sm">
                        {project.services}
                      </p>
                    </div>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex w-fit shrink-0 items-center gap-3 border-b border-black/30 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#45464a] transition-colors hover:border-[#ed1c2e] hover:text-[#ed1c2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
                      aria-label={`Explore ${project.name} website, opens in a new tab`}
                    >
                      Explore project
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </HomeReveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="why-pion-digital"
        aria-labelledby="home-why-title"
        className="relative isolate bg-[#101114] px-5 text-white sm:px-8 lg:px-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <ShapeGrid
            className="home-why-shape-grid"
            cellSize={48}
            lineWidth={1}
            speed={0.18}
            lineColor="#2a2734"
            hoverColor="#f4f3f5"
            fillOpacity={0.12}
            trail={0.45}
            glow={0.2}
            fade={0.45}
            clickCascade={false}
            intro={false}
            opacity={0.76}
          />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[1800px] py-20 sm:py-24 lg:py-32">
          <HomeWhyCopyTransition
            copy={
              <div className="mx-auto w-full max-w-[1280px]">
                <div className="grid gap-8 md:grid-cols-12 md:items-end lg:gap-16">
                  <div className="md:col-span-7">
                    <HomeReveal effect="blur">
                      <SectionLabel number="04">Why Pion Digital</SectionLabel>
                    </HomeReveal>
                    <ScrollReveal
                      id="home-why-title"
                      effect="rise"
                      baseOpacity={0.08}
                      baseRotation={1.5}
                      rotationEnd="top center"
                      wordAnimationEnd="top center"
                      blurStrength={12}
                      baseOffset={16}
                      stagger={0.06}
                      containerClassName="!mt-8 !mb-0 max-w-[760px]"
                      textClassName="!text-[clamp(2.8rem,6.3vw,6rem)] !leading-[0.94] !font-semibold !tracking-[-0.07em]"
                    >
                      Good digital work starts with a good partnership.
                    </ScrollReveal>
                  </div>
                  <HomeReveal className="md:col-span-4 md:col-start-9" delay={0.1} effect="fade">
                    <p className="text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
                      Kami memosisikan klien sebagai partner—berkolaborasi untuk menemukan solusi
                      yang paling relevan bagi bisnis dan kampanye digital Anda.
                    </p>
                  </HomeReveal>
                </div>
              </div>
            }
          >
            <ScrollStack
              className="pion-home-reasons-stack"
              itemDistance={120}
              itemStackDistance={34}
              stackPosition="18%"
              itemScale={0.045}
              baseScale={1}
              dimAmount={0.16}
              blurAmount={4}
              smoothScroll={false}
              snap={false}
              useWindowScroll
            >
              {reasons.map((reason) => (
                <ScrollStackItem
                  key={reason.number}
                  itemClassName="overflow-hidden border border-white/15"
                  style={{
                    height: "auto",
                    minHeight: "var(--home-reasons-card-min-height)",
                    borderRadius: "6px",
                    padding: 0,
                    backgroundColor: "rgba(23, 24, 29, 0.9)",
                    color: "#fff",
                  }}
                >
                  <article
                    aria-labelledby={`home-why-card-${reason.number}`}
                    className="grid grid-cols-1 md:grid-cols-2"
                    style={{ minHeight: "var(--home-reasons-card-min-height)" }}
                  >
                    <div className="flex flex-col p-[clamp(1.25rem,3.8vw,3rem)]">
                      <p className="flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.16em] text-white/65 sm:text-xs">
                        <span>{reason.category}</span>
                        <span className="tabular-nums">{reason.number}</span>
                      </p>
                      <h3
                        id={`home-why-card-${reason.number}`}
                        className="mt-8 max-w-[620px] text-3xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-4xl"
                      >
                        {reason.title}
                      </h3>
                      <p className="mt-4 max-w-[620px] text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
                        {reason.description}
                      </p>
                      <div className="mt-auto pt-10">
                        <h4 className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/65 sm:text-xs">
                          {reason.detailsTitle}
                        </h4>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {reason.details.map((detail) => (
                            <li
                              key={detail}
                              className="max-w-full rounded-full border border-white/15 bg-white/[0.04] px-3 py-2 text-xs leading-4 text-white/90 sm:text-sm sm:leading-5"
                            >
                              {detail}
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={reason.actionHref}
                          className="group mt-7 inline-flex w-fit items-center gap-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                          {reason.actionLabel}
                          <ArrowRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                    <div className="home-reasons-media relative min-h-[280px] overflow-hidden md:min-h-full">
                      <Image
                        src={reason.media.image}
                        alt={reason.media.alt ?? `Tampilan proyek ${reason.project.name}`}
                        fill
                        sizes="(max-width: 809px) 94vw, (max-width: 1799px) 46vw, 800px"
                        className="object-cover"
                        style={{ objectPosition: reason.media.objectPosition ?? "center" }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#101114]/90 via-[#101114]/10 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 text-white sm:p-8">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/70 sm:text-xs">
                            Selected project
                          </p>
                          <h4 className="mt-2 text-xl font-semibold tracking-[-0.04em] sm:text-2xl">
                            {reason.project.name}
                          </h4>
                          <p className="mt-2 text-xs leading-5 text-white/75 sm:text-sm">
                            {reason.project.services}
                          </p>
                        </div>
                        <a
                          href={reason.project.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Kunjungi website ${reason.project.name}, membuka tab baru`}
                          className="grid size-11 shrink-0 place-items-center border border-white/40 text-white transition-colors hover:bg-white hover:text-[#101114] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                        >
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </ScrollStackItem>
              ))}
            </ScrollStack>
          </HomeWhyCopyTransition>
        </div>
      </section>

      <section
        id="approach"
        aria-labelledby="home-approach-title"
        className="bg-[#fcfbf7] px-5 py-20 text-[#101114] sm:px-8 sm:py-24 lg:px-7 lg:py-32"
      >
        <div className="mx-auto w-full max-w-[1280px]">
          <div className="max-w-[860px]">
            <HomeReveal effect="slide-right">
              <SectionLabel number="05">Our approach</SectionLabel>
            </HomeReveal>
            <ScrollReveal
              id="home-approach-title"
              effect="rise"
              baseOpacity={0.08}
              baseRotation={1.5}
              rotationEnd="top center"
              wordAnimationEnd="top center"
              blurStrength={12}
              baseOffset={16}
              stagger={0.06}
              containerClassName="!mt-8 !mb-0 max-w-[850px]"
              textClassName="!text-[clamp(2.8rem,4vw,4.2rem)] !leading-[0.98] !font-semibold !tracking-[-0.07em]"
            >
              A clear path from idea to impact.
            </ScrollReveal>
            <HomeReveal className="mt-6 max-w-[400px]" delay={0.1} effect="fade">
              <p className="text-sm leading-6 text-[#64656a] sm:text-base sm:leading-7">
                Proses yang terbuka membantu setiap orang memahami apa yang sedang dikerjakan dan
                apa langkah berikutnya.
              </p>
            </HomeReveal>
          </div>

          <HomeApproachAccordion steps={approach} />
        </div>
      </section>

      <section
        id="faq"
        aria-labelledby="home-faq-title"
        className="relative isolate overflow-hidden bg-[#090909] px-5 py-20 text-[#f4f2ee] sm:px-8 sm:py-24 lg:px-7 lg:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <DotField
            className="pointer-events-none absolute inset-0 opacity-60"
            gradientFrom="#ef4444"
            gradientTo="#d72525"
            dotRadius={1.5}
            dotSpacing={14}
            cursorRadius={240}
            bulgeStrength={0.6}
            glowRadius={160}
          />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] gap-10 md:grid-cols-12 md:gap-8 lg:gap-16">
          <div className="md:col-span-4">
            <HomeReveal effect="fade">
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
              blurStrength={12}
              baseOffset={16}
              stagger={0.04}
              containerClassName="!mt-8 !mb-0"
              textClassName="!text-[clamp(4.5rem,9vw,8rem)] !leading-[0.82] !font-extrabold !tracking-[-0.09em]"
            >
              FAQ
            </ScrollReveal>
            <HomeReveal className="mt-6" effect="blur">
              <p className="text-sm font-medium leading-6 text-white/75 sm:text-base">
                Punya pertanyaan spesifik?
              </p>
              <Link
                href="/kontak"
                className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-[#ed1c2e] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ed1c2e]"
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

      <Suspense fallback={<LatestInsightsLoading />}>
        <HomeLatestInsights />
      </Suspense>

      <section
        id="contact"
        aria-labelledby="home-contact-title"
        className="relative isolate overflow-hidden bg-black px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-7 lg:py-32"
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
        <div className="relative z-10 mx-auto grid w-full max-w-[1280px] gap-10 md:grid-cols-12 md:items-end lg:gap-16">
          <div className="md:col-span-8">
            <HomeReveal effect="scale">
              <SectionLabel number="08">Closing CTA</SectionLabel>
            </HomeReveal>
            <ScrollReveal
              id="home-contact-title"
              effect="rise"
              baseOpacity={0.08}
              baseRotation={1.5}
              rotationEnd="top center"
              wordAnimationEnd="top center"
              blurStrength={12}
              baseOffset={16}
              stagger={0.06}
              containerClassName="!mt-8 !mb-0 max-w-[900px]"
              textClassName="!text-[clamp(3rem,7vw,7rem)] !leading-[0.9] !font-semibold !tracking-[-0.075em]"
            >
              Ready for your next digital move?
            </ScrollReveal>
            <HomeReveal className="mt-6" effect="blur">
              <p className="max-w-[560px] text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Ceritakan tantangan dan tujuan bisnis Anda. Mari susun langkah digital yang paling
                tepat bersama PION DIGITAL.
              </p>
            </HomeReveal>
          </div>
          <HomeReveal
            className="md:col-span-3 md:col-start-10"
            delay={0.1}
            effect="scale"
          >
            <Link
              href="/kontak"
              className="group flex min-h-14 w-full items-center justify-between gap-5 bg-[#ed1c2e] px-5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#101114] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6"
            >
              Mulai percakapan
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <a
              href="mailto:hello@piondigital.id"
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-white/80 underline decoration-white/35 underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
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
