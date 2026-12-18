import { describe, it, expect } from 'vitest'
import { jointAngle, demoArm, demoAngleSeries, createRepCounter, smooth } from './poseMath.js'

describe('jointAngle', () => {
  it('returns 90 for a right angle', () => {
    expect(jointAngle({ x: 1, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 1 })).toBeCloseTo(90, 6)
  })
  it('returns 180 for collinear opposite rays', () => {
    expect(jointAngle({ x: -1, y: 0 }, { x: 0, y: 0 }, { x: 1, y: 0 })).toBeCloseTo(180, 6)
  })
  it('returns 0 for rays in the same direction', () => {
    expect(jointAngle({ x: 1, y: 1 }, { x: 0, y: 0 }, { x: 2, y: 2 })).toBeCloseTo(0, 3)
  })
  it('returns 0 (not NaN) when a ray has zero length', () => {
    const p = { x: 3, y: 3 }
    expect(jointAngle(p, p, { x: 5, y: 1 })).toBe(0)
    expect(jointAngle({ x: 5, y: 1 }, p, p)).toBe(0)
    expect(Number.isNaN(jointAngle(p, p, p))).toBe(false)
  })
})

describe('demoArm', () => {
  it('keeps the angle within 40..170 over 0..6 s', () => {
    for (let t = 0; t <= 6; t += 0.05) {
      const { angle } = demoArm(t)
      expect(angle).toBeGreaterThanOrEqual(40 - 1e-9)
      expect(angle).toBeLessThanOrEqual(170 + 1e-9)
    }
  })
  it('starts at 170 degrees', () => {
    expect(demoArm(0).angle).toBe(170)
  })
  it('has a 3 s period', () => {
    for (const t of [0.4, 1.1, 2.3]) {
      expect(demoArm(t + 3).angle).toBeCloseTo(demoArm(t).angle, 6)
    }
  })
  it('returns the documented shape', () => {
    const a = demoArm(1)
    expect(a.shoulder).toHaveProperty('x')
    expect(a.elbow).toHaveProperty('y')
    expect(a.wrist).toHaveProperty('x')
    expect(typeof a.velocity).toBe('number')
    expect(a.velocity).toBeGreaterThanOrEqual(0)
    expect(a.arc.startsWith('M')).toBe(true)
  })
})

describe('demoAngleSeries', () => {
  it('returns 40 point pairs by default', () => {
    const pts = demoAngleSeries(2).split(' ')
    expect(pts).toHaveLength(40)
    for (const p of pts) expect(p).toMatch(/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/)
  })
  it('honours a custom sample count', () => {
    expect(demoAngleSeries(2, { samples: 10 }).split(' ')).toHaveLength(10)
  })
})

describe('createRepCounter', () => {
  it('counts one rep per extended -> flexed -> extended cycle', () => {
    const c = createRepCounter()
    expect(c.update(170)).toBe(0)
    expect(c.update(60)).toBe(0)
    expect(c.update(170)).toBe(1)
    c.update(60)
    expect(c.update(160)).toBe(2)
  })
  it('ignores jitter between the thresholds', () => {
    const c = createRepCounter()
    c.update(170)
    for (const a of [120, 100, 140, 90, 130]) expect(c.update(a)).toBe(0)
    c.update(60)
    for (const a of [100, 80, 120, 75]) expect(c.update(a)).toBe(0)
    expect(c.update(155)).toBe(1)
  })
  it('does not count a flexion that never started extended', () => {
    const c = createRepCounter()
    c.update(60)
    expect(c.update(170)).toBe(0)
  })
  it('reset clears reps and state', () => {
    const c = createRepCounter()
    c.update(170)
    c.update(60)
    c.update(170)
    c.reset()
    expect(c.update(60)).toBe(0)
    expect(c.update(170)).toBe(0)
  })
})

describe('smooth', () => {
  it('returns next when prev is undefined or null', () => {
    expect(smooth(undefined, 42)).toBe(42)
    expect(smooth(null, 42)).toBe(42)
  })
  it('moves prev toward next by alpha', () => {
    expect(smooth(0, 100, 0.5)).toBe(50)
    expect(smooth(10, 10)).toBe(10)
  })
})
