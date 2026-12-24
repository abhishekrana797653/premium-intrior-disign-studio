"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { FAQ_ITEMS, type FaqItem } from "@/lib/content";
import { CARD_STACK_CONFIG } from "@/lib/motion";

interface FaqStackCardProps {
  item: FaqItem;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const FAQ_CARD_THEMES = [
  {
    card: "card-charcoal",
    divider: "border-[#363638]",
    badge: "border-[#D4AF37]/55 bg-[#101012]/90 text-[#F2DC84]",
    muted: "text-[#B5B5BA]",
    body: "text-[#E5E5E7]",
  },
  {
    card: "card-emerald",
    divider: "border-[#1F4A3C]",
    badge: "border-[#D4AF37]/55 bg-[#081813]/90 text-[#F2DC84]",
    muted: "text-[#A7CBC0]",
    body: "text-[#D7E6E0]",
  },
  {
    card: "card-espresso",
    divider: "border-[#4A3523]",
    badge: "border-[#D4AF37]/55 bg-[#140D07]/90 text-[#F2DC84]",
    muted: "text-[#CDB7A3]",
    body: "text-[#EFE5DA]",
  },
  {
    card: "card-obsidian",
    divider: "border-[#1F2E46]",
    badge: "border-[#D4AF37]/55 bg-[#0B1220]/90 text-[#F2DC84]",
    muted: "text-[#94A3B8]",
    body: "text-[#CBD5E1]",
  },
] as const;

function FaqStackCard({ item, index, total, progress }: FaqStackCardProps) {
  const targetScale = Math.max(
    CARD_STACK_CONFIG.minScale,
    1 - (total - 1 - index) * 0.022
  );
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);
  const overlayOpacity = useTransform(
    progress,
    [startRange, 1],
    [0, Math.min(0.14, (total - 1 - index) * 0.024)]
  );

  const stickyTopDesktop = CARD_STACK_CONFIG.topOffsetDesktopPx + index * 16;
  const stickyTopMobile = CARD_STACK_CONFIG.topOffsetMobilePx + index * 10;
  const theme = FAQ_CARD_THEMES[index % FAQ_CARD_THEMES.length];
  const indexLabel = `0${index + 1}`;
  const totalLabel = `0${total}`;

  return (
    <div
      className="sticky"
      style={{
        top: `clamp(${stickyTopMobile}px, 11vh, ${stickyTopDesktop}px)`,
        zIndex: index + 1,
        marginBottom: index === total - 1 ? "0px" : "clamp(2.5rem, 11vh, 6rem)",
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className={`${theme.card} relative overflow-hidden will-change-transform`}
      >
        {/* Subtle depth tint as subsequent FAQ cards glide over */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#0B0A09]"
        />

        {/* Metallic Gold Top Hairline Bar */}
        <div className="bg-gold-hairline h-[2px] w-full" />

        <div className="flex min-h-[250px] flex-col justify-between p-6 sm:min-h-[280px] sm:p-10 lg:p-12">
          <div>
            <div
              className={`flex items-center justify-between gap-4 border-b ${theme.divider} pb-4`}
            >
              <span
                className={`inline-block border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.26em] ${theme.badge}`}
              >
                {indexLabel} / {totalLabel}
              </span>
              <span
                className={`text-[10px] font-medium uppercase tracking-[0.24em] ${theme.muted}`}
              >
                Studio Client Guide
              </span>
            </div>

            <h3 className="mt-6 font-serif text-[clamp(1.55rem,2.8vw,2.35rem)] font-light leading-[1.2] text-white">
              {item.question}
            </h3>

            <p
              className={`mt-4 max-w-[780px] text-[14.5px] font-light leading-[1.85] sm:text-[16px] ${theme.body}`}
            >
              {item.answer}
            </p>
          </div>

          <div
            className={`mt-8 flex items-center justify-between border-t ${theme.divider} pt-4`}
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F2DC84]">
              Question {indexLabel}
            </span>
            <span className={`text-[11px] font-light ${theme.muted}`}>
              {index < total - 1
                ? "Scroll to reveal next ↓"
                : "End of Client FAQ"}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function FaqSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="faq"
      className="relative border-t border-[#D4DCE6] bg-[#E6EBF1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-20 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
              Frequently Asked Questions · Card Stack Flow
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] font-light leading-[1.06] text-[#0B0B0B]">
              Studio <span className="text-gold-metallic italic">FAQ</span>
            </h2>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="90"
            className="max-w-[380px] text-[14px] font-light leading-[1.75] text-[#404040]"
          >
            Scroll smoothly through each stacked client guide card — timelines,
            turnkey scope, and consultation clarity.
          </p>
        </div>

        {/* Sticky Card Stack Track — Matches Section 03 Behavior */}
        <div ref={stackRef} className="relative pb-6">
          {FAQ_ITEMS.map((item, idx) => (
            <FaqStackCard
              key={item.question}
              item={item}
              index={idx}
              total={FAQ_ITEMS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
