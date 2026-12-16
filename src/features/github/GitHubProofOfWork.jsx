import { useState, useEffect } from 'react'
import { fetchGitHubRepositories } from '../../services/githubService'

export default function GitHubProofOfWork() {
  const [repos, setRepos] = useState([])
  const [source, setSource] = useState('loading') // loading, network, cache, partial, offline

  useEffect(() => {
    let isMounted = true
    async function loadData() {
      const result = await fetchGitHubRepositories()
      if (isMounted) {
        setRepos(result.data)
        setSource(result.source)
      }
    }
    loadData()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section className="github-proof-section section" id="github-proof" aria-labelledby="github-title">
      <div className="shell section-inner">
        <div className="github-header-row">
          <div>
            <p className="eyebrow">FEATURE 05 // VERIFIABLE ARTIFACTS</p>
            <h2 id="github-title" className="section-heading">GitHub Proof of Work</h2>
            <p className="section-description">
              Direct verification of public source code repositories, architectural implementations, and development activity.
            </p>
          </div>

          <div className="github-meta-status">
            <span className="telemetry-pill">
              <span className="tel-label">GITHUB API:</span>
              <span className="tel-val">
                {source === 'loading' && 'FETCHING...'}
                {source === 'network' && 'LIVE'}
                {source === 'cache' && 'LIVE (CACHED)'}
                {source === 'partial' && 'PARTIALLY AVAILABLE'}
                {source === 'offline' && 'UNAVAILABLE: OPEN REPOS ON GITHUB'}
              </span>
            </span>
            <a
              href="https://github.com/deveshshuklaaa"
              target="_blank"
              rel="noreferrer"
              className="github-profile-link"
            >
              @deveshshuklaaa ↗
            </a>
          </div>
        </div>

        <div className="repos-grid">
          {repos.map((r) => {
            const updatedDate = r.lastUpdated && new Date(r.lastUpdated).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })

            return (
              <div key={r.key} className="repo-card">
                <div className="repo-card-top">
                  <div className="repo-name-box">
                    <span className="repo-role-tag">{r.role}</span>
                    <h3 className="repo-title">
                      <a href={r.repoUrl} target="_blank" rel="noreferrer">
                        {r.owner}/{r.repo} <span className="arrow" aria-hidden="true">↗</span>
                      </a>
                    </h3>
                  </div>
                  <span className="repo-lang-badge">{r.primaryLanguage}</span>
                </div>

                <p className="repo-desc">{r.description}</p>

                <div className="repo-card-bottom">
                  <div className="repo-stats">
                    {r.live ? (
                      <>
                        <span className="stat-unit" title="GitHub Stars">
                          <span className="glyph" aria-hidden="true">&#9733;</span> {r.stars}
                        </span>
                        <span className="stat-unit" title="GitHub Forks">
                          <span className="glyph" aria-hidden="true">&#9474;</span> {r.forks} forks
                        </span>
                        <span className="repo-verified-pill">&bull; Live from GitHub</span>
                      </>
                    ) : (
                      <span className="stat-unit">Live stats unavailable</span>
                    )}
                  </div>
                  {updatedDate && <span className="repo-updated">Last push: {updatedDate}</span>}
                </div>
              </div>
            )
          })}
        </div>

        <footer className="github-footer-note">
          <span>* Public GitHub API is queried with automatic client caching and safe rate-limit fallbacks. Individual contributions are distinguished from collaborative multi-author repositories above.</span>
        </footer>
      </div>
    </section>
  )
}

