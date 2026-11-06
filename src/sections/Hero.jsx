import { personalInfo } from '../data/personal'
import { projects } from '../data/projects'

export default function Hero({ onOpenRecruiterModal, onOpenCommandPalette, onNavigateToSystem }) {
  const systemCodes = {
    'haemophilia-exercise-analysis': 'SYS-01',
    'stockbill': 'SYS-02',
    'smart-spray': 'SYS-03',
    'cyberlabx': 'SYS-04'
  }

  return (
    <section className="mission-hero-section section" id="top" aria-labelledby="mission-title">
      <div className="shell hero-grid">
        {/* Left Column: Identity Panel & Primary Commands */}
        <div className="hero-identity-card">
          <div className="telemetry-badge-row">
            <span className="live-status-pill">
              <span className="pulse-dot-green" />
              SYSTEMS ACTIVE
            </span>
            <span className="location-pill">MUMBAI, INDIA &bull; UTC+05:30</span>
          </div>

          <div className="hero-title-group">
            <h1 id="mission-title" className="hero-operator-name">
              DEVESH SHUKLA
            </h1>
            <p className="hero-operator-title">{personalInfo.title}</p>
          </div>

          <p className="hero-mission-statement">
            Information Technology student at <strong>{personalInfo.college}</strong> architecting high-integrity backend systems, applied machine learning pipelines, and embedded hardware control.
          </p>

          <div className="hero-status-box">
            <span className="status-label">CURRENT AVAILABILITY:</span>
            <p className="status-detail">
              {personalInfo.status} &bull; Expected Graduation: {personalInfo.graduationYear}
            </p>
          </div>

          <div className="hero-primary-actions">
            <button
              type="button"
              className="action-btn primary"
              onClick={onOpenRecruiterModal}
            >
              <span className="btn-icon">&#9733;</span>
              <span>RECRUITER VIEW</span>
            </button>
            <a href="#projects" className="action-btn secondary">
              <span>EXPLORE SYSTEMS &darr;</span>
            </a>
            <button
              type="button"
              className="action-btn tertiary"
              onClick={onOpenCommandPalette}
            >
              <kbd className="kbd-shortcut">&#8984;K</kbd>
              <span>COMMANDS</span>
            </button>
          </div>

          <div className="hero-links-strip">
            <a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer" className="meta-link">
              Résumé (PDF) &nearr;
            </a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="meta-link">
              GitHub &nearr;
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="meta-link">
              LinkedIn &nearr;
            </a>
            <a href={personalInfo.leetcode} target="_blank" rel="noreferrer" className="meta-link">
              LeetCode &nearr;
            </a>
          </div>
        </div>

        {/* Right Column: Active Systems Radar & Engineering Overview */}
        <div className="hero-systems-radar">
          <div className="radar-header">
            <span className="radar-title">MISSION OVERVIEW // 4 CORE ENGINEERING SYSTEMS</span>
            <span className="radar-telemetry">VERIFIED REPOSITORIES &amp; ARCHITECTURES</span>
          </div>

          <div className="active-systems-grid">
            {projects.map((proj) => {
              const code = systemCodes[proj.id] || 'SYS-XX'
              return (
                <article key={proj.id} className="system-status-card">
                  <div className="system-card-top">
                    <span className="sys-code-badge">{code}</span>
                    <span className="sys-status-label">{proj.status.split(' / ')[0]}</span>
                  </div>

                  <h3 className="sys-title">{proj.title}</h3>
                  <p className="sys-tagline">{proj.tagline}</p>

                  <div className="sys-tech-list">
                    {proj.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="tech-badge-mini">{tech}</span>
                    ))}
                    {proj.technologies.length > 4 && (
                      <span className="tech-badge-mini">+{proj.technologies.length - 4}</span>
                    )}
                  </div>

                  <div className="sys-card-actions">
                    <a
                      href={`#project-${proj.id}`}
                      className="inspect-sys-link"
                      onClick={(e) => {
                        if (onNavigateToSystem) {
                          e.preventDefault()
                          onNavigateToSystem(proj.id)
                        }
                      }}
                    >
                      Inspect System &rarr;
                    </a>
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="repo-icon-link"
                      aria-label={`${proj.title} GitHub repository`}
                    >
                      GitHub &nearr;
                    </a>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Telemetry Summary Stats */}
          <div className="hero-telemetry-summary">
            <div className="summary-stat">
              <span className="stat-number">04</span>
              <span className="stat-label">Core Systems</span>
            </div>
            <div className="summary-stat">
              <span className="stat-number">06</span>
              <span className="stat-label">Engineering Domains</span>
            </div>
            <div className="summary-stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Grounded Evidence</span>
            </div>
            <div className="summary-stat">
              <span className="stat-number">00</span>
              <span className="stat-label">Fabricated Metrics</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
