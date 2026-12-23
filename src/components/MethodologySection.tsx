"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { METHODOLOGY_STEPS } from "@/lib/content";
import { AOS_STAGGER_MS } from "@/lib/motion";

export function MethodologySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="methodology"
      className="relative border-t border-[#D4DCE6] bg-[#E6EBF1] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-12">
        <div className="mb-16 flex flex-col items-center text-center sm:mb-20">
          <span
            data-aos="fade-up"
            className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#9A7218]"
          >
            04 — Architectural Methodology
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,3.9rem)] font-light leading-[1.08] text-[#0B0B0B]"
          >
            Precision in Four{" "}
            <span className="italic text-[#A67B1B]">Measured Phases</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="140"
            className="mt-4 max-w-[560px] text-[14px] font-light leading-[1.8] text-[#404040]"
          >
            Adapted from the calm diagnostic discipline of luxury clinical architecture,
            every commission advances through verifiable milestones from survey to
            archival handover.
          </p>
        </div>

        {/* Timeline Spine */}
        <div ref={trackRef} className="relative mx-auto max-w-[980px]">
          {/* Base Neutral Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[22px] top-0 w-[1px] bg-[#D4BE85]/60 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-Linked Normal Golden Progress Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="absolute bottom-0 left-[22px] top-0 w-[2px] bg-[#B88A1E] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {METHODOLOGY_STEPS.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={step.index}
                  data-aos="fade-up"
                  data-aos-delay={idx * AOS_STAGGER_MS}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-14"
                >
                  {/* Normal Gold Node Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[15px] top-2 z-10 h-[16px] w-[16px] rotate-45 border-2 border-[#E6EBF1] bg-[#B88A1E] shadow-[0_0_0_4px_rgba(184,138,30,0.18)] md:left-1/2 md:-translate-x-1/2"
                  />

                  <div
                    className={`pl-14 md:pl-0 ${
                      isLeft
                        ? "md:col-start-1 md:pr-10 md:text-right"
                        : "md:col-start-2 md:pl-10 md:text-left"
                    }`}
                  >
                    {/* All 4 Phase Cards use the exact Champagne-Gold card color & normal golden text */}
                    <div className="card-champagne p-6 sm:p-8">
                      <div
                        className={`flex items-center justify-between gap-4 border-b border-[#D4BE85] pb-3.5 ${
                          isLeft ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9A7218]">
                          {step.phase}
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#7D5D17]">
                          {step.duration}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-[26px] font-light text-[#1C1508] sm:text-[30px]">
                        <span className="mr-2.5 italic text-[#A67B1B]">
                          {step.index}
                        </span>
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[14px] font-light leading-[1.8] text-[#3D3014]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
