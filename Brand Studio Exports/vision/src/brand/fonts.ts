import { Playfair_Display } from "next/font/google";

/*
 * The fonts used by Vision (display, body, labels), see src/brands/vision/brand.json.
 * next/font needs every font declared here at module scope; to switch fonts, declare the new one
 * the same way (https://nextjs.org/docs/app/getting-started/fonts) and use its key in brand.json.
 */

// font: playfair-display
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--f-playfair-display",
  display: "swap",
});

export const fonts = {
  "playfair-display": playfairDisplay,
};

export const fontVariables = Object.values(fonts)
  .map((font) => font.variable)
  .join(" ");
