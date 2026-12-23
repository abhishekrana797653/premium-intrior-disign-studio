"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { CheckCircle2, Star } from "lucide-react";
import { GOOGLE_REVIEWS } from "@/lib/content";
import { EASE_ARCHITECTURAL } from "@/lib/motion";

function TrustCounter({
  target,
  suffix = "",
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(decimals ? 4.0 : 1);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(decimals ? 4.0 : 1, target, {
      duration: 1.5,
      ease: EASE_ARCHITECTURAL,
      onUpdate: (latest) => setVal(latest),
    });
    return () => controls.stop();
  }, [inView, target, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {decimals ? val.toFixed(decimals) : Math.round(val)}
      {suffix}
    </span>
  );
}

export function TrustReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative border-t border-[#D4DCE6] bg-[#EEF1F5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 text-center">
          <span
            data-aos="fade-up"
            className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]"
          >
            Our Work · Trust · Google Reviews
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="70"
            className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.06] text-[#0B0B0B]"
          >
            Trust &amp;{" "}
            <span className="text-gold-metallic italic">Google Reviews</span>
          </h2>
        </div>

        {/* Trust Metrics Plaque — Champagne Gold */}
        <div
          data-aos="fade-up"
          className="card-champagne mb-12 grid grid-cols-2 overflow-hidden md:grid-cols-4"
        >
          <div className="flex flex-col items-center px-4 py-8 text-center">
            <span className="font-serif text-[clamp(2.3rem,4.4vw,3.6rem)] font-normal leading-none text-[#A67B1B]">
              <TrustCounter target={15} suffix="+" />
            </span>
            <span className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#1C1508]">
              Years Experience
            </span>
          </div>
          <div className="flex flex-col items-center border-l border-[#D4BE85] px-4 py-8 text-center">
            <span className="font-serif text-[clamp(2.3rem,4.4vw,3.6rem)] font-normal leading-none text-[#A67B1B]">
              <TrustCounter target={120} suffix="+" />
            </span>
            <span className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#1C1508]">
              Projects Delivered
            </span>
          </div>
          <div className="flex flex-col items-center border-t border-[#D4BE85] px-4 py-8 text-center md:border-l md:border-t-0">
            <span className="font-serif text-[clamp(2.3rem,4.4vw,3.6rem)] font-normal leading-none text-[#A67B1B]">
              <TrustCounter target={4.9} suffix="★" decimals={1} />
            </span>
            <span className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#1C1508]">
              Google Rating
            </span>
          </div>
          <div className="flex flex-col items-center border-l border-t border-[#D4BE85] px-4 py-8 text-center md:border-t-0">
            <span className="font-serif text-[clamp(2.3rem,4.4vw,3.6rem)] font-normal leading-none text-[#A67B1B]">
              <TrustCounter target={98} suffix="%" />
            </span>
            <span className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#1C1508]">
              On-Time Handover
            </span>
          </div>
        </div>

        {/* Google Reviews Grid — Mixed Luxury Tones (Emerald · Espresso · Charcoal) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map((review, idx) => {
            const tones = [
              { card: "card-emerald", light: false, div: "border-[#1F4A3C]", text: "text-[#D7E6E0]", sub: "text-[#F2DC84]", star: "fill-[#F2DC84] text-[#F2DC84]", badge: "text-[#6EE7B7]", ago: "text-[#A7CBC0]" },
              { card: "card-espresso", light: false, div: "border-[#4A3523]", text: "text-[#EFE5DA]", sub: "text-[#F2DC84]", star: "fill-[#F2DC84] text-[#F2DC84]", badge: "text-[#6EE7B7]", ago: "text-[#CDB7A3]" },
              { card: "card-charcoal", light: false, div: "border-[#363638]", text: "text-[#E5E5E7]", sub: "text-[#F2DC84]", star: "fill-[#F2DC84] text-[#F2DC84]", badge: "text-[#6EE7B7]", ago: "text-[#B5B5BA]" },
            ];
            const tone = tones[idx % tones.length];
            return (
              <article
                key={review.name}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx, 5) * 50}
                className={`${tone.card} flex flex-col justify-between p-6 sm:p-7`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className={`h-4 w-4 ${tone.star}`} />
                      ))}
                    </div>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.16em] ${tone.badge}`}>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  </div>
                  <p className={`mt-4 text-[14px] font-light leading-[1.82] ${tone.text}`}>
                    “{review.text}”
                  </p>
                </div>
                <div className={`mt-6 flex items-end justify-between border-t ${tone.div} pt-4`}>
                  <div>
                    <p className={`font-serif text-[20px] font-normal ${tone.light ? "text-[#171206]" : "text-white"}`}>
                      {review.name}
                    </p>
                    <p className={`text-[11px] tracking-[0.1em] ${tone.sub}`}>
                      {review.projectType} · {review.city}
                    </p>
                  </div>
                  <span className={`text-[10px] ${tone.ago}`}>{review.timeAgo}</span>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[11px] font-light text-[#526074]">
          Sample showcase reviews — replace anytime with live Google Business Profile
          reviews inside{" "}
          <code className="bg-[#DFE5ED] px-1 py-0.5">src/lib/content.ts</code>.
        </p>
      </div>
    </section>
  );
}
