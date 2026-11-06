import { MODES } from '../../data/modes'

export default function ModeSelector({ currentMode, onModeChange }) {
  const modes = [
    {
      id: MODES.RECRUITER,
      label: 'Recruiter',
      badge: 'Fast Track',
      summary: 'Executive overview, verified education & internship, core projects & 1-click résumé.'
    },
    {
      id: MODES.ENGINEER,
      label: 'Engineer',
      badge: 'Systems Lab',
      summary: 'Deep-dive architecture graphs, interactive simulators, technical trade-offs & GitHub proof.'
    },
    {
      id: MODES.RESEARCHER,
      label: 'Researcher',
      badge: 'ML & Biomechanics',
      summary: 'HemoPhysio 34-feature kinematics, LSTM sequence dynamics & strict LOSO validation methodology.'
    }
  ]

  return (
    <div className="mode-selector-hud" role="toolbar" aria-label="Perspective selector">
      <div className="mode-label-cluster">
        <span className="mode-telemetry-dot" aria-hidden="true" />
        <span className="mode-telemetry-text">VIEWPORT PERSPECTIVE:</span>
      </div>
      <div className="mode-pill-group">
        {modes.map((m) => {
          const isActive = currentMode === m.id
          return (
            <button
              key={m.id}
              type="button"
              className={`mode-pill-button ${isActive ? 'active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onModeChange(m.id)}
              title={m.summary}
            >
              <span className="mode-name">{m.label}</span>
              <span className="mode-badge">{m.badge}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
