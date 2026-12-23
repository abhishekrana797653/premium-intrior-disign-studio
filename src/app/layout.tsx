import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { FloatingSocials } from "@/components/FloatingSocials";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#eef1f5",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Luxury Interior Design Studio",
  description:
    "Luxury residential and commercial interior design studio crafting pure architectural clarity and brushed metallic gold craftsmanship across Mumbai, New Delhi, London, and Milan.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/images/logo-mark.webp", type: "image/webp" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} bg-[#EEF1F5]`}
    >
      <body className="min-h-screen bg-[#EEF1F5] text-[#0B0B0B] antialiased selection:bg-[#D4AF37]/25 selection:text-[#0B0B0B]">
        <MotionProvider>
          {children}
          <FloatingSocials />
        </MotionProvider>
      </body>
    </html>
  );
}
