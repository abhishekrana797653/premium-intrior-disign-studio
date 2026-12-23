import fs from "node:fs";
import path from "node:path";

const SUPPORTED_EXTENSIONS = [".webp", ".avif", ".png", ".jpg", ".jpeg"];

/**
 * Scans public/images once per server render and maps slot stems
 * (e.g. "hero-atelier") to their highest-priority resolved public URL.
 * Prefers compressed .webp/.avif for mobile-first speed while allowing
 * Codex-generated .png/.jpg drops to swap in automatically.
 */
export function getAvailableImages(): Record<string, string> {
  const imagesDir = path.join(process.cwd(), "public", "images");
  const resolved: Record<string, string> = {};
  const bestPriority: Record<string, number> = {};

  if (!fs.existsSync(imagesDir)) {
    return resolved;
  }

  let files: string[] = [];
  try {
    files = fs.readdirSync(imagesDir);
  } catch {
    return resolved;
  }

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    const priority = SUPPORTED_EXTENSIONS.indexOf(ext);
    if (priority === -1) continue;
    const stem = path.basename(file, ext);
    if (bestPriority[stem] === undefined || priority < bestPriority[stem]) {
      bestPriority[stem] = priority;
      resolved[stem] = `/images/${file}`;
    }
  }

  return resolved;
}

/**
 * Scans public/images/portfolio/ for user-supplied portfolio images.
 * Any image dropped into that folder appears automatically on /portfolio.
 */
export function getPortfolioGalleryImages(): { name: string; src: string; isCustom: boolean }[] {
  const customDir = path.join(process.cwd(), "public", "images", "portfolio");
  const items: { name: string; src: string; isCustom: boolean }[] = [];

  if (fs.existsSync(customDir)) {
    try {
      const files = fs.readdirSync(customDir).sort();
      for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        if (!SUPPORTED_EXTENSIONS.includes(ext)) continue;
        const label = path
          .basename(file, ext)
          .replace(/[-_]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());
        items.push({ name: label, src: `/images/portfolio/${file}`, isCustom: true });
      }
    } catch {
      // ignore read failure
    }
  }

  if (items.length > 0) {
    return items;
  }

  // Fallback to curated interior images already in public/images until custom photos are added
  const available = getAvailableImages();
  const showcaseOrder: { key: string; name: string }[] = [
    { key: "hero-atelier", name: "Double-Height Living Gallery" },
    { key: "project-white-pavilion", name: "The White Pavilion" },
    { key: "project-penthouse-aurum", name: "Penthouse Aurum" },
    { key: "project-maison-lumiere", name: "Maison Lumière" },
    { key: "project-gallery-residence", name: "Gallery Residence" },
    { key: "service-architecture", name: "Arched Atrium Corridor" },
    { key: "service-residential", name: "Private Fireplace Salon" },
    { key: "service-hospitality", name: "Marble Reception Lobby" },
    { key: "service-bespoke", name: "Bespoke Gallery Alcove" },
  ];

  for (const entry of showcaseOrder) {
    if (available[entry.key]) {
      items.push({ name: entry.name, src: available[entry.key], isCustom: false });
    }
  }

  return items;
}
