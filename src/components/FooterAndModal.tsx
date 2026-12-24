"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Loader2, Mail, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/content";
import { EASE_ARCHITECTURAL, MODAL_SPRING } from "@/lib/motion";
import { BrandMark } from "./BrandMark";

interface FooterSectionProps {
  logoSrc?: string;
  onOpenBooking: (preset?: { source?: string }) => void;
}

export function FooterSection({ logoSrc, onOpenBooking }: FooterSectionProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-[#D4DCE6] bg-[#E6EBF1] pt-24 pb-12 sm:pt-32"
    >
      {/* Metallic Gold Accent Rail */}
      <div className="bg-gold-hairline absolute inset-x-0 top-0 h-[2px]" />

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section 10: Grand Pure-White Conversion CTA */}
        <div
          data-aos="fade-up"
          className="flex flex-col items-center border-b border-[#E8E8E8] pb-20 text-center sm:pb-24"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#7A5610]">
            10 — Private Commissions 2027
          </span>
          <h2 className="mt-5 font-serif text-[clamp(2.8rem,7vw,6rem)] font-light leading-[1.0] tracking-[-0.02em] text-[#0B0B0B]">
            Begin Your{" "}
            <span className="text-gold-metallic italic">Space.</span>
          </h2>
          <p className="mt-5 max-w-[520px] text-[14.5px] font-light leading-[1.85] text-[#404040]">
            We accept a limited portfolio of residential, penthouse, and flagship
            clinic commissions each season to guarantee principal-led precision.
          </p>
          <button
            type="button"
            onClick={() => onOpenBooking({ source: "Grand Footer CTA" })}
            className="btn-gold-primary mt-9 inline-flex items-center gap-2.5 px-10 py-4 text-[11px] font-semibold uppercase tracking-[0.26em] cursor-pointer"
          >
            <span>Book Private Consultation</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        {/* Multi-Column Architectural Footer */}
        <div className="grid grid-cols-1 gap-12 border-b border-[#E8E8E8] py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <BrandMark logoSrc={logoSrc} size={40} />
              <div>
                <p className="font-serif text-[23px] font-medium tracking-[0.05em] text-[#0B0B0B]">
                  {BRAND.name}
                </p>
                <p className="text-[9px] uppercase tracking-[0.28em] text-[#7A5610]">
                  Optical White · Metallic Gold
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-[300px] text-[13.5px] font-light leading-[1.8] text-[#525252]">
              {BRAND.tagline}
            </p>
            <div className="mt-5 space-y-1 text-[13px] text-[#262626]">
              <p>{BRAND.email}</p>
              <p>{BRAND.phone}</p>
            </div>
            {/* Logo-Only Social Links: LinkedIn, Instagram, WhatsApp & Mail */}
            <div className="mt-6 flex items-center gap-2.5" aria-label="Social media links">
              <a
                href={BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99B2E]/60 bg-[#0F1829] text-[#F2DC84] transition-colors hover:border-[#F8E89A] hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.52 8.22C14.71 8.22 13.9 9.21 13.45 9.91V8.5H10.08C10.12 9.45 10.08 19.5 10.08 19.5H13.45V13.36C13.45 13.02 13.48 12.69 13.58 12.45C13.85 11.78 14.47 11.09 15.51 11.09C16.87 11.09 17.42 12.13 17.42 13.65V19.5H20.79L20.44 13.02Z" />
                </svg>
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99B2E]/60 bg-[#0F1829] text-[#F2DC84] transition-colors hover:border-[#F8E89A] hover:text-white"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99B2E]/60 bg-[#0F1829] text-[#F2DC84] transition-colors hover:border-[#F8E89A] hover:text-white"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  <path d="M9.5 9.2c.2-.3.5-.3.7-.2l1 .8c.2.2.2.5.1.7l-.4.6c-.1.2-.1.4 0 .6.4.6 1 1.2 1.6 1.6.2.1.4.1.6 0l.6-.4c.2-.1.5-.1.7.1l.8 1c.1.2.1.5-.2.7-.5.4-1.3.7-2.2.4-1.6-.5-3.4-2.3-3.9-3.9-.3-.9 0-1.7.4-2z" />
                </svg>
              </a>
              <a
                href={`mailto:${BRAND.bookingEmail}`}
                aria-label="Email"
                title="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C99B2E]/60 bg-[#0F1829] text-[#F2DC84] transition-colors hover:border-[#F8E89A] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7A5610]">
              Navigation
            </span>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[13px] font-light text-[#404040] transition-colors hover:text-[#7A5610]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7A5610]">
              Ateliers
            </span>
            <ul className="mt-5 space-y-2.5 text-[13px] font-light text-[#404040]">
              <li>Mumbai — Kala Ghoda Gallery</li>
              <li>New Delhi — Mehrauli Design Mile</li>
              <li>London — Mount Street, Mayfair</li>
              <li>Milan — Via Brera Showroom</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#7A5610]">
              Private Dispatch
            </span>
            <p className="mt-5 text-[13px] font-light leading-[1.7] text-[#525252]">
              Quarterly monographs, material studies, and exhibition invitations.
            </p>
            {subscribed ? (
              <p className="mt-4 flex items-center gap-2 text-[12px] font-medium text-[#7A5610]">
                <Check className="h-4 w-4" />
                <span>Added to our private dispatch list.</span>
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address for private dispatch"
                  className="w-full border border-[#DCDCDC] bg-white px-3.5 py-2.5 text-[13px] text-[#0B0B0B] placeholder:text-[#8A8A8A] focus:border-[#C6972C] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="btn-gold-primary shrink-0 px-4 text-[10px] font-semibold uppercase tracking-[0.2em] cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="flex flex-col items-center justify-between gap-3 pt-8 text-[11px] font-light tracking-[0.12em] text-[#666666] sm:flex-row">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Frontend Monograph Edition · Pure #FFFFFF &amp; Metallic Gold</p>
        </div>
      </div>
    </footer>
  );
}

interface BookingModalProps {
  open: boolean;
  preset?: { source?: string; projectType?: string; notes?: string };
  onClose: () => void;
}

const BHK_OPTIONS = [
  "1 BHK",
  "2 BHK",
  "3 BHK",
  "4 BHK",
  "5+ BHK / Villa",
  "Commercial",
] as const;

const PROJECT_SUGGESTIONS = [
  "Full Home Interior",
  "Renovation",
  "Office / Clinic",
  "Turnkey Villa",
] as const;

const STYLE_SUGGESTIONS = [
  "Modern Gold Luxury",
  "Minimalist White",
  "Warm Contemporary",
  "Classic Royal",
] as const;

export function BookingModal({ open, preset, onClose }: BookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bhk, setBhk] = useState<string>("3 BHK");
  const [scope, setScope] = useState<string>("Full Home Interior");
  const [stylePref, setStylePref] = useState<string>("Modern Gold Luxury");
  const [city, setCity] = useState("Mumbai");
  const [projectType, setProjectType] = useState("Private Residence");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState<"sent" | "fallback">("sent");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (open) {
      const nextType = preset?.projectType ?? "Private Residence";
      setProjectType(nextType);
      if (nextType.toLowerCase().includes("commercial")) {
        setBhk("Commercial");
      }
      setNotes(preset?.notes ?? "");
      setSubmitted(false);
      setSubmitting(false);
      setErrorMsg("");
    }
  }, [open, preset?.projectType, preset?.notes]);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `New Consultation Request — ${bhk} · ${projectType} (${city})`
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone || "Not provided"}`,
        `Configuration / BHK: ${bhk}`,
        `Scope Suggestion: ${scope}`,
        `Style Preference: ${stylePref}`,
        `Preferred City: ${city}`,
        `Commission Focus: ${projectType}`,
        `Source: ${preset?.source ?? "Website"}`,
        `Notes: ${notes || "—"}`,
      ].join("\n")
    );
    return `mailto:${BRAND.bookingEmail}?subject=${subject}&body=${body}`;
  };

  const handleClose = () => {
    setSubmitted(false);
    setErrorMsg("");
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(BRAND.bookingEmail)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            _subject: `New Consultation Booking — ${bhk} · ${name} (${city})`,
            _template: "table",
            _captcha: "false",
            Name: name,
            Email: email,
            Phone: phone || "Not provided",
            Configuration_BHK: bhk,
            Scope: scope,
            Style_Preference: stylePref,
            City: city,
            Commission: projectType,
            Source: preset?.source ?? "Website",
            Notes: notes || "None",
          }),
        }
      );

      if (response.ok) {
        setDeliveryMode("sent");
        setSubmitted(true);
      } else {
        setDeliveryMode("fallback");
        setSubmitted(true);
      }
    } catch {
      setDeliveryMode("fallback");
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="booking-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_ARCHITECTURAL }}
          onClick={handleClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#070C16]/55 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book a Consultation"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={MODAL_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="popup-gold-glow relative flex max-h-[90svh] w-[calc(100%-1rem)] max-w-[540px] flex-col overflow-hidden"
          >
            <div className="bg-gold-hairline h-[3px] w-full shrink-0" />

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close consultation dialog"
              className="absolute right-4 top-4 z-30 inline-flex h-9 w-9 items-center justify-center border border-[#B88A28]/60 bg-[#FFFDF6]/90 text-[#2E1F05] transition-colors hover:border-[#7A5610] hover:bg-white hover:text-[#0B0B0B] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="relative z-10 overflow-y-auto p-6 py-10 text-center sm:p-9">
                <div className="mx-auto flex h-14 w-14 items-center justify-center border border-[#B88A28]/65 bg-[#FFFDF6]">
                  <Check className="h-6 w-6 text-[#7A5610]" />
                </div>
                <span className="mt-6 block text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7A5610]">
                  {deliveryMode === "sent"
                    ? "Dispatched to Studio Email"
                    : "Ready to Send via Email"}
                </span>
                <h3 className="mt-2 font-serif text-[32px] font-light text-[#140F05] sm:text-[36px]">
                  Thank You, {name.split(" ")[0]}.
                </h3>
                <p className="mx-auto mt-3 max-w-[400px] text-[14px] font-normal leading-[1.8] text-[#3D2E0E]">
                  {deliveryMode === "sent" ? (
                    <>
                      Your <span className="font-semibold text-[#140F05]">{bhk}</span> brief
                      for <span className="font-semibold text-[#140F05]">{projectType}</span>{" "}
                      has been emailed to{" "}
                      <span className="font-semibold text-[#140F05]">
                        {BRAND.bookingEmail}
                      </span>
                      . Our {city} desk will reply within 24 hours.
                    </>
                  ) : (
                    <>
                      Tap below to dispatch your{" "}
                      <span className="font-semibold text-[#140F05]">{bhk}</span> brief
                      straight to{" "}
                      <span className="font-semibold text-[#140F05]">
                        {BRAND.bookingEmail}
                      </span>
                      .
                    </>
                  )}
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#9C721D]/65 bg-[#FFFDF6] px-6 py-3.5 text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#2A1D06] transition-colors hover:border-[#7A5610] hover:bg-white sm:w-auto"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Email Copy</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="btn-gold-primary w-full border border-[#7A5610]/45 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] sm:w-auto cursor-pointer"
                  >
                    Return to Studio
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="relative z-10 flex min-h-0 flex-1 flex-col"
              >
                {/* Warm Champagne-Gold Scrollable Body */}
                <div className="overflow-y-auto px-5 pt-6 pb-4 sm:px-8 sm:pt-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7A5610]">
                    Private Design Consultation
                  </span>
                  <h3 className="mt-1.5 pr-10 font-serif text-[29px] font-normal leading-tight text-[#140F05] sm:text-[35px]">
                    Book a Consultation
                  </h3>
                  <p className="mt-1.5 text-[12.5px] font-normal leading-[1.65] text-[#4B3914] sm:text-[13px]">
                    Select your space size &amp; share details — emailed directly to our
                    principal studio desk.
                  </p>

                  <div className="mt-5 space-y-3.5">
                    {/* BHK / Space Configuration Selector */}
                    <div>
                      <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C410D]">
                        Select Configuration (BHK / Space)
                      </label>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {BHK_OPTIONS.map((option) => {
                          const active = bhk === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setBhk(option)}
                              className={`min-h-[42px] px-2.5 py-2 text-[11px] font-semibold tracking-[0.06em] transition-colors cursor-pointer ${
                                active
                                  ? "border border-[#7A5610] bg-[#161108] text-[#F8E89A] shadow-[0_6px_16px_-8px_rgba(22,17,8,0.55)]"
                                  : "border border-[#C9A040]/55 bg-[#FFFDF6]/85 text-[#2D2108] hover:border-[#8C6215] hover:bg-white"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Suggested Scope Selector */}
                    <div>
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C410D]">
                        Suggested Project Type (Tap to Select)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PROJECT_SUGGESTIONS.map((item) => {
                          const active = scope === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setScope(item)}
                              className={`min-h-[34px] px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? "border border-[#7A5610] bg-[#161108] text-[#F8E89A] shadow-[0_6px_16px_-8px_rgba(22,17,8,0.55)]"
                                  : "border border-[#C9A040]/55 bg-[#FFFDF6]/85 text-[#2D2108] hover:border-[#8C6215] hover:bg-white"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Suggested Style Preference */}
                    <div>
                      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5C410D]">
                        Suggested Style Direction
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {STYLE_SUGGESTIONS.map((item) => {
                          const active = stylePref === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setStylePref(item)}
                              className={`min-h-[34px] px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? "border border-[#7A5610] bg-[#161108] text-[#F8E89A] shadow-[0_6px_16px_-8px_rgba(22,17,8,0.55)]"
                                  : "border border-[#C9A040]/55 bg-[#FFFDF6]/85 text-[#2D2108] hover:border-[#8C6215] hover:bg-white"
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C410D]">
                          Full Name
                        </label>
                        <input
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="min-h-[44px] w-full border border-[#C9A040]/60 bg-[#FFFCF2] px-3.5 py-2.5 text-[14px] text-[#140F05] placeholder:text-[#8E7749] focus:border-[#7A5610] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C410D]">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="min-h-[44px] w-full border border-[#C9A040]/60 bg-[#FFFCF2] px-3.5 py-2.5 text-[14px] text-[#140F05] placeholder:text-[#8E7749] focus:border-[#7A5610] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C410D]">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="min-h-[44px] w-full border border-[#C9A040]/60 bg-[#FFFCF2] px-3.5 py-2.5 text-[14px] text-[#140F05] placeholder:text-[#8E7749] focus:border-[#7A5610] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C410D]">
                          City
                        </label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="min-h-[44px] w-full border border-[#C9A040]/60 bg-[#FFFCF2] px-3.5 py-2.5 text-[14px] text-[#140F05] focus:border-[#7A5610] focus:bg-white focus:outline-none"
                        >
                          {BRAND.cities.map((c) => (
                            <option key={c} value={c} className="bg-[#FAF2D6] text-[#140F05]">
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5C410D]">
                        Notes (Optional)
                      </label>
                      <textarea
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Area, timeline, or design preference..."
                        className="w-full resize-none border border-[#C9A040]/60 bg-[#FFFCF2] px-3.5 py-2.5 text-[14px] text-[#140F05] placeholder:text-[#8E7749] focus:border-[#7A5610] focus:bg-white focus:outline-none"
                      />
                    </div>
                    {errorMsg ? (
                      <p className="text-[12px] font-medium text-[#991B1B]">{errorMsg}</p>
                    ) : null}
                  </div>
                </div>

                {/* Anchored Metallic Gold Bottom CTA Bar */}
                <div className="shrink-0 bg-gradient-to-b from-[#ECD68F]/85 to-[#E2C269]">
                  <div className="bg-gold-hairline h-[1.5px] w-full" />
                  <div className="px-5 py-4 sm:px-8">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-gold-primary flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#7A5610]/45 text-[11px] font-semibold uppercase tracking-[0.24em] shadow-[0_12px_28px_-10px_rgba(122,86,16,0.45)] disabled:opacity-70 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending to Studio Email...</span>
                        </>
                      ) : (
                        <>
                          <span>Book a Consultation ({bhk})</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                    <p className="mt-2 text-center text-[10px] font-medium tracking-[0.12em] text-[#4B3914]">
                      Sent directly to {BRAND.bookingEmail}
                    </p>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
