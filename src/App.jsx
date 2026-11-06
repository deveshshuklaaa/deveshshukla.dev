import { useState, useEffect } from 'react'
import CinematicIntro from './features/cinematic/CinematicIntro'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import ArchitectureExplorer from './features/architecture/ArchitectureExplorer'
import Laboratory from './features/playground/Laboratory'
import DecisionLog from './features/decisions/DecisionLog'
import GitHubProofOfWork from './features/github/GitHubProofOfWork'
import SkillsConstellation from './features/skills/SkillsConstellation'
import JourneyTimeline from './features/journey/JourneyTimeline'
import Education from './sections/Education'
import Contact from './sections/Contact'
import Footer from './components/Footer'

import RecruiterModal from './features/modes/RecruiterModal'
import CommandPalette from './features/commandPalette/CommandPalette'
import PortfolioAssistant from './features/assistant/PortfolioAssistant'
import { MODES } from './data/modes'

import './App.css'

export default function App() {
  const [currentMode, setCurrentMode] = useState(MODES.RECRUITER)
  const [projectFilter, setProjectFilter] = useState('all')
  const [recruiterModalOpen, setRecruiterModalOpen] = useState(false)
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false)
  const [activeSimulatorId, setActiveSimulatorId] = useState('cyberlabx')

  // Global keyboard shortcut for Command Palette (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommandPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleModeChange = (newMode) => {
    setCurrentMode(newMode)
    if (newMode === MODES.RECRUITER) {
      // Focus recruiter elements or open quick view on request
      setRecruiterModalOpen(true)
    } else if (newMode === MODES.ENGINEER) {
      const target = document.getElementById('architecture')
      target?.scrollIntoView({ behavior: 'smooth' })
    } else if (newMode === MODES.RESEARCHER) {
      const target = document.getElementById('project-haemophilia-exercise-analysis')
      target?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleNavigate = (targetId, extraParam) => {
    if (extraParam) {
      setActiveSimulatorId(extraParam)
    }
    const elem = document.getElementById(targetId)
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleOpenArchitecture = () => {
    const elem = document.getElementById('architecture')
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleOpenSimulator = (projectId) => {
    setActiveSimulatorId(projectId)
    const elem = document.getElementById('laboratory')
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className={`mission-control-app mode-${currentMode}`}>
      {/* Desktop custom cursor */}
      <Cursor />

      {/* Cinematic opening sequence (with session skip & reduced motion support) */}
      <CinematicIntro onComplete={() => {}} />

      {/* Persistent Mission Control Navbar */}
      <Navbar
        currentMode={currentMode}
        onModeChange={handleModeChange}
        onOpenRecruiterModal={() => setRecruiterModalOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        {/* Mission Control Dashboard / Hero */}
        <Hero
          onOpenRecruiterModal={() => setRecruiterModalOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onNavigateToSystem={(projId) => handleNavigate(`project-${projId}`)}
        />

        {/* Engineering Philosophy & Approach */}
        <About />

        {/* 4 Core Featured Systems */}
        <Projects
          filter={projectFilter}
          onFilterChange={setProjectFilter}
          onOpenArchitecture={handleOpenArchitecture}
          onOpenSimulator={handleOpenSimulator}
        />

        {/* Feature 01: Interactive Architecture Explorer */}
        <ArchitectureExplorer onJumpToPlayground={handleOpenSimulator} />

        {/* Feature 02: Interactive Engineering Laboratory */}
        <Laboratory
          activeSimulatorId={activeSimulatorId}
          onSimulatorChange={setActiveSimulatorId}
        />

        {/* Feature 07: Engineering Decision Log */}
        <DecisionLog onSelectProject={(projId) => handleNavigate(`project-${projId}`)} />

        {/* Feature 05: GitHub Proof of Work */}
        <GitHubProofOfWork />

        {/* Feature 08: Skills & Technology Constellation */}
        <SkillsConstellation onSelectProject={(projId) => handleNavigate(`project-${projId}`)} />

        {/* Feature 09: My Journey (Seasons & Episodes) */}
        <JourneyTimeline />

        {/* Academic & Industrial Foundation */}
        <Education />

        {/* Communications & Contact Channel */}
        <Contact />
      </main>

      {/* Mission Telemetry & Closing Credits */}
      <Footer onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

      {/* Recruiter Quick View Modal */}
      <RecruiterModal
        isOpen={recruiterModalOpen}
        onClose={() => setRecruiterModalOpen(false)}
      />

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
        onModeChange={handleModeChange}
        onOpenRecruiterModal={() => setRecruiterModalOpen(true)}
      />

      {/* Feature 06: Grounded Portfolio Assistant */}
      <PortfolioAssistant onNavigate={handleNavigate} />
    </div>
  )
}
