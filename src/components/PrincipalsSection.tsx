"use client";

import { PRINCIPALS } from "@/lib/content";
import { AOS_STAGGER_MS } from "@/lib/motion";
import { EditorialPlate } from "./EditorialPlate";

interface PrincipalsSectionProps {
  images: Record<string, string>;
}

export function PrincipalsSection({ images }: PrincipalsSectionProps) {
  return (
    <section
      id="principals"
      className="relative border-t border-[#D4DCE6] bg-[#EEF1F5] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#E8E8E8] pb-10 md:flex-row md:items-end">
          <div data-aos="fade-up">
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
              05 — Leadership &amp; Authority
            </span>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.06] text-[#0B0B0B]">
              The <span className="text-gold-metallic italic">Principals</span>
            </h2>
          </div>
          <p
            data-aos="fade-up"
            data-aos-delay="90"
            className="max-w-[400px] text-[14px] font-light leading-[1.75] text-[#404040]"
          >
            Every residence, penthouse, and private clinic is personally directed by
            our founding partners—zero delegation of design integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
          {PRINCIPALS.map((person, idx) => {
            const slotKey = person.image
              .replace("/images/", "")
              .replace(/\.[^.]+$/, "");
            const tones = [
              { card: "card-emerald", light: false, role: "text-[#F2DC84]", cred: "text-[#A7CBC0]", bio: "text-[#D7E6E0]" },
              { card: "card-espresso", light: false, role: "text-[#F2DC84]", cred: "text-[#CDB7A3]", bio: "text-[#EFE5DA]" },
              { card: "card-charcoal", light: false, role: "text-[#F2DC84]", cred: "text-[#B5B5BA]", bio: "text-[#E5E5E7]" },
            ];
            const tone = tones[idx % tones.length];
            return (
              <article
                key={person.name}
                data-aos="fade-up"
                data-aos-delay={idx * AOS_STAGGER_MS}
                className={`${tone.card} group flex flex-col overflow-hidden`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-white">
                  <EditorialPlate
                    src={images[slotKey]}
                    slot={slotKey}
                    alt={person.alt}
                    objectPositionClass="object-top"
                    className="grayscale contrast-[1.06] brightness-[1.04] transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:contrast-[1.1]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 text-center md:text-left">
                  <span className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${tone.role}`}>
                    {person.role}
                  </span>
                  <h3 className={`mt-2 font-serif text-[30px] font-light ${tone.light ? "text-[#171206]" : "text-white"}`}>
                    {person.name}
                  </h3>
                  <p className={`mt-1 text-[11px] font-medium tracking-[0.12em] ${tone.cred}`}>
                    {person.credentials}
                  </p>
                  <p className={`mt-4 text-[13.5px] font-light leading-[1.78] ${tone.bio}`}>
                    {person.bio}
                  </p>
                  <div className="bg-gold-hairline mt-auto h-[1px] w-full origin-left scale-x-0 pt-0 opacity-90 transition-transform duration-500 group-hover:scale-x-100" />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
