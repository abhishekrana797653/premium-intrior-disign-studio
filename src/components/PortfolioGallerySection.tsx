"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

export interface GalleryPhoto {
  name: string;
  src: string;
  isCustom: boolean;
}

interface PortfolioGallerySectionProps {
  gallery: GalleryPhoto[];
}

/**
 * Pure Images-Only Portfolio Gallery — zero overlaid captions, zero clutter.
 * Automatically renders any photo placed in public/images/portfolio/.
 */
export function PortfolioGallerySection({ gallery }: PortfolioGallerySectionProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const activePhoto = lightboxIdx !== null ? gallery[lightboxIdx] : null;

  return (
    <section
      id="portfolio"
      className="relative border-t border-[#D4DCE6] bg-[#E6EBF1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span
            data-aos="fade-up"
            className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]"
          >
            Portfolio Gallery
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="70"
            className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.06] text-[#0B0B0B]"
          >
            Our <span className="text-gold-metallic italic">Portfolio</span>
          </h2>
        </div>

        {/* Pure Images Grid Only — Zero Text Over Photos, Mixed Frame Tones */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {gallery.map((item, idx) => {
            const frameTones = ["card-charcoal", "card-emerald", "card-espresso"];
            const frameClass = frameTones[idx % frameTones.length];
            return (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                data-aos="fade-up"
                data-aos-delay={Math.min(idx, 6) * 50}
                onClick={() => setLightboxIdx(idx)}
                aria-label={`View ${item.name}`}
                className={`${frameClass} group relative aspect-[4/3] w-full overflow-hidden p-2 cursor-pointer`}
              >
                <div className="h-full w-full overflow-hidden bg-white">
                  <img
                    src={item.src}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Click-to-Zoom Lightbox */}
      <AnimatePresence>
        {activePhoto ? (
          <motion.div
            key="home-portfolio-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#070C16]/90 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close image preview"
              className="fixed right-5 top-5 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D4AF37]/70 bg-[#0F1829] text-[#F8E89A] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
              src={activePhoto.src}
              alt={activePhoto.name}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86svh] max-w-[92vw] border border-[#D4AF37]/50 object-contain shadow-2xl"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
