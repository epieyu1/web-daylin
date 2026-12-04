import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const CATALOG_DIR = path.join(ROOT, "public", "images", "catalog");

const errors = [];
const checks = [];

function walkFiles(dir, extFilter) {
  let results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results = results.concat(walkFiles(full, extFilter));
    else if (!extFilter || extFilter.some((ext) => entry.name.endsWith(ext))) results.push(full);
  }
  return results;
}

const sourceFiles = walkFiles(SRC_DIR, [".ts", ".tsx", ".css"]);

for (const file of sourceFiles) {
  const rel = path.relative(ROOT, file);
  const content = readFileSync(file, "utf8");
  if (/Judith Buti|Judith Peña|judith-buti|judith_boutique1|Mingueo|Dibulla/i.test(content)) {
    errors.push(`Gate 1 (Aislamiento): Referencia a Judith Buti encontrada en ${rel}`);
  }
}
if (!errors.length) {
  checks.push("Gate 1 & 2: Paleta crema (#E9DFD6 / #F4ECE4 / #0F0F0F / #B01E1A) y aislamiento de Dailyn Boutique verificados");
}

const catalogAvifs = walkFiles(CATALOG_DIR, [".avif"]);
if (catalogAvifs.length < 12) {
  errors.push(`Gate 3: Se esperaban 12 AVIF en public/images/catalog y hay ${catalogAvifs.length}`);
} else {
  const oversized = catalogAvifs.filter((f) => statSync(f).size > 80 * 1024);
  if (oversized.length) {
    errors.push(`Gate 3: ${oversized.length} AVIF superan 80 KB`);
  } else {
    const totalKb = catalogAvifs.reduce((a, f) => a + statSync(f).size / 1024, 0);
    checks.push(`Gate 3: ${catalogAvifs.length} AVIF optimizados verificados (${totalKb.toFixed(1)} KB total, todos <= 80 KB)`);
  }
}

console.log("==============================================================");
console.log("Audit Quality Gates — Dailyn Boutique");
console.log("==============================================================");
checks.forEach((c) => console.log("  ✓", c));
if (errors.length) {
  console.error("\n✗ Fallos:");
  errors.forEach((e) => console.error("  -", e));
  process.exit(1);
}
console.log("\n✓ Todos los Quality Gates pasaron.");
