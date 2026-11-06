import { useEffect, useState, useCallback } from 'react'

export default function CinematicIntro({ onComplete }) {
  const [active, setActive] = useState(() => {
    if (typeof window === 'undefined') return false
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    try {
      const alreadySeen = sessionStorage.getItem('mc_intro_seen')
      if (prefersReducedMotion || alreadySeen) return false
    } catch {
      // ignore
    }
    return true
  })

  const [stage, setStage] = useState(0)

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem('mc_intro_seen', 'true')
    } catch {
      // ignore storage exceptions
    }
    setActive(false)
    if (onComplete) onComplete()
  }, [onComplete])

  useEffect(() => {
    if (!active) {
      if (onComplete) onComplete()
      return
    }

    const timer1 = setTimeout(() => setStage(1), 600)
    const timer2 = setTimeout(() => setStage(2), 1400)
    const timer3 = setTimeout(() => finish(), 2800)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        finish()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [active, finish, onComplete])

  if (!active) return null

  return (
    <div className="cinematic-overlay" role="dialog" aria-modal="true" aria-label="Cinematic Mission Control Reveal">
      <div className="cinematic-telemetry-scan" />
      <div className="cinematic-content">
        <div className="cinematic-badge">SYS // INITIALIZATION SEQUENCE</div>
        <h1 className="cinematic-title">DEVESH SHUKLA</h1>
        <p className={`cinematic-subtitle ${stage >= 1 ? 'visible' : ''}`}>
          ENGINEERING MISSION CONTROL
        </p>
        <div className={`cinematic-specs ${stage >= 2 ? 'visible' : ''}`}>
          <span>SOFTWARE &amp; AI/ML DEVELOPER</span>
          <span className="divider">/</span>
          <span>MUMBAI, INDIA</span>
          <span className="divider">/</span>
          <span>BTECH IT &bull; 2028</span>
        </div>
        <div className="cinematic-progress-bar">
          <div className="cinematic-progress-fill" />
        </div>
        <button
          type="button"
          className="cinematic-skip-btn"
          onClick={finish}
          aria-label="Skip cinematic introduction"
        >
          SKIP INTRO [ESC / ENTER] <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  )
}
