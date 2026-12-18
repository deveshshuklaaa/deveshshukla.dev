/**
 * npm run resume: renders resume/build/resume.html from src/content and prints it to
 * resume/build/resume.pdf with headless Edge/Chrome, then copies it to public/ only if it is exactly one page.
 * On any failure the public PDF is left untouched and the process exits 1.
 */
import { spawnSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { profile } from '../src/content/profile.js'
import { projects } from '../src/content/projects.js'
import { toolkit, languages } from '../src/content/toolkit.js'
import { renderResume } from '../resume/resume.html.js'
import { resumeContact } from '../resume/contact.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const buildDir = path.join(root, 'resume', 'build')
const htmlPath = path.join(buildDir, 'resume.html')
const pdfPath = path.join(buildDir, 'resume.pdf')
const publicPdfPath = path.join(root, 'public', 'devesh-shukla-resume.pdf')

const fail = (msg) => {
  console.error(`resume: ${msg}`)
  process.exit(1)
}

mkdirSync(buildDir, { recursive: true })
writeFileSync(htmlPath, renderResume({ profile: { ...profile, ...resumeContact }, projects, toolkit, languages }), 'utf8')
copyFileSync(path.join(root, 'resume', 'resume.css'), path.join(buildDir, 'resume.css'))

const candidates = [
  process.env.RESUME_BROWSER,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean)
const browser = candidates.find((c) => existsSync(c))
if (!browser) fail(`no browser found. Set RESUME_BROWSER or install Edge/Chrome. Tried: ${candidates.join(', ')}`)

const fileUrl = pathToFileURL(htmlPath).href.replace(/ /g, '%20')
const userDataDir = mkdtempSync(path.join(tmpdir(), 'resume-profile-'))
if (existsSync(pdfPath)) rmSync(pdfPath)

const run = spawnSync(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    `--user-data-dir=${userDataDir}`,
    `--print-to-pdf=${pdfPath}`,
    fileUrl,
  ],
  { stdio: 'pipe', timeout: 60000 },
)
try {
  rmSync(userDataDir, { recursive: true, force: true })
} catch {
  /* temp dir cleanup is best effort */
}

if (!existsSync(pdfPath)) fail(`PDF was not written (browser: ${browser}, exit ${run.status}). ${run.stderr?.toString().slice(0, 500) ?? ''}`)

const pages = (readFileSync(pdfPath).toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length
const kb = (statSync(pdfPath).size / 1024).toFixed(1)
console.log(`resume: ${pages} page(s), ${kb} KB -> ${path.relative(root, pdfPath)}`)
if (pages !== 1) fail(`expected 1 page, got ${pages}. Tighten resume/resume.css or shorten content. Public PDF left untouched.`)
copyFileSync(pdfPath, publicPdfPath)
console.log(`resume: copied to ${path.relative(root, publicPdfPath)}`)
