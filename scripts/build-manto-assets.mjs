import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_GARMENTS = path.resolve(ROOT, "../media-output-dylin");
const SRC_PHOTOS = path.resolve(ROOT, "../Dylin Buti");
const HANGER_SRC = path.resolve(ROOT, "scripts/assets-hanger-front.png");
const PLAN_PATH = path.resolve(ROOT, "scripts/rail-build-plan.json");

const OUT_HANGER = path.resolve(ROOT, "public/images/hanger");
const OUT_GARMENTS = path.resolve(ROOT, "public/images/garments");
const OUT_BAG = path.resolve(ROOT, "public/images/bag");
const OUT_LOOKS = path.resolve(ROOT, "public/images/looks");

const CANVAS_W = 700;
const CANVAS_H = 980;
const APEX_Y = 18;
const HANGER_BAR_W = 300;
const GARMENT_GAP = 40;

for (const dir of [OUT_HANGER, OUT_GARMENTS, OUT_BAG, OUT_LOOKS]) {
  fs.mkdirSync(dir, { recursive: true });
}

/** Flood-fill desde los bordes para eliminar fondo uniforme de estudio */
async function matteImage(inputPath, tol = 24) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;
  const buf = new Uint8Array(data);

  // Color promedio de esquina superior izquierda y derecha
  const sample = (x, y) => {
    const idx = (y * w + x) * 4;
    return [buf[idx], buf[idx + 1], buf[idx + 2]];
  };
  const c1 = sample(2, 2);
  const c2 = sample(w - 3, 2);
  const bg = [
    Math.round((c1[0] + c2[0]) / 2),
    Math.round((c1[1] + c2[1]) / 2),
    Math.round((c1[2] + c2[2]) / 2),
  ];

  const isBg = (idx) => {
    const dr = Math.abs(buf[idx] - bg[0]);
    const dg = Math.abs(buf[idx + 1] - bg[1]);
    const db = Math.abs(buf[idx + 2] - bg[2]);
    return Math.max(dr, dg, db) < tol;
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

  for (let x = 0; x < w; x++) {
    push(x, 0);
    push(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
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

  // Suavizado ligero de borde (1px)
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const p = y * w + x;
      if (visited[p]) continue;
      const hasBgNeighbor =
        visited[p - 1] || visited[p + 1] || visited[p - w] || visited[p + w];
      if (hasBgNeighbor) {
        const idx = p * 4;
        const dev = Math.max(
          Math.abs(buf[idx] - bg[0]),
          Math.abs(buf[idx + 1] - bg[1]),
          Math.abs(buf[idx + 2] - bg[2])
        );
        if (dev < tol * 1.4) {
          buf[idx + 3] = Math.round((dev / (tol * 1.4)) * 210);
        }
      }
    }
  }

  return sharp(buf, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 10 })
    .png()
    .toBuffer({ resolveWithObject: true });
}

async function buildHangerAndGarments() {
  const hangerTrim = await matteImage(HANGER_SRC, 26);
  const { width: bw, height: bh } = hangerTrim.info;
  const scale = HANGER_BAR_W / bw;
  const tw = Math.round(bw * scale);
  const th = Math.round(bh * scale);

  const hangerResized = await sharp(hangerTrim.data)
    .resize(tw, th)
    .png()
    .toBuffer();

  const hx = Math.round((CANVAS_W - tw) / 2);
  const hy = APEX_Y;
  const barBottom = hy + th;

  await sharp({
    create: {
      width: CANVAS_W,
      height: CANVAS_H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: hangerResized, left: hx, top: hy }])
    .webp({ quality: 84, alphaQuality: 96 })
    .toFile(path.join(OUT_HANGER, "hanger-front.webp"));

  console.log("Generated hanger-front.webp");

  const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
  const topY = barBottom - GARMENT_GAP;

  for (const item of Object.values(plan)) {
    const gid = item.id;
    const entry = item.front;
    const srcPath = path.join(SRC_GARMENTS, entry.file);
    const bodyTrim = await matteImage(srcPath, 22);
    const { width: gw, height: gh } = bodyTrim.info;

    const bottomY = entry.bottom;
    let gScale = (bottomY - topY) / gh;
    const maxW = CANVAS_W - 24;
    if (gw * gScale > maxW) gScale = maxW / gw;

    const nw = Math.max(1, Math.round(gw * gScale));
    const nh = Math.max(1, Math.round(gh * gScale));
    const bodyResized = await sharp(bodyTrim.data).resize(nw, nh).png().toBuffer();

    // Rail canvas 700x980 -> 286x400
    const railBuf = await sharp({
      create: {
        width: CANVAS_W,
        height: CANVAS_H,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        { input: bodyResized, left: Math.round((CANVAS_W - nw) / 2), top: topY },
      ])
      .png()
      .toBuffer();

    await sharp(railBuf)
      .resize(286, 400)
      .webp({ quality: 82, alphaQuality: 95 })
      .toFile(path.join(OUT_GARMENTS, `${gid}.webp`));

    // Large para PDP (max 1400px alto)
    const largeScale = Math.min(1400 / gh, 1000 / gw);
    const lw = Math.max(1, Math.round(gw * largeScale));
    const lh = Math.max(1, Math.round(gh * largeScale));
    await sharp(bodyTrim.data)
      .resize(lw, lh)
      .webp({ quality: 85, alphaQuality: 96 })
      .toFile(path.join(OUT_GARMENTS, `${gid}-large.webp`));

    const kbThumb = (
      fs.statSync(path.join(OUT_GARMENTS, `${gid}.webp`)).size / 1024
    ).toFixed(1);
    const kbLarge = (
      fs.statSync(path.join(OUT_GARMENTS, `${gid}-large.webp`)).size / 1024
    ).toFixed(1);
    console.log(`${gid}: rail=${kbThumb} KB, large=${kbLarge} KB`);
  }
}

async function buildBagLayers() {
  const W = 520;
  const H = 640;

  const shadowSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs><filter id="b"><feGaussianBlur stdDeviation="12"/></filter></defs>
    <ellipse cx="260" cy="586" rx="182" ry="22" fill="rgba(15,12,10,0.36)" filter="url(#b)"/>
  </svg>`;

  const backHandleSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <path d="M 178 186 C 178 68, 342 68, 342 186" fill="none" stroke="#24201E" stroke-width="11" stroke-linecap="round"/>
    <polygon points="108,180 412,180 422,214 98,214" fill="#1F1B19"/>
  </svg>`;

  const frontSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <polygon points="102,184 418,184 438,578 82,578" fill="#F1E8DE"/>
    <polygon points="102,184 122,198 110,578 82,578" fill="#DFD0C1"/>
    <polygon points="418,184 398,198 410,578 438,578" fill="#E6D8C9"/>
    <polygon points="102,184 418,184 416,196 104,196" fill="#D5C4B3"/>
    <line x1="82" y1="577" x2="438" y2="577" stroke="#B6A595" stroke-width="2"/>
    <circle cx="184" cy="214" r="6" fill="#141210"/>
    <circle cx="336" cy="214" r="6" fill="#141210"/>
    <text x="260" y="366" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="24" letter-spacing="4" fill="#0F0F0F">DAILY</text>
    <text x="260" y="390" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="500" font-size="11" letter-spacing="5" fill="#4A4545">BOUTIQUE</text>
  </svg>`;

  const frontHandleSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <path d="M 184 214 C 184 96, 336 96, 336 214" fill="none" stroke="#11100F" stroke-width="11" stroke-linecap="round"/>
    <circle cx="184" cy="214" r="5" fill="#0F0F0F"/>
    <circle cx="336" cy="214" r="5" fill="#0F0F0F"/>
  </svg>`;

  const layers = [
    ["bag-shadow.webp", shadowSvg],
    ["bag-back-handle.webp", backHandleSvg],
    ["bag-front.webp", frontSvg],
    ["bag-front-handle.webp", frontHandleSvg],
  ];

  let totalKb = 0;
  for (const [name, svg] of layers) {
    const out = path.join(OUT_BAG, name);
    await sharp(Buffer.from(svg))
      .webp({ quality: 86, alphaQuality: 96 })
      .toFile(out);
    totalKb += fs.statSync(out).size / 1024;
  }
  console.log(`bag layers total: ${totalKb.toFixed(1)} KB`);
}

async function buildLooks() {
  const selected = [
    ["look-01", "08_DDvDgVEuf0f.jpg"],
    ["look-02", "05_DD0VpZBuIGu.jpg"],
    ["look-03", "06_DD0VnDxu_0q.jpg"],
    ["look-04", "04_DD0VsSMufyc.jpg"],
    ["look-05", "03_DD0VxOmu7n8.jpg"],
    ["look-06", "16_CiS6xWxu9gi.jpg"],
  ];

  for (const [name, fname] of selected) {
    const out = path.join(OUT_LOOKS, `${name}.webp`);
    await sharp(path.join(SRC_PHOTOS, fname))
      .resize(960, 1200, { fit: "cover", position: "attention" })
      .webp({ quality: 80 })
      .toFile(out);
    const kb = (fs.statSync(out).size / 1024).toFixed(1);
    console.log(`${name}.webp: ${kb} KB`);
  }
}

await buildHangerAndGarments();
await buildBagLayers();
await buildLooks();
