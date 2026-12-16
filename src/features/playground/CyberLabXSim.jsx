import { useState, useRef, useEffect } from 'react'
import { cyberLabXCommands } from '../../data/playgroundData'

export default function CyberLabXSim() {
  const [labState, setLabState] = useState('IDLE') // IDLE, REQUESTED, PROVISIONING, RUNNING, TERMINATING, STOPPED
  const [sessionId, setSessionId] = useState(null)
  const [terminalHistory, setTerminalHistory] = useState([
    { type: 'system', text: 'CyberLabX Sandboxed Container Terminal v2.4 initialized.' },
    { type: 'system', text: 'State: IDLE. Launch an ephemeral lab container below to begin.' }
  ])
  const [inputVal, setInputVal] = useState('')
  const terminalBodyRef = useRef(null)

  // Scroll only the terminal pane, never the page (scrollIntoView would move the whole document on load).
  useEffect(() => {
    const body = terminalBodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [terminalHistory])

  const launchLab = () => {
    if (labState === 'RUNNING' || labState === 'PROVISIONING') return
    const newId = `clx-ephemeral-${Math.random().toString(16).substring(2, 9)}`
    setSessionId(newId)
    setLabState('REQUESTED')

    setTerminalHistory((prev) => [
      ...prev,
      { type: 'system', text: `[API] Dispatching lab provision request for session: ${newId}...` }
    ])

    setTimeout(() => {
      setLabState('PROVISIONING')
      setTerminalHistory((prev) => [
        ...prev,
        { type: 'system', text: `[dockerode] Socket /var/run/docker.sock contacted.` },
        { type: 'system', text: `[dockerode] Creating container image 'cyberlabx/target-sandbox:latest'...` },
        { type: 'system', text: `[dockerode] Setting CPU quota: 50,000 / memory: 256MB...` },
        { type: 'system', text: `[dockerode] Attaching isolated network bridge: bridge-isolate-vlan42...` }
      ])

      setTimeout(() => {
        setLabState('RUNNING')
        setTerminalHistory((prev) => [
          ...prev,
          { type: 'success', text: `[dockerode] Container online (PID 1). Interactive shell ready.` },
          { type: 'system', text: `Type 'help' or click any safe predefined command button below.` }
        ])
      }, 900)
    }, 600)
  }

  const terminateLab = () => {
    if (labState !== 'RUNNING') return
    setLabState('TERMINATING')
    setTerminalHistory((prev) => [
      ...prev,
      { type: 'system', text: `[Sweeper] Initiating graceful container termination...` },
      { type: 'system', text: `[dockerode] SIGTERM issued to container ${sessionId}...` }
    ])

    setTimeout(() => {
      setLabState('STOPPED')
      setTerminalHistory((prev) => [
        ...prev,
        { type: 'system', text: `[dockerode] Container stopped and unlinked from bridge-isolate-vlan42.` },
        { type: 'success', text: `[Sweeper] Ephemeral volumes purged. Session closed.` }
      ])
    }, 800)
  }

  const handleCommand = (cmdText) => {
    const raw = cmdText.trim()
    if (!raw) return

    if (raw === 'clear') {
      setTerminalHistory([{ type: 'system', text: 'Terminal output cleared.' }])
      setInputVal('')
      return
    }

    if (labState !== 'RUNNING') {
      setTerminalHistory((prev) => [
        ...prev,
        { type: 'input', text: `$ ${raw}` },
        { type: 'error', text: 'Error: No active container session. Please click "Launch Ephemeral Lab" first.' }
      ])
      setInputVal('')
      return
    }

    const matched = cyberLabXCommands.find((c) => c.cmd.toLowerCase() === raw.toLowerCase())
    const output = matched
      ? matched.response
      : `sh: command not found: ${raw}. (Safe sandbox mode: Try 'help', 'nmap -sV 10.0.4.15', 'cat /flag.txt', 'whoami', 'docker-info', 'ps aux', or 'clear')`

    setTerminalHistory((prev) => [
      ...prev,
      { type: 'input', text: `$ ${raw}` },
      { type: 'output', text: output }
    ])
    setInputVal('')
  }

  return (
    <div className="playground-card cyberlabx-sim">
      <div className="sim-meta-header">
        <div>
          <span className="sim-badge">CYBERLABX // CONTAINER ENGINE SIMULATION</span>
          <h4 className="sim-title">Ephemeral Container Sandboxing &amp; Web Terminal</h4>
        </div>
        <div className="sim-controls">
          {labState === 'RUNNING' ? (
            <button type="button" className="sim-btn danger" onClick={terminateLab}>
              Terminate Session &times;
            </button>
          ) : (
            <button
              type="button"
              className="sim-btn primary"
              disabled={labState === 'REQUESTED' || labState === 'PROVISIONING'}
              onClick={launchLab}
            >
              {labState === 'PROVISIONING' ? 'Provisioning...' : 'Launch Ephemeral Lab →'}
            </button>
          )}
        </div>
      </div>

      {/* Container Telemetry Bar */}
      <div className="sim-telemetry-strip">
        <div className="telemetry-pill">
          <span className="tel-label">LIFECYCLE:</span>
          <span className={`tel-status ${labState.toLowerCase()}`}>
            <span className="pulse-dot" />
            {labState}
          </span>
        </div>
        <div className="telemetry-pill">
          <span className="tel-label">SESSION ID:</span>
          <span className="tel-val">{sessionId || 'NONE'}</span>
        </div>
        <div className="telemetry-pill">
          <span className="tel-label">NETWORK:</span>
          <span className="tel-val">{labState === 'RUNNING' ? 'bridge-isolate-vlan42 (No Host Egress)' : 'DISCONNECTED'}</span>
        </div>
        <div className="telemetry-pill">
          <span className="tel-label">QUOTAS:</span>
          <span className="tel-val">0.5 vCPU / 256MB RAM clamp</span>
        </div>
      </div>

      {/* Preset Safe Commands Bar */}
      <div className="safe-commands-bar">
        <span className="safe-cmd-label">PRESET COMMANDS:</span>
        {cyberLabXCommands.map((c) => (
          <button
            key={c.cmd}
            type="button"
            className="preset-cmd-chip"
            onClick={() => handleCommand(c.cmd)}
            title={c.desc}
          >
            {c.cmd}
          </button>
        ))}
      </div>

      {/* Terminal Display */}
      <div className="sim-terminal-window" role="region" aria-label="Simulated CyberLabX Browser Terminal">
        <div className="terminal-header">
          <div className="terminal-dots">
            <span className="dot red" />
            <span className="dot yellow" />
            <span className="dot green" />
          </div>
          <span className="terminal-title">student@cyberlabx-sandbox:~</span>
          <span className="terminal-secure-tag">SANDBOXED PT-TERMINAL</span>
        </div>

        <div ref={terminalBodyRef} className="terminal-body" tabIndex={0} aria-live="polite">
          {terminalHistory.map((item, index) => (
            <div key={index} className={`terminal-line ${item.type}`}>
              {item.text}
            </div>
          ))}
        </div>

        <form
          className="terminal-input-row"
          onSubmit={(e) => {
            e.preventDefault()
            handleCommand(inputVal)
          }}
        >
          <span className="terminal-prompt">$</span>
          <input
            type="text"
            className="terminal-text-input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={labState === 'RUNNING' ? "Type command (e.g. nmap -sV 10.0.4.15)..." : "Launch lab session to unlock interactive shell..."}
            disabled={labState !== 'RUNNING'}
            aria-label="Terminal command input"
          />
          <button type="submit" className="terminal-submit-btn" disabled={labState !== 'RUNNING'}>
            Execute &crarr;
          </button>
        </form>
      </div>

      <footer className="sim-footer-note">
        <strong>Verified Implementation Context:</strong> Docker and dockerode container lifecycle management has been verified locally. External Google OAuth, real Kali VM base image, and payment gateways are unverified academic dependencies. No real server shell is exposed in this browser simulation.
      </footer>
    </div>
  )
}

