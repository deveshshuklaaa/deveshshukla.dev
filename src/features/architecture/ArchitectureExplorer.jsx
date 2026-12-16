import { useState } from 'react'
import { architectureSystems } from '../../data/architectureData'

export default function ArchitectureExplorer({ onJumpToPlayground }) {
  const [selectedSystemId, setSelectedSystemId] = useState(architectureSystems[0].id)
  const currentSystem = architectureSystems.find((s) => s.id === selectedSystemId) || architectureSystems[0]
  const [selectedNodeId, setSelectedNodeId] = useState(currentSystem.nodes[0].id)

  const activeNode = currentSystem.nodes.find((n) => n.id === selectedNodeId) || currentSystem.nodes[0]

  const handleSystemChange = (systemId) => {
    setSelectedSystemId(systemId)
    const nextSys = architectureSystems.find((s) => s.id === systemId)
    if (nextSys && nextSys.nodes.length > 0) {
      setSelectedNodeId(nextSys.nodes[0].id)
    }
  }

  return (
    <section className="architecture-section section" id="architecture" aria-labelledby="arch-title">
      <div className="shell section-inner">
        <div className="arch-header-row">
          <div>
            <p className="eyebrow">FEATURE 01 // ARCHITECTURE EXPLORER</p>
            <h2 id="arch-title" className="section-heading">Systems Architecture &amp; Data Flows</h2>
            <p className="section-description">
              Selectable component topologies modeling real inter-service communication, inputs/outputs, and underlying engineering trade-offs.
            </p>
          </div>
          <div className="system-tab-pills" role="tablist" aria-label="System architecture selector">
            {architectureSystems.map((sys) => {
              const isSelected = sys.id === selectedSystemId
              return (
                <button
                  key={sys.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`sys-tab-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => handleSystemChange(sys.id)}
                >
                  <span className="sys-code">{sys.code}</span>
                  <span className="sys-title">{sys.title.split(' ')[0]}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active System Overview Banner */}
        <div className="system-banner-card">
          <div className="system-banner-top">
            <div>
              <span className="system-code-badge">{currentSystem.code}</span>
              <h3 className="system-banner-title">{currentSystem.title}</h3>
              <p className="system-banner-sub">{currentSystem.subtitle}</p>
            </div>
            {onJumpToPlayground && (
              <button
                type="button"
                className="banner-jump-btn"
                onClick={() => onJumpToPlayground(currentSystem.id)}
              >
                Launch Simulator &rarr;
              </button>
            )}
          </div>
          <p className="system-banner-summary">{currentSystem.summary}</p>
          <div className="system-banner-disclaimer" role="note">
            <span className="disclaimer-glyph">&#9888;</span>
            <span>{currentSystem.disclaimer}</span>
          </div>
        </div>

        {/* Visual Graph + Inspector Split */}
        <div className="arch-workbench-grid">
          {/* Interactive SVG Flow Diagram */}
          <div className="arch-diagram-canvas" role="region" aria-label={`${currentSystem.title} Data Flow Graph`}>
            <div className="canvas-header-bar">
              <span className="canvas-telemetry">TOPOLOGY // {currentSystem.nodes.length} SEQUENCED NODES</span>
              <span className="canvas-hint">Click or press Enter on any node to inspect internals</span>
            </div>

            <div className="flow-nodes-container">
              {currentSystem.nodes.map((node, index) => {
                const isNodeActive = node.id === activeNode.id
                return (
                  <div key={node.id} className="flow-node-step">
                    <button
                      type="button"
                      className={`flow-node-button ${isNodeActive ? 'active' : ''}`}
                      onClick={() => setSelectedNodeId(node.id)}
                      aria-pressed={isNodeActive}
                      aria-controls="node-inspection-panel"
                    >
                      <div className="node-step-index">0{index + 1}</div>
                      <div className="node-label-box">
                        <span className="node-label">{node.label}</span>
                        <span className="node-badge-text">{node.badge}</span>
                      </div>
                      <span className="node-status-indicator" aria-hidden="true" />
                    </button>

                    {index < currentSystem.nodes.length - 1 && (
                      <div className="flow-connector" aria-hidden="true">
                        <svg className="connector-svg" viewBox="0 0 40 24" fill="none">
                          <path
                            d="M 0 12 L 32 12 M 24 6 L 32 12 L 24 18"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Detailed Node Inspector Panel */}
          <aside className="arch-inspector-panel" id="node-inspection-panel" aria-label="Selected Component Details">
            <div className="inspector-top-meta">
              <span className="inspector-tag">COMPONENT SPECIFICATION</span>
              <span className="inspector-badge">{activeNode.badge}</span>
            </div>
            <h4 className="inspector-node-title">{activeNode.label}</h4>
            <p className="inspector-node-role">{activeNode.role}</p>

            <div className="inspector-field-group">
              <div className="inspector-field">
                <span className="field-label">INPUT DATA:</span>
                <p className="field-value">{activeNode.input}</p>
              </div>

              <div className="inspector-field">
                <span className="field-label">OUTPUT PAYLOAD:</span>
                <p className="field-value">{activeNode.output}</p>
              </div>

              <div className="inspector-field">
                <span className="field-label">INTER-COMPONENT COMMUNICATION:</span>
                <p className="field-value">{activeNode.communication}</p>
              </div>

              <div className="inspector-field highlight">
                <span className="field-label">ENGINEERING RATIONALE:</span>
                <p className="field-value">{activeNode.decision}</p>
              </div>

              <div className="inspector-field">
                <span className="field-label">TECHNOLOGY STACK:</span>
                <div className="tech-chip-row">
                  {activeNode.technologies.map((t) => (
                    <span key={t} className="tech-chip">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

