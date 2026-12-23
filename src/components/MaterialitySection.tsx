"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MATERIAL_SWATCHES } from "@/lib/content";
import { AOS_STAGGER_MS, EASE_ARCHITECTURAL } from "@/lib/motion";
import { EditorialPlate } from "./EditorialPlate";

interface MaterialitySectionProps {
  images: Record<string, string>;
}

export function MaterialitySection({ images }: MaterialitySectionProps) {
  const [selectedId, setSelectedId] = useState(MATERIAL_SWATCHES[0].id);
  const selected =
    MATERIAL_SWATCHES.find((m) => m.id === selectedId) ?? MATERIAL_SWATCHES[0];

  return (
    <section
      id="materiality"
      className="relative border-t border-[#D4DCE6] bg-[#E6EBF1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
              06 — Tactile Specification
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.06] text-[#0B0B0B]">
              Materiality &amp;{" "}
              <span className="text-gold-metallic italic">Light Physics</span>
            </h2>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="90"
            className="max-w-[400px] text-[14px] font-light leading-[1.75] text-[#404040]"
          >
            Every slab, plaster batch, and satin brass flute is vetted strictly under
            5600K daylight to preserve zero-ivory optical purity.
          </p>
        </div>

        {/* 4 Centered Macro Swatch Cards */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {MATERIAL_SWATCHES.map((swatch, idx) => {
            const slotKey = swatch.image
              .replace("/images/", "")
              .replace(/\.[^.]+$/, "");
            const isSelected = swatch.id === selectedId;
            return (
              <button
                key={swatch.id}
                type="button"
                data-aos="fade-up"
                data-aos-delay={idx * AOS_STAGGER_MS}
                onClick={() => setSelectedId(swatch.id)}
                className={`group flex flex-col overflow-hidden text-left transition-all duration-500 cursor-pointer ${
                  isSelected
                    ? "card-charcoal"
                    : "border border-[#CBD5E1] bg-[#F2F5FA] text-[#0B0B0B] hover:border-[#C6972C]/75 hover:bg-[#EAEFF7]"
                }`}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
                  <EditorialPlate
                    src={images[slotKey]}
                    slot={slotKey}
                    alt={swatch.alt}
                    className="transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <span
                    className={`absolute left-3 top-3 border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] ${
                      isSelected
                        ? "border-[#D4AF37]/55 bg-[#101012]/90 text-[#F2DC84]"
                        : "border-[#CBD5E1] bg-white/95 text-[#1C1508]"
                    }`}
                  >
                    {swatch.code}
                  </span>
                </div>
                <div className="flex flex-col p-4 sm:p-5">
                  <span
                    className={`font-serif text-[20px] font-normal leading-tight sm:text-[22px] ${
                      isSelected ? "text-white" : "text-[#0B0B0B]"
                    }`}
                  >
                    {swatch.name}
                  </span>
                  <span
                    className={`mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                      isSelected ? "text-[#F2DC84]" : "text-[#7D5D17]"
                    }`}
                  >
                    {swatch.origin}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Selected Specification Bar — Deep Espresso Bronze */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="card-espresso mt-8 p-6 sm:p-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.38, ease: EASE_ARCHITECTURAL }}
              className="grid grid-cols-1 items-center gap-6 md:grid-cols-12"
            >
              <div className="md:col-span-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F2DC84]">
                  Active Swatch · {selected.code}
                </span>
                <h3 className="mt-1.5 font-serif text-[28px] font-light text-white">
                  {selected.name}
                </h3>
              </div>
              <div className="grid grid-cols-1 gap-4 border-t border-[#4A3523] pt-4 sm:grid-cols-2 md:col-span-8 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#CDB7A3]">
                    Finish Specification
                  </span>
                  <p className="mt-1 text-[13.5px] font-medium text-white">
                    {selected.finish}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#CDB7A3]">
                    Studio Curation Note
                  </span>
                  <p className="mt-1 text-[13.5px] font-light leading-[1.65] text-[#EFE5DA]">
                    {selected.note}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
