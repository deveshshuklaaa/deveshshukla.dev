import { describe, it, expect } from 'vitest'
import { parseHash, projectHref, HOME_HREF } from './router.js'
import { projects } from '../content/projects.js'

const slugs = projects.map((p) => p.slug)

describe('parseHash', () => {
  it('treats empty and #/ as home', () => {
    expect(parseHash('', slugs)).toEqual({ page: 'home' })
    expect(parseHash('#/', slugs)).toEqual({ page: 'home' })
  })
  it('parses a known project', () => {
    expect(parseHash('#/work/stockbill', slugs)).toEqual({ page: 'project', slug: 'stockbill' })
  })
  it('parses every project slug', () => {
    for (const s of slugs) expect(parseHash(`#/work/${s}`, slugs)).toEqual({ page: 'project', slug: s })
  })
  it('gives notFound for an unknown slug', () => {
    expect(parseHash('#/work/nope', slugs)).toEqual({ page: 'notFound' })
  })
  it('gives notFound for an empty slug', () => {
    expect(parseHash('#/work/', slugs)).toEqual({ page: 'notFound' })
  })
  it('treats anchors such as #contact as home', () => {
    expect(parseHash('#contact', slugs)).toEqual({ page: 'home' })
  })
  it('accepts any slug when knownSlugs is omitted', () => {
    expect(parseHash('#/work/anything')).toEqual({ page: 'project', slug: 'anything' })
  })
})

describe('hrefs', () => {
  it('exposes HOME_HREF', () => {
    expect(HOME_HREF).toBe('#/')
  })
  it('builds project hrefs that parse back', () => {
    expect(projectHref('stockbill')).toBe('#/work/stockbill')
    expect(parseHash(projectHref('skillconnect'), slugs)).toEqual({ page: 'project', slug: 'skillconnect' })
  })
})
