import { preload } from "react-dom";
import { getAvailableImages, getPortfolioGalleryImages } from "@/lib/assets";
import { StudioHome } from "@/components/StudioHome";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const images = getAvailableImages();
  const gallery = getPortfolioGalleryImages();
  if (images["hero-atelier"]) {
    preload(images["hero-atelier"], { as: "image", fetchPriority: "high" });
  }
  return <StudioHome images={images} gallery={gallery} />;
}
