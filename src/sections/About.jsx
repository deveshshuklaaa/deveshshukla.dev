import { personalInfo } from '../data/personal'

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="shell section-inner">
        <div className="about-header-meta">
          <p className="eyebrow">ENGINEERING PHILOSOPHY // GROUNDED SYSTEMS</p>
          <h2 id="about-title" className="section-heading">Architectural Rigor &amp; Empirical Integrity</h2>
        </div>

        <div className="about-composition">
          <div className="about-narrative-main">
            <p className="lead-text">
              I am an Information Technology student at <strong>{personalInfo.college}</strong> turning theoretical computer science into resilient, verifiable systems. My work spans normalized transactional databases, biomechanical temporal neural networks, and embedded hardware safety controllers.
            </p>
            <p className="body-text">
              Modern software frequently conceals brittle assumptions behind animated interfaces. I prioritize the unglamorous essentials: database-enforced ACID constraints that prevent inventory drift, strict Leave-One-Subject-Out validation that halts biometric data leakage in clinical ML, and hardware watchdogs that guarantee actuator shut-off even if network links stall.
            </p>
            <div className="about-telemetry-tag">
              <span>PYTHON &bull; PYTORCH &bull; DJANGO &bull; POSTGRESQL &bull; DOCKER &bull; ESP32 &bull; C++</span>
            </div>
          </div>

          <div className="about-pillars-grid">
            {personalInfo.about.philosophy.map((pillar) => (
              <div key={pillar.title} className="pillar-card">
                <span className="pillar-badge">CORE PRINCIPLE</span>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
