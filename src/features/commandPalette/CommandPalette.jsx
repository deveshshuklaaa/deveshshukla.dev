import { useEffect, useRef, useState } from 'react'

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onModeChange,
  onOpenRecruiterModal
}) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  const commands = [
    {
      id: 'cmd-recruiter-mode',
      category: 'Mode',
      label: 'Switch to Recruiter Mode',
      hint: 'Default executive summary & key metrics',
      action: () => {
        onModeChange('recruiter')
        onClose()
      }
    },
    {
      id: 'cmd-engineer-mode',
      category: 'Mode',
      label: 'Switch to Engineer Mode',
      hint: 'Explore architecture diagrams & code simulators',
      action: () => {
        onModeChange('engineer')
        onClose()
      }
    },
    {
      id: 'cmd-researcher-mode',
      category: 'Mode',
      label: 'Switch to Researcher Mode',
      hint: 'HemoPhysio 34-feature kinematics & LOSO validation',
      action: () => {
        onModeChange('researcher')
        onClose()
      }
    },
    {
      id: 'cmd-recruiter-view',
      category: 'Dossier',
      label: 'Open Recruiter Quick View',
      hint: 'High-density printable dossier & PDF download',
      action: () => {
        onClose()
        onOpenRecruiterModal()
      }
    },
    {
      id: 'cmd-resume-pdf',
      category: 'Dossier',
      label: 'Download Verified Résumé (PDF)',
      hint: 'Open /devesh-shukla-resume.pdf',
      action: () => {
        window.open('/devesh-shukla-resume.pdf', '_blank')
        onClose()
      }
    },
    {
      id: 'cmd-proj-hemophysio',
      category: 'Projects',
      label: 'Open HemoPhysio Project',
      hint: 'SYS-01: Biomechanical ML & Assisted Physiotherapy',
      action: () => {
        onNavigate('project-haemophilia-exercise-analysis')
        onClose()
      }
    },
    {
      id: 'cmd-proj-stockbill',
      category: 'Projects',
      label: 'Open StockBill Project',
      hint: 'SYS-02: Django REST + PostgreSQL ACID Billing',
      action: () => {
        onNavigate('project-stockbill')
        onClose()
      }
    },
    {
      id: 'cmd-proj-smartspray',
      category: 'Projects',
      label: 'Open SmartSpray Project',
      hint: 'SYS-03: YOLO Edge Vision + ESP32 Actuation',
      action: () => {
        onNavigate('project-smart-spray')
        onClose()
      }
    },
    {
      id: 'cmd-proj-cyberlabx',
      category: 'Projects',
      label: 'Open CyberLabX Project',
      hint: 'SYS-04: Ephemeral Docker Sandboxes & Web Terminal',
      action: () => {
        onNavigate('project-cyberlabx')
        onClose()
      }
    },
    {
      id: 'cmd-arch',
      category: 'Navigation',
      label: 'Interactive Architecture Explorer',
      hint: 'Inspect SVG node diagrams for all 4 systems',
      action: () => {
        onNavigate('architecture')
        onClose()
      }
    },
    {
      id: 'cmd-lab',
      category: 'Navigation',
      label: 'Interactive Engineering Laboratory',
      hint: 'Simulate CyberLabX, SmartSpray, HemoPhysio & StockBill',
      action: () => {
        onNavigate('laboratory')
        onClose()
      }
    },
    {
      id: 'cmd-decisions',
      category: 'Navigation',
      label: 'Engineering Decision Log',
      hint: 'Technical trade-offs, problems & validation rationale',
      action: () => {
        onNavigate('decisions')
        onClose()
      }
    },
    {
      id: 'cmd-github-proof',
      category: 'Navigation',
      label: 'GitHub Proof of Work',
      hint: 'Public repositories, commits & verified source code',
      action: () => {
        onNavigate('github-proof')
        onClose()
      }
    },
    {
      id: 'cmd-skills',
      category: 'Navigation',
      label: 'Skills & Tech Constellation',
      hint: 'Interactive map of technical competencies',
      action: () => {
        onNavigate('skills')
        onClose()
      }
    },
    {
      id: 'cmd-journey',
      category: 'Navigation',
      label: 'My Journey (Episodes & Seasons)',
      hint: 'Academic & systems engineering timeline',
      action: () => {
        onNavigate('journey')
        onClose()
      }
    },
    {
      id: 'cmd-contact',
      category: 'Navigation',
      label: 'Contact Devesh Shukla',
      hint: 'Email: deveshshukla152005@gmail.com',
      action: () => {
        onNavigate('contact')
        onClose()
      }
    },
    {
      id: 'cmd-github-ext',
      category: 'External',
      label: 'Visit GitHub Profile (github.com/deveshshuklaaa)',
      hint: 'External verified repository portfolio',
      action: () => {
        window.open('https://github.com/deveshshuklaaa', '_blank')
        onClose()
      }
    },
    {
      id: 'cmd-linkedin-ext',
      category: 'External',
      label: 'Visit LinkedIn Profile',
      hint: 'External professional network',
      action: () => {
        window.open('https://www.linkedin.com/in/devesh-shukla-152864380/', '_blank')
        onClose()
      }
    },
    {
      id: 'cmd-leetcode-ext',
      category: 'External',
      label: 'Visit LeetCode Profile',
      hint: 'External algorithmic practice records',
      action: () => {
        window.open('https://leetcode.com/u/deveshshuklaaa/', '_blank')
        onClose()
      }
    }
  ]

  const filtered = commands.filter((c) => {
    const q = query.toLowerCase().trim()
    if (!q) return true
    return (
      c.label.toLowerCase().includes(q) ||
      c.hint.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    )
  })

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  const handleQueryChange = (e) => {
    setQuery(e.target.value)
    setSelectedIndex(0)
  }

  const handleDismiss = () => {
    setQuery('')
    setSelectedIndex(0)
    onClose()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleDismiss()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action()
      }
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="cmd-palette-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleDismiss()
      }}
    >
      <div className="cmd-palette-dialog">
        <div className="cmd-input-container">
          <span className="cmd-prompt-glyph" aria-hidden="true">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command, project, or section... (ESC to close)"
            value={query}
            onChange={handleQueryChange}
            onKeyDown={handleKeyDown}
            aria-autocomplete="list"
            aria-controls="cmd-list"
          />
          <kbd className="cmd-esc-badge">ESC</kbd>
        </div>

        <div className="cmd-results-list" id="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty-state">No matching commands found.</div>
          ) : (
            filtered.map((item, index) => {
              const isSelected = index === selectedIndex
              return (
                <div
                  key={item.id}
                  role="option"
                  aria-selected={isSelected}
                  className={`cmd-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => item.action()}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div className="cmd-item-info">
                    <span className="cmd-item-category">{item.category}</span>
                    <span className="cmd-item-label">{item.label}</span>
                    <span className="cmd-item-hint">{item.hint}</span>
                  </div>
                  <kbd className="cmd-item-enter">&crarr;</kbd>
                </div>
              )
            })
          )}
        </div>

        <footer className="cmd-footer">
          <span>&uarr; &darr; to navigate</span>
          <span>&crarr; to select</span>
          <span>ESC to close</span>
        </footer>
      </div>
    </div>
  )
}
