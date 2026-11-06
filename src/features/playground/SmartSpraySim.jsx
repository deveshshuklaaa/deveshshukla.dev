import { useState, useEffect, useCallback } from 'react'
import { smartSpraySamples } from '../../data/playgroundData'

export default function SmartSpraySim() {
  const [mode, setMode] = useState('ASSISTED') // AUTO, ASSISTED, MANUAL
  const [selectedSampleIndex, setSelectedSampleIndex] = useState(0)
  const currentSample = smartSpraySamples[selectedSampleIndex]

  const [operatorApproved, setOperatorApproved] = useState(false)
  const [pumpActive, setPumpActive] = useState(false)
  const [pulseDuration, setPulseDuration] = useState(0)
  const [safetyWatchdogTripped, setSafetyWatchdogTripped] = useState(false)
  const [telemetryLog, setTelemetryLog] = useState([
    'SmartSpray Tri-Modal Telemetry initialized.',
    'FastAPI Command Bridge listening on serial bus COM3 (115200 baud).',
    'ESP32 firmware watchdog arm: 1500ms maximum pulse duration.'
  ])

  const hasWeed = currentSample.detections.some((d) => d.needsSpray)

  const logMessage = useCallback((msg) => {
    setTelemetryLog((prev) => [msg, ...prev.slice(0, 7)])
  }, [])

  const triggerPump = useCallback((source) => {
    setSafetyWatchdogTripped(false)
    setPulseDuration(0)
    setPumpActive(true)
    logMessage(`[ESP32] PWM Pulse initiated (Duty 75%) via ${source}. Target: Nozzle #2.`)
    setTimeout(() => {
      setPumpActive(false)
      logMessage(`[ESP32] Spray pulse completed cleanly (850ms). Solenoid valve sealed.`)
    }, 850)
  }, [logMessage])

  // Watchdog timer running while pump is active
  useEffect(() => {
    if (!pumpActive) return
    const interval = setInterval(() => {
      setPulseDuration((prev) => {
        if (prev >= 1500) {
          setPumpActive(false)
          setSafetyWatchdogTripped(true)
          logMessage('SAFETY ALERT: Hardware watchdog timeout triggered (1500ms reached). Pump forced OFF.')
          return 0
        }
        return prev + 100
      })
    }, 100)
    return () => clearInterval(interval)
  }, [pumpActive, logMessage])

  const handleModeChange = (m) => {
    setMode(m)
    setOperatorApproved(false)
    logMessage(`[System] Operating mode switched to ${m}.`)
    if (m === 'AUTO' && hasWeed) {
      triggerPump('AUTO (Autonomous YOLO detection trigger)')
    }
  }

  const handleSampleChange = (idx) => {
    setSelectedSampleIndex(idx)
    setOperatorApproved(false)
    const sample = smartSpraySamples[idx]
    const weedPresent = sample.detections.some((d) => d.needsSpray)
    if (mode === 'AUTO' && weedPresent) {
      triggerPump('AUTO (Autonomous YOLO detection trigger)')
    }
  }

  const handleApproveAssisted = () => {
    setOperatorApproved(true)
    triggerPump('ASSISTED (Human Operator Confirmation)')
  }

  const handleManualTrigger = () => {
    triggerPump('MANUAL (Operator Direct Override)')
  }

  return (
    <div className="playground-card smart-spray-sim">
      <div className="sim-meta-header">
        <div>
          <span className="sim-badge">SMARTSPRAY // EDGE VISION &amp; ACTUATION PROTOCOL</span>
          <h4 className="sim-title">Tri-Modal Target Evaluation &amp; Micro-Pump Control</h4>
        </div>
        <div className="mode-toggle-cluster" role="group" aria-label="SmartSpray Operating Mode">
          {['AUTO', 'ASSISTED', 'MANUAL'].map((m) => (
            <button
              key={m}
              type="button"
              className={`mode-btn ${mode === m ? 'active' : ''}`}
              aria-pressed={mode === m}
              onClick={() => handleModeChange(m)}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Frame selector */}
      <div className="sample-strip">
        <span className="strip-label">FIELD SAMPLE CAMERA FEEDS:</span>
        {smartSpraySamples.map((sample, idx) => (
          <button
            key={sample.id}
            type="button"
            className={`sample-btn ${selectedSampleIndex === idx ? 'active' : ''}`}
            onClick={() => handleSampleChange(idx)}
          >
            Sample 0{idx + 1}: {sample.detections.some((d) => d.needsSpray) ? 'Weed Present' : 'Canopy Clean'}
          </button>
        ))}
      </div>

      <div className="spray-workbench-grid">
        {/* Simulated Camera View with Bounding Boxes */}
        <div className="spray-camera-view" role="region" aria-label="Simulated Agricultural Camera Viewfinder">
          <div className="cam-hud-top">
            <span className="cam-telemetry">LIVE INGESTION // 1080p 30FPS // OPTICAL RGB</span>
            <span className={`cam-mode-indicator ${mode.toLowerCase()}`}>MODE: {mode}</span>
          </div>

          <div className="sim-crop-canvas">
            {/* Background field representation */}
            <div className="soil-backdrop" />
            <div className="crop-row-guide" />

            {/* Bounding boxes */}
            {currentSample.detections.map((det) => (
              <div
                key={det.id}
                className={`bbox-card ${det.type}`}
                style={{
                  left: `${det.bbox.x}%`,
                  top: `${det.bbox.y}%`,
                  width: `${det.bbox.w}%`,
                  height: `${det.bbox.h}%`
                }}
              >
                <div className="bbox-tag">
                  <span className="bbox-class">{det.label.split(' ')[0]}</span>
                  <span className="bbox-conf">{(det.confidence * 100).toFixed(1)}%</span>
                </div>
                {det.needsSpray && (
                  <div className="bbox-actuation-badge">TARGET NOZZLE #2</div>
                )}
              </div>
            ))}
          </div>

          <div className="cam-hud-bottom">
            <span>{currentSample.imageDescription}</span>
            <span className="detect-count">{currentSample.detections.length} objects localized</span>
          </div>
        </div>

        {/* Control and Actuator Telemetry */}
        <div className="spray-telemetry-panel">
          <div className="panel-box">
            <span className="meta-label">TRIMODAL ACTUATION DECISION</span>
            <div className="decision-status-row">
              <span className="desc-text">
                {mode === 'AUTO' && 'Autonomous Mode: Bounding box instantly triggers micro-pump pulse.'}
                {mode === 'ASSISTED' && 'Assisted Mode: Requires human operator approval before pulse command.'}
                {mode === 'MANUAL' && 'Manual Mode: Full physical operator override; vision guidance is advisory.'}
              </span>
            </div>

            {mode === 'ASSISTED' && hasWeed && (
              <div className="operator-action-box">
                <button
                  type="button"
                  className={`operator-confirm-btn ${operatorApproved ? 'approved' : ''}`}
                  onClick={handleApproveAssisted}
                  disabled={pumpActive}
                >
                  {pumpActive ? 'Actuating Pump...' : 'APPROVE & TRIGGER SPRAY [ENTER] \u2192'}
                </button>
                <p className="helper-text">Operator inspection required: Target weed verified in camera bounding box.</p>
              </div>
            )}

            {mode === 'MANUAL' && (
              <div className="operator-action-box">
                <button
                  type="button"
                  className="operator-confirm-btn manual"
                  onClick={handleManualTrigger}
                  disabled={pumpActive}
                >
                  {pumpActive ? 'Pumping...' : 'MANUAL OVERRIDE PULSE (1000ms)'}
                </button>
              </div>
            )}
          </div>

          {/* Actuator State Box */}
          <div className="panel-box">
            <span className="meta-label">ESP32 ACTUATOR TELEMETRY</span>
            <div className="telemetry-stat-grid">
              <div className="stat-pill">
                <span className="stat-title">PUMP STATE:</span>
                <span className={`stat-val ${pumpActive ? 'active-pulse' : 'idle'}`}>
                  {pumpActive ? 'ACTIVE (PULSING)' : 'SEALED (OFF)'}
                </span>
              </div>
              <div className="stat-pill">
                <span className="stat-title">PWM DUTY:</span>
                <span className="stat-val">{pumpActive ? '75% (12V)' : '0%'}</span>
              </div>
              <div className="stat-pill">
                <span className="stat-title">WATCHDOG TIMER:</span>
                <span className="stat-val">{pulseDuration}ms / 1500ms max</span>
              </div>
              <div className="stat-pill">
                <span className="stat-title">LINE PRESSURE:</span>
                <span className="stat-val">{pumpActive ? '2.4 Bar' : '0.0 Bar'}</span>
              </div>
            </div>
            {safetyWatchdogTripped && (
              <div className="watchdog-alert">
                &#9888; WATCHDOG CIRCUIT TRIPPED: Duty cycle exceeded 1500ms limit. Valve forced shut.
              </div>
            )}
          </div>

          {/* Serial Terminal Log */}
          <div className="panel-box serial-log-box">
            <span className="meta-label">FASTAPI &harr; ESP32 PACKET STREAM</span>
            <div className="serial-stream">
              {telemetryLog.map((log, idx) => (
                <div key={idx} className="serial-line">
                  <span className="timestamp">&gt;</span> {log}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <footer className="sim-footer-note">
        <strong>Hardware Simulation Disclaimer:</strong> This demonstration executes simulated vision inference and state machine logic. No physical ESP32 microcontroller or solenoid micro-pump is connected to this public website.
      </footer>
    </div>
  )
}
