import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const SCRIPTS_DIR = path.join(ROOT, "scripts");
const CATALOG_DIR = path.join(ROOT, "public", "images", "catalog");

// Marcas ajenas a este sitio: cualquier aparición delata contexto heredado.
const FOREIGN_BRAND = /judith|dibulla|mingueo/i;
// Nombres históricos o etiquetas bloqueadas por requerimiento del usuario.
const LEGACY_SELF_BRAND = /dylin\s+buti/i;
const FORBIDDEN_SELFIE_TERM = /\bselfies?\b/i;
const LEGACY_HEX = /#(E9DFD6|F4ECE4|DECCBF|B01E1A)\b/i;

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
      `Gate 1 (Aislamiento): nombre histórico "Dylin Buti" visible en ${rel}`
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

// Verificar que globals.css declare los tokens oficiales de Dailyn Boutique (Salvia Satín & Arena Seda)
const globalsCss = readFileSync(path.join(SRC_DIR, "app", "globals.css"), "utf8");
const requiredTokens = [
  "--bg-primary: #FDFBF8",
  "--bg-hero: #F2E2D4",
  "--bg-surface: #FFFFFF",
  "--bg-sage-soft: #F5EDE4",
  "--bg-dark: #4E5449",
  "--accent: #6B725F",
  "--accent-warm: #565C4C",
];
for (const tok of requiredTokens) {
  if (!globalsCss.includes(tok)) {
    errors.push(`Gate 2 (Tokens): falta declaración "${tok}" en globals.css`);
  }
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

if (!errors.length) {
  checks.push(
    `Gate 1 & 2: Tokens de paleta Salvia Satín & Arena Seda (#FDFBF8 / #F5EDE4 / #F2E2D4 / #FFFFFF / #4E5449 / #6B725F), cero "selfie" y aislamiento de marca verificados en ${sourceFiles.length} archivos del sitio y ${scriptFiles.length} scripts`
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

console.log("==============================================================");
console.log("Audit Quality Gates — Daily Boutique");
console.log("==============================================================");
checks.forEach((c) => console.log("  ✓", c));
if (errors.length) {
  console.error("\n✗ Fallos:");
  errors.forEach((e) => console.error("  -", e));
  process.exit(1);
}
console.log("\n✓ Todos los Quality Gates pasaron.");
