// Builds the transparent hero objects in /public/scene from the originals in /scene. Run: npm run images
import fs from "node:fs";
import sharp from "sharp";

const widths = [400, 800, 1200]; // keep in step with src/components/HeroScene.tsx
fs.mkdirSync("public/scene", { recursive: true });
for (const name of ["business", "home", "panels", "ev"]) {
  await Promise.all(
    widths.flatMap((w) => {
      const img = sharp(`scene/${name}.png`).resize({ width: w });
      return [
        img.clone().avif({ quality: 62, effort: 5 }).toFile(`public/scene/${name}-${w}.avif`),
        img.clone().webp({ quality: 82 }).toFile(`public/scene/${name}-${w}.webp`),
      ];
    }),
  );
}
