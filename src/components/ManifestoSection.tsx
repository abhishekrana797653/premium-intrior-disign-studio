"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { STUDIO_METRICS } from "@/lib/content";
import { AOS_STAGGER_MS, EASE_ARCHITECTURAL } from "@/lib/motion";

const MANIFESTO_WORDS =
  "We treat every interior like an architectural sanctuary—stripping away visual noise until only pure optical white light, measured proportion, and enduring metallic gold craftsmanship remain.".split(
    " "
  );

function ScrollWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1.4 / total);
  const opacity = useTransform(progress, [start, end], [0.58, 1]);
  const isGold =
    word === "pure" ||
    word === "optical" ||
    word === "white" ||
    word === "metallic" ||
    word === "gold";

  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.26em] inline-block ${
        isGold ? "italic text-[#8A6414]" : "text-[#0B0B0B]"
      }`}
    >
      {word}
    </motion.span>
  );
}

function ScrollCounter({
  target,
  suffix,
  delay = 0,
}: {
  target: number;
  suffix: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(1);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(1, target, {
      duration: target >= 50 ? 2.1 : 1.7,
      delay,
      ease: EASE_ARCHITECTURAL,
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, target, delay]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function ManifestoSection() {
  const spreadRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: spreadRef,
    offset: ["start 80%", "end 52%"],
  });

  return (
    <section
      id="about"
      className="relative border-t border-[#D4DCE6] bg-[#EEF1F5] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Label */}
        <div
          data-aos="fade-up"
          className="mb-12 flex flex-col items-center gap-4 text-center sm:mb-16"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
            01 — About &amp; Proven Trust
          </span>
          <div className="bg-gold-hairline h-[1px] w-16" />
        </div>

        {/* Scroll-Scrubbed Word Reveal Spread */}
        <div ref={spreadRef} className="mx-auto max-w-[1040px] text-center">
          <h2 className="font-serif text-[clamp(1.85rem,4.4vw,3.85rem)] font-light leading-[1.22] tracking-[-0.015em]">
            {MANIFESTO_WORDS.map((word, idx) => (
              <ScrollWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={scrollYProgress}
              />
            ))}
          </h2>
        </div>

        {/* Zero-Ivory Palette Statement */}
        <div
          data-aos="fade-up"
          data-aos-delay="120"
          className="mx-auto mt-10 max-w-[640px] text-center"
        >
          <p className="text-[14px] font-light leading-[1.85] text-[#404040] sm:text-[15px]">
            Inspired by the tranquil precision of flagship architectural clinics and
            Milanese galleries, our practice pairs{" "}
            <span className="font-medium text-[#0B0B0B]">#FFFFFF pure light surfaces</span>{" "}
            with brushed satin bullion brass—never ivory, never excess, built strictly
            for timeless clarity.
          </p>
        </div>

        {/* Scroll-Triggered Trust Counters (1 -> 15+ Experience) — Champagne Gold */}
        <div className="card-champagne mt-20 grid grid-cols-2 overflow-hidden md:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              data-aos="fade-up"
              data-aos-delay={idx * AOS_STAGGER_MS}
              className={`flex flex-col items-center px-4 py-10 text-center sm:py-12 ${
                idx % 2 === 1 ? "border-l border-[#D4BE85]" : ""
              } ${idx >= 2 ? "border-t border-[#D4BE85] md:border-t-0" : ""} ${
                idx >= 1 ? "md:border-l md:border-[#D4BE85]" : ""
              }`}
            >
              <span className="font-serif text-[clamp(2.7rem,5vw,4.3rem)] font-normal leading-none text-[#A67B1B]">
                <ScrollCounter
                  target={metric.target}
                  suffix={metric.suffix}
                  delay={idx * 0.1}
                />
              </span>
              <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1C1508]">
                {metric.label}
              </span>
              <span className="mt-1.5 text-[12px] font-normal text-[#6B5420]">
                {metric.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
