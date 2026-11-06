import { useEffect, useRef } from 'react'
import { personalInfo } from '../../data/personal'
import { educationData, experienceData } from '../../data/education'
import { projects } from '../../data/projects'
import { skillCategories } from '../../data/skills'

export default function RecruiterModal({ isOpen, onClose }) {
  const modalRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    closeBtnRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const education = educationData[0]
  const experience = experienceData[0]

  return (
    <div
      className="recruiter-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recruiter-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="recruiter-modal-card" ref={modalRef}>
        <header className="recruiter-modal-header">
          <div className="recruiter-header-meta">
            <span className="badge-tag">RECRUITER QUICK VIEW // VERIFIED DOSSIER</span>
            <span className="recruiter-status-pill">&bull; Available for Roles &amp; Internships</span>
          </div>
          <div className="recruiter-actions">
            <button
              type="button"
              className="recruiter-print-btn"
              onClick={() => window.print()}
              title="Print or save as PDF"
            >
              Print / Save PDF <span aria-hidden="true">&#9113;</span>
            </button>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="recruiter-download-btn"
            >
              Direct Résumé PDF <span aria-hidden="true">&rarr;</span>
            </a>
            <button
              type="button"
              ref={closeBtnRef}
              className="recruiter-close-btn"
              onClick={onClose}
              aria-label="Close Recruiter View"
            >
              &times;
            </button>
          </div>
        </header>

        <div className="recruiter-modal-body">
          {/* Identity & Contact */}
          <section className="recruiter-summary-row">
            <div>
              <h2 id="recruiter-modal-title" className="recruiter-candidate-name">{personalInfo.name}</h2>
              <p className="recruiter-candidate-title">{personalInfo.title} &bull; Mumbai, India</p>
              <p className="recruiter-bio-text">{personalInfo.about.summary}</p>
            </div>
            <div className="recruiter-contact-box">
              <span className="meta-label">DIRECT CONTACT &amp; PROFILES</span>
              <a href={`mailto:${personalInfo.email}`} className="recruiter-link">{personalInfo.email}</a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="recruiter-link">LinkedIn Profile &nearr;</a>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="recruiter-link">GitHub (deveshshuklaaa) &nearr;</a>
              <a href={personalInfo.leetcode} target="_blank" rel="noreferrer" className="recruiter-link">LeetCode Algorithms &nearr;</a>
            </div>
          </section>

          {/* Education & Experience */}
          <section className="recruiter-grid-two">
            <div className="recruiter-card">
              <span className="meta-label">EDUCATION (VERIFIED)</span>
              <h3 className="recruiter-card-title">{education.institution}</h3>
              <p className="recruiter-card-sub">{education.degree} &mdash; {education.fieldOfStudy}</p>
              <p className="recruiter-card-time">{education.period}</p>
              <p className="recruiter-card-desc">Coursework in Systems, Algorithms, DBMS, Operating Systems, and Networks.</p>
            </div>
            <div className="recruiter-card">
              <span className="meta-label">WORK EXPERIENCE (VERIFIED)</span>
              <h3 className="recruiter-card-title">{experience.role}</h3>
              <p className="recruiter-card-sub">{experience.organization} &bull; {experience.period}</p>
              <ul className="recruiter-bullet-list">
                {experience.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Featured Projects Matrix */}
          <section className="recruiter-projects-section">
            <span className="meta-label">FEATURED ENGINEERING SYSTEMS (4 VERIFIED ARCHITECTURES)</span>
            <div className="recruiter-projects-grid">
              {projects.map((proj) => (
                <div key={proj.id} className="recruiter-project-item">
                  <div className="proj-header">
                    <h4>{proj.title}</h4>
                    <span className="proj-category">{proj.category}</span>
                  </div>
                  <p className="proj-tagline">{proj.tagline}</p>
                  <p className="proj-problem"><strong>Problem &amp; Scope:</strong> {proj.problem}</p>
                  <p className="proj-built"><strong>Implementation:</strong> {proj.whatBuilt}</p>
                  <div className="proj-metric-box">
                    <strong>Validated Metric:</strong> {proj.metric.value}
                    <span className="proj-qual">{proj.metric.qualification}</span>
                  </div>
                  <div className="proj-tech-tags">
                    {proj.technologies.map(t => <span key={t} className="tech-tag">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Core Technical Skills */}
          <section className="recruiter-skills-section">
            <span className="meta-label">TECHNICAL COMPETENCY MATRIX</span>
            <div className="recruiter-skills-grid">
              {skillCategories.map((cat) => (
                <div key={cat.category} className="recruiter-skill-group">
                  <h5>{cat.category}</h5>
                  <p>{cat.skills.map(s => s.name).join(', ')}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
