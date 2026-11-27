// Convierte las fotos de src/assets/raw (jpg/png/webp) a WebP comprimido en src/assets/img.
// Uso: poné las fotos originales en src/assets/raw y corré `npm run optimize`.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join, parse } from "node:path";

const IN = "src/assets/raw";
const OUT = "src/assets/img";
mkdirSync(IN, { recursive: true });
mkdirSync(OUT, { recursive: true });

const files = readdirSync(IN).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const f of files) {
  const out = join(OUT, `${parse(f).name}.webp`);
  await sharp(join(IN, f)).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
  console.log("✓", out);
}
if (!files.length) console.log(`No hay fotos en ${IN}`);
