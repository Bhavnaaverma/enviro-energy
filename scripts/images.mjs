// Builds web-sized brand images from the originals in /brand. Run: npm run images
import sharp from "sharp";

// JPEG originals have a near-white background; snap it to pure white.
async function clean(file) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    if (Math.min(data[i], data[i + 1], data[i + 2]) > 243) data.fill(255, i, i + 3);
  }
  return sharp(data, { raw: { width: info.width, height: info.height, channels: 3 } }).png().toBuffer();
}

const icon = await sharp(await clean("brand/logo-icon.jpg")).trim({ background: "#fff", threshold: 10 }).toBuffer();
const full = await clean("brand/logo-full.jpg");

// Wordmark only: mask the tail of the emblem that overlaps the crop, then trim.
const wordmark = await sharp(
  await sharp(full)
    .composite([{ input: { create: { width: 705, height: 797, channels: 3, background: "#fff" } }, left: 0, top: 0 }])
    .png()
    .toBuffer(),
)
  .extract({ left: 200, top: 773, width: 860, height: 280 })
  .toBuffer();
const wordmarkTrimmed = await sharp(wordmark).trim({ background: "#fff", threshold: 10 }).toBuffer();

const square = (size, pad) =>
  sharp(icon).resize(size - pad * 2, size - pad * 2, { fit: "contain", background: "#fff" }).extend({
    top: pad, bottom: pad, left: pad, right: pad, background: "#fff",
  });

const out = await Promise.all([
  sharp(icon).resize({ height: 128 }).webp({ quality: 88 }).toFile("public/brand/icon.webp"),
  sharp(wordmarkTrimmed).resize({ height: 96 }).webp({ quality: 90 }).toFile("public/brand/wordmark.webp"),
  square(512, 24).png({ palette: true }).toFile("public/brand/logo-512.png"),
  square(96, 2).png().toFile("src/app/icon.png"),
  square(180, 14).png().toFile("src/app/apple-icon.png"),
  sharp({ create: { width: 1200, height: 630, channels: 3, background: "#fff" } })
    .composite([
      { input: await sharp(icon).resize({ height: 360 }).toBuffer(), left: 90, top: 125 },
      { input: await sharp(wordmarkTrimmed).resize({ width: 560 }).toBuffer(), left: 550, top: 215 },
      { input: { create: { width: 1200, height: 20, channels: 3, background: "#0B4F2A" } }, left: 0, top: 610 },
    ])
    .png({ palette: true })
    .toFile("src/app/opengraph-image.png"),
]);
out.forEach((o) => console.log(o.width, o.height, o.size));
