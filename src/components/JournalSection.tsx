"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { JOURNAL_ENTRIES, type JournalEntry } from "@/lib/content";
import { AOS_STAGGER_MS, EASE_ARCHITECTURAL } from "@/lib/motion";
import { EditorialPlate } from "./EditorialPlate";

interface JournalSectionProps {
  images: Record<string, string>;
}

export function JournalSection({ images }: JournalSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<JournalEntry | null>(null);

  return (
    <section
      id="blog"
      className="relative border-t border-[#D4DCE6] bg-[#EEF1F5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#E8E8E8] pb-10 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
              09 — Blog &amp; Editorial Insights
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.06] text-[#0B0B0B]">
              The Studio <span className="text-gold-metallic italic">Blog</span>
            </h2>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="90"
            className="max-w-[390px] text-[14px] font-light leading-[1.75] text-[#404040]"
          >
            Essays on neutral daylight calibration, architectural silence, and the
            discipline of brushed metallic surfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {JOURNAL_ENTRIES.map((entry, idx) => {
            const slotKey = entry.image
              .replace("/images/", "")
              .replace(/\.[^.]+$/, "");
            const tones = [
              { card: "card-espresso", light: false, cat: "text-[#F2DC84]", date: "text-[#CDB7A3]", body: "text-[#EFE5DA]" },
              { card: "card-emerald", light: false, cat: "text-[#F2DC84]", date: "text-[#A7CBC0]", body: "text-[#D7E6E0]" },
              { card: "card-charcoal", light: false, cat: "text-[#F2DC84]", date: "text-[#B5B5BA]", body: "text-[#E5E5E7]" },
            ];
            const tone = tones[idx % tones.length];
            return (
              <article
                key={entry.title}
                data-aos="fade-up"
                data-aos-delay={idx * AOS_STAGGER_MS}
                className={`${tone.card} group flex flex-col overflow-hidden ${
                  idx === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedArticle(entry)}
                  className="flex flex-1 flex-col text-left cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
                    <EditorialPlate
                      src={images[slotKey]}
                      slot={slotKey}
                      alt={entry.alt}
                      className="transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.24em]">
                      <span className={`font-semibold ${tone.cat}`}>{entry.category}</span>
                      <span className={tone.date}>
                        {entry.date} · {entry.readTime}
                      </span>
                    </div>
                    <h3 className={`mt-3 font-serif text-[25px] font-light leading-[1.2] transition-colors sm:text-[27px] ${tone.light ? "text-[#171206] group-hover:text-[#7A5610]" : "text-white group-hover:text-[#F2DC84]"}`}>
                      {entry.title}
                    </h3>
                    <p className={`mt-3 text-[13.5px] font-light leading-[1.78] ${tone.body}`}>
                      {entry.excerpt}
                    </p>
                    <span className={`mt-auto inline-flex items-center gap-1.5 border-b border-transparent pt-5 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.24em] transition-all ${tone.cat} ${tone.light ? "group-hover:border-[#7A5610]" : "group-hover:border-[#F2DC84]"}`}>
                      <span>Read Essay</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Article Quick-Read Drawer Modal */}
      <AnimatePresence>
        {selectedArticle ? (
          <motion.div
            key="journal-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-white/80 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
              onClick={(e) => e.stopPropagation()}
              className="gold-frame relative max-h-[85vh] w-full max-w-[700px] overflow-y-auto bg-white p-7 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.22)] sm:p-11"
            >
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close essay"
                className="gold-frame absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center bg-white text-[#0B0B0B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7A5610]">
                {selectedArticle.category} · {selectedArticle.date}
              </span>
              <h3 className="mt-3 pr-10 font-serif text-[32px] font-light leading-[1.15] text-[#0B0B0B] sm:text-[38px]">
                {selectedArticle.title}
              </h3>
              <div className="bg-gold-hairline my-6 h-[1px] w-20" />
              <div className="space-y-4 text-[15px] font-light leading-[1.9] text-[#333333]">
                <p>{selectedArticle.excerpt}</p>
                <p>
                  When designing optical pure-white environments, even a subtle yellow
                  undertone shifts wall planes toward muted ivory under afternoon sun.
                  By specifying zero-pigment lime plaster paired with calibrated 5600K
                  architectural fixtures, every shadow remains cool neutral grey while
                  brushed 24K gold brass inlays supply natural visual warmth.
                </p>
                <p>
                  Our studio tests every stone block, upholstery weave, and directional
                  satin metal sample under morning, zenithal, and dusk spectral profiles
                  prior to fabrication sign-off.
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
