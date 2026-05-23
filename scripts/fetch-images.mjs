import { writeFileSync, mkdirSync } from "node:fs";
import { join, extname } from "node:path";

const pageUrl = "https://blazcegnar.com/kerimamojajca/";
const galleryDir = join(process.cwd(), "public", "galerija");
const imagesDir = join(process.cwd(), "public", "images");

const response = await fetch(pageUrl);
const html = await response.text();
const imageUrls = [
  ...new Set(
    [
      ...html.matchAll(
        /src="(https:\/\/blazcegnar\.com\/kerimamojajca\/wp-content\/uploads[^"]+)"/gi,
      ),
    ].map((match) => match[1]),
  ),
];

mkdirSync(galleryDir, { recursive: true });
mkdirSync(imagesDir, { recursive: true });

async function download(url, filePath) {
  const imageResponse = await fetch(url);
  if (!imageResponse.ok) {
    throw new Error(`HTTP ${imageResponse.status}`);
  }
  const buffer = Buffer.from(await imageResponse.arrayBuffer());
  writeFileSync(filePath, buffer);
  console.log(`Saved ${filePath}`);
}

if (imageUrls.length > 0) {
  const heroUrl = imageUrls[0];
  const heroExtension = extname(new URL(heroUrl).pathname) || ".jpg";
  await download(heroUrl, join(imagesDir, `hero${heroExtension}`));

  let index = 1;
  for (const url of imageUrls) {
    const extension = extname(new URL(url).pathname) || ".jpg";
    await download(url, join(galleryDir, `kmetija-${index}${extension}`));
    index += 1;
  }
}
