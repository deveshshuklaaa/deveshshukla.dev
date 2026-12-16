import { useState } from 'react'
import { journeySeasons } from '../../data/journeyData'

export default function JourneyTimeline() {
  const [selectedSeason, setSelectedSeason] = useState(journeySeasons[0].season)

  return (
    <section className="journey-section section" id="journey" aria-labelledby="journey-title">
      <div className="shell section-inner">
        <div className="journey-header-row">
          <div>
            <p className="eyebrow">CHRONICLES // SEASONS &amp; EPISODES</p>
            <h2 id="journey-title" className="section-heading">My Engineering Journey</h2>
            <p className="section-description">
              A chronological progression of academic foundations, distributed backend engineering, applied machine learning breakthroughs, and mission-control systems.
            </p>
          </div>

          <div className="season-selector-strip" role="tablist" aria-label="Season selection">
            {journeySeasons.map((s) => {
              const isSelected = selectedSeason === s.season
              return (
                <button
                  key={s.season}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`season-tab-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedSeason(s.season)}
                >
                  <span className="season-num">S{s.season}</span>
                  <span className="season-label">{s.title.split(' ')[0]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Season Dossier */}
        <div className="season-content-block">
          {journeySeasons
            .filter((s) => s.season === selectedSeason)
            .map((season) => (
              <div key={season.season} className="season-detail-card">
                <div className="season-banner">
                  <div className="season-title-group">
                    <span className="season-badge">SEASON {season.season}</span>
                    <h3 className="season-full-title">{season.title}</h3>
                    <p className="season-timeframe">{season.timeframe}</p>
                  </div>
                  <p className="season-theme">{season.theme}</p>
                </div>

                <div className="episodes-grid">
                  {season.episodes.map((ep) => (
                    <div key={ep.ep} className="episode-card">
                      <div className="episode-header">
                        <span className="episode-code">{ep.ep}</span>
                        <span className="episode-status">{ep.status}</span>
                      </div>
                      <h4 className="episode-title">{ep.title}</h4>
                      <p className="episode-institution">{ep.institution}</p>
                      <p className="episode-detail">{ep.detail}</p>

                      <div className="episode-tags">
                        {ep.tags.map((t) => (
                          <span key={t} className="ep-tag">{t}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}

