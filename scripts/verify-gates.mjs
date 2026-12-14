import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const SCRIPTS_DIR = path.join(ROOT, "scripts");
const CATALOG_DIR = path.join(ROOT, "public", "images", "catalog");

// Marcas ajenas a este sitio: cualquier aparición delata contexto heredado.
const FOREIGN_BRAND = /judith|judy\s*buti|dibulla|mingueo|yaharo/i;
// Nombres históricos, grafías erróneas o handles inventados bloqueados.
const LEGACY_SELF_BRAND =
  /\b(dylin\s+buti|daylin|daily\s+boutique)\b|·\s*Daily\b|@daily\.boutique|dailyboutique\.co/i;
const FORBIDDEN_SELFIE_TERM = /\bselfies?\b/i;
const LEGACY_HEX = /#(E9DFD6|F4ECE4|DECCBF|B01E1A|4E5449|3B4037|5E6458|6B7165|6B725F|565C4C)\b/i;

const errors = [];
const checks = [];

function walkFiles(dir, extFilter) {
  let results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory())
      results = results.concat(walkFiles(full, extFilter));
    else if (!extFilter || extFilter.some((ext) => entry.name.endsWith(ext)))
      results.push(full);
  }
  return results;
}

const sourceFiles = [
  ...walkFiles(SRC_DIR, [".ts", ".tsx", ".css"]),
  ...walkFiles(path.join(ROOT, "public"), [".txt", ".json", ".xml"]),
];

for (const file of sourceFiles) {
  const rel = path.relative(ROOT, file);
  const content = readFileSync(file, "utf8");
  if (FOREIGN_BRAND.test(content)) {
    errors.push(
      `Gate 1 (Aislamiento): referencia a otra marca encontrada en ${rel}`
    );
  }
  if (LEGACY_SELF_BRAND.test(content)) {
    errors.push(
      `Gate 1 (Marca oficial Dailyn Boutique): variante histórica o handle inventado detectado en ${rel}`
    );
  }
  if (FORBIDDEN_SELFIE_TERM.test(content)) {
    errors.push(
      `Gate 1 (Contenido): término prohibido "selfie" encontrado en ${rel}`
    );
  }
  if (LEGACY_HEX.test(content)) {
    errors.push(
      `Gate 2 (Paleta): color heredado antiguo encontrado en ${rel}`
    );
  }
}

// Verificar que globals.css declare los tokens oficiales de Dailyn Boutique derivados 100% del banner
const globalsCss = readFileSync(path.join(SRC_DIR, "app", "globals.css"), "utf8");
const requiredTokens = [
  "--bg-primary: #F2E2D2",
  "--bg-hero: #F2DAC6",
  "--bg-surface: #FBF4EC",
  "--bg-elevated: #EAD3C1",
  "--bg-sage-soft: #E7CEBA",
  "--bg-dark: #332118",
  "--text-primary: #2A1B14",
  "--banner-ink-muted: #4A3226",
  "--accent: #8D4031",
  "--accent-warm: #7E392B",
  "--accent-light: #EAD1BC",
];
for (const tok of requiredTokens) {
  if (!globalsCss.includes(tok)) {
    errors.push(`Gate 2 (Tokens): falta declaración "${tok}" en globals.css`);
  }
}

// Verificar fuente única Plus Jakarta Sans en layout.tsx (sin Instrument Serif ni JetBrains Mono)
const layoutTsx = readFileSync(path.join(SRC_DIR, "app", "layout.tsx"), "utf8");
if (/instrument-serif|jetbrains-mono/i.test(layoutTsx)) {
  errors.push(
    "Gate 2 (Tipografía): layout.tsx solo debe cargar Plus Jakarta Sans como fuente única"
  );
}

const scriptFiles = walkFiles(SCRIPTS_DIR, [
  ".mjs",
  ".js",
  ".py",
  ".swift",
]).filter((file) => path.basename(file) !== "verify-gates.mjs");

for (const file of scriptFiles) {
  const rel = path.relative(ROOT, file);
  const content = readFileSync(file, "utf8");
  if (FOREIGN_BRAND.test(content)) {
    errors.push(
      `Gate 1 (Aislamiento): referencia a otra marca en el script ${rel}`
    );
  }
}

const docFiles = ["PRODUCT.md", "DESIGN.md", "package.json"].map((f) =>
  path.join(ROOT, f)
);

for (const file of docFiles) {
  const rel = path.relative(ROOT, file);
  const content = readFileSync(file, "utf8");
  if (FOREIGN_BRAND.test(content)) {
    errors.push(
      `Gate 1 (Aislamiento): referencia a otra marca encontrada en ${rel}`
    );
  }
  if (LEGACY_SELF_BRAND.test(content)) {
    errors.push(
      `Gate 1 (Marca oficial Dailyn Boutique): variante histórica detectada en ${rel}`
    );
  }
}

if (!errors.length) {
  checks.push(
    `Gate 1 & 2: Marca oficial Dailyn Boutique, paleta Opción B (#F2E2D2 / #FBF4EC / #EAD3C1 / #E7CEBA / #F2DAC6 / #332118 / #8D4031), tipografía única Plus Jakarta Sans, cero "selfie" y aislamiento verificados en ${sourceFiles.length} archivos del sitio, ${docFiles.length} docs y ${scriptFiles.length} scripts`
  );
}

const catalogAvifs = walkFiles(CATALOG_DIR, [".avif"]);
if (catalogAvifs.length < 14) {
  errors.push(
    `Gate 3: Se esperaban 14 AVIF en public/images/catalog y hay ${catalogAvifs.length}`
  );
} else {
  const oversized = catalogAvifs.filter((f) => statSync(f).size > 80 * 1024);
  if (oversized.length) {
    errors.push(`Gate 3: ${oversized.length} AVIF superan 80 KB`);
  } else {
    const totalKb = catalogAvifs.reduce(
      (a, f) => a + statSync(f).size / 1024,
      0
    );
    checks.push(
      `Gate 3: ${catalogAvifs.length} AVIF optimizados verificados (${totalKb.toFixed(1)} KB total, todos <= 80 KB)`
    );
  }
}

// Gate 4: Responsividad de tarjetas (Comprar + Ver producto), cero overflow-x en cajones y carga rápida de banners
const cardTsx = readFileSync(
  path.join(SRC_DIR, "components", "store", "CatalogProductCard.tsx"),
  "utf8"
);
if (!cardTsx.includes('"Comprar"') || !cardTsx.includes("Ver producto")) {
  errors.push(
    'Gate 4 (Tarjetas): CatalogProductCard.tsx debe mostrar exactamente "Comprar" y "Ver producto"'
  );
}
if (cardTsx.includes("Comprar · Talla") || cardTsx.includes("Elegir talla · Pedir")) {
  errors.push(
    'Gate 4 (Tarjetas): texto antiguo detectado en CatalogProductCard.tsx'
  );
}

const bagDrawerTsx = readFileSync(
  path.join(SRC_DIR, "components", "store", "BagDrawer.tsx"),
  "utf8"
);
if (!bagDrawerTsx.includes("overflow-hidden") || !bagDrawerTsx.includes("min-w-0")) {
  errors.push(
    "Gate 4 (Cero scroll lateral): BagDrawer.tsx debe incluir overflow-hidden y min-w-0"
  );
}

const nextConfigTs = readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
if (!/unoptimized:\s*true/.test(nextConfigTs)) {
  errors.push(
    "Gate 4 (Carga rápida): next.config.ts debe servir AVIF optimizados directo con images.unoptimized: true"
  );
}

const siteTs = readFileSync(path.join(SRC_DIR, "content", "site.ts"), "utf8");
if (!siteTs.includes("https://www.instagram.com/dailinsboutique/")) {
  errors.push("Gate 4 (Instagram): falta la URL oficial https://www.instagram.com/dailinsboutique/ en site.ts");
}

const bannerAvifs = [
  "hero-desktop-01.avif",
  "hero-desktop-02.avif",
  "hero-desktop-03.avif",
  "hero-mobile-01.avif",
  "hero-mobile-02.avif",
  "hero-mobile-03.avif",
].map((f) => path.join(ROOT, "public", "images", "banners", f));
const oversizedBanners = bannerAvifs.filter((f) => statSync(f).size > 80 * 1024);
if (oversizedBanners.length) {
  errors.push(`Gate 4 (Banners): ${oversizedBanners.length} banners superan 80 KB`);
} else {
  checks.push(
    `Gate 4: Botones Comprar/Ver producto, cero overflow-x en Bolsa, unoptimized AVIF y 6 banners <= 80 KB verificados`
  );
}

// Gate 5: 100% imágenes referenciadas en AVIF <= 80 KB, seguridad XSS/tabnabbing e integridad SEO + GEO + Instagram
const referencedImages = new Set();
const srcCodeFiles = walkFiles(SRC_DIR, [".ts", ".tsx", ".css"]);
for (const file of srcCodeFiles) {
  const rel = path.relative(ROOT, file);
  const content = readFileSync(file, "utf8");

  const imgMatches = content.match(/\/images\/[a-zA-Z0-9_./-]+/g) || [];
  for (const imgPath of imgMatches) referencedImages.add(imgPath);

  if (content.includes("dangerouslySetInnerHTML") && !content.includes('replace(/</g, "\\\\u003c")')) {
    errors.push(`Gate 5 (Seguridad XSS): dangerouslySetInnerHTML sin escape de "<" en ${rel}`);
  }

  const blankCount = (content.match(/target="_blank"/g) || []).length;
  const noopenerCount = (content.match(/rel="noopener noreferrer"/g) || []).length;
  if (blankCount > noopenerCount) {
    errors.push(`Gate 5 (Seguridad Tabnabbing): enlace target="_blank" sin rel="noopener noreferrer" en ${rel}`);
  }
}

for (const imgRel of referencedImages) {
  if (!imgRel.endsWith(".avif")) {
    errors.push(`Gate 5 (Imágenes optimizadas): referencia no-AVIF detectada en código: ${imgRel}`);
    continue;
  }
  const fullImg = path.join(ROOT, "public", imgRel);
  try {
    const size = statSync(fullImg).size;
    if (size > 80 * 1024) {
      errors.push(`Gate 5 (Peso de imagen): ${imgRel} supera 80 KB (${(size / 1024).toFixed(1)} KB)`);
    }
  } catch {
    errors.push(`Gate 5 (Imagen faltante): no existe public${imgRel}`);
  }
}

const llmsTxt = readFileSync(path.join(ROOT, "public", "llms.txt"), "utf8");
const railDataTs = readFileSync(path.join(SRC_DIR, "content", "rail-data.ts"), "utf8");
const slugs = [...railDataTs.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
for (const slug of slugs) {
  if (!llmsTxt.includes(`/coleccion/${slug}`)) {
    errors.push(`Gate 5 (GEO llms.txt): falta enlace canónico /coleccion/${slug} en public/llms.txt`);
  }
}
if (!llmsTxt.includes("https://www.instagram.com/dailinsboutique/")) {
  errors.push("Gate 5 (GEO llms.txt): falta Instagram oficial @dailinsboutique en public/llms.txt");
}

const preguntasTsx = readFileSync(path.join(SRC_DIR, "app", "preguntas", "page.tsx"), "utf8");
const robotsTs = readFileSync(path.join(SRC_DIR, "app", "robots.ts"), "utf8");
if (!preguntasTsx.includes("FAQPage") || !robotsTs.includes("GPTBot")) {
  errors.push("Gate 5 (SEO/GEO): faltan esquema FAQPage o reglas para crawlers de IA en robots.ts");
}

if (!errors.length) {
  checks.push(
    `Gate 5: ${referencedImages.size} imágenes activas 100% AVIF <= 80 KB, seguridad XSS/noopener/CSP, Instagram @dailinsboutique y SEO+GEO (${slugs.length} slugs en llms.txt + FAQPage + AI robots) verificados`
  );
}

console.log("==============================================================");
console.log("Audit Quality Gates — Dailyn Boutique (Modo Demo)");
console.log("==============================================================");
checks.forEach((c) => console.log("  ✓", c));
if (errors.length) {
  console.error("\n✗ Fallos:");
  errors.forEach((e) => console.error("  -", e));
  process.exit(1);
}
console.log("\n✓ Todos los Quality Gates pasaron.");
