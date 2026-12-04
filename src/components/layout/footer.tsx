"use client";

import Link from "next/link";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PionLogo } from "@/components/brand/pion-logo";
import Magnet from "@/components/react-bits/Magnet";
import FoldText from "@/components/react-bits/FoldText";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/tentang" },
  { label: "Services", href: "/layanan" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/kontak" },
];

const services = [
  { label: "Website & Platform", href: "/layanan#website" },
  { label: "Brand & Creative", href: "/layanan#brand" },
  { label: "Digital Marketing", href: "/layanan#marketing" },
  { label: "Content & SEO", href: "/layanan#content" },
  { label: "E-Commerce", href: "/layanan#commerce" },
  { label: "Growth Strategy", href: "/layanan#growth" },
];

export function Footer() {
  const reducedMotion = useReducedMotion();

  return (
    <footer className="bg-[#101114] text-white">
      <section className="footer-cta relative isolate overflow-hidden border-b border-white/10 bg-[#ED1C2E]">
        <div className="absolute right-[8%] bottom-[-180px] h-[360px] w-[360px] rounded-full border-[58px] border-white/[0.08]" aria-hidden="true" />
        <div className="mx-auto grid min-h-[220px] w-full max-w-[1280px] gap-8 px-5 py-10 md:grid-cols-[1fr_290px] md:items-end lg:px-7">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.45 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/70">Start a conversation</p>
            <h2 className="mt-3 max-w-3xl">
              <FoldText
                text="Have a project in mind?"
                splitBy="word"
                foldStyle="paper"
                hinge="top"
                foldAngle={68}
                duration={0.7}
                stagger={0.07}
                staggerFrom="start"
                trigger="scroll"
                hoverRefold
                refoldAngle={8}
                refoldRadius={170}
                fontSize="clamp(2.5rem, 5vw, 4.25rem)"
                fontWeight={700}
                color="#ffffff"
                className="font-display leading-[0.95] tracking-normal"
              />
            </h2>
            <p className="mt-5 max-w-[590px] text-sm leading-6 text-white/72">Tell us what needs to change, what is difficult today, and what success should look like.</p>
          </motion.div>
          <div className="grid gap-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">Reply route</p>
            <Magnet
              padding={70}
              magnetStrength={2.2}
              maxOffset={12}
              tilt={3}
              scale={1.025}
              spring={{ stiffness: 180, damping: 16, mass: 1 }}
              wrapperClassName="w-full"
              innerClassName="w-full"
            >
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
                <Link
                  href="/kontak"
                  className="group flex h-14 w-full items-center justify-between bg-[#101114] px-5 text-sm font-bold text-white transition-colors duration-300 hover:bg-white hover:text-[#101114] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Let&apos;s talk
                  <ArrowRight size={19} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </Magnet>
            <a href="mailto:hello@piondigital.id" className="text-xs font-bold text-white/72 underline decoration-white/30 underline-offset-4">hello@piondigital.id</a>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1280px] lg:grid-cols-[260px_1fr] lg:px-7">
        <div className="flex min-h-[210px] items-center justify-center border-b border-white/10 px-5 py-8 lg:min-h-[280px] lg:border-r lg:border-b-0 lg:justify-start">
          <div className="rounded-br-[22px] bg-white px-5 py-4">
            <PionLogo compact className="w-[174px]" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-[0.7fr_1.3fr_0.9fr]">
          <nav aria-label="Footer navigation" className="border-b border-white/10 px-5 py-8 sm:border-r lg:border-b-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ED1C2E]">Navigation</p>
            <div className="mt-5 grid gap-3">
              {navigation.map((item) => (
                <Link key={item.label} href={item.href} className="group flex items-center justify-between text-sm font-bold text-white/75 transition-colors hover:text-white">
                  {item.label}
                  <ArrowRight size={14} className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                </Link>
              ))}
            </div>
          </nav>

          <nav aria-label="Footer services" className="border-b border-white/10 px-5 py-8 sm:border-r-0 lg:border-r lg:border-b-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ED1C2E]">Services</p>
            <div className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
              {services.map((item) => (
                <Link key={item.label} href={item.href} className="text-sm font-bold text-white/75 transition-colors hover:text-[#ED1C2E]">
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="px-5 py-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ED1C2E]">Get in touch</p>
            <div className="mt-5 grid gap-5 text-sm text-white/75">
              <a href="mailto:hello@piondigital.id" className="group flex items-start gap-3 transition-colors hover:text-white">
                <Mail size={16} className="mt-0.5 shrink-0 text-[#ED1C2E]" />
                <span>hello@piondigital.id</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#ED1C2E]" />
                <span>Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex min-h-[68px] w-full max-w-[1280px] flex-col justify-center gap-2 px-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between lg:px-7">
          <p>&copy; 2026 PionDigital. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/" className="transition-colors hover:text-white">Privacy</Link>
            <Link href="/" className="transition-colors hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
