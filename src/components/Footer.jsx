import { personalInfo } from '../data/personal'

export default function Footer({ onOpenCommandPalette }) {
  return (
    <footer className="mission-footer" role="contentinfo">
      <div className="shell footer-inner">
        {/* Top telemetry bar */}
        <div className="footer-credits-grid">
          <div className="footer-col brand-col">
            <span className="brand-dot" aria-hidden="true" />
            <span className="footer-brand">DEVESH SHUKLA</span>
            <p className="footer-tagline">
              Engineering Mission Control &bull; Interactive Laboratory &bull; Proof of Work
            </p>
            <p className="footer-affil">
              Information Technology student &bull; K. J. Somaiya Institute of Technology, Mumbai
            </p>
          </div>

          <div className="footer-col">
            <span className="col-label">MISSION SYSTEMS</span>
            <ul className="footer-links-list">
              <li><a href="#project-haemophilia-exercise-analysis">SYS-01 // HemoPhysio</a></li>
              <li><a href="#project-stockbill">SYS-02 // StockBill</a></li>
              <li><a href="#project-smart-spray">SYS-03 // SmartSpray</a></li>
              <li><a href="#project-cyberlabx">SYS-04 // CyberLabX</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <span className="col-label">INTERACTIVE LABS</span>
            <ul className="footer-links-list">
              <li><a href="#architecture">Architecture Explorer</a></li>
              <li><a href="#laboratory">Laboratory Simulators</a></li>
              <li><a href="#decisions">Engineering Decision Log</a></li>
              <li><a href="#github-proof">GitHub Proof of Work</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <span className="col-label">EXTERNAL CHANNELS</span>
            <ul className="footer-links-list">
              <li><a href={personalInfo.github} target="_blank" rel="noreferrer">GitHub &nearr;</a></li>
              <li><a href={personalInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn &nearr;</a></li>
              <li><a href={personalInfo.leetcode} target="_blank" rel="noreferrer">LeetCode &nearr;</a></li>
              <li><a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer">Résumé PDF &nearr;</a></li>
            </ul>
          </div>
        </div>

        {/* Closing Credits & Telemetry */}
        <div className="footer-closing-credits">
          <div className="credits-left">
            <span>&copy; {new Date().getFullYear()} DEVESH SHUKLA</span>
            <span className="divider">/</span>
            <span>DESIGNED &amp; ENGINEERED IN MUMBAI, INDIA</span>
            <span className="divider">/</span>
            <span>ZERO CLOUD KEYS EXPOSED</span>
          </div>

          <div className="credits-right">
            {onOpenCommandPalette && (
              <button
                type="button"
                className="footer-cmd-trigger"
                onClick={onOpenCommandPalette}
              >
                Press <kbd>&#8984;K</kbd> for Command HUD
              </button>
            )}
            <a href="#top" className="back-to-top-link">
              Back to Orbit &uarr;
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
