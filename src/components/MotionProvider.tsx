"use client";

import { useEffect, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import AOS from "aos";
import "aos/dist/aos.css";
import { AOS_CONFIG, LENIS_CONFIG } from "@/lib/motion";

interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    AOS.init({
      ...AOS_CONFIG,
      disable: prefersReducedMotion,
    });

    const handleResize = () => {
      AOS.refresh();
    };

    // Refresh AOS offsets after fonts/images settle so triggers stay exact
    const timer = window.setTimeout(() => {
      AOS.refreshHard();
    }, 650);

    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("load", handleResize, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("load", handleResize);
    };
  }, []);

  return (
    <ReactLenis root options={LENIS_CONFIG}>
      {children}
    </ReactLenis>
  );
}
