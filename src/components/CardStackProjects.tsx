"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, X } from "lucide-react";
import { STACK_PROJECTS, type StackProject } from "@/lib/content";
import { CARD_STACK_CONFIG, EASE_ARCHITECTURAL } from "@/lib/motion";
import { EditorialPlate } from "./EditorialPlate";

interface CardStackProjectsProps {
  images: Record<string, string>;
  onOpenBooking: (preset?: { source?: string; projectType?: string }) => void;
}

interface SingleStackCardProps {
  project: StackProject;
  index: number;
  total: number;
  progress: MotionValue<number>;
  imageSrc?: string;
  onOpenCaseStudy: () => void;
}

function StackCard({
  project,
  index,
  total,
  progress,
  imageSrc,
  onOpenCaseStudy,
}: SingleStackCardProps) {
  const slotKey = project.image.replace("/images/", "").replace(/\.[^.]+$/, "");
  const targetScale = Math.max(
    CARD_STACK_CONFIG.minScale,
    1 - (total - 1 - index) * CARD_STACK_CONFIG.scaleStep
  );
  const startRange = index / total;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);
  const overlayOpacity = useTransform(
    progress,
    [startRange, 1],
    [0, (total - 1 - index) * 0.025]
  );

  const stickyTopDesktop =
    CARD_STACK_CONFIG.topOffsetDesktopPx + index * CARD_STACK_CONFIG.topOffsetStepPx;
  const stickyTopMobile =
    CARD_STACK_CONFIG.topOffsetMobilePx + index * CARD_STACK_CONFIG.topOffsetMobileStepPx;

  const cardThemes = [
    { card: "card-emerald", light: false, divider: "border-[#1F4A3C]", muted: "text-[#A7CBC0]", body: "text-[#D7E6E0]", accent: "text-[#F2DC84]", badge: "bg-[#081813]/90 border-[#D4AF37]/55 text-[#F2DC84]", btnBg: "bg-[#14352B]" },
    { card: "card-espresso", light: false, divider: "border-[#4A3523]", muted: "text-[#CDB7A3]", body: "text-[#EFE5DA]", accent: "text-[#F2DC84]", badge: "bg-[#140D07]/90 border-[#D4AF37]/55 text-[#F2DC84]", btnBg: "bg-[#2C1E12]" },
    { card: "card-charcoal", light: false, divider: "border-[#363638]", muted: "text-[#B5B5BA]", body: "text-[#E5E5E7]", accent: "text-[#F2DC84]", badge: "bg-[#101012]/90 border-[#D4AF37]/55 text-[#F2DC84]", btnBg: "bg-[#262629]" },
    { card: "card-obsidian", light: false, divider: "border-[#1F2E46]", muted: "text-[#94A3B8]", body: "text-[#CBD5E1]", accent: "text-[#F2DC84]", badge: "bg-[#0B1220]/90 border-[#D4AF37]/55 text-[#F2DC84]", btnBg: "bg-[#121D31]" },
  ];
  const theme = cardThemes[index % cardThemes.length];

  return (
    <div
      className="sticky"
      style={{
        top: `clamp(${stickyTopMobile}px, 10vh, ${stickyTopDesktop}px)`,
        zIndex: index + 1,
        marginBottom: index === total - 1 ? "0px" : "clamp(2rem, 8vh, 5.5rem)",
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className={`${theme.card} relative overflow-hidden will-change-transform`}
      >
        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-30 bg-[#0B0A09]"
        />

        <div className="bg-gold-hairline h-[2px] w-full" />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Image Column */}
          <button
            type="button"
            onClick={onOpenCaseStudy}
            className="group relative aspect-[16/10] w-full overflow-hidden bg-white text-left lg:col-span-7 lg:aspect-auto lg:min-h-[460px] cursor-pointer"
          >
            <EditorialPlate
              src={imageSrc}
              slot={slotKey}
              alt={project.alt}
              className="transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className={`absolute left-4 top-4 border px-3 py-1.5 backdrop-blur-sm sm:left-6 sm:top-6 ${theme.badge}`}>
              <span className="text-[10px] font-semibold uppercase tracking-[0.26em]">
                {project.index} / 0{total}
              </span>
            </div>
          </button>

          {/* Editorial Specification Column — Rotating Premium Luxury Tone */}
          <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-11">
            <div>
              <div className={`flex flex-wrap items-center justify-between gap-2 border-b ${theme.divider} pb-4 text-[10px] font-medium uppercase tracking-[0.24em] ${theme.muted}`}>
                <span>{project.typology}</span>
                <span className={`font-semibold ${theme.accent}`}>{project.year}</span>
              </div>

              <h3 className={`mt-6 font-serif text-[clamp(1.9rem,3.3vw,2.9rem)] font-light leading-[1.08] ${theme.light ? "text-[#171206]" : "text-white"}`}>
                {project.title}
              </h3>

              <div className={`mt-2.5 flex items-center gap-1.5 text-[12px] font-normal ${theme.body}`}>
                <MapPin className={`h-3.5 w-3.5 ${theme.light ? "text-[#8A6414]" : "text-[#F2DC84]"}`} />
                <span>{project.location}</span>
                <span className="mx-1.5 opacity-40">|</span>
                <span>{project.area}</span>
              </div>

              <p className={`mt-5 text-[14px] font-light leading-[1.8] ${theme.body}`}>
                {project.summary}
              </p>

              <ul className={`mt-6 space-y-2.5 border-t ${theme.divider} pt-5`}>
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className={`flex items-center gap-3 text-[12px] font-normal tracking-[0.04em] ${theme.light ? "text-[#261D09]" : "text-[#F5F2EB]"}`}
                  >
                    <span className="bg-gold-metallic h-[5px] w-[5px] rotate-45 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`mt-8 flex items-center justify-between border-t ${theme.divider} pt-5`}>
              <span className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${theme.accent}`}>
                Case Monograph
              </span>
              <button
                type="button"
                onClick={onOpenCaseStudy}
                className={`group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors cursor-pointer ${theme.light ? "text-[#171206] hover:text-[#7A5610]" : "text-white hover:text-[#F2DC84]"}`}
              >
                <span>View Case Study</span>
                <span className={`inline-flex h-8 w-8 items-center justify-center border border-[#D4AF37]/60 ${theme.btnBg}`}>
                  <ArrowUpRight className={`h-3.5 w-3.5 ${theme.light ? "text-[#7A5610]" : "text-[#F2DC84]"}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function CardStackProjects({
  images,
  onOpenBooking,
}: CardStackProjectsProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [activeProjectIdx, setActiveProjectIdx] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  const activeProject =
    activeProjectIdx !== null ? STACK_PROJECTS[activeProjectIdx] : null;
  const activeSlot = activeProject
    ? activeProject.image.replace("/images/", "").replace(/\.[^.]+$/, "")
    : "";

  const handleNextProject = () => {
    if (activeProjectIdx === null) return;
    setActiveProjectIdx((activeProjectIdx + 1) % STACK_PROJECTS.length);
  };

  return (
    <section
      id="commissions"
      className="relative border-t border-[#D4DCE6] bg-[#EEF1F5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 sm:mb-20 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
              03 — Flagship Portfolio · Card Stack Flow
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.8vw,4.1rem)] font-light leading-[1.06] text-[#0B0B0B]">
              Selected{" "}
              <span className="text-gold-metallic italic">Commissions</span>
            </h2>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="90"
            className="max-w-[390px] text-[14px] font-light leading-[1.75] text-[#404040]"
          >
            Scroll smoothly to glide through our stacked monograph cards, or click any
            commission to open its full architectural case study.
          </p>
        </div>

        {/* Sticky Card Stack Track */}
        <div ref={stackRef} className="relative pb-6">
          {STACK_PROJECTS.map((project, idx) => {
            const slotKey = project.image
              .replace("/images/", "")
              .replace(/\.[^.]+$/, "");
            return (
              <StackCard
                key={project.id}
                project={project}
                index={idx}
                total={STACK_PROJECTS.length}
                progress={scrollYProgress}
                imageSrc={images[slotKey]}
                onOpenCaseStudy={() => setActiveProjectIdx(idx)}
              />
            );
          })}
        </div>

        {/* Smooth In-Page Links to Portfolio Images & Trust Reviews Below */}
        <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#portfolio"
            className="btn-gold-primary inline-flex items-center justify-center gap-2 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em]"
          >
            <span>Explore Portfolio Gallery</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#reviews"
            className="inline-flex items-center justify-center gap-2 border border-[#0F1829] bg-[#0F1829] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F2DC84] transition-colors hover:bg-[#19263F]"
          >
            <span>Trust &amp; Google Reviews</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Case Study Monograph Drawer (Studio KO / Kelly Wearstler Style) */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            key="case-study-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProjectIdx(null)}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-white/85 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeProject.title} monograph`}
              initial={{ opacity: 0, y: 28, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
              onClick={(e) => e.stopPropagation()}
              className="gold-frame relative max-h-[90vh] w-full max-w-[920px] overflow-y-auto bg-white shadow-[0_32px_90px_-30px_rgba(0,0,0,0.24)]"
            >
              <button
                type="button"
                onClick={() => setActiveProjectIdx(null)}
                aria-label="Close case study"
                className="gold-frame absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center bg-white/95 text-[#0B0B0B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden bg-white">
                <EditorialPlate
                  src={images[activeSlot]}
                  slot={activeSlot}
                  alt={activeProject.alt}
                />
              </div>

              <div className="p-6 sm:p-10">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDEDED] pb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#7A5610]">
                  <span>
                    Monograph {activeProject.index} · {activeProject.typology}
                  </span>
                  <span className="text-[#525252]">
                    {activeProject.location} · {activeProject.area} · {activeProject.year}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.06] text-[#0B0B0B]">
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-[15px] font-light leading-[1.85] text-[#333333]">
                  {activeProject.summary}
                </p>
                <p className="mt-3 text-[14.5px] font-light leading-[1.85] text-[#404040]">
                  {activeProject.narrative}
                </p>

                {/* Collaborative Credits Grid */}
                <div className="mt-8 grid grid-cols-1 gap-4 border-y border-[#EDEDED] py-6 sm:grid-cols-3">
                  {activeProject.credits.map((credit) => (
                    <div key={credit.role}>
                      <span className="text-[9px] font-medium uppercase tracking-[0.26em] text-[#666666]">
                        {credit.role}
                      </span>
                      <p className="mt-1 text-[13.5px] font-medium text-[#0B0B0B]">
                        {credit.name}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => {
                      const projectTitle = activeProject.title;
                      setActiveProjectIdx(null);
                      onOpenBooking({
                        source: "Case Study Monograph",
                        projectType: projectTitle,
                      });
                    }}
                    className="btn-gold-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] cursor-pointer"
                  >
                    <span>Commission Similar Space</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextProject}
                    className="gold-frame btn-gold-outline inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] cursor-pointer"
                  >
                    <span>Next Project</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#8A6414]" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
