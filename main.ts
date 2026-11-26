// RumahAnggaran — main.ts
// Entrypoint for the make.fun entry. Node 22, standard library only.
//
// What it does, in order:
//   1. Checks the site is complete beside this file: app/ with its pages,
//      and 3 or 4 screenshots, each a JPEG or PNG under 256 KiB (the
//      scorer refuses anything bigger, and more than four shots).
//   2. Copies app/ and screenshots/ into the output directory —
//      MAKEFUN_OUTPUT_DIR when set, otherwise /output. It never deletes
//      the output folder itself: the grader mounts that folder, so
//      removing it fails with EBUSY. Only the files inside are replaced.
//   3. Writes /output/dossier.json with buildDossier from the vendored
//      make.fun library (vendor/makefun-frontend.ts, unchanged from the
//      kit — the scorer requires the dossier to be byte for byte what its
//      own copy writes).
//
// Run it locally the way the grader runs it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site itself with: node serve.ts, then open http://localhost:8080

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The scorer's own caps (from the kit's starter notes): only
// text_max_bytes shapes the bytes; the rest refuse an entry the scorer
// would refuse — more than 4 screenshots or one over 256 KiB, more than
// 993 files and directories in app/, or 16 MiB of app files.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function fail(message: string): never {
  throw new Error(`main.ts: ${message}`);
}

function checkSite(): string[] {
  const appDir = join(here, "app");
  if (!existsSync(join(appDir, "index.html"))) fail("app/index.html is missing beside main.ts");
  const shotsDir = join(here, "screenshots");
  if (!existsSync(shotsDir)) fail("screenshots/ is missing beside main.ts");
  const shots = readdirSync(shotsDir)
    .filter((f) => [".jpg", ".jpeg", ".png"].includes(extname(f).toLowerCase()))
    .sort();
  if (shots.length < 3) fail(`only ${shots.length} screenshots found, need 3 or 4`);
  if (shots.length > caps.screenshots.max) fail(`${shots.length} screenshots found, at most ${caps.screenshots.max}`);
  for (const shot of shots) {
    const size = statSync(join(shotsDir, shot)).size;
    if (size > caps.screenshots.max_bytes) fail(`screenshots/${shot} is ${size} bytes, over the 256 KiB cap`);
  }
  return shots;
}

function copyTree(name: string): void {
  // Copy over whatever is already there; nothing is ever removed, and the
  // output folder itself is only ever created, never deleted.
  cpSync(join(here, name), join(outDir, name), { recursive: true });
}

const shots = checkSite();
mkdirSync(outDir, { recursive: true });
copyTree("app");
copyTree("screenshots");

const dossier = buildDossier(outDir, caps);
writeFileSync(join(outDir, "dossier.json"), dossier);

console.log(`RumahAnggaran handed in: app/ + ${shots.length} screenshots (${shots.join(", ")}) copied to ${outDir}`);
console.log(`dossier.json written (${dossier.length} bytes)`);
