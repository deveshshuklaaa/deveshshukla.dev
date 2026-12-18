/**
 * Pure pose maths: joint angles, demo arm motion, rep counting, smoothing.
 * No DOM, browser APIs or dependencies.
 */

const DEG = Math.PI / 180
const TWO_PI = Math.PI * 2

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const round1 = (n) => Math.round(n * 10) / 10

/**
 * Angle in degrees at point b between rays b->a and b->c.
 * @param {{x:number,y:number}} a
 * @param {{x:number,y:number}} b vertex
 * @param {{x:number,y:number}} c
 * @returns {number} 0..180; 0 if either ray has zero length
 */
export function jointAngle(a, b, c) {
  const ux = a.x - b.x
  const uy = a.y - b.y
  const vx = c.x - b.x
  const vy = c.y - b.y
  const lu = Math.hypot(ux, uy)
  const lv = Math.hypot(vx, vy)
  if (!lu || !lv) return 0
  const cos = clamp((ux * vx + uy * vy) / (lu * lv), -1, 1)
  const deg = Math.acos(cos) / DEG
  return Number.isFinite(deg) ? clamp(deg, 0, 180) : 0
}

/** Elbow angle (degrees) of the demo motion at time t; 3 s period. */
function demoTheta(t) {
  return 105 + 65 * Math.cos((TWO_PI * t) / 3)
}

/**
 * Demo arm pose in a 300x250 box at time t (seconds).
 * @param {number} t seconds
 * @returns {{shoulder:{x:number,y:number}, elbow:{x:number,y:number}, wrist:{x:number,y:number},
 *   angle:number, velocity:number, arc:string}}
 */
export function demoArm(t) {
  const theta = demoTheta(t)
  const shoulder = { x: 150, y: 70 }
  const elbow = {
    x: shoulder.x + 70 * Math.cos(100 * DEG),
    y: shoulder.y + 70 * Math.sin(100 * DEG),
  }
  const foreDir = (-80 + theta) * DEG
  const wrist = {
    x: elbow.x + 62 * Math.cos(foreDir),
    y: elbow.y + 62 * Math.sin(foreDir),
  }
  const velocity = Math.abs(65 * Math.sin((TWO_PI * t) / 3) * (TWO_PI / 3))
  const r = 22
  const a1 = -80 * DEG
  const x1 = elbow.x + r * Math.cos(a1)
  const y1 = elbow.y + r * Math.sin(a1)
  const x2 = elbow.x + r * Math.cos(foreDir)
  const y2 = elbow.y + r * Math.sin(foreDir)
  const arc = `M${round1(x1)} ${round1(y1)} A22 22 0 0 1 ${round1(x2)} ${round1(y2)}`
  return { shoulder, elbow, wrist, angle: theta, velocity, arc }
}

/**
 * SVG polyline points string for the demo angle over [t - seconds, t].
 * @param {number} t seconds (end of window)
 * @param {{seconds?:number, samples?:number, width?:number, height?:number}} [opts]
 * @returns {string} "x,y x,y ..."
 */
export function demoAngleSeries(t, { seconds = 3, samples = 40, width = 200, height = 56 } = {}) {
  const n = Math.max(2, Math.floor(samples))
  const pts = []
  for (let i = 0; i < n; i++) {
    const f = i / (n - 1)
    const theta = demoTheta(t - seconds + f * seconds)
    const x = f * width
    const y = height - 4 - ((theta - 40) / 130) * (height - 8)
    pts.push(`${round1(x)},${round1(y)}`)
  }
  return pts.join(' ')
}

/**
 * Hysteresis rep counter. A rep is extended -> flexed -> extended.
 * Readings between the thresholds never change state.
 * @param {{flexed?:number, extended?:number}} [opts] degrees
 * @returns {{update(angle:number):number, reset():void}}
 */
export function createRepCounter({ flexed = 70, extended = 150 } = {}) {
  let stage = null // null | 'extended' | 'flexed'
  let reps = 0
  return {
    update(angle) {
      if (angle >= extended) {
        if (stage === 'flexed') reps += 1
        stage = 'extended'
      } else if (angle <= flexed && stage === 'extended') {
        stage = 'flexed'
      }
      return reps
    },
    reset() {
      stage = null
      reps = 0
    },
  }
}

/**
 * Exponential smoothing.
 * @param {number|null|undefined} prev previous smoothed value
 * @param {number} next new reading
 * @param {number} [alpha=0.35] weight of the new reading
 * @returns {number}
 */
export function smooth(prev, next, alpha = 0.35) {
  if (prev === null || prev === undefined) return next
  return prev + alpha * (next - prev)
}
