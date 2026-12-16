// Public GitHub Service with sessionStorage caching & rate-limit fallback
// Never exposes personal access tokens; handles network failures gracefully.

const REPOSITORIES = [
  {
    key: 'cyberlabx',
    owner: 'deveshshuklaaa',
    repo: 'CyberLabX',
    title: 'CyberLabX',
    description: 'Browser-Based Virtual Cybersecurity Laboratory with dynamic container lifecycle provisioning via dockerode.',
    primaryLanguage: 'TypeScript',
    role: 'Lead Architect / Author',
    repoUrl: 'https://github.com/deveshshuklaaa/CyberLabX'
  },
  {
    key: 'stockbill',
    owner: 'deveshshuklaaa',
    repo: 'StockBill',
    title: 'StockBill',
    description: 'Inventory Management and Billing System with Django REST Framework, PostgreSQL ACID transactions, and React.',
    primaryLanguage: 'Python',
    role: 'Lead Architect / Author',
    repoUrl: 'https://github.com/deveshshuklaaa/StockBill'
  },
  {
    key: 'hemophysio',
    owner: 'dhruvsharma06-web',
    repo: 'Haemophilia',
    title: 'HemoPhysio',
    description: 'Haemophilia Exercise Analysis and Assisted Physiotherapy Evaluation using 34 kinematic features and PyTorch LSTMs.',
    primaryLanguage: 'Python',
    role: 'ML & Kinematic Pipeline Co-Author',
    repoUrl: 'https://github.com/dhruvsharma06-web/Haemophilia'
  },
  {
    key: 'smartspray',
    owner: 'dhruvsharma06-web',
    repo: 'smart_spray_ai',
    title: 'SmartSpray',
    description: 'AI-Powered Intelligent Pesticide Sprinkling System with YOLO detection, FastAPI bridge, and ESP32 pump control.',
    primaryLanguage: 'Python',
    role: 'Vision & Microcontroller Control Co-Author',
    repoUrl: 'https://github.com/dhruvsharma06-web/smart_spray_ai'
  },
  {
    key: 'portfolio',
    owner: 'deveshshuklaaa',
    repo: 'deveshshukla.dev',
    title: 'Engineering Mission Control',
    description: 'Cinematic portfolio, interactive engineering laboratory, and verifiable proof of work built with React & Vite.',
    primaryLanguage: 'JavaScript',
    role: 'Author',
    repoUrl: 'https://github.com/deveshshuklaaa/deveshshukla.dev'
  }
]

const CACHE_KEY = 'mc_github_repo_cache_v2'
const CACHE_TTL_MS = 60 * 60 * 1000 // 1 hour

// Stars, forks and dates are shown only when they come live from the GitHub API.
// Offline records carry no numbers, so nothing on the page is invented.
const offlineRecord = (item) => ({ ...item, live: false, stars: null, forks: null, lastUpdated: null })

export async function fetchGitHubRepositories() {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      const parsed = JSON.parse(cached)
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS) {
        return { data: parsed.repos, source: 'cache', lastFetched: parsed.timestamp }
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

  // Cache only complete live results, so a rate-limited visit retries next time.
  if (source === 'network') {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), repos: results }))
    } catch {
      // quota or private browsing
    }
  }

  return { data: results, source, lastFetched: Date.now() }
}
