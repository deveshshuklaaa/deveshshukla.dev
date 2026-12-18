import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const MEDIAPIPE_LOG_URL = 'https://odml.pa.googleapis.com/v1/log'

// @mediapipe/tasks-vision ships a usage logger that POSTs to Google. The site
// promises nothing leaves the device, so point it at an unfetchable URL.
// fetch() rejects about:invalid, the logger records an error and stops itself.
function stripMediapipeTelemetry() {
  const transform = (code, id) => {
    if (!id.replace(/\\/g, '/').includes('@mediapipe/tasks-vision')) return null
    if (!code.includes(MEDIAPIPE_LOG_URL)) return null
    return { code: code.split(MEDIAPIPE_LOG_URL).join('about:invalid'), map: null }
  }
  return {
    name: 'strip-mediapipe-telemetry',
    enforce: 'pre',
    transform,
    // Dev pre-bundles the package into node_modules/.vite/deps with its own
    // bundler pass, which bypasses the plugin pipeline above.
    __optimizer: { name: 'strip-mediapipe-telemetry-optimizer', transform },
  }
}

const telemetry = stripMediapipeTelemetry()
const { __optimizer, ...telemetryPlugin } = telemetry

// Production-only CSP (the dev server injects inline scripts, so it is skipped).
// - script-src 'wasm-unsafe-eval': required to compile the MediaPipe WebAssembly.
// - worker-src/media-src blob: and img-src data:/blob: cover camera frames and canvas output.
// - connect-src https://api.github.com is the only allowed third-party request.
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "connect-src 'self' https://api.github.com",
  "font-src 'self' data:", // Vite inlines font files under 4 KB as data: URIs
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ')

function cspMeta() {
  return {
    name: 'inject-csp-meta',
    apply: 'build',
    transformIndexHtml() {
      return [
        {
          tag: 'meta',
          attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
          injectTo: 'head-prepend',
        },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), telemetryPlugin, cspMeta()],
  optimizeDeps: {
    rolldownOptions: {
      plugins: [__optimizer],
    },
  },
})
