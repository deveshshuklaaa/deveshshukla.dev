import { useState } from 'react'
import { engineeringDecisions } from '../../data/decisions'

export default function DecisionLog({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [expandedId, setExpandedId] = useState(engineeringDecisions[0].id)

  const filters = [
    { id: 'all', label: 'All Decisions' },
    { id: 'haemophilia-exercise-analysis', label: 'HemoPhysio' },
    { id: 'stockbill', label: 'StockBill' },
    { id: 'smart-spray', label: 'SmartSpray' },
    { id: 'cyberlabx', label: 'CyberLabX' }
  ]

  const visibleDecisions = engineeringDecisions.filter(
    (d) => activeFilter === 'all' || d.projectId === activeFilter
  )

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section className="decisions-section section" id="decisions" aria-labelledby="decisions-title">
      <div className="shell section-inner">
        <div className="decisions-header-block">
          <div>
            <p className="eyebrow">FEATURE 07 // ARCHITECTURAL REASONING</p>
            <h2 id="decisions-title" className="section-heading">Engineering Decision Log</h2>
            <p className="section-description">
              Rigorous analysis of real technical problems, alternatives evaluated, trade-offs, and empirical validation rationale across all four systems.
            </p>
          </div>

          <div className="decisions-filter-strip" role="group" aria-label="Filter decisions by system">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-btn ${activeFilter === f.id ? 'active' : ''}`}
                aria-pressed={activeFilter === f.id}
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="decisions-accordion-list">
          {visibleDecisions.map((dec) => {
            const isExpanded = expandedId === dec.id
            return (
              <article key={dec.id} className={`decision-card ${isExpanded ? 'expanded' : ''}`}>
                <header
                  className="decision-card-header"
                  onClick={() => toggleExpand(dec.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      toggleExpand(dec.id)
                    }
                  }}
                >
                  <div className="header-titles">
                    <div className="header-meta">
                      <span className="project-pill">{dec.projectTitle}</span>
                      <span className="category-meta">{dec.category}</span>
                    </div>
                    <h3 className="decision-title">{dec.title}</h3>
                  </div>
                  <div className="expand-indicator">
                    <span>{isExpanded ? 'Collapse' : 'Inspect'}</span>
                    <span className="chevron-icon">{isExpanded ? '−' : '+'}</span>
                  </div>
                </header>

                {isExpanded && (
                  <div className="decision-card-body">
                    <div className="decision-grid">
                      <div className="decision-col">
                        <div className="decision-block">
                          <span className="block-label">CONTEXT:</span>
                          <p>{dec.context}</p>
                        </div>
                        <div className="decision-block">
                          <span className="block-label">ENGINEERING PROBLEM:</span>
                          <p>{dec.problem}</p>
                        </div>
                        <div className="decision-block">
                          <span className="block-label">ALTERNATIVES CONSIDERED:</span>
                          <ul className="alternatives-list">
                            {dec.alternatives.map((alt) => (
                              <li key={alt.name}>
                                <strong>{alt.name}:</strong> {alt.evaluation}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="decision-col highlight-col">
                        <div className="decision-block">
                          <span className="block-label">CHOSEN APPROACH:</span>
                          <p className="chosen-approach-text">{dec.chosenApproach}</p>
                        </div>
                        <div className="decision-block">
                          <span className="block-label">TRADE-OFFS &amp; LIMITATIONS:</span>
                          <p>{dec.tradeOffs}</p>
                        </div>
                        <div className="decision-block">
                          <span className="block-label">OUTCOME &amp; VALIDATION:</span>
                          <p className="validation-text">{dec.validation}</p>
                        </div>
                        {onSelectProject && (
                          <button
                            type="button"
                            className="jump-project-btn"
                            onClick={() => onSelectProject(dec.projectId)}
                          >
                            Inspect {dec.projectTitle} System &rarr;
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

