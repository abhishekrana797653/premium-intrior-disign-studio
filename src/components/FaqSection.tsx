"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/content";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative border-t border-[#D4DCE6] bg-[#E6EBF1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[960px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 text-center">
          <span
            data-aos="fade-up"
            className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]"
          >
            Frequently Asked Questions
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="70"
            className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,3.8rem)] font-light leading-[1.08] text-[#0B0B0B]"
          >
            Studio <span className="text-gold-metallic italic">FAQ</span>
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const faqTones = [
              { card: "card-charcoal", div: "border-[#363638]", iconBg: "bg-[#262629]" },
              { card: "card-emerald", div: "border-[#1F4A3C]", iconBg: "bg-[#14352B]" },
              { card: "card-espresso", div: "border-[#4A3523]", iconBg: "bg-[#26190E]" },
            ];
            const tone = faqTones[idx % faqTones.length];
            return (
              <div
                key={item.question}
                data-aos="fade-up"
                data-aos-delay={idx * 45}
                className={`${tone.card} overflow-hidden`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6 cursor-pointer"
                >
                  <span className="font-serif text-[21px] font-light leading-snug text-white sm:text-[24px]">
                    {item.question}
                  </span>
                  <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#D4AF37]/60 ${tone.iconBg} text-[#F2DC84]`}>
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35, ease: EASE_ARCHITECTURAL }}
                      className="overflow-hidden"
                    >
                      <div className={`border-t ${tone.div} px-6 py-5 sm:px-8 sm:pb-6`}>
                        <p className="text-[14px] font-light leading-[1.82] text-[#E5E2DB]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
