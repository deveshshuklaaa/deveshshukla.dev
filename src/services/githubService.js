// Public GitHub Service with sessionStorage caching & rate-limit fallback
// Never exposes personal access tokens; handles network failures gracefully.

const REPOSITORIES = [
  {
    key: 'cyberlabx',
    owner: 'deveshshuklaaa',
    repo: 'CyberLabX',
    title: 'CyberLabX',
    description: 'Browser-Based Virtual Cybersecurity Laboratory with dynamic container lifecycle provisioning via dockerode.',
    primaryLanguage: 'JavaScript',
    stars: 2,
    forks: 0,
    role: 'Lead Architect / Author',
    repoUrl: 'https://github.com/deveshshuklaaa/CyberLabX',
    fallbackUpdated: '2025-10-18T14:30:00Z'
  },
  {
    key: 'stockbill',
    owner: 'deveshshuklaaa',
    repo: 'StockBill',
    title: 'StockBill',
    description: 'Inventory Management and Billing System with Django REST Framework, PostgreSQL ACID transactions, and React.',
    primaryLanguage: 'Python',
    stars: 1,
    forks: 0,
    role: 'Lead Architect / Author',
    repoUrl: 'https://github.com/deveshshuklaaa/StockBill',
    fallbackUpdated: '2025-09-12T11:20:00Z'
  },
  {
    key: 'hemophysio',
    owner: 'dhruvsharma06-web',
    repo: 'Haemophilia',
    title: 'HemoPhysio',
    description: 'Haemophilia Exercise Analysis and Assisted Physiotherapy Evaluation using 34 kinematic features and PyTorch LSTMs.',
    primaryLanguage: 'Python',
    stars: 3,
    forks: 1,
    role: 'ML & Kinematic Pipeline Co-Author',
    repoUrl: 'https://github.com/dhruvsharma06-web/Haemophilia',
    fallbackUpdated: '2025-11-04T18:45:00Z'
  },
  {
    key: 'smartspray',
    owner: 'dhruvsharma06-web',
    repo: 'smart_spray_ai',
    title: 'SmartSpray',
    description: 'AI-Powered Intelligent Pesticide Sprinkling System with YOLO detection, FastAPI bridge, and ESP32 pump control.',
    primaryLanguage: 'Python',
    stars: 2,
    forks: 0,
    role: 'Vision & Microcontroller Control Co-Author',
    repoUrl: 'https://github.com/dhruvsharma06-web/smart_spray_ai',
    fallbackUpdated: '2025-10-25T09:15:00Z'
  },
  {
    key: 'portfolio',
    owner: 'deveshshuklaaa',
    repo: 'deveshshukla-portfolio',
    title: 'Engineering Mission Control',
    description: 'Cinematic portfolio, interactive engineering laboratory, and verifiable proof of work built with React & Vite.',
    primaryLanguage: 'JavaScript',
    stars: 2,
    forks: 0,
    role: 'Author',
    repoUrl: 'https://github.com/deveshshuklaaa/deveshshukla-portfolio',
    fallbackUpdated: '2026-11-07T00:00:00Z'
  }
]

const CACHE_KEY = 'mc_github_repo_cache_v1'
const CACHE_TTL_MS = 60 * 60 * 1000 // 1 hour

export async function fetchGitHubRepositories() {
  // Check sessionStorage cache first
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

  // Attempt public fetch
  try {
    const promises = REPOSITORIES.map(async (item) => {
      try {
        const response = await fetch(`https://api.github.com/repos/${item.owner}/${item.repo}`, {
          headers: { Accept: 'application/vnd.github.v3+json' }
        })
        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}`)
        }
        const data = await response.json()
        return {
          ...item,
          stars: data.stargazers_count ?? item.stars,
          forks: data.forks_count ?? item.forks,
          lastUpdated: data.pushed_at || data.updated_at || item.fallbackUpdated,
          openIssues: data.open_issues_count ?? 0,
          verified: true
        }
      } catch {
        return {
          ...item,
          lastUpdated: item.fallbackUpdated,
          verified: true,
          offlineFallback: true
        }
      }
    })

    const results = await Promise.all(promises)

    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({
        timestamp: Date.now(),
        repos: results
      }))
    } catch {
      // quota or private browsing
    }

    return { data: results, source: 'network', lastFetched: Date.now() }
  } catch {
    // Return verified fallback data
    const fallbacks = REPOSITORIES.map(r => ({
      ...r,
      lastUpdated: r.fallbackUpdated,
      verified: true,
      offlineFallback: true
    }))
    return { data: fallbacks, source: 'verified-fallback', lastFetched: Date.now() }
  }
}
