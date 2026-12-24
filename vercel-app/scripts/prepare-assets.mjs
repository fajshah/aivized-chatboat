// Copies the shared widget assets and knowledge base into this Next.js project
// so it can be deployed to Vercel on its own (Vercel only uploads this folder).
//
// Run automatically before `next dev` / `next build` via the predev/prebuild
// scripts. When the parent `aivized-chatbot` folder is not part of the upload
// (for example on a remote Vercel build), the copies already committed in
// `public/` and `knowledge-base.json` are kept as-is.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const parent = resolve(root, "..");

const files = [
  ["aivized-chatbot.js", "public/aivized-chatbot.js"],
  ["assets/aivized-icon.png", "public/assets/aivized-icon.png"],
  ["assets/aivized-logo.png", "public/assets/aivized-logo.png"],
  ["knowledge-base.json", "knowledge-base.json"]
];

let copied = 0;
let kept = 0;

for (const [fromRel, toRel] of files) {
  const source = resolve(parent, fromRel);
  const dest = resolve(root, toRel);
  if (existsSync(source) && statSync(source).isFile()) {
    mkdirSync(dirname(dest), { recursive: true });
    copyFileSync(source, dest);
    copied += 1;
    console.log(`[prepare-assets] synced ${fromRel} -> ${toRel}`);
  } else if (existsSync(dest)) {
    kept += 1;
    console.log(`[prepare-assets] source ${fromRel} not present; keeping bundled ${toRel}`);
  } else {
    console.error(`[prepare-assets] missing ${toRel} and no source at ${source}`);
    process.exit(1);
  }
}

console.log(`[prepare-assets] done (${copied} synced, ${kept} kept)`);
