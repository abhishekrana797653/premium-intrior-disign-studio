"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

interface ConsultationPathwayProps {
  onOpenBooking: (preset?: { source?: string; projectType?: string; notes?: string }) => void;
}

const QUIZ_STEPS = [
  {
    id: "space",
    label: "Step 01 — Commission Type",
    question: "Which spatial environment are we shaping?",
    options: [
      { title: "Private Residence", desc: "Penthouse, villa, or collector apartment" },
      { title: "Boutique Hospitality", desc: "Luxury salon, flagship clinic, or hotel" },
      { title: "Executive Atelier", desc: "Private office, gallery, or showroom" },
    ],
  },
  {
    id: "expression",
    label: "Step 02 — Metallic & Light Direction",
    question: "Select your preferred optical balance.",
    options: [
      { title: "Ultra-Minimal Pure White", desc: "Expansive #FFFFFF plaster, hairline gold reveals" },
      { title: "Sculptural Statuario & Brass", desc: "Veined white marble, satin 24K accents" },
      { title: "Monolithic Gallery Calm", desc: "Fluted reliefs, bespoke halo lighting" },
    ],
  },
  {
    id: "scale",
    label: "Step 03 — Approximate Scale",
    question: "What is the envisioned floor area?",
    options: [
      { title: "2,000 – 4,500 sq. ft.", desc: "Curated residence or boutique suite" },
      { title: "4,500 – 9,000 sq. ft.", desc: "Flagship home or full-floor clinic" },
      { title: "9,000+ sq. ft.", desc: "Estate villa or multi-level hospitality" },
    ],
  },
] as const;

export function ConsultationPathway({ onOpenBooking }: ConsultationPathwayProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<string[]>(["", "", ""]);
  const isComplete = answers.every(Boolean) && stepIdx === QUIZ_STEPS.length;

  const currentStep = QUIZ_STEPS[Math.min(stepIdx, QUIZ_STEPS.length - 1)];

  const handleSelect = (choice: string) => {
    const next = [...answers];
    next[stepIdx] = choice;
    setAnswers(next);
    if (stepIdx < QUIZ_STEPS.length - 1) {
      setStepIdx(stepIdx + 1);
    } else {
      setStepIdx(QUIZ_STEPS.length);
    }
  };

  return (
    <section
      id="pathway"
      className="relative border-t border-[#D4DCE6] bg-[#EEF1F5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1060px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span
            data-aos="fade-up"
            className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]"
          >
            07 — Diagnostic Pathway
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="80"
            className="mt-4 font-serif text-[clamp(2.1rem,4.4vw,3.7rem)] font-light leading-[1.08] text-[#0B0B0B]"
          >
            Tailor Your{" "}
            <span className="text-gold-metallic italic">Design Brief</span>
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="130"
            className="mx-auto mt-3 max-w-[540px] text-[14px] font-light leading-[1.8] text-[#404040]"
          >
            Inspired by private clinical diagnostic consultations—compose your brief in
            three steps before reserving time with our principals.
          </p>
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay="160"
          className="card-espresso p-6 sm:p-10 lg:p-12"
        >
          {/* Progress Rail */}
          <div className="mb-8 flex items-center gap-2">
            {QUIZ_STEPS.map((s, idx) => (
              <div key={s.id} className="flex-1">
                <div className="h-[2px] w-full bg-[#4A3523]">
                  <div
                    className="bg-gold-metallic h-full transition-all duration-500"
                    style={{
                      width:
                        idx < stepIdx || isComplete
                          ? "100%"
                          : idx === stepIdx
                            ? "48%"
                            : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: EASE_ARCHITECTURAL }}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F2DC84]">
                  {currentStep.label}
                </span>
                <h3 className="mt-2 font-serif text-[28px] font-light text-white sm:text-[34px]">
                  {currentStep.question}
                </h3>

                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {currentStep.options.map((opt) => {
                    const chosen = answers[stepIdx] === opt.title;
                    return (
                      <button
                        key={opt.title}
                        type="button"
                        onClick={() => handleSelect(opt.title)}
                        className={`group flex flex-col justify-between border p-6 text-left transition-all duration-300 cursor-pointer ${
                          chosen
                            ? "border-[#F2DC84] bg-[#3B2818]"
                            : "border-[#543D28] bg-[#26190E] hover:border-[#F2DC84]/80 hover:bg-[#332214]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="bg-gold-metallic h-2 w-2 rotate-45" />
                            <ArrowRight className="h-3.5 w-3.5 text-[#F2DC84] transition-transform duration-300 group-hover:translate-x-1" />
                          </div>
                          <p className="mt-5 font-serif text-[22px] font-normal text-white">
                            {opt.title}
                          </p>
                          <p className="mt-2 text-[12.5px] font-light leading-[1.65] text-[#E6D7C7]">
                            {opt.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {stepIdx > 0 ? (
                  <button
                    type="button"
                    onClick={() => setStepIdx(stepIdx - 1)}
                    className="mt-7 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#E6D7C7] hover:text-[#F2DC84] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous Step</span>
                  </button>
                ) : null}
              </motion.div>
            ) : (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE_ARCHITECTURAL }}
                className="text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#D4AF37]/65 bg-[#26190E]">
                  <Check className="h-5 w-5 text-[#F8E89A]" />
                </div>
                <span className="mt-5 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F2DC84]">
                  Curated Commission Brief Ready
                </span>
                <h3 className="mt-2 font-serif text-[32px] font-light text-white sm:text-[38px]">
                  Your Architectural Pathway
                </h3>

                <div className="mx-auto mt-8 grid max-w-[780px] grid-cols-1 gap-4 border-y border-[#4A3523] py-6 sm:grid-cols-3">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.26em] text-[#CDB7A3]">
                      Environment
                    </span>
                    <p className="mt-1 font-serif text-[20px] text-white">
                      {answers[0]}
                    </p>
                  </div>
                  <div className="sm:border-x sm:border-[#4A3523] sm:px-4">
                    <span className="text-[9px] uppercase tracking-[0.26em] text-[#CDB7A3]">
                      Direction
                    </span>
                    <p className="mt-1 font-serif text-[20px] text-white">
                      {answers[1]}
                    </p>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.26em] text-[#CDB7A3]">
                      Scale
                    </span>
                    <p className="mt-1 font-serif text-[20px] text-white">
                      {answers[2]}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking({
                        source: "Interactive Diagnostic Pathway",
                        projectType: answers[0],
                        notes: `Direction: ${answers[1]} | Scale: ${answers[2]}`,
                      })
                    }
                    className="btn-gold-primary inline-flex w-full items-center justify-center gap-2 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] sm:w-auto cursor-pointer"
                  >
                    <span>Reserve With This Brief</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers(["", "", ""]);
                      setStepIdx(0);
                    }}
                    className="w-full border border-[#D4AF37]/55 bg-[#26190E] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white hover:border-[#F8E89A] sm:w-auto cursor-pointer"
                  >
                    Start Over
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
