"use client";

import { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { ManifestoSection } from "./ManifestoSection";
import { AtelierMenuSection } from "./AtelierMenuSection";
import { CardStackProjects } from "./CardStackProjects";
import { MethodologySection } from "./MethodologySection";
import { PrincipalsSection } from "./PrincipalsSection";
import { MaterialitySection } from "./MaterialitySection";
import { ConsultationPathway } from "./ConsultationPathway";
import { PressAndTestimonials } from "./PressAndTestimonials";
import { PortfolioGallerySection, type GalleryPhoto } from "./PortfolioGallerySection";
import { TrustReviewsSection } from "./TrustReviewsSection";
import { JournalSection } from "./JournalSection";
import { FaqSection } from "./FaqSection";
import { BookingModal, FooterSection } from "./FooterAndModal";

interface StudioHomeProps {
  images: Record<string, string>;
  gallery: GalleryPhoto[];
}

interface BookingPreset {
  source?: string;
  projectType?: string;
  notes?: string;
}

export function StudioHome({ images, gallery }: StudioHomeProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingPreset | undefined>();

  const handleOpenBooking = (preset?: BookingPreset) => {
    setBookingPreset(preset);
    setBookingOpen(true);
  };

  // Show welcome "Book a Consultation" popup shortly after arriving (once per session)
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("ids_welcome_popup_seen") === "1") {
        return;
      }
    } catch {
      // sessionStorage unavailable — fall through cleanly
    }

    const timer = window.setTimeout(() => {
      setBookingPreset({ source: "Welcome Pop-up" });
      setBookingOpen(true);
      try {
        window.sessionStorage.setItem("ids_welcome_popup_seen", "1");
      } catch {
        // ignore storage restrictions
      }
    }, 1800);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#EEF1F5] text-[#0B0B0B]">
      <Navbar logoSrc={images["logo-mark"]} onOpenBooking={handleOpenBooking} />
      <main>
        <HeroSection
          heroSrc={images["hero-atelier"]}
          onOpenBooking={handleOpenBooking}
        />
        <ManifestoSection />
        <AtelierMenuSection images={images} onOpenBooking={handleOpenBooking} />
        <CardStackProjects images={images} onOpenBooking={handleOpenBooking} />
        <PortfolioGallerySection gallery={gallery} />
        <MethodologySection />
        <PrincipalsSection images={images} />
        <MaterialitySection images={images} />
        <ConsultationPathway onOpenBooking={handleOpenBooking} />
        <TrustReviewsSection />
        <PressAndTestimonials />
        <JournalSection images={images} />
        <FaqSection />
      </main>
      <FooterSection
        logoSrc={images["logo-mark"]}
        onOpenBooking={handleOpenBooking}
      />
      <BookingModal
        open={bookingOpen}
        preset={bookingPreset}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
