"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ATELIER_SERVICES } from "@/lib/content";
import { EASE_ARCHITECTURAL } from "@/lib/motion";
import { EditorialPlate } from "./EditorialPlate";

interface AtelierMenuSectionProps {
  images: Record<string, string>;
  onOpenBooking: (preset?: { source?: string; projectType?: string }) => void;
}

export function AtelierMenuSection({
  images,
  onOpenBooking,
}: AtelierMenuSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = ATELIER_SERVICES[activeIndex];
  const slotKey = activeService.image.replace("/images/", "").replace(/\.[^.]+$/, "");

  return (
    <section
      id="atelier"
      className="relative border-t border-[#D4DCE6] bg-[#E6EBF1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#E8E8E8] pb-10 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
              02 — The Atelier Menu
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.8vw,4rem)] font-light leading-[1.06] text-[#0B0B0B]">
              Signature{" "}
              <span className="text-gold-metallic italic">Disciplines</span>
            </h2>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="max-w-[400px] text-[14px] font-light leading-[1.75] text-[#404040]"
          >
            Select a practice pillar to inspect architectural deliverables, timelines,
            and centered gallery vignettes.
          </p>
        </div>

        {/* Primary 2-Block Services Showcase: Residential (Royal Gold) & Commercial (Emerald) — No Book Buttons */}
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {[
            {
              index: "01",
              title: "Residential",
              subtitle: "Luxury Homes, Penthouses & Private Villas",
              desc: "Serene living rooms, sculptural dining salons, primary suites, and custom kitchens tailored around daylight, calm proportion, and refined brushed gold detailing.",
              tags: ["Villas & Penthouses", "Living & Dining", "Custom Suites"],
              slot: "service-residential",
              alt: "Luxury pure white residential salon with curved fireplace and metallic gold hearth trim",
              cardClass: "card-emerald",
              eyebrowClass: "text-[#F2DC84]",
              titleClass: "text-white",
              descClass: "text-[#D3E4DD]",
              tagClass: "border-[#2D5A4B] bg-[#14352B] text-[#E6F4EE]",
              badgeClass: "border-[#D4AF37]/55 bg-[#081813]/90 text-[#F2DC84]",
            },
            {
              index: "02",
              title: "Commercial",
              subtitle: "Flagship Offices, Clinics, Hotels & Showrooms",
              desc: "High-impact brand sanctuaries engineered for arrival ritual, acoustic comfort, and seamless client flow—from executive suites to luxury hospitality lobbies.",
              tags: ["Executive Offices", "Luxury Clinics", "Boutique Hotels"],
              slot: "service-hospitality",
              alt: "Luxury pure white commercial reception lobby with curved marble desk and gold base",
              cardClass: "card-espresso",
              eyebrowClass: "text-[#F2DC84]",
              titleClass: "text-white",
              descClass: "text-[#EFE5DA]",
              tagClass: "border-[#543D28] bg-[#26190E] text-[#F5ECD4]",
              badgeClass: "border-[#D4AF37]/55 bg-[#140D07]/90 text-[#F2DC84]",
            },
          ].map((block, idx) => (
            <article
              key={block.title}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className={`${block.cardClass} group flex flex-col overflow-hidden`}
            >
              <div className="bg-gold-hairline h-[2px] w-full" />
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
                <EditorialPlate
                  src={images[block.slot]}
                  slot={block.slot}
                  alt={block.alt}
                  className="transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <span
                  className={`absolute left-4 top-4 border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] backdrop-blur-sm ${block.badgeClass}`}
                >
                  Service {block.index}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${block.eyebrowClass}`}
                >
                  {block.subtitle}
                </span>
                <h3
                  className={`mt-2 font-serif text-[32px] font-light leading-tight sm:text-[38px] ${block.titleClass}`}
                >
                  {block.title}
                </h3>
                <p
                  className={`mt-3 text-[14px] font-light leading-[1.8] ${block.descClass}`}
                >
                  {block.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {block.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`border px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] ${block.tagClass}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Split Editorial Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Curated Service Menu List */}
          <div className="lg:col-span-6">
            {ATELIER_SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  data-aos="fade-up"
                  data-aos-delay={idx * 70}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full flex-col border-b border-[#E5E5E5] py-7 text-left transition-colors duration-400 cursor-pointer ${
                    idx === 0 ? "border-t border-[#E5E5E5]" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-[11px] font-medium tracking-[0.22em] transition-colors ${
                          isActive ? "text-[#8A6414]" : "text-[#737373]"
                        }`}
                      >
                        {service.index}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-[28px] font-light leading-tight transition-colors sm:text-[34px] ${
                            isActive
                              ? "text-[#0B0B0B]"
                              : "text-[#525252] group-hover:text-[#0B0B0B]"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] font-light text-[#666666]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`mt-2 inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-400 ${
                        isActive
                          ? "border-[#C6972C] bg-[#FFFFFF] text-[#7A5610]"
                          : "border-[#E5E5E5] text-[#737373]"
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>

                  {/* Animated Expand Detail */}
                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        key="detail"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
                        className="overflow-hidden pl-9 sm:pl-10"
                      >
                        <p className="mt-4 max-w-[500px] text-[14px] font-light leading-[1.75] text-[#404040]">
                          {service.description}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.deliverables.map((item) => (
                            <span
                              key={item}
                              className="border border-[#E5E5E5] bg-white px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#333333]"
                            >
                              {item}
                            </span>
                          ))}
                          <span className="border border-[#D4AF37]/40 bg-white px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#7A5610]">
                            {service.timeline}
                          </span>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>

            {/* Right: Centered Editorial Preview Frame */}
          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="card-charcoal p-3 sm:p-4">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.55, ease: EASE_ARCHITECTURAL }}
                    className="h-full w-full"
                  >
                    <EditorialPlate
                      src={images[slotKey]}
                      slot={slotKey}
                      alt={activeService.alt}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[#363638] px-1 pt-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F2DC84]">
                    Commission {activeService.index} · {activeService.timeline}
                  </span>
                  <p className="mt-1 font-serif text-[20px] font-normal text-white">
                    {activeService.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      source: "Atelier Menu",
                      projectType: activeService.title,
                    })
                  }
                  className="btn-gold-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] cursor-pointer"
                >
                  <span>Inquire</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
