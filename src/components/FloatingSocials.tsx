"use client";

import { BRAND } from "@/lib/content";

/**
 * Fixed right-side icon-only WhatsApp & Instagram buttons in OFFICIAL brand colors.
 * Completely stationary (zero bobbing, zero up/down shift on hover or scroll).
 */
export function FloatingSocials() {
  return (
    <div
      aria-label="Quick social connect"
      className="fixed right-3 top-1/2 z-40 flex -translate-y-1/2 flex-col gap-3 sm:right-5"
    >
      {/* WhatsApp Official Green (#25D366) Logo Only */}
      <a
        href={BRAND.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="WhatsApp"
        className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_22px_-6px_rgba(37,211,102,0.65)] transition-opacity duration-300 hover:opacity-90"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.15C10.57 20.15 9.12 19.75 7.85 19L7.55 18.82L4.43 19.64L5.26 16.6L5.06 16.29C4.24 14.98 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.68 12.05 3.68C14.25 3.68 16.32 4.54 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.05 20.15ZM16.56 13.99C16.31 13.87 15.1 13.27 14.87 13.19C14.64 13.11 14.48 13.07 14.31 13.31C14.14 13.56 13.67 14.12 13.53 14.28C13.39 14.45 13.24 14.47 12.99 14.35C12.74 14.22 11.95 13.96 11.01 13.12C10.28 12.47 9.79 11.67 9.65 11.42C9.51 11.17 9.63 11.04 9.76 10.92C9.87 10.81 10.01 10.63 10.13 10.48C10.25 10.34 10.3 10.23 10.38 10.07C10.46 9.9 10.42 9.76 10.36 9.64C10.3 9.51 9.8 8.3 9.6 7.81C9.4 7.33 9.2 7.4 9.05 7.39C8.91 7.38 8.74 7.38 8.57 7.38C8.41 7.38 8.14 7.44 7.91 7.69C7.68 7.94 7.04 8.54 7.04 9.76C7.04 10.98 7.93 12.16 8.05 12.32C8.17 12.49 9.8 14.99 12.29 16.06C12.88 16.32 13.34 16.47 13.7 16.58C14.29 16.77 14.83 16.74 15.26 16.68C15.74 16.61 16.73 16.08 16.93 15.5C17.14 14.92 17.14 14.42 17.08 14.32C17.02 14.22 16.81 14.12 16.56 13.99Z" />
        </svg>
      </a>

      {/* Instagram Official Brand Gradient Logo Only */}
      <a
        href={BRAND.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Visit Instagram"
        title="Instagram"
        style={{
          background:
            "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
        }}
        className="flex h-11 w-11 items-center justify-center rounded-full text-white shadow-[0_8px_22px_-6px_rgba(214,36,159,0.58)] transition-opacity duration-300 hover:opacity-90"
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>
  );
}
