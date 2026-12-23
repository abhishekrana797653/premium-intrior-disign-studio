"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/content";
import { EASE_ARCHITECTURAL, HERO_SEQUENCE } from "@/lib/motion";
import { BrandMark } from "./BrandMark";

interface NavbarProps {
  logoSrc?: string;
  onOpenBooking: (preset?: { source?: string }) => void;
}

export function Navbar({ logoSrc, onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutBarOpen, setAboutBarOpen] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  // Smooth scroll progress for the golden sticky-header progress arrow line
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });
  const lineWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setAtBottom(maxScroll > 120 && window.scrollY >= maxScroll - 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          delay: 0.08,
          duration: HERO_SEQUENCE.header.duration,
          ease: EASE_ARCHITECTURAL,
        }}
        className={`fixed inset-x-0 top-0 z-50 bg-[#F3F5F8]/95 backdrop-blur-md transition-shadow duration-500 ${
          scrolled
            ? "border-b border-[#D4DCE6] shadow-[0_8px_30px_-24px_rgba(11,18,32,0.2)]"
            : "border-b border-[#DFE5ED]"
        }`}
      >
        <div className="flex h-[74px] w-full items-center justify-between pl-3 pr-4 sm:pl-5 sm:pr-6 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-4 lg:pl-5 lg:pr-8">
          {/* Flush Left: Jewel-Framed Premium Logo + 'Luxury Interior Design Studio' */}
          <a
            href="#hero"
            onClick={() => setAboutBarOpen(false)}
            className="group flex shrink-0 items-center gap-2.5 justify-self-start focus:outline-none sm:gap-3"
            aria-label="Luxury Interior Design Studio home"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.72, ease: EASE_ARCHITECTURAL }}
              className="logo-crest-premium shrink-0"
            >
              <div className="logo-crest-inner flex h-[40px] w-[40px] items-center justify-center sm:h-[46px] sm:w-[46px]">
                <BrandMark
                  logoSrc={logoSrc}
                  size={42}
                  className="h-[36px] w-[36px] sm:h-[42px] sm:w-[42px]"
                />
              </div>
            </motion.div>
            <div className="flex flex-col leading-none">
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.14, duration: 0.68, ease: EASE_ARCHITECTURAL }}
                className="text-gold-hero-sharp font-serif text-[16px] font-semibold tracking-[0.04em] whitespace-nowrap sm:text-[19px] xl:text-[22px]"
              >
                Luxury Interior Design Studio
              </motion.span>
              <span className="mt-1 hidden text-[8px] font-semibold uppercase tracking-[0.32em] text-[#7A5610] sm:block">
                Bespoke Architecture · Interiors
              </span>
            </div>
          </a>

          {/* Center: Clean Single-Page Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center justify-self-center gap-4 lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              if (link.label === "About") {
                return (
                  <button
                    key={link.label}
                    type="button"
                    aria-expanded={aboutBarOpen}
                    onClick={() => setAboutBarOpen((prev) => !prev)}
                    className={`group relative inline-flex items-center gap-1 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 cursor-pointer ${
                      aboutBarOpen
                        ? "text-[#7A5610]"
                        : "text-[#1A1A1A] hover:text-[#7A5610]"
                    }`}
                  >
                    <span>About</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-300 ${
                        aboutBarOpen ? "rotate-180 text-[#7A5610]" : ""
                      }`}
                    />
                    <span
                      className={`bg-gold-hairline absolute -bottom-1.5 left-0 h-[1px] w-full origin-left transition-transform duration-400 ${
                        aboutBarOpen
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </button>
                );
              }
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setAboutBarOpen(false)}
                  className="group relative whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A] transition-colors duration-300 hover:text-[#7A5610]"
                >
                  {link.label}
                  <span className="bg-gold-hairline absolute -bottom-1.5 left-0 h-[1px] w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </a>
              );
            })}
          </nav>

          {/* Right: Golden "Book a Consultation" Button + Mobile Trigger */}
          <div className="flex items-center justify-end gap-2.5 justify-self-end">
            <button
              type="button"
              onClick={() => {
                setAboutBarOpen(false);
                onOpenBooking({ source: "Sticky Header CTA" });
              }}
              className="btn-gold-primary hidden items-center gap-1.5 whitespace-nowrap px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] sm:inline-flex xl:px-5 xl:text-[10.5px] cursor-pointer"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="gold-frame inline-flex h-10 w-10 items-center justify-center bg-white text-[#0B0B0B] lg:hidden cursor-pointer"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
        {/* Bottom Scroll-Linked Golden Progress Line + Arrowhead Tip */}
        <div
          aria-hidden="true"
          className="relative h-[2.5px] w-full overflow-visible bg-[#D4BE85]/28"
        >
          <motion.div
            style={{ width: lineWidth }}
            className="header-gold-rail relative h-full"
          >
            {/* Leading Golden Arrow Indicator (points right while scrolling, turns down at end) */}
            <span
              className={`pointer-events-none absolute top-1/2 flex h-[14px] w-[14px] -translate-y-1/2 items-center justify-center transition-all duration-300 ${
                atBottom ? "right-[1px] rotate-90" : "-right-[7px] rotate-0"
              }`}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="drop-shadow-[0_1px_4px_rgba(184,138,30,0.65)]"
              >
                <path
                  d="M2 1.5L10 6L2 10.5L4.2 6L2 1.5Z"
                  fill="#D4AF37"
                  stroke="#7A520B"
                  strokeWidth="0.6"
                />
              </svg>
            </span>
          </motion.div>
        </div>
      </motion.header>

      {/* Compact Sleek Sticky 'About' Sub-Header Strip */}
      <AnimatePresence>
        {aboutBarOpen ? (
          <motion.aside
            key="about-sticky-subheader"
            aria-label="About summary bar"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_ARCHITECTURAL }}
            className="fixed inset-x-0 top-[74px] z-[48] border-b border-[#D4AF37]/65 bg-gradient-to-r from-[#1A140A] via-[#261D0D] to-[#132922] text-white shadow-[0_14px_34px_-18px_rgba(0,0,0,0.6)]"
          >
            <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-5 py-3 sm:px-8 lg:px-12">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] font-light text-[#F5ECD4]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#F2DC84]" />
                  <span>
                    <strong className="font-semibold text-[#F2DC84]">Offer:</strong>{" "}
                    Residential &amp; Commercial Turnkey
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-[#6EE7B7]" />
                  <span>
                    <strong className="font-semibold text-[#F2DC84]">Included:</strong>{" "}
                    BOQ · Samples · Supervision
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <X className="h-3.5 w-3.5 text-[#FCA5A5]" />
                  <span>No hidden charges · No unapproved swaps</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="font-semibold text-[#F2DC84]">Book:</span>
                  <span>Tap Book → Select BHK → Reply 24h</span>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href="#about"
                  onClick={() => setAboutBarOpen(false)}
                  className="inline-flex items-center gap-1 border border-[#D4AF37]/55 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F2DC84] hover:border-[#FCF0A8] hover:text-white"
                >
                  <span>Full About</span>
                  <ArrowDown className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setAboutBarOpen(false)}
                  aria-label="Close about bar"
                  className="inline-flex h-7 w-7 items-center justify-center border border-[#D4AF37]/45 text-[#F2DC84] hover:border-[#FCF0A8] hover:text-white cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {/* Pure Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.5, ease: EASE_ARCHITECTURAL }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#EEF1F5] px-6 py-6 sm:px-10"
          >
            <div className="flex items-center justify-between border-b border-[#D4DCE6] pb-5">
              <div className="flex items-center gap-3">
                <BrandMark logoSrc={logoSrc} size={36} />
                <span className="font-serif text-[20px] font-medium tracking-[0.06em] text-[#0B0B0B]">
                  {BRAND.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="gold-frame inline-flex h-10 w-10 items-center justify-center bg-white text-[#0B0B0B] cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <nav
              className="flex flex-col gap-5 py-6 overflow-y-auto"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: 0.08 + idx * 0.045,
                    duration: 0.48,
                    ease: EASE_ARCHITECTURAL,
                  }}
                >
                  {link.label === "About" ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        setAboutBarOpen(true);
                      }}
                      className="group flex w-full items-baseline justify-between border-b border-[#D4DCE6] pb-3.5 text-left cursor-pointer"
                    >
                      <span className="font-serif text-[32px] font-light text-[#0B0B0B] group-hover:text-[#7A5610]">
                        About &amp; Process
                      </span>
                      <span className="text-[11px] font-medium tracking-[0.2em] text-[#8A6414]">
                        0{idx + 1}
                      </span>
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-baseline justify-between border-b border-[#D4DCE6] pb-3.5"
                    >
                      <span className="font-serif text-[32px] font-light text-[#0B0B0B] transition-colors group-hover:text-[#7A5610]">
                        {link.label}
                      </span>
                      <span className="text-[11px] font-medium tracking-[0.2em] text-[#8A6414]">
                        0{idx + 1}
                      </span>
                    </a>
                  )}
                </motion.div>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#D4DCE6] pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking({ source: "Mobile Menu CTA" });
                }}
                className="btn-gold-primary flex w-full items-center justify-center gap-2 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] cursor-pointer"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
