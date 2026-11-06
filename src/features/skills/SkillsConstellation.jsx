import { useState } from 'react'
import { skillCategories } from '../../data/skills'
import { personalInfo } from '../../data/personal'

// Map technologies to where and how Devesh applied them in his 4 systems
const TECH_SYSTEM_MAPPING = {
  'Python': { systems: ['HemoPhysio', 'StockBill', 'SmartSpray'], note: 'Core language for PyTorch biomechanical ML, Django REST Framework services, and FastAPI command bridges.' },
  'PyTorch': { systems: ['HemoPhysio', 'SmartSpray'], note: 'Trained temporal LSTM models for 34-feature kinematic evaluation and YOLO inference for weed/crop detection.' },
  'LSTM Networks': { systems: ['HemoPhysio'], note: 'Sequence modeling of exercise repetitions under strict Leave-One-Subject-Out (LOSO) validation.' },
  'MediaPipe / Pose': { systems: ['HemoPhysio'], note: 'Real-time 33 3D skeletal landmark extraction from monocular RGB video feeds.' },
  'OpenCV': { systems: ['HemoPhysio', 'SmartSpray'], note: 'Video frame buffer processing, camera matrix coordinate normalization, and visual bounding box overlays.' },
  'YOLO (v8/v11)': { systems: ['SmartSpray'], note: 'Real-time weed vs crop classification running on agricultural video streams.' },
  'Django': { systems: ['StockBill'], note: 'Modular backend architecture for FMCG inventory depletion and transactional billing.' },
  'Django REST Framework': { systems: ['StockBill'], note: 'Token-authenticated REST APIs with decoupled serializers across inventory, accounts, and billing.' },
  'PostgreSQL': { systems: ['StockBill'], note: 'Relational 3NF schemas with DB-level row locks (SELECT ... FOR UPDATE) and ACID guarantees.' },
  'Docker & Dockerfile': { systems: ['CyberLabX', 'StockBill'], note: 'Container packaging for multi-tier microservices and dynamic ephemeral student security labs.' },
  'Docker Compose / dockerode': { systems: ['CyberLabX'], note: 'Programmatic Docker daemon management via native socket APIs with per-session network isolation.' },
  'Node.js': { systems: ['CyberLabX'], note: 'Asynchronous event-driven backend orchestrating dynamic challenge container lifecycles.' },
  'Express.js': { systems: ['CyberLabX'], note: 'RESTful API routing and WebSocket terminal session multiplexing.' },
  'React.js': { systems: ['CyberLabX', 'StockBill', 'Engineering Mission Control'], note: 'Component-based reactive interfaces, state machines, and real-time dashboard telemetry.' },
  'Vite': { systems: ['CyberLabX', 'StockBill', 'Engineering Mission Control'], note: 'Modern ES modules build tooling and optimized client bundler.' },
  'ESP32 Microcontrollers': { systems: ['SmartSpray'], note: 'Microcontroller hardware running FreeRTOS C++ firmware for PWM micro-pump actuation.' },
  'C++ Firmware': { systems: ['SmartSpray'], note: 'Embedded firmware governing serial command parsing, PWM frequency control, and safety watchdogs.' },
  'PWM Pump Control': { systems: ['SmartSpray'], note: 'Pulse-width modulated 12V micro-pump duty cycle modulation for targeted chemical release.' },
  'Hardware Safety Timeouts': { systems: ['SmartSpray'], note: 'Hardware-enforced 1500ms safety cutoff to prevent agricultural overspraying if bus stalls.' },
  'Data Structures & Algorithms': { systems: ['All Systems', 'LeetCode'], note: 'Theoretical and applied algorithm mastery practiced consistently on LeetCode.' }
}

export default function SkillsConstellation({ onSelectProject }) {
  const [selectedSkill, setSelectedSkill] = useState(null)

  const handleSkillClick = (skillName) => {
    setSelectedSkill((prev) => (prev === skillName ? null : skillName))
  }

  const activeMapping = selectedSkill ? TECH_SYSTEM_MAPPING[selectedSkill] : null

  return (
    <section className="skills-constellation-section section" id="skills" aria-labelledby="skills-constellation-title">
      <div className="shell section-inner">
        <div className="skills-header-row">
          <div>
            <p className="eyebrow">FEATURE 08 // TECHNICAL SPECTRUM</p>
            <h2 id="skills-constellation-title" className="section-heading">Skills &amp; Technology Constellation</h2>
            <p className="section-description">
              Every tool is tied to verified engineering implementations. Click any technology to inspect which system utilizes it and why it was selected. No arbitrary percentage bars.
            </p>
          </div>

          <div className="skills-leetcode-cta">
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noreferrer"
              className="leetcode-link-btn"
            >
              <span>Practice Consistently &bull; LeetCode Profile</span>
              <span className="arrow" aria-hidden="true">&nearr;</span>
            </a>
          </div>
        </div>

        {/* Selected Skill Telemetry Banner */}
        {selectedSkill && (
          <div className="skill-inspect-banner" role="region" aria-label="Selected Technology Context">
            <div className="inspect-banner-top">
              <span className="inspect-tag">INSPECTING IMPLEMENTATION CONTEXT</span>
              <button
                type="button"
                className="inspect-dismiss-btn"
                onClick={() => setSelectedSkill(null)}
                aria-label="Dismiss technology details"
              >
                &times;
              </button>
            </div>
            <h4 className="inspect-skill-title">{selectedSkill}</h4>
            {activeMapping ? (
              <div className="inspect-details-grid">
                <div>
                  <span className="meta-label">APPLIED IN PRODUCTION / PROTOTYPE SYSTEMS:</span>
                  <div className="system-pill-row">
                    {activeMapping.systems.map((s) => {
                      const sysMap = {
                        'HemoPhysio': 'haemophilia-exercise-analysis',
                        'StockBill': 'stockbill',
                        'SmartSpray': 'smart-spray',
                        'CyberLabX': 'cyberlabx'
                      }
                      const targetId = sysMap[s]
                      return targetId && onSelectProject ? (
                        <button
                          key={s}
                          type="button"
                          className="system-pill system-pill-btn"
                          onClick={() => onSelectProject(targetId)}
                          title={`Jump to ${s} system`}
                        >
                          {s} &rarr;
                        </button>
                      ) : (
                        <span key={s} className="system-pill">{s}</span>
                      )
                    })}
                  </div>
                </div>
                <div>
                  <span className="meta-label">VERIFIED ENGINEERING USAGE:</span>
                  <p className="usage-note">{activeMapping.note}</p>
                </div>
              </div>
            ) : (
              <p className="usage-note">
                Fundamental engineering discipline applied throughout software development, database design, and algorithmic workflows.
              </p>
            )}
          </div>
        )}

        {/* Skills Categories Grid */}
        <div className="skills-category-grid">
          {skillCategories.map((cat) => (
            <div key={cat.category} className="skill-category-card">
              <div className="cat-header">
                <h3 className="cat-title">{cat.category}</h3>
                <p className="cat-desc">{cat.description}</p>
              </div>

              <div className="skills-pill-cloud">
                {cat.skills.map((skill) => {
                  const isSelected = selectedSkill === skill.name
                  const hasMapping = !!TECH_SYSTEM_MAPPING[skill.name]
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      className={`skill-node-btn ${isSelected ? 'selected' : ''} ${hasMapping ? 'has-mapping' : ''}`}
                      onClick={() => handleSkillClick(skill.name)}
                      aria-pressed={isSelected}
                    >
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-ctx">{skill.context}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
