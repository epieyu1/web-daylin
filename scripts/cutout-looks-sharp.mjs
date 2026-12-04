import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_PHOTOS = path.resolve(ROOT, "../Dylin Buti");
const OUT_LOOKS = path.resolve(ROOT, "public/images/looks");

fs.mkdirSync(OUT_LOOKS, { recursive: true });

async function cutoutLook(srcPath, outPath, tol = 24) {
  const { data, info } = await sharp(srcPath)
    .resize(760, 950, { fit: "cover", position: "top" })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;
  const buf = new Uint8Array(data);

  const samples = [
    [4, 4],
    [w - 5, 4],
    [4, Math.floor(h * 0.2)],
    [w - 5, Math.floor(h * 0.2)],
  ];
  let rSum = 0, gSum = 0, bSum = 0;
  for (const [sx, sy] of samples) {
    const idx = (sy * w + sx) * 4;
    rSum += buf[idx];
    gSum += buf[idx + 1];
    bSum += buf[idx + 2];
  }
  const bg = [
    Math.round(rSum / samples.length),
    Math.round(gSum / samples.length),
    Math.round(bSum / samples.length),
  ];

  const isBg = (idx) => {
    const r = buf[idx];
    const g = buf[idx + 1];
    const b = buf[idx + 2];
    const maxDiff = Math.max(
      Math.abs(r - bg[0]),
      Math.abs(g - bg[1]),
      Math.abs(b - bg[2])
    );
    return maxDiff < tol;
  };

  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const push = (x, y) => {
    const p = y * w + x;
    if (visited[p]) return;
    if (isBg(p * 4)) {
      visited[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < w; x++) push(x, 0);
  for (let y = 0; y < Math.floor(h * 0.78); y++) {
    push(0, y);
    push(w - 1, y);
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % w;
    const y = (p - x) / w;
    buf[p * 4 + 3] = 0;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }

  const fadeStart = Math.floor(h * 0.9);
  for (let y = 1; y < h; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      const idx = p * 4;
      if (!visited[p]) {
        const bgNeighbors =
          (visited[p - 1] ? 1 : 0) +
          (visited[p + 1] ? 1 : 0) +
          (visited[p - w] ? 1 : 0) +
          (y < h - 1 && visited[p + w] ? 1 : 0);
        if (bgNeighbors > 0) {
          buf[idx + 3] = Math.round(buf[idx + 3] * (1 - bgNeighbors * 0.16));
        }
        if (y >= fadeStart) {
          const factor = 1 - (y - fadeStart) / (h - fadeStart);
          buf[idx + 3] = Math.round(buf[idx + 3] * Math.max(0, factor));
        }
      }
    }
  }

  await sharp(buf, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 84, alphaQuality: 95 })
    .toFile(outPath);

  const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
  console.log(`Generated ${path.basename(outPath)}: ${kb} KB`);
}

const mapping = [
  ["look-01.webp", "08_DDvDgVEuf0f.jpg", 30],
  ["look-02.webp", "05_DD0VpZBuIGu.jpg", 22],
  ["look-03.webp", "06_DD0VnDxu_0q.jpg", 24],
  ["look-04.webp", "04_DD0VsSMufyc.jpg", 22],
  ["look-05.webp", "03_DD0VxOmu7n8.jpg", 24],
  ["look-06.webp", "11_CrSGss-OXdo.jpg", 22],
];

for (const [outName, srcName, tol] of mapping) {
  await cutoutLook(
    path.join(SRC_PHOTOS, srcName),
    path.join(OUT_LOOKS, outName),
    tol
  );
}
