import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();

const assets = [
  {
    input: "/Users/bagasfernanda/Downloads/ChatGPT Image Jun 25, 2026, 10_34_42 AM.png",
    output: "public/images/bagas-digital-vanguard.png"
  },
  {
    input: "/Users/bagasfernanda/Downloads/ChatGPT Image Jun 25, 2026, 11_02_05 AM.png",
    output: "public/images/bagas-code-titan.png"
  },
  {
    input: "/Users/bagasfernanda/Downloads/ChatGPT Image Jun 25, 2026, 04_15_09 AM.png",
    output: "public/images/bagas-neon-architect.png"
  },
  {
    input: "/Users/bagasfernanda/Downloads/ChatGPT Image Jun 25, 2026, 10_34_31 AM.png",
    output: "public/images/bagas-galaxy-engineer.png"
  },
  {
    input: "/Users/bagasfernanda/Downloads/ChatGPT Image Jun 25, 2026, 10_34_36 AM.png",
    output: "public/images/bagas-ai-sentinel.png"
  }
];

function isBackgroundLike(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const saturation = max - min;
  const brightNeutral = min >= 224 && saturation <= 18;
  const paleNeutral = min >= 214 && saturation <= 10;
  return brightNeutral || paleNeutral;
}

function floodBackground(data, width, height) {
  const total = width * height;
  const seen = new Uint8Array(total);
  const queue = [];

  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const index = y * width + x;
    if (seen[index]) return;
    const offset = index * 4;
    if (!isBackgroundLike(data[offset], data[offset + 1], data[offset + 2])) return;
    seen[index] = 1;
    queue.push(index);
  };

  for (let x = 0; x < width; x += 1) {
    push(x, 0);
    push(x, height - 1);
  }
  for (let y = 0; y < height; y += 1) {
    push(0, y);
    push(width - 1, y);
  }

  for (let head = 0; head < queue.length; head += 1) {
    const index = queue[head];
    const x = index % width;
    const y = Math.floor(index / width);
    push(x + 1, y);
    push(x - 1, y);
    push(x, y + 1);
    push(x, y - 1);
  }

  return seen;
}

function applyAlpha(data, mask, width, height) {
  for (let index = 0; index < mask.length; index += 1) {
    if (!mask[index]) continue;
    data[index * 4 + 3] = 0;
  }

  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const index = y * width + x;
      if (mask[index]) continue;

      const touchesBackground =
        mask[index - 1] || mask[index + 1] || mask[index - width] || mask[index + width];
      if (!touchesBackground) continue;

      const offset = index * 4;
      const r = data[offset];
      const g = data[offset + 1];
      const b = data[offset + 2];
      if (isBackgroundLike(r, g, b)) {
        data[offset + 3] = 24;
      }
    }
  }
}

async function processAsset({ input, output }) {
  const source = sharp(input).ensureAlpha();
  const { data, info } = await source.raw().toBuffer({ resolveWithObject: true });
  const rgba = Buffer.from(data);
  const mask = floodBackground(rgba, info.width, info.height);

  applyAlpha(rgba, mask, info.width, info.height);

  const outPath = path.join(root, output);
  await fs.mkdir(path.dirname(outPath), { recursive: true });
  await sharp(rgba, {
    raw: {
      width: info.width,
      height: info.height,
      channels: 4
    }
  })
    .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 })
    .extend({
      top: 28,
      right: 28,
      bottom: 28,
      left: 28,
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png({ compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outPath);

  const meta = await sharp(outPath).metadata();
  console.log(`${output} ${meta.width}x${meta.height} ${meta.hasAlpha ? "alpha" : "no-alpha"}`);
}

for (const asset of assets) {
  await processAsset(asset);
}
