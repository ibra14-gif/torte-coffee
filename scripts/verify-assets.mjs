import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const errors = [];
const checkedAssets = new Set();

function readText(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function listFilesRecursive(dir, exts) {
  const fullDir = path.join(ROOT, dir);
  if (!fs.existsSync(fullDir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(fullDir, { withFileTypes: true })) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listFilesRecursive(rel, exts));
    } else if (!exts || exts.includes(path.extname(entry.name).toLowerCase())) {
      results.push(rel);
    }
  }
  return results;
}

function checkAssetRef(rawRef, sourceFile) {
  const normalized = rawRef.replace(/^\.\//, "");
  const fullPath = path.join(ROOT, normalized);
  checkedAssets.add(normalized);
  if (!fs.existsSync(fullPath)) {
    errors.push(`[MISSING ASSET] ${normalized} (dirujuk di ${sourceFile})`);
    return;
  }
  const stat = fs.statSync(fullPath);
  if (stat.size === 0) {
    errors.push(`[EMPTY ASSET] ${normalized} (dirujuk di ${sourceFile})`);
  }
}

// 1. Cek tidak ada base64 raster tersisa di index.html dan src/
const codeFiles = ["index.html", ...listFilesRecursive("src", [".js", ".css", ".html"])];
const base64Regex = /data:image\/(?:webp|jpeg|png);base64,/i;
for (const file of codeFiles) {
  const content = readText(file);
  if (base64Regex.test(content)) {
    errors.push(`[BASE64 FOUND] Masih terdapat gambar raster base64 di ${file}`);
  }
}

// 2. Cek referensi ./assets/... atau assets/... di index.html, manifest.webmanifest, dan src/data/*.js
const assetFilesToScan = [
  "index.html",
  "manifest.webmanifest",
  ...listFilesRecursive("src/data", [".js"])
];
const assetRefRegex = /(?:\.\/)?assets\/[A-Za-z0-9._\-\/]+\.(?:webp|jpg|jpeg|png|svg)/g;
for (const file of assetFilesToScan) {
  const content = readText(file);
  const matches = content.match(assetRefRegex) || [];
  for (const ref of matches) {
    checkAssetRef(ref, file);
  }
}

// 3. Cek seluruh aset fisik di assets/ terdata dan > 0 byte
const allDiskAssets = listFilesRecursive("assets", [".webp", ".jpg", ".jpeg", ".png", ".svg"]);
for (const asset of allDiskAssets) {
  const stat = fs.statSync(path.join(ROOT, asset));
  if (stat.size === 0) {
    errors.push(`[EMPTY FILE] ${asset}`);
  }
}

// 4. Validasi JSON di manifest.webmanifest
try {
  const manifest = JSON.parse(readText("manifest.webmanifest"));
  if (!manifest.name || !manifest.icons?.length) {
    errors.push("[MANIFEST] manifest.webmanifest kurang properti name atau icons");
  }
} catch (err) {
  errors.push(`[MANIFEST JSON] Gagal parse manifest.webmanifest: ${err.message}`);
}

// 5. Validasi JSON-LD di index.html
const indexHtml = readText("index.html");
const jsonLdMatch = indexHtml.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
if (!jsonLdMatch) {
  errors.push("[SEO] Tag <script type=\"application/ld+json\"> tidak ditemukan di index.html");
} else {
  try {
    JSON.parse(jsonLdMatch[1]);
  } catch (err) {
    errors.push(`[JSON-LD] Gagal parse structured data di index.html: ${err.message}`);
  }
}

// 6. Cek duplikasi id="" di index.html
const idCounts = new Map();
const idRegex = /\bid="([^"]+)"/g;
let m;
while ((m = idRegex.exec(indexHtml)) !== null) {
  const id = m[1];
  idCounts.set(id, (idCounts.get(id) || 0) + 1);
}
for (const [id, count] of idCounts.entries()) {
  if (count > 1) {
    errors.push(`[DUPLICATE ID] id="${id}" muncul ${count}x di index.html`);
  }
}

console.log(`Total file aset di disk : ${allDiskAssets.length}`);
console.log(`Total referensi dicek   : ${checkedAssets.size}`);
console.log(`Total file kode dipindai: ${codeFiles.length}`);
console.log(`Total HTML ID unik      : ${idCounts.size}`);
console.log(`Ukuran index.html       : ${(fs.statSync(path.join(ROOT, "index.html")).size / 1024).toFixed(1)} KB`);

if (errors.length > 0) {
  console.error("\nVERIFIKASI GAGAL:");
  for (const err of errors) console.error(" - " + err);
  process.exit(1);
}

console.log("\nSEMUA PEMERIKSAAN LOLOS (0 error).");
