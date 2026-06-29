import sharp from "sharp";

const [input, output] = process.argv.slice(2);

if (!input || !output) {
  console.error("Usage: node scripts/clean-character-alpha.mjs <input.png> <output.png>");
  process.exit(1);
}

const image = sharp(input).ensureAlpha();
const { data, info } = await image.raw().toBuffer({ resolveWithObject: true });
const { width, height, channels } = info;
const isBackgroundCandidate = (pixelIndex) => {
  const offset = pixelIndex * channels;
  const r = data[offset];
  const g = data[offset + 1];
  const b = data[offset + 2];
  const a = data[offset + 3];
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);

  return a > 0 && max > 185 && max - min < 28;
};

let cleaned = 0;

for (let pixelIndex = 0; pixelIndex < width * height; pixelIndex += 1) {
  if (!isBackgroundCandidate(pixelIndex)) continue;
  data[pixelIndex * channels + 3] = 0;
  cleaned += 1;
}

await sharp(data, { raw: { width, height, channels } })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(output);

console.log(`Cleaned ${cleaned} checker pixels: ${output}`);
