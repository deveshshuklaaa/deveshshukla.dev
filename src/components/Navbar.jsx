import { useEffect, useRef, useState } from 'react'
import { personalInfo } from '../data/personal'
import { MODES } from '../data/modes'
import ModeSelector from '../features/modes/ModeSelector'

export default function Navbar({
  currentMode,
  onModeChange,
  onOpenRecruiterModal,
  onOpenCommandPalette
}) {
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  const links = [
    ['Overview', '#top'],
    ['Projects', '#projects'],
    ['Architecture', '#architecture'],
    ['Laboratory', '#laboratory'],
    ['Decisions', '#decisions'],
    ['GitHub Proof', '#github-proof'],
    ['Skills', '#skills'],
    ['Journey', '#journey'],
    ['Contact', '#contact']
  ]

  useEffect(() => {
    if (!open) return
    const dismiss = (event) => {
      if (event.type === 'keydown' && event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      } else if (event.type === 'pointerdown' && !header.current?.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const close = () => {
      if (query.matches) setOpen(false)
    }
    query.addEventListener('change', close)
    return () => query.removeEventListener('change', close)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main mission control content
      </a>

      <header className="site-header mission-header" ref={header}>
        <div className="shell header-inner">
          {/* Brand & Wordmark */}
          <div className="brand-cluster">
            <a
              className="wordmark"
              href="#top"
              onClick={() => setOpen(false)}
              aria-label="Devesh Shukla Engineering Mission Control, Home"
            >
              <span className="brand-dot" aria-hidden="true" />
              <span className="brand-name">DEVESH SHUKLA</span>
              <span className="brand-tag">MISSION CONTROL</span>
            </a>
          </div>

          {/* Mode Selector HUD */}
          <div className="header-mode-selector-wrapper">
            <ModeSelector currentMode={currentMode} onModeChange={onModeChange} />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="desktop-navigation" aria-label="Main mission navigation">
            {links.slice(0, 6).map(([label, href]) => (
              <a key={href} href={href} className="nav-item-link">
                {label}
              </a>
            ))}
          </nav>

          {/* Header Action Tools */}
          <div className="header-action-group">
            <button
              type="button"
              className="hud-cmd-btn"
              onClick={onOpenCommandPalette}
              title="Open Command Palette (Ctrl+K or Cmd+K)"
              aria-label="Open Command Palette"
            >
              <kbd className="cmd-kbd">&#8984;K</kbd>
              <span className="cmd-text">CMD</span>
            </button>

            <button
              type="button"
              className="header-recruiter-btn"
              onClick={onOpenRecruiterModal}
            >
              Recruiter View &rarr;
            </button>

            <a
              className="header-resume-link"
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noreferrer"
              title="Download Résumé PDF"
            >
              Résumé <span aria-hidden="true">&nearr;</span>
            </a>

            <button
              className="menu-toggle"
              ref={toggle}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              <span className="toggle-label">{open ? 'Close' : 'Menu'}</span>
              <span className="toggle-glyph" aria-hidden="true">
                {open ? '−' : '+'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {open && (
          <nav
            className="mobile-navigation shell"
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            <div className="mobile-mode-block">
              <span className="meta">PERSPECTIVE:</span>
              <div className="mobile-mode-buttons">
                {Object.values(MODES).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`mobile-mode-btn ${currentMode === m ? 'active' : ''}`}
                    onClick={() => {
                      onModeChange(m)
                      setOpen(false)
                    }}
                  >
                    {m.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="mobile-links-list">
              {links.map(([label, href], i) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="mobile-nav-link"
                >
                  <span className="meta">0{i + 1}</span>
                  <span className="mobile-link-text">{label}</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <button
                type="button"
                className="mobile-action-recruiter"
                onClick={() => {
                  setOpen(false)
                  onOpenRecruiterModal()
                }}
              >
                Launch Recruiter View &rarr;
              </button>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="mobile-action-resume"
              >
                Download Résumé (PDF) &nearr;
              </a>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
