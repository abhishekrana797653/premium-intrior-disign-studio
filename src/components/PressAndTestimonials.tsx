"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PRESS_PUBLICATIONS, TESTIMONIALS } from "@/lib/content";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

export function PressAndTestimonials() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  const handlePrev = () => {
    setActive((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActive((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="media"
      className="relative overflow-hidden border-t border-[#D4DCE6] bg-[#E6EBF1] py-24 sm:py-32"
    >
      {/* Editorial Press Ticker */}
      <div className="border-b border-[#E8E8E8] pb-12">
        <p className="mb-8 text-center text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
          08 — Featured In &amp; Client Perspectives
        </p>
        <div className="relative overflow-hidden">
          <div className="animate-marquee items-center gap-16">
            {[...PRESS_PUBLICATIONS, ...PRESS_PUBLICATIONS].map((pub, idx) => (
              <span
                key={`${pub}-${idx}`}
                className="flex items-center gap-16 whitespace-nowrap font-serif text-[20px] font-light tracking-[0.2em] text-[#262626]/70 sm:text-[24px]"
              >
                <span>{pub}</span>
                <span className="bg-gold-metallic h-1.5 w-1.5 rotate-45 opacity-80" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Centered Editorial Quote Carousel */}
      <div className="mx-auto mt-20 max-w-[960px] px-5 text-center sm:px-8">
        <span className="text-gold-metallic block font-serif text-[72px] leading-none">
          “
        </span>

        <div className="min-h-[180px] sm:min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.author}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.48, ease: EASE_ARCHITECTURAL }}
            >
              <blockquote className="font-serif text-[clamp(1.45rem,3vw,2.4rem)] font-light italic leading-[1.42] text-[#0B0B0B]">
                {current.quote}
              </blockquote>
              <div className="mt-8 flex flex-col items-center gap-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0B0B0B]">
                  {current.author}
                </span>
                <span className="text-[11px] tracking-[0.18em] text-[#7A5610]">
                  {current.project} · {current.city}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Minimal Navigation Controls */}
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="gold-frame inline-flex h-10 w-10 items-center justify-center bg-white text-[#0B0B0B] transition-transform hover:-translate-x-0.5 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                aria-label={`View quote from ${t.author}`}
                onClick={() => setActive(idx)}
                className={`h-[2px] transition-all duration-400 cursor-pointer ${
                  idx === active ? "bg-gold-metallic w-10" : "w-5 bg-[#DCDCDC]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="gold-frame inline-flex h-10 w-10 items-center justify-center bg-white text-[#0B0B0B] transition-transform hover:translate-x-0.5 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
