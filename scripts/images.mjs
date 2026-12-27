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

// Turns the white background into real transparency.
async function cutout(input) {
  const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const rgba = Buffer.alloc(w * h * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const depth = 255 - Math.min(data[i], data[i + 1], data[i + 2]);
    const alpha = depth < 14 ? 0 : Math.min(1, depth / 100); // soft edges, no white fringe
    for (let c = 0; c < 3; c++) rgba[o + c] = alpha ? Math.max(0, Math.min(255, (data[i + c] - 255 * (1 - alpha)) / alpha)) : 255;
    rgba[o + 3] = alpha * 255;
  }
  return { w, h, art: await sharp(rgba, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer() };
}

// Emblem: transparent outside the logo, white only inside its circle.
async function emblem(size) {
  const { w, h, art } = await cutout("brand/logo-icon.jpg");
  // The disc edge sits underneath the green and blue ring.
  const disc = Buffer.from(`<svg width="${w}" height="${h}"><circle cx="600" cy="625" r="452" fill="#fff"/></svg>`);
  const merged = await sharp({ create: { width: w, height: h, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: disc }, { input: art }])
    .png()
    .toBuffer();
  const trimmed = await sharp(merged).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 }).toBuffer();
  return sharp(trimmed).resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png();
}

const square = (size, pad) =>
  sharp(icon).resize(size - pad * 2, size - pad * 2, { fit: "contain", background: "#fff" }).extend({
    top: pad, bottom: pad, left: pad, right: pad, background: "#fff",
  });

const out = await Promise.all([
  (await emblem(128)).webp({ quality: 88 }).toFile("public/brand/icon.webp"),
  sharp((await cutout(wordmarkTrimmed)).art).resize({ height: 96 }).webp({ quality: 90 }).toFile("public/brand/wordmark.webp"),
  square(512, 24).png({ palette: true }).toFile("public/brand/logo-512.png"),
  (await emblem(192)).toFile("src/app/icon.png"),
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
