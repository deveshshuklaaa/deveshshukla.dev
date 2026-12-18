import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { fetchGitHubRepositories } from './githubService.js'

const okResponse = (n = 1) => ({
  ok: true,
  status: 200,
  json: async () => ({ stargazers_count: n, forks_count: n + 1, pushed_at: '2026-01-02T03:04:05Z' }),
})
const failResponse = () => ({ ok: false, status: 403, json: async () => ({}) })

function stubSessionStorage() {
  const store = new Map()
  vi.stubGlobal('sessionStorage', {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => void store.set(k, String(v)),
    removeItem: (k) => void store.delete(k),
    clear: () => store.clear(),
  })
}

beforeEach(() => {
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('fetchGitHubRepositories', () => {
  it('returns source "network" with live numeric stats when every request succeeds', async () => {
    stubSessionStorage()
    vi.stubGlobal('fetch', vi.fn(async () => okResponse(5)))
    const res = await fetchGitHubRepositories()
    expect(res.source).toBe('network')
    expect(res.data.length).toBeGreaterThan(0)
    for (const r of res.data) {
      expect(r.live).toBe(true)
      expect(typeof r.stars).toBe('number')
      expect(typeof r.forks).toBe('number')
      expect(typeof r.lastUpdated).toBe('string')
    }
    expect(typeof res.lastFetched).toBe('number')
  })

  it('returns "offline" with null stats when every request fails', async () => {
    stubSessionStorage()
    vi.stubGlobal('fetch', vi.fn(async () => failResponse()))
    const res = await fetchGitHubRepositories()
    expect(res.source).toBe('offline')
    for (const r of res.data) {
      expect(r.live).toBe(false)
      expect(r.stars).toBeNull()
      expect(r.forks).toBeNull()
      expect(r.lastUpdated).toBeNull()
    }
  })

  it('treats a rejected fetch (network error) as offline', async () => {
    stubSessionStorage()
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('down') }))
    const res = await fetchGitHubRepositories()
    expect(res.source).toBe('offline')
    expect(res.data.every((r) => r.stars === null)).toBe(true)
  })

  it('returns "partial" when some succeed and some fail', async () => {
    stubSessionStorage()
    let i = 0
    vi.stubGlobal('fetch', vi.fn(async () => (i++ % 2 === 0 ? okResponse(3) : failResponse())))
    const res = await fetchGitHubRepositories()
    expect(res.source).toBe('partial')
    expect(res.data.some((r) => r.live)).toBe(true)
    expect(res.data.some((r) => !r.live && r.stars === null)).toBe(true)
  })

  it('caches partial results and reports cachedSource "partial"', async () => {
    stubSessionStorage()
    let i = 0
    const f = vi.fn(async () => (i++ % 2 === 0 ? okResponse(3) : failResponse()))
    vi.stubGlobal('fetch', f)
    const first = await fetchGitHubRepositories()
    expect(first.source).toBe('partial')
    const calls = f.mock.calls.length
    const second = await fetchGitHubRepositories()
    expect(second.source).toBe('cache')
    expect(second.cachedSource).toBe('partial')
    expect(f.mock.calls.length).toBe(calls)
  })

  it('expires a cached partial result after 5 minutes', async () => {
    stubSessionStorage()
    const now = vi.spyOn(Date, 'now').mockReturnValue(1_000_000)
    let i = 0
    const f = vi.fn(async () => (i++ % 2 === 0 ? okResponse(3) : failResponse()))
    vi.stubGlobal('fetch', f)
    await fetchGitHubRepositories()
    const calls = f.mock.calls.length
    now.mockReturnValue(1_000_000 + 5 * 60 * 1000 - 1)
    expect((await fetchGitHubRepositories()).source).toBe('cache')
    expect(f.mock.calls.length).toBe(calls)
    now.mockReturnValue(1_000_000 + 5 * 60 * 1000 + 1)
    const third = await fetchGitHubRepositories()
    expect(third.source).not.toBe('cache')
    expect(f.mock.calls.length).toBeGreaterThan(calls)
  })

  it('never caches offline results', async () => {
    stubSessionStorage()
    const f = vi.fn(async () => failResponse())
    vi.stubGlobal('fetch', f)
    await fetchGitHubRepositories()
    const calls = f.mock.calls.length
    const second = await fetchGitHubRepositories()
    expect(second.source).toBe('offline')
    expect(f.mock.calls.length).toBeGreaterThan(calls)
  })

  it('keeps a full result for 1 hour, then refetches', async () => {
    stubSessionStorage()
    const now = vi.spyOn(Date, 'now').mockReturnValue(2_000_000)
    const f = vi.fn(async () => okResponse(2))
    vi.stubGlobal('fetch', f)
    await fetchGitHubRepositories()
    const calls = f.mock.calls.length
    now.mockReturnValue(2_000_000 + 59 * 60 * 1000)
    const mid = await fetchGitHubRepositories()
    expect(mid.source).toBe('cache')
    expect(mid.cachedSource).toBe('network')
    expect(f.mock.calls.length).toBe(calls)
    now.mockReturnValue(2_000_000 + 60 * 60 * 1000 + 1)
    const late = await fetchGitHubRepositories()
    expect(late.source).toBe('network')
    expect(f.mock.calls.length).toBeGreaterThan(calls)
  })

  it('returns "cache" on a second call after an all-live call', async () => {
    stubSessionStorage()
    const f = vi.fn(async () => okResponse(7))
    vi.stubGlobal('fetch', f)
    const first = await fetchGitHubRepositories()
    expect(first.source).toBe('network')
    const calls = f.mock.calls.length
    const second = await fetchGitHubRepositories()
    expect(second.source).toBe('cache')
    expect(f.mock.calls.length).toBe(calls)
    expect(second.data.length).toBe(first.data.length)
  })

  it('works when sessionStorage is absent', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => okResponse(1)))
    const first = await fetchGitHubRepositories()
    expect(first.source).toBe('network')
    const second = await fetchGitHubRepositories()
    expect(second.source).toBe('network')
  })
})
