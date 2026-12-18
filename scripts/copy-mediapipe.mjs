// Copies the MediaPipe tasks-vision wasm files into public/mediapipe/wasm so the
// site serves them itself (no third-party CDN). Runs as predev and prebuild.
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'node_modules', '@mediapipe', 'tasks-vision', 'wasm');
const dest = join(root, 'public', 'mediapipe', 'wasm');

if (!existsSync(src) || !statSync(src).isDirectory()) {
  console.error(`copy-mediapipe: source not found: ${src}\nRun "npm install" to add @mediapipe/tasks-vision.`);
  process.exit(1);
}

mkdirSync(dest, { recursive: true });

let copied = 0;
let skipped = 0;
for (const entry of readdirSync(src, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const from = join(src, entry.name);
  const to = join(dest, entry.name);
  if (existsSync(to) && statSync(to).size === statSync(from).size) {
    skipped += 1;
    continue;
  }
  copyFileSync(from, to);
  copied += 1;
}

console.log(`copy-mediapipe: ${copied} copied, ${skipped} up to date -> public/mediapipe/wasm`);
