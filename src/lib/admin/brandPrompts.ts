import { fontCatalog } from "@/brand/fontCatalog";
import type { BrandConfig, BrandContent } from "@/brand/types";

/**
 * Prompts for the brand artwork, written from the brand's own settings so the results match the store.
 * Logo and icon are traced into a single color (scripts/prepare-logo.mjs), hence the flat black-on-white rules.
 */

const about = (brand: BrandConfig, content: BrandContent | null) =>
  [
    `Brand: "${brand.name}", an independent clothing brand.`,
    brand.description ? `About it: ${brand.description}` : "",
    content?.tagline ? `Tagline: ${content.tagline}` : "",
  ].filter(Boolean);

const typeStyle = (brand: BrandConfig) => {
  const font = fontCatalog[brand.typography.display];
  return `${font.fallback === "serif" ? "a serif" : "a sans-serif"} in the spirit of ${font.label}`;
};

const FLAT_ART = [
  "Technical rules (important):",
  "- Pure black (#000000) on a pure white (#FFFFFF) background. One color only.",
  "- Flat vector style: solid shapes with sharp edges. No gradients, shading, 3D, textures, shadows or outlines.",
  "- No thin hairlines or tiny details: it must stay readable when very small.",
  "- No mockup, no product, no frame, nothing but the artwork.",
  "- Original design: do not imitate any existing brand's logo, character or trademark.",
];

/** For a brand that already has a logo: redraw it cleanly without changing the design. */
export function cleanLogoPrompt(brand: BrandConfig) {
  return [
    `Redraw the attached logo of "${brand.name}" as a clean, high-resolution file.`,
    "",
    "Keep it identical:",
    "- Same lettering, symbol, proportions, spacing and spelling. Do not redesign, restyle, add or remove anything.",
    "- If it is on a photo, label or garment, extract only the logo, seen straight on.",
    "",
    "Technical rules (important):",
    "- Pure black (#000000) on a pure white (#FFFFFF) background, even if the original has other colors.",
    "- Flat solid shapes with sharp, smooth edges. No gradients, shading, texture, shadow or mockup.",
    "- Centered, filling most of the width, with a small margin.",
    "",
    "At least 1200 px wide, PNG.",
  ].join("\n");
}

export function logoPrompt(brand: BrandConfig, content: BrandContent | null) {
  const name = brand.logo.text || brand.name;
  return [
    "Design an original wordmark logo for a clothing brand.",
    "",
    ...about(brand, content),
    "",
    "Design:",
    `- The text is exactly "${name}", spelled letter for letter, with no other words.`,
    `- Lettering: ${typeStyle(brand)}, distinctive and confident.`,
    "- One horizontal line, with a small clear gap between letters (letters must not touch).",
    "- The first letter must also work on its own as an icon.",
    "- Centered, filling most of the width, with a small margin.",
    "",
    ...FLAT_ART,
    "",
    "Wide image, 1600 × 400 px or larger, PNG.",
  ].join("\n");
}

export function iconPrompt(brand: BrandConfig) {
  return [
    `Make a square icon from the attached logo of "${brand.name}".`,
    "",
    "Design:",
    "- Use only what is already in the logo: its symbol if it has one, otherwise its first letter, drawn exactly as in the logo.",
    "- No new shapes and no other words.",
    "- Recognisable at 16 px (browser tab) and strong at large size.",
    "- Centered, filling about 80% of the canvas.",
    "",
    ...FLAT_ART,
    "",
    "Square image, 1024 × 1024 px, PNG.",
  ].join("\n");
}

export function shareImagePrompt(brand: BrandConfig, content: BrandContent | null) {
  const { background, surface, ink, accent } = brand.colors;
  return [
    "Create the link-preview banner of a clothing brand's online store.",
    "",
    ...about(brand, content),
    "",
    "Design:",
    `- Colors only from this palette: background ${background}, secondary ${surface}, dark ${ink}, a very small touch of ${accent}.`,
    `- The brand name "${brand.logo.text || brand.name}" large and centered, spelled exactly, in ${typeStyle(brand)}.`,
    "- If I attach my logo, use it exactly as it is, without redrawing it, instead of writing the name.",
    "- If I attach product photos, show those garments unchanged. Otherwise show only fabric texture or abstract shapes.",
    "- Clean editorial layout with generous space. Keep everything important away from the edges.",
    "- No prices, buttons, other brands' logos or characters.",
    "",
    "Exactly 1200 × 630 px (landscape, 1.91:1), PNG or JPG.",
  ].join("\n");
}
