/**
 * PHOTOGRAPHY ARCHIVE DATA
 * -----------------------
 * Add your real photographs here. Do not use placeholder stock imagery.
 *
 * HOW TO ADD A PHOTOGRAPH:
 * 1. Upload your photo to Cloudinary (account: dejsjr4bq) OR place an optimized
 *    image file inside `/public/photography/` (e.g. `/photography/frame-01.webp`).
 * 2. Append an entry to the `PHOTOGRAPHY_ARCHIVE` array below using the exact
 *    natural `width` and `height` to prevent layout shift (CLS).
 * 3. `aspect` controls editorial framing on the grid:
 *    - "portrait"  -> 4:5 vertical frame
 *    - "landscape" -> 3:2 horizontal frame
 *    - "wide"      -> 16:10 editorial wide frame
 *    - "square"    -> 1:1 square frame
 *
 * Example entry:
 * {
 *   id: "frame-01",
 *   src: "https://res.cloudinary.com/dejsjr4bq/image/upload/v.../your-photo.webp",
 *   alt: "Clear visual description of the photograph",
 *   width: 1600,
 *   height: 2000,
 *   aspect: "portrait",
 *   caption: "Optional short caption",
 *   year: "2026",
 *   featured: true,
 * }
 */

export type PhotoAspect = "portrait" | "landscape" | "wide" | "square";

export interface PhotoEntry {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: PhotoAspect;
  caption?: string;
  year?: string;
  featured?: boolean;
}

export const PHOTOGRAPHY_ARCHIVE: readonly PhotoEntry[] = [
  // Add real PhotoEntry items here when ready.
];

/**
 * Documented contact-sheet slots rendered only while `PHOTOGRAPHY_ARCHIVE` is empty,
 * so the editorial layout stays structured without fabricating fake photos or titles.
 */
export interface PhotoSlotTemplate {
  slot: string;
  aspect: PhotoAspect;
  aspectClass: string;
  spanClass: string;
  ratioLabel: string;
}

export const PHOTOGRAPHY_SLOTS: readonly PhotoSlotTemplate[] = [
  {
    slot: "FRAME 01",
    aspect: "portrait",
    aspectClass: "aspect-[4/5]",
    spanClass: "md:col-span-5",
    ratioLabel: "4 : 5",
  },
  {
    slot: "FRAME 02",
    aspect: "landscape",
    aspectClass: "aspect-[3/2]",
    spanClass: "md:col-span-7",
    ratioLabel: "3 : 2",
  },
  {
    slot: "FRAME 03",
    aspect: "wide",
    aspectClass: "aspect-[16/10]",
    spanClass: "md:col-span-7",
    ratioLabel: "16 : 10",
  },
  {
    slot: "FRAME 04",
    aspect: "portrait",
    aspectClass: "aspect-[4/5]",
    spanClass: "md:col-span-5",
    ratioLabel: "4 : 5",
  },
];
