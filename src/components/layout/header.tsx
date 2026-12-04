"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  Code2,
  Megaphone,
  Menu,
  PenTool,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { PionLogo } from "@/components/brand/pion-logo";
import PillNav from "@/components/PillNav";
import Magnet from "@/components/react-bits/Magnet";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/tentang" },
  { label: "Services", href: "/layanan", hasMenu: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/kontak" },
];

const services = [
  { label: "Website & Platform", href: "/layanan#website", icon: Code2 },
  { label: "Brand & Creative", href: "/layanan#brand", icon: PenTool },
  { label: "Digital Marketing", href: "/layanan#marketing", icon: Megaphone },
  { label: "Content & SEO", href: "/layanan#content", icon: Search },
  { label: "E-Commerce", href: "/layanan#commerce", icon: ShoppingBag },
  { label: "Growth Strategy", href: "/layanan#growth", icon: Sparkles },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesOpen || !dropdownRef.current) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.fromTo(
      dropdownRef.current,
      { opacity: 0, y: reducedMotion ? 0 : -16, scaleY: 0.92, transformOrigin: "top" },
      { opacity: 1, y: 0, scaleY: 1, duration: reducedMotion ? 0 : 0.42, ease: "power4.out" },
    );
  }, [servicesOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const active = window.scrollY > 12;
      setScrolled(active);
      headerRef.current?.classList.toggle("header-scrolled", active);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";

    if (mobileRef.current) {
      gsap.fromTo(
        mobileRef.current,
        { x: reducedMotion ? 0 : "100%" },
        { x: "0%", duration: reducedMotion ? 0 : 0.5, ease: "power4.inOut" },
      );
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 h-[70px] text-white transition-[background-color,box-shadow,backdrop-filter] duration-300 lg:h-[76px] ${
        scrolled
          ? "border-b border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.12)]"
          : ""
      }`}
    >
      <div className="mx-auto grid h-full w-full max-w-[1280px] grid-cols-[1fr_auto] items-stretch px-5 lg:grid-cols-[240px_1fr_180px] lg:px-7">
        <Link
          href="/"
          aria-label="PionDigital - Home"
          className={`relative flex h-full items-center self-stretch before:absolute before:top-0 before:right-0 before:bottom-0 before:left-[-100vw] before:rounded-br-[22px] before:transition-colors before:duration-300 before:content-[''] ${scrolled ? "before:bg-[rgba(255,255,255,0.82)]" : "before:bg-white"}`}
        >
          <PionLogo compact className="relative z-10 w-[150px] lg:w-[174px]" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-stretch justify-center lg:flex">
          <PillNav
            logo={undefined}
            items={([
              { label: "Home", href: "/" },
              { label: "About", href: "/tentang" },
              { label: "Services", icon: <ChevronDown aria-hidden="true" size={14} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} /> },
              { label: "Portfolio", href: "/portfolio" },
              { label: "Insights", href: "/blog" },
              { label: "Contact", href: "/kontak" },
            ] as unknown as { label: string; href: string }[])}
            activeHref={pathname}
            onItemClick={(item: { label: string }) => {
              if (item.label === "Services") setServicesOpen((open) => !open);
              else setServicesOpen(false);
            }}
            linkComponent={Link as unknown as string}
            theme="dark"
            layout="joined"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="dot"
            size="md"
            highlightColor="#ED1C2E"
            highlightTextColor="#ffffff"
            barColor="transparent"
            surface="none"
            textColor="#ffffff"
            collapse="never"
            intro
            ariaLabel="Primary"
            onMenuToggle={() => undefined}
            style={undefined}
            className={`header-pill-nav !gap-0 transition-opacity duration-300 ${scrolled ? "opacity-92" : "opacity-100"}`}
          />
        </nav>

        <div className="hidden h-full lg:block">
          <Magnet padding={42} magnetStrength={2.2} maxOffset={8} tilt={1.5} scale={1.02} spring={{ stiffness: 180, damping: 16, mass: 1 }} wrapperClassName="h-full" innerClassName="h-full">
            <Link
              href="/kontak"
              onClick={() => setServicesOpen(false)}
              className={`header-cta group relative flex h-full min-w-[180px] items-center justify-between overflow-hidden px-6 text-[13px] font-bold text-white backdrop-blur-md transition-colors duration-300 ${scrolled ? "bg-[#ED1C2E]" : "bg-[#ED1C2E]"}`}
              style={{ clipPath: "polygon(16px 0, 100% 0, 100% 100%, 0 100%, 0 16px)" }}
            >
              <span className="relative z-10">Project?</span>
              <ArrowRight size={18} className="relative z-10 transition-transform group-hover:translate-x-1" />
              <span className="absolute inset-0 translate-x-[-110%] skew-x-[-18deg] bg-white/15 transition-transform duration-500 group-hover:translate-x-[110%]" />
            </Link>
          </Magnet>
        </div>

        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen(true)}
          className={`header-mobile-button ml-auto grid size-12 place-items-center text-white backdrop-blur-md transition-colors duration-300 lg:hidden ${scrolled ? "bg-[#ED1C2E]" : "bg-[#ED1C2E]"}`}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            ref={dropdownRef}
            id="services-menu"
            initial={false}
            className="header-mega-menu absolute top-full right-0 left-0 hidden border-t border-white/10 text-white backdrop-blur-xl lg:block bg-[#ED1C2E]"
          >
            <div className="mx-auto grid w-full max-w-[1280px] grid-cols-[220px_1fr] px-7">
              <div className="flex flex-col items-center justify-center border-r border-black/15 px-5 py-4 text-center">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/65">Our services</p>
                <p className="mt-1 font-display text-[22px] font-bold leading-[1.05]">Choose a<br />direction.</p>
              </div>

              <div className="grid grid-cols-6">
                {services.map((service) => (
                  <Magnet key={service.label} padding={28} magnetStrength={2} maxOffset={6} scale={1.015} spring={{ stiffness: 190, damping: 16, mass: 1 }}>
                    <Link
                      href={service.href}
                      onClick={() => setServicesOpen(false)}
                      className="group flex min-h-[88px] w-full items-center justify-center border-r border-black/15 px-4 py-4 text-center text-white last:border-r-0 hover:bg-[#101114]"
                    >
                      <span className="text-[13px] font-bold leading-tight">{service.label}</span>
                    </Link>
                  </Magnet>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={false}
            className="fixed inset-0 z-[60] bg-[#101114]/65 lg:hidden"
            aria-modal="true"
            role="dialog"
            aria-label="Mobile navigation"
            onClick={() => setMobileOpen(false)}
          >
            <div
              ref={mobileRef}
              id="mobile-navigation"
              className="ml-auto flex h-dvh w-[min(410px,92vw)] flex-col bg-white text-[#101114]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex h-[70px] items-center justify-between border-b-4 border-[#ED1C2E] px-5">
                <PionLogo compact className="w-[150px]" />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  autoFocus
                  className="grid size-12 place-items-center bg-[#101114] text-white"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-5 py-5">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.24 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`group flex h-[58px] items-center justify-between border-b border-[#101114]/15 font-display text-[25px] font-bold ${
                        isActive(pathname, item.href) ? "text-[#ED1C2E]" : "text-[#101114]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="bg-[#101114] p-5">
                <Link
                  href="/kontak"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-14 w-full items-center justify-between bg-[#ED1C2E] px-5 text-sm font-bold text-white"
                >
                  Start a project <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function OldHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesOpen || !dropdownRef.current) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.fromTo(
      dropdownRef.current,
      { opacity: 0, y: reducedMotion ? 0 : -12, clipPath: "inset(0 0 100% 0)" },
      { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: reducedMotion ? 0 : 0.35, ease: "power3.out" },
    );
  }, [servicesOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";

    if (mobileRef.current) {
      gsap.fromTo(
        mobileRef.current,
        { clipPath: reducedMotion ? "inset(0 0 0 0)" : "inset(0 0 0 100%)" },
        { clipPath: "inset(0 0 0 0)", duration: reducedMotion ? 0 : 0.48, ease: "power4.out" },
      );
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="relative z-50 h-[76px] bg-white text-[#111214] shadow-[0_1px_0_rgba(17,18,20,0.12)] lg:h-[92px]">
      <div className="mx-auto grid h-full w-full max-w-[1240px] grid-cols-[1fr_auto] items-stretch lg:grid-cols-[260px_1fr_170px] lg:px-5">
        <Link
          href="/"
          aria-label="PionDigital - Home"
          className="flex h-full items-center pl-5 lg:pl-7"
        >
          <PionLogo compact className="relative z-10 w-[150px] lg:w-[174px]" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-stretch justify-center lg:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);

            if (item.hasMenu) {
              return (
                <button
                  key={item.label}
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen((open) => !open)}
                  className={`group flex items-center gap-2 px-4 text-[13px] font-bold transition-colors ${
                    servicesOpen || active ? "text-[#ED1C2E]" : "text-[#111214] hover:text-[#ED1C2E]"
                  }`}
                >
                  {item.label}
                  <ChevronDown aria-hidden="true" size={14} className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setServicesOpen(false)}
                className={`relative flex items-center px-4 text-[13px] font-bold transition-colors after:absolute after:right-4 after:bottom-0 after:left-4 after:h-[3px] after:origin-center after:scale-x-0 after:bg-[#ED1C2E] after:transition-transform ${
                  active ? "text-[#ED1C2E] after:scale-x-100" : "text-[#111214] hover:text-[#ED1C2E] hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/kontak"
          onClick={() => setServicesOpen(false)}
          className="group hidden h-full items-center justify-center gap-3 bg-[#111214] px-5 text-[13px] font-bold text-white transition-colors hover:bg-[#ED1C2E] lg:flex"
        >
          Let&apos;s Talk
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>

        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen(true)}
          className="mr-5 grid size-11 place-items-center border border-[#111214] transition-colors hover:bg-[#111214] hover:text-white lg:hidden"
        >
          <Menu size={21} aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {servicesOpen && (
          <motion.div
            ref={dropdownRef}
            id="services-menu"
            initial={false}
            className="absolute top-full right-0 left-0 hidden border-t border-white/10 bg-[#111214] text-white lg:block"
          >
            <div className="mx-auto grid w-full max-w-[1240px] grid-cols-[260px_1fr] px-5">
              <div className="flex flex-col justify-between border-r border-white/15 py-7 pr-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ED1C2E]">Our capabilities</p>
                <p className="font-display text-[28px] font-bold leading-[1.05]">One team.<br />Complete growth.</p>
              </div>

              <div className="grid grid-cols-3">
                {services.map((service) => (
                  <Link
                    key={service.label}
                    href={service.href}
                    onClick={() => setServicesOpen(false)}
                    className="group flex min-h-[118px] flex-col justify-between border-r border-white/15 px-5 py-5 last:border-r-0 hover:bg-[#ED1C2E]"
                  >
                    <span className="flex items-end justify-between gap-3">
                      <span className="max-w-[150px] text-[15px] font-bold leading-tight">{service.label}</span>
                      <ArrowRight size={17} className="shrink-0 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={false}
            className="fixed inset-0 z-[60] bg-[#111214]/40 lg:hidden"
            aria-modal="true"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <div ref={mobileRef} id="mobile-navigation" className="ml-auto flex h-dvh w-[min(440px,94vw)] flex-col border-l-[3px] border-[#ED1C2E] bg-[#F7F7F3] text-[#111214] shadow-[-24px_0_60px_rgba(17,18,20,0.18)]">
              <div className="flex h-[76px] items-center justify-between border-b-2 border-[#111214] px-5">
                <PionLogo compact className="w-[150px]" />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  autoFocus
                  className="grid size-11 place-items-center border-2 border-[#111214] hover:bg-[#111214] hover:text-white"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-5 py-3">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * index, duration: 0.28 }}
                    className="border-b border-[#111214]/12"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex h-[64px] items-center justify-between font-display text-[30px] font-bold ${
                        isActive(pathname, item.href) ? "text-[#ED1C2E]" : "text-[#111214]"
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-sans text-[10px] text-[#111214]/40">0{index + 1}</span>
                        {item.label}
                      </span>
                      <ArrowRight size={20} aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="p-5">
                <Link
                  href="/kontak"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-14 w-full items-center justify-between bg-[#111214] px-5 text-sm font-bold text-white transition-colors hover:bg-[#ED1C2E]"
                >
                  Start a project <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* Legacy implementation retained temporarily below:
function LegacyHeader() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!servicesOpen || !dropdownRef.current) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.fromTo(
      dropdownRef.current,
      { opacity: 0, y: reducedMotion ? 0 : -10, clipPath: "inset(0 0 100% 0)" },
      { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: reducedMotion ? 0 : 0.38, ease: "power3.out" },
    );
  }, [servicesOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";

    const timeline = gsap.timeline();
    timeline.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: reducedMotion ? 0 : 0.25 },
    );
    if (mobileRef.current) {
      timeline.fromTo(
        mobileRef.current,
        { x: reducedMotion ? 0 : "100%" },
        { x: "0%", duration: reducedMotion ? 0 : 0.42, ease: "power3.out" },
        0,
      );
    }

    return () => {
      timeline.kill();
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="relative z-50 bg-white text-[#111214]">
      <div className="hidden h-8 border-b border-slate-200 bg-[#111214] text-white lg:block">
        <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-5 text-[11px] font-bold uppercase tracking-[0.12em]">
          <p>Digital agency for ambitious businesses</p>
          <a className="transition-colors hover:text-[#ED1C2E]" href="mailto:hello@piondigital.id">
            hello@piondigital.id
          </a>
        </div>
      </div>

      <div className="h-[76px] lg:h-[88px]">
        <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-5">
          <Link href="/" aria-label="PionDigital - Home" className="shrink-0" onClick={() => setMobileOpen(false)}>
            <PionLogo compact className="w-[156px] lg:w-[184px]" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-stretch self-stretch lg:flex">
            {navItems.map((item) => {
              const active = isActive(pathname, item.href);

              if (item.hasMenu) {
                return (
                  <div key={item.label} className="relative flex">
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-controls="services-menu"
                      onClick={() => setServicesOpen((open) => !open)}
                      onBlur={(event) => {
                        if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) {
                          setServicesOpen(false);
                        }
                      }}
                      className={`group flex items-center gap-1.5 px-3 text-sm font-bold transition-colors hover:text-[#ED1C2E] ${
                        active ? "text-[#ED1C2E]" : "text-[#111214]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        aria-hidden="true"
                        size={15}
                        className={`transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setServicesOpen(false)}
                  className={`relative flex items-center px-3 text-sm font-bold transition-colors after:absolute after:right-3 after:bottom-5 after:left-3 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#ED1C2E] after:transition-transform after:duration-300 hover:text-[#ED1C2E] hover:after:scale-x-100 ${
                    active ? "text-[#ED1C2E] after:scale-x-100" : "text-[#111214]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/kontak"
            onClick={() => setServicesOpen(false)}
            className="group relative hidden h-12 items-center overflow-hidden bg-[#ED1C2E] px-6 text-sm font-bold text-white lg:flex"
            style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
          >
            <span className="relative z-10 flex items-center gap-3">
              Let&apos;s Talk
              <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="absolute inset-0 origin-right -translate-x-full bg-[#111214] transition-transform duration-300 group-hover:translate-x-0" />
          </Link>

          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
            className="grid size-11 place-items-center border border-slate-200 transition-colors hover:border-[#ED1C2E] hover:text-[#ED1C2E] lg:hidden"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {servicesOpen && (
          <div
            ref={dropdownRef}
            id="services-menu"
            className="absolute top-full left-1/2 hidden w-[min(1120px,calc(100%-40px))] -translate-x-1/2 border-t-2 border-[#ED1C2E] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.16)] lg:block"
          >
            <div className="grid grid-cols-[280px_1fr]">
              <div className="relative overflow-hidden bg-[#111214] p-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#ED1C2E]">What we do</p>
                <h2 className="mt-4 text-3xl font-bold leading-tight">Built for meaningful growth.</h2>
                <p className="mt-5 text-sm leading-6 text-white/60">
                  Strategy and execution connected in one capable team.
                </p>
                <Link href="/layanan" className="mt-8 flex items-center gap-2 text-sm font-bold text-white">
                  Explore all services <ArrowRight size={16} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-px bg-slate-200">
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Link
                      key={service.label}
                      href={service.href}
                      onClick={() => setServicesOpen(false)}
                      className="group flex min-h-32 items-center gap-5 bg-white px-7 transition-colors hover:bg-slate-50"
                    >
                      <Icon size={24} strokeWidth={1.6} className="shrink-0 text-[#ED1C2E]" aria-hidden="true" />
                      <span className="font-bold text-[#111214]">{service.label}</span>
                      <ArrowRight
                        size={17}
                        className="ml-auto -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={false}
            className="fixed inset-0 z-[60] lg:hidden"
            aria-modal="true"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <div
              ref={overlayRef}
              className="absolute inset-0 bg-[#111214]/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <div
              ref={mobileRef}
              id="mobile-navigation"
              className="absolute top-0 right-0 flex h-dvh w-[min(420px,92vw)] flex-col bg-white shadow-2xl"
            >
              <div className="flex h-[76px] items-center justify-between border-b border-slate-200 px-5">
                <PionLogo compact className="w-[156px]" />
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  autoFocus
                  className="grid size-11 place-items-center border border-slate-200 hover:border-[#ED1C2E] hover:text-[#ED1C2E]"
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-5 py-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 * index, duration: 0.25 }}
                    className="border-b border-slate-100"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex h-14 items-center justify-between text-lg font-bold ${
                        isActive(pathname, item.href) ? "text-[#ED1C2E]" : "text-[#111214]"
                      }`}
                    >
                      {item.label}
                      <ArrowRight size={18} aria-hidden="true" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="border-t border-slate-200 p-5">
                <Link
                  href="/kontak"
                  onClick={() => setMobileOpen(false)}
                  className="flex h-14 w-full items-center justify-center gap-3 bg-[#ED1C2E] text-sm font-bold text-white"
                >
                  Let&apos;s Talk <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
*/

void OldHeader;
