// Post-build guard: fails if dist/ leaks telemetry endpoints, private data, or
// references an unapproved third-party host. Node ESM, no dependencies.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, extname, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const DIST = fileURLToPath(new URL('../dist', import.meta.url))
const TEXT_EXT = new Set(['.html', '.js', '.mjs', '.css', '.json', '.webmanifest', '.txt'])
const ALLOWED_HOSTS = new Set([
  'demo.stockbill.app', // StockBill live demo (projects.js demoUrl)
  'api.github.com',
  'github.com',
  'www.linkedin.com',
  'linkedin.com',
  'leetcode.com',
  'deveshshukla.dev',
  'www.w3.org',
  'react.dev',
  'reactjs.org',
  'fb.me',
])

function walk(dir) {
  const out = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...walk(full))
    else if (TEXT_EXT.has(extname(entry.name).toLowerCase())) out.push(full)
  }
  return out
}

if (!existsSync(DIST)) {
  console.error('check-dist: dist/ not found. Run the build first.')
  process.exit(1)
}

const failures = []
const unknownHosts = new Map()
let scanned = 0

for (const file of walk(DIST)) {
  const rel = relative(DIST, file).split(sep).join('/')
  const text = readFileSync(file, 'utf8')
  scanned += 1

  // "type.googleapis.com/<proto.Name>" is a protobuf Any type label embedded by
  // MediaPipe, never fetched. Everything else containing googleapis.com fails.
  if (text.replaceAll('type.googleapis.com/', '').includes('googleapis.com')) failures.push(`${rel}: contains "googleapis.com"`)
  if (text.includes('8004544439')) failures.push(`${rel}: contains phone digits`)

  // Rule (c) is skipped for the vendored MediaPipe wasm glue.
  if (/^mediapipe\/wasm\/[^/]+\.js$/.test(rel)) continue
  for (const m of text.matchAll(/https:\/\/([a-z0-9.-]+)/gi)) {
    const host = m[1].toLowerCase()
    if (ALLOWED_HOSTS.has(host)) continue
    if (!unknownHosts.has(host)) unknownHosts.set(host, new Set())
    unknownHosts.get(host).add(rel)
  }
}

for (const [host, files] of unknownHosts) {
  failures.push(`${[...files].join(', ')}: unapproved host "${host}"`)
}

if (failures.length) {
  console.error(failures.join('\n'))
  console.error(`check-dist: FAIL (${failures.length} issue(s) in ${scanned} files)`)
  process.exit(1)
}
console.log(`check-dist: OK (${scanned} text files scanned, no telemetry, no phone number, hosts allowed)`)
