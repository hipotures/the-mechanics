// Build browser and installed-app icons from the canonical brand SVGs.
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../brand/", import.meta.url));
const out = fileURLToPath(new URL("../dist/the-mechanics/brand/", import.meta.url));
const sizes = [16, 32, 48, 180, 192, 512];

for (const file of readdirSync(source).filter((name) => name.endsWith(".svg"))) {
  const name = basename(file, ".svg");
  const dir = join(out, name);
  mkdirSync(dir, { recursive: true });
  const logo = readFileSync(join(source, file), "utf8");
  writeFileSync(join(dir, "logo.svg"), logo);
  const favicon = join(dir, "favicon.svg");
  writeFileSync(favicon, logo.replace(/(<svg[^>]*>)/, '$1\n  <rect width="40" height="40" rx="8" fill="#25292c" stroke="none"/>'));
  for (const size of sizes) {
    execFileSync("rsvg-convert", ["-w", String(size), "-h", String(size), "-o", join(dir, `favicon-${size}.png`), favicon]);
  }
  execFileSync("convert", [16, 32, 48].map((size) => join(dir, `favicon-${size}.png`)).concat(join(dir, "favicon.ico")));
}
