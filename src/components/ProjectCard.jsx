import { useState } from 'react'

export default function ProjectCard({
  project,
  index,
  presentation,
  hidden,
  onOpenArchitecture,
  onOpenSimulator
}) {
  const p = presentation
  const [detailsOpen, setDetailsOpen] = useState(false)

  const sysCodes = {
    'haemophilia-exercise-analysis': 'SYS-01',
    'stockbill': 'SYS-02',
    'smart-spray': 'SYS-03',
    'cyberlabx': 'SYS-04'
  }
  const sysCode = sysCodes[project.id] || `SYS-0${index + 1}`

  return (
    <article
      id={`project-${project.id}`}
      className={`mission-project-card ${p.dark ? 'dark-card' : ''}`}
      aria-labelledby={`title-${project.id}`}
      hidden={hidden}
    >
      <div className="card-inner">
        {/* Header telemetry strip */}
        <div className="project-telemetry-header">
          <div className="sys-badge-group">
            <span className="code-badge">{sysCode}</span>
            <span className="category-badge">{p.category}</span>
          </div>
          <span className="status-indicator-badge">
            <span className="dot-green" />
            {project.status}
          </span>
        </div>

        <div className="project-grid-composition">
          {/* Left Column: Narrative & Verified Implementation */}
          <div className="project-narrative-col">
            <h3 id={`title-${project.id}`} className="project-title-text">
              {project.title}
            </h3>
            <p className="project-tagline-text">{project.tagline}</p>

            <div className="project-section-block">
              <span className="block-meta-title">THE ENGINEERING CHALLENGE:</span>
              <p className="block-copy-text">{p.problem}</p>
            </div>

            <div className="project-section-block">
              <span className="block-meta-title">WHAT I BUILT &amp; ARCHITECTED:</span>
              <p className="block-copy-text">{p.built}</p>
            </div>

            {/* Project Specific Callouts */}
            {project.id === 'haemophilia-exercise-analysis' && (
              <div className="project-callout-box warning">
                <span className="callout-glyph">&#9888;</span>
                <div>
                  <strong>Biomechanical Research Scope:</strong> Supports 11 physical therapy exercises using 34 engineered kinematic features and temporal PyTorch LSTMs evaluated with Leave-One-Subject-Out (LOSO) cross-validation across 195 verified repetitions. Research prototype only; no clinical diagnostic claims.
                </div>
              </div>
            )}

            {project.id === 'stockbill' && (
              <div className="project-callout-box">
                <span className="callout-glyph">&#9432;</span>
                <div>
                  <strong>Backend Architecture:</strong> Powered by Django REST Framework and PostgreSQL relational schemas with row-level locks and ACID database transactions. Not a MERN project.
                </div>
              </div>
            )}

            {project.id === 'smart-spray' && (
              <div className="project-callout-box">
                <span className="callout-glyph">&#9432;</span>
                <div>
                  <strong>Tri-Modal Actuation Logic:</strong> Integrates AUTO, ASSISTED (human approval required), and MANUAL control with an embedded ESP32 hardware watchdog cutoff (max 1500ms spray pulse).
                </div>
              </div>
            )}

            {project.id === 'cyberlabx' && (
              <div className="project-callout-box">
                <span className="callout-glyph">&#9432;</span>
                <div>
                  <strong>Sandboxing Boundaries:</strong> Programmatic Docker lifecycle via dockerode with per-session isolated bridge networks and CPU/RAM quotas. Core container lifecycle verified locally; third-party Google OAuth and production Kali VM images remain unverified academic dependencies.
                </div>
              </div>
            )}

            {/* Quick Action Navigation Buttons */}
            <div className="project-action-row">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="card-action-btn primary"
              >
                GitHub Source &nearr;
              </a>
              {onOpenArchitecture && (
                <button
                  type="button"
                  className="card-action-btn secondary"
                  onClick={() => onOpenArchitecture(project.id)}
                >
                  Architecture Flow &rarr;
                </button>
              )}
              {onOpenSimulator && (
                <button
                  type="button"
                  className="card-action-btn tertiary"
                  onClick={() => onOpenSimulator(project.id)}
                >
                  Launch Simulator &rarr;
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Architectural Flow & Metric Validation */}
          <aside className="project-flow-col" aria-label={`${project.title} Pipeline & Benchmarks`}>
            <div className="flow-card-box">
              <span className="flow-title">SYSTEM DATA FLOW // SEQUENTIAL PIPELINE</span>
              <ol className="pipeline-steps-list">
                {p.steps.map((step, idx) => (
                  <li key={step} className="pipeline-step-item">
                    <span className="step-idx">0{idx + 1}</span>
                    <span className="step-label">{step}</span>
                  </li>
                ))}
              </ol>
              <span className="pipeline-caption">{p.caption}</span>
            </div>

            {/* Metric Benchmark Card */}
            <div className="metric-benchmark-card">
              <span className="metric-label">{p.metricLabel}</span>
              <div className="metric-primary-val">{p.metric}</div>
              <p className="metric-qualification-text">{project.metric.qualification}</p>
            </div>

            {/* Technologies list */}
            <div className="project-tech-stack-box">
              <span className="stack-title">TECHNOLOGIES &amp; PROTOCOLS:</span>
              <div className="tech-tag-cloud">
                {project.technologies.map((t) => (
                  <span key={t} className="tech-tag-pill">{t}</span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Expandable Engineering Decisions Accordion */}
        <details
          className="project-decisions-accordion"
          open={detailsOpen}
          onToggle={(e) => setDetailsOpen(e.currentTarget.open)}
        >
          <summary className="accordion-summary">
            <span className="summary-left">
              <span className="expand-icon">{detailsOpen ? '−' : '+'}</span>
              <span>Engineering Decisions &amp; Architectural Rationale</span>
            </span>
            <span className="summary-meta">{project.keyDecisions.length} Documented Decisions</span>
          </summary>

          <div className="accordion-content">
            <div className="decisions-grid-inner">
              {project.keyDecisions.map((dec) => (
                <div key={dec.decision} className="inner-decision-card">
                  <h4 className="inner-decision-title">{dec.decision}</h4>
                  <p className="inner-decision-desc">{dec.rationale}</p>
                </div>
              ))}
            </div>
          </div>
        </details>
      </div>
    </article>
  )
}
