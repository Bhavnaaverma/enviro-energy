// Builds AVIF and WebP sizes in /public/photos from the originals in /photos. Run: npm run images
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const widths = [640, 960, 1280, 1920, 2560]; // keep in step with src/components/Photo.tsx
fs.mkdirSync("public/photos", { recursive: true });
for (const file of fs.readdirSync("photos").filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const name = path.parse(file).name;
  await Promise.all(
    widths.flatMap((w) => {
      const img = sharp(`photos/${file}`).resize(w, Math.round((w * 9) / 16), { fit: "cover" });
      return [
        img.clone().avif({ quality: 60, effort: 5 }).toFile(`public/photos/${name}-${w}.avif`),
        img.clone().webp({ quality: 78 }).toFile(`public/photos/${name}-${w}.webp`),
      ];
    }),
  );
}

// Real photos of our own sites, cropped to 16:9 and never enlarged.
for (const file of fs.readdirSync("photos/sites")) {
  const { width, height } = await sharp(`photos/sites/${file}`).metadata();
  const w = Math.min(width, Math.floor((height * 16) / 9));
  const img = sharp(`photos/sites/${file}`).resize(w, Math.round((w * 9) / 16), { fit: "cover" });
  const out = `public/photos/site-${path.parse(file).name}`;
  await Promise.all([img.clone().avif({ quality: 65, effort: 5 }).toFile(`${out}.avif`), img.clone().webp({ quality: 82 }).toFile(`${out}.webp`)]);
}
