"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE_ARCHITECTURAL, EASE_SHUTTER, HERO_SEQUENCE } from "@/lib/motion";
import { EditorialPlate } from "./EditorialPlate";

interface HeroSectionProps {
  heroSrc?: string;
  onOpenBooking: (preset?: { source?: string }) => void;
}

export function HeroSection({ heroSrc, onOpenBooking }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScaleScroll = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.78], [0, 32]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="interior design studio hero"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-white pt-[74px]"
    >
      {/* Full-Bleed Animated Background Reveal Layer — Top-to-Bottom Wipe */}
      <motion.div
        initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{
          delay: 0.0,
          duration: 1.05,
          ease: EASE_SHUTTER,
        }}
        style={{ y: bgY, scale: bgScaleScroll }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.div
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{
            delay: HERO_SEQUENCE.imageScale.delay,
            duration: 1.35,
            ease: EASE_ARCHITECTURAL,
          }}
          className="h-full w-full"
        >
          <EditorialPlate
            src={heroSrc}
            slot="hero-atelier"
            alt="Luxury pure white architectural living gallery with metallic gold ring chandelier"
            priority
          />
        </motion.div>
      </motion.div>

      {/* Top-to-Bottom Choreographed Text Reveal Sequence — Zero Blur, Zero Fog over Photo */}
      <motion.div
        style={{ opacity: copyOpacity, y: copyY }}
        className="relative z-20 mx-auto flex w-full max-w-[1060px] flex-col items-center px-6 pb-24 pt-12 text-center sm:px-10"
      >
        {/* Step 1–3: Line-Masked Heading — Razor Sharp Crisp White & Luminous Gold Over Sunset Photo */}
        <h1
          style={{
            textShadow: "0 2px 14px rgba(10,8,5,0.62), 0 1px 3px rgba(0,0,0,0.7)",
          }}
          className="font-serif text-[clamp(2.45rem,6.5vw,5.65rem)] font-medium leading-[1.03] tracking-[-0.02em] text-white"
        >
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                delay: 0.42,
                duration: 0.78,
                ease: EASE_ARCHITECTURAL,
              }}
              className="block"
            >
              Designing Spaces
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                delay: 0.58,
                duration: 0.8,
                ease: EASE_ARCHITECTURAL,
              }}
              className="block"
            >
              That Reflect
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-2">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{
                delay: 0.74,
                duration: 0.86,
                ease: EASE_ARCHITECTURAL,
              }}
              style={{ textShadow: "none" }}
              className="text-gold-light block italic font-semibold drop-shadow-[0_2px_10px_rgba(10,8,5,0.75)]"
            >
              Your Lifestyle.
            </motion.span>
          </span>
        </h1>

        {/* Step 4: Clean Luxury Serif Sub-Heading — Stylish Black Text, Zero Box or Effect */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.94,
            duration: 0.7,
            ease: EASE_ARCHITECTURAL,
          }}
          style={{
            textShadow: "0 1px 2px rgba(255,255,255,0.82)",
          }}
          className="font-serif mt-7 max-w-[650px] text-[19.5px] font-semibold italic leading-[1.58] tracking-[0.02em] text-[#090909] sm:text-[23.5px]"
        >
          Luxury residential sanctuaries &amp; bespoke commercial interiors —
          sculpted for timeless, elevated living.
        </motion.p>

        {/* Step 5: High-Converting Dual CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.12,
            duration: 0.68,
            ease: EASE_ARCHITECTURAL,
          }}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-5"
        >
          <button
            type="button"
            onClick={() => onOpenBooking({ source: "Hero Primary CTA" })}
            className="btn-gold-primary flex w-full items-center justify-center gap-2.5 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] sm:w-auto cursor-pointer"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <a
            href="#portfolio"
            className="gold-frame btn-gold-outline flex w-full items-center justify-center gap-2.5 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.24em] sm:w-auto"
          >
            <span>Explore Portfolio</span>
          </a>
        </motion.div>
      </motion.div>

      {/* Center Minimal Scroll Line */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 1.24,
          duration: 0.7,
          ease: EASE_ARCHITECTURAL,
        }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center pb-5 sm:pb-7"
      >
        <a
          href="#about"
          className="pointer-events-auto flex flex-col items-center gap-2"
          aria-label="Scroll down"
        >
          <span
            style={{ textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
            className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#F2DC84]"
          >
            Scroll
          </span>
          <span className="relative h-9 w-[1px] overflow-hidden bg-[#D4DCE6]">
            <span className="bg-gold-metallic animate-scroll-line absolute inset-0" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
