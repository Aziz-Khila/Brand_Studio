import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { BrandConfig } from "./types";

export const brandsDir = () => join(process.cwd(), "src", "brands");

/** This store's brand (its files live in src/brands/vision). */
export const activeBrandId = () => "vision";

export const brandFile = (brandId = activeBrandId()) => join(brandsDir(), brandId, "brand.json");

export async function loadBrand(brandId = activeBrandId()): Promise<BrandConfig> {
  return JSON.parse(await readFile(brandFile(brandId), "utf8")) as BrandConfig;
}
