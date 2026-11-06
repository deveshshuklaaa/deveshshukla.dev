import { useState, useRef, useEffect } from 'react'
import { personalInfo } from '../data/personal'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const copyEmail = async () => {
    clearTimeout(timerRef.current)
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
    } catch {
      // fallback
    }
    timerRef.current = setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell section-inner">
        <div className="contact-box-card">
          <p className="eyebrow">COMMUNICATIONS // DIRECT CHANNEL</p>
          <h2 id="contact-title" className="contact-heading">
            Initiate Connection
          </h2>
          <p className="contact-subtext">
            Open to software engineering roles, applied machine learning/systems internships, or technical collaborations on complex systems problems.
          </p>

          <div className="email-display-group">
            <a
              href={`mailto:${personalInfo.email}?subject=Engineering%20Opportunity%20-%20Devesh%20Shukla`}
              className="email-action-link"
            >
              {personalInfo.email}
              <span className="email-arrow" aria-hidden="true">&nearr;</span>
            </a>

            <button
              type="button"
              className={`copy-email-btn ${copied ? 'copied' : ''}`}
              onClick={copyEmail}
              aria-label="Copy email address to clipboard"
            >
              {copied ? 'Email Copied to Clipboard &#10003;' : 'Copy Email Address'}
            </button>
          </div>

          <div className="social-links-grid">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <span className="social-type">PDF DOCUMENT</span>
              <strong className="social-label">Download Résumé</strong>
              <span className="social-hint">Verified credentials &nearr;</span>
            </a>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <span className="social-type">CODEBASE REPOSITORIES</span>
              <strong className="social-label">GitHub Profile</strong>
              <span className="social-hint">@deveshshuklaaa &nearr;</span>
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <span className="social-type">PROFESSIONAL NETWORK</span>
              <strong className="social-label">LinkedIn Profile</strong>
              <span className="social-hint">Connect with Devesh &nearr;</span>
            </a>

            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noreferrer"
              className="social-card"
            >
              <span className="social-type">ALGORITHMIC PROVING GROUND</span>
              <strong className="social-label">LeetCode Profile</strong>
              <span className="social-hint">Practice submissions &nearr;</span>
            </a>
          </div>

          <div className="contact-footer-telemetry">
            <span>LOCATION: MUMBAI, INDIA &bull; TIMEZONE: IST (UTC+05:30)</span>
            <span>ENCRYPTED IN-BROWSER CHANNEL</span>
          </div>
        </div>
      </div>
    </section>
  )
}
