#!/usr/bin/env node
/**
 * Komprimerer bilder i public/images/ uten synlig kvalitetstap.
 * - Maks bredde 1920px (nok for retina)
 * - JPEG: quality 88 (mozjpeg)
 * - PNG: compressionLevel 9
 * Skriver kun tilbake hvis filen blir mindre.
 */
import sharp from "sharp";
import { readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.join(process.cwd(), "public", "images");
const MAX_WIDTH = 1920;
const JPEG_QUALITY = 88;
const WEBP_QUALITY = 90;

const EXT = new Set([".png", ".jpg", ".jpeg", ".webp"]);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    if (e.name.startsWith("_") || e.name === ".gitkeep") continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(p)));
    else files.push(p);
  }
  return files;
}

async function optimize(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!EXT.has(ext)) return null;

  const { size: before } = await stat(filePath);
  if (before < 2048) return null;

  const img = sharp(filePath, { failOn: "none" });
  const meta = await img.metadata();
  if (!meta.width) return null;

  let pipeline = img.rotate();
  if (meta.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  let out;
  if (ext === ".jpg" || ext === ".jpeg") {
    out = await pipeline.jpeg({ quality: JPEG_QUALITY, mozjpeg: true }).toBuffer();
  } else if (ext === ".png") {
    out = await pipeline
      .png({ compressionLevel: 9, effort: 10, quality: 92 })
      .toBuffer();
  } else {
    out = await pipeline.webp({ quality: WEBP_QUALITY }).toBuffer();
  }

  if (!out || out.length >= before) {
    return { filePath, before, after: before, skipped: true };
  }

  await writeFile(filePath, out);
  return { filePath, before, after: out.length, skipped: false };
}

async function main() {
  const files = await walk(ROOT);
  let saved = 0;
  let count = 0;

  for (const f of files) {
    try {
      const r = await optimize(f);
      if (!r) continue;
      if (r.skipped) continue;
      count += 1;
      const rel = path.relative(process.cwd(), r.filePath);
      const pct = ((1 - r.after / r.before) * 100).toFixed(0);
      console.log(
        `${rel}: ${(r.before / 1024).toFixed(0)}KB → ${(r.after / 1024).toFixed(0)}KB (−${pct}%)`
      );
      saved += r.before - r.after;
    } catch (err) {
      console.warn(`Hoppet over ${path.relative(process.cwd(), f)}:`, err.message);
    }
  }

  console.log(`\n${count} filer optimalisert. Spart totalt: ${(saved / 1024 / 1024).toFixed(2)} MB`);
}

main();
