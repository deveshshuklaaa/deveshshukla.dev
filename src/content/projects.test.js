import { describe, it, expect } from 'vitest'
import { projects, featuredProjects, moreProjects, getProject } from './projects.js'
import { profile } from './profile.js'

const ORDER = ['hemophysio', 'stockbill', 'smartspray', 'cyberlabx', 'pura-air', 'reserve-juggler', 'skillconnect']

describe('projects list', () => {
  it('has seven projects in order with numbers 01..07', () => {
    expect(projects.map((p) => p.slug)).toEqual(ORDER)
    expect(projects.map((p) => p.number)).toEqual(['01', '02', '03', '04', '05', '06', '07'])
  })
  it('has unique slugs', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
  })
  it('splits into featured (first 4) and more (last 3)', () => {
    expect(featuredProjects.map((p) => p.slug)).toEqual(ORDER.slice(0, 4))
    expect(moreProjects.map((p) => p.slug)).toEqual(ORDER.slice(4))
    expect(featuredProjects.every((p) => p.featured === true)).toBe(true)
    expect(moreProjects.every((p) => p.featured === false)).toBe(true)
  })
  it('getProject finds by slug and returns undefined for unknown', () => {
    expect(getProject('stockbill').title).toBe('StockBill')
    expect(getProject('nope')).toBeUndefined()
  })
})

describe.each(projects.map((p) => [p.slug, p]))('Project contract: %s', (_slug, p) => {
  it('has all top-level fields with the right types', () => {
    for (const k of ['slug', 'number', 'year', 'title', 'label', 'oneLiner', 'role', 'repoUrl', 'status']) {
      expect(typeof p[k], k).toBe('string')
      expect(p[k].length, k).toBeGreaterThan(0)
    }
    expect(typeof p.featured).toBe('boolean')
    expect(typeof p.team).toBe('boolean')
    expect(Array.isArray(p.stack) && p.stack.length > 0).toBe(true)
    expect(p.stack.every((s) => typeof s === 'string')).toBe(true)
    expect(Array.isArray(p.resumeBullets)).toBe(true)
    expect(p.repoUrl).toMatch(/^https:\/\/github\.com\//)
  })
  it('result is null or {headline, qualification}', () => {
    if (p.result !== null) {
      expect(typeof p.result.headline).toBe('string')
      expect(typeof p.result.qualification).toBe('string')
    }
  })
  it('has a complete caseStudy', () => {
    const c = p.caseStudy
    expect(typeof c.problem).toBe('string')
    expect(typeof c.built).toBe('string')
    expect(Array.isArray(c.myPart) && c.myPart.length > 0).toBe(true)
    expect(Array.isArray(c.results) && c.results.length > 0).toBe(true)
    expect(Array.isArray(c.caveats)).toBe(true)
    expect(c.flow.length).toBeGreaterThanOrEqual(4)
    expect(c.flow.length).toBeLessThanOrEqual(6)
    for (const s of c.flow) {
      expect(typeof s.label).toBe('string')
      expect(typeof s.detail).toBe('string')
    }
    expect(c.decisions.length).toBeGreaterThanOrEqual(1)
    for (const d of c.decisions) {
      for (const k of ['title', 'problem', 'chosen', 'tradeoff']) expect(typeof d[k], k).toBe('string')
      expect(d.options.length).toBeGreaterThan(0)
      for (const o of d.options) {
        expect(typeof o.name).toBe('string')
        expect(typeof o.verdict).toBe('string')
      }
    }
  })
  it('has 3 resume bullets if featured, else 2, each at most 110 chars', () => {
    expect(p.resumeBullets).toHaveLength(p.featured ? 3 : 2)
    for (const b of p.resumeBullets) {
      expect(typeof b).toBe('string')
      expect(b.length, b).toBeLessThanOrEqual(110)
    }
  })
})

describe('copy hygiene', () => {
  const blob = JSON.stringify(projects) + JSON.stringify(profile)

  it('keeps the phone number out of site content', () => {
    expect('phone' in profile).toBe(false)
    expect(/(?<!\d)\d{10}(?!\d)/.test(JSON.stringify(profile))).toBe(false)
    expect(/(?<!\d)\d{10}(?!\d)/.test(JSON.stringify(projects))).toBe(false)
  })

  it('contains no TODO-CONFIRM markers', () => {
    expect(blob).not.toContain('TODO-CONFIRM')
  })
  it('contains no banned words', () => {
    for (const w of ['high-integrity', 'enterprise', 'architecting', 'production-grade', 'cutting-edge']) {
      expect(new RegExp(`(^|[^\\w-])${w}($|[^\\w-])`, 'i').test(blob), w).toBe(false)
    }
  })
})
