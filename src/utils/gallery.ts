import { readdirSync } from "node:fs";
import { join } from "node:path";

const imagePattern = /\.(jpg|jpeg|png|webp|gif)$/i;

export function getGalleryImages(): string[] {
  const galleryDirectory = join(process.cwd(), "public", "galerija");

  try {
    return readdirSync(galleryDirectory)
      .filter((fileName) => imagePattern.test(fileName))
      .sort()
      .map((fileName) => `/galerija/${fileName}`);
  } catch {
    return [];
  }
}
