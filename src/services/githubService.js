// Public GitHub Service with sessionStorage caching & rate-limit fallback
// Never exposes personal access tokens; handles network failures gracefully.

const REPOSITORIES = [
  {
    key: 'cyberlabx',
    owner: 'deveshshuklaaa',
    repo: 'CyberLabX',
    primaryLanguage: 'TypeScript',
    repoUrl: 'https://github.com/deveshshuklaaa/CyberLabX'
  },
  {
    key: 'stockbill',
    owner: 'deveshshuklaaa',
    repo: 'StockBill',
    primaryLanguage: 'Python',
    repoUrl: 'https://github.com/deveshshuklaaa/StockBill'
  },
  {
    key: 'hemophysio',
    owner: 'dhruvsharma06-web',
    repo: 'Haemophilia',
    primaryLanguage: 'Python',
    repoUrl: 'https://github.com/dhruvsharma06-web/Haemophilia'
  },
  {
    key: 'smartspray',
    owner: 'dhruvsharma06-web',
    repo: 'smart_spray_ai',
    primaryLanguage: 'Python',
    repoUrl: 'https://github.com/dhruvsharma06-web/smart_spray_ai'
  },
  {
    key: 'portfolio',
    owner: 'deveshshuklaaa',
    repo: 'deveshshukla.dev',
    primaryLanguage: 'JavaScript',
    repoUrl: 'https://github.com/deveshshuklaaa/deveshshukla.dev'
  },
  {
    key: 'pura-air',
    owner: 'deveshshuklaaa',
    repo: 'pura-air-platform',
    primaryLanguage: 'Dart',
    repoUrl: 'https://github.com/deveshshuklaaa/pura-air-platform'
  },
  {
    key: 'reserve-juggler',
    owner: 'deveshshuklaaa',
    repo: 'reserve-juggler',
    primaryLanguage: 'HTML',
    repoUrl: 'https://github.com/deveshshuklaaa/reserve-juggler'
  },
  {
    key: 'skillconnect',
    owner: 'deveshshuklaaa',
    repo: 'SkillConnect',
    primaryLanguage: 'Java',
    repoUrl: 'https://github.com/deveshshuklaaa/SkillConnect'
  }
]

const CACHE_KEY = 'mc_github_repo_cache_v4'
const FULL_TTL_MS = 60 * 60 * 1000 // 1 hour for fully live results
const PARTIAL_TTL_MS = 5 * 60 * 1000 // 5 minutes for partial results

// Stars, forks and dates are shown only when they come live from the GitHub API.
// Offline records carry no numbers, so nothing on the page is invented.
const offlineRecord = (item) => ({ ...item, live: false, stars: null, forks: null, lastUpdated: null })

export async function fetchGitHubRepositories() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      const parsed = JSON.parse(cached)
      const ttl = parsed.source === 'partial' ? PARTIAL_TTL_MS : FULL_TTL_MS
      if (Date.now() - parsed.timestamp < ttl) {
        return {
          data: parsed.repos,
          source: 'cache',
          cachedSource: parsed.source,
          lastFetched: parsed.timestamp
        }
      }
    }
  } catch (err) {
    console.warn('Session storage inaccessible, proceeding with live fetch', err)
  }

  const results = await Promise.all(
    REPOSITORIES.map(async (item) => {
      try {
        const response = await fetch(`https://api.github.com/repos/${item.owner}/${item.repo}`, {
          headers: { Accept: 'application/vnd.github.v3+json' }
        })
        if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
        const data = await response.json()
        return {
          ...item,
          live: true,
          stars: data.stargazers_count ?? null,
          forks: data.forks_count ?? null,
          lastUpdated: data.pushed_at || data.updated_at || null
        }
      } catch {
        return offlineRecord(item)
      }
    })
  )

  const liveCount = results.filter((r) => r.live).length
  const source = liveCount === results.length ? 'network' : liveCount === 0 ? 'offline' : 'partial'

  // Cache full (1 hour) and partial (5 minutes) results. Offline is never cached,
  // so a rate-limited visit retries next time.
  if (source !== 'offline') {
    try {
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), source, repos: results })
      )
    } catch {
      // quota or private browsing
    }
  }

  return { data: results, source, lastFetched: Date.now() }
}
