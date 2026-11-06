import { useState, useRef, useEffect } from 'react'
import { queryLocalAssistant } from '../../services/assistantService'

let msgSeq = 0
const generateMsgId = (prefix) => `${prefix}-${++msgSeq}`

export default function PortfolioAssistant({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'assistant',
      text: 'Welcome to Engineering Mission Control. I am Devesh’s portfolio assistant, grounded strictly in verified architectural documentation and codebase records. How can I assist your review?',
      qualifications: 'Zero external cloud keys. Grounded in local verified engineering repository knowledge.',
      action: null
    }
  ])
  const [queryInput, setQueryInput] = useState('')
  const messagesEndRef = useRef(null)

  const quickPrompts = [
    'What is CyberLabX?',
    'Explain the architecture of StockBill.',
    'What ML approach did HemoPhysio use?',
    'Difference between AUTO and ASSISTED in SmartSpray?',
    'What projects involve Docker?',
    'Where can I download the résumé?'
  ]

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen])

  const handleSend = (text) => {
    const cleanText = text.trim()
    if (!cleanText) return

    const userMsg = {
      id: generateMsgId('user'),
      sender: 'user',
      text: cleanText
    }

    setMessages((prev) => [...prev, userMsg])
    setQueryInput('')

    // Query local grounded assistant engine
    setTimeout(() => {
      const result = queryLocalAssistant(cleanText)
      const assistantMsg = {
        id: generateMsgId('asst'),
        sender: 'assistant',
        text: result.answer,
        qualifications: result.qualifications,
        action: result.action
      }
      setMessages((prev) => [...prev, assistantMsg])
    }, 250)
  }

  const handleActionClick = (action) => {
    if (!action) return
    if (action.targetUrl) {
      window.open(action.targetUrl, '_blank')
    } else if (action.targetId && onNavigate) {
      onNavigate(action.targetId, action.project || action.decisionId)
      setIsOpen(false)
    }
  }

  return (
    <div className="portfolio-assistant-hud">
      {/* HUD Floating Toggle Button */}
      <button
        type="button"
        className={`assistant-hud-btn ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Toggle Ask Devesh Portfolio Assistant"
      >
        <span className="pulse-dot-green" aria-hidden="true" />
        <span className="assistant-hud-label">
          {isOpen ? 'Close Assistant &times;' : 'ASK DEVESH'}
        </span>
        <span className="assistant-hotkey-badge">[?]</span>
      </button>

      {/* Assistant Modal Window */}
      {isOpen && (
        <div
          className="assistant-window"
          role="dialog"
          aria-label="Ask Devesh Grounded Assistant"
        >
          <header className="assistant-header">
            <div className="asst-header-title">
              <span className="asst-status-dot" />
              <div>
                <h4>Ask Devesh &bull; Portfolio Intelligence</h4>
                <span className="asst-security-tag">
                  LOCAL GROUNDED KNOWLEDGE &bull; ZERO API KEYS EXPOSED
                </span>
              </div>
            </div>
            <button
              type="button"
              className="asst-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              &times;
            </button>
          </header>

          {/* Quick Prompts Bar */}
          <div className="asst-prompts-strip">
            <span className="prompts-label">SUGGESTED QUERIES:</span>
            <div className="prompts-scroll">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="prompt-chip"
                  onClick={() => handleSend(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Stream */}
          <div className="asst-messages-viewport">
            {messages.map((m) => (
              <div key={m.id} className={`asst-msg-row ${m.sender}`}>
                <div className="msg-bubble">
                  <p className="msg-text">{m.text}</p>
                  {m.qualifications && (
                    <div className="msg-qualification">
                      <span className="info-icon">&#9432;</span> {m.qualifications}
                    </div>
                  )}
                  {m.action && (
                    <button
                      type="button"
                      className="msg-action-btn"
                      onClick={() => handleActionClick(m.action)}
                    >
                      {m.action.label} &rarr;
                    </button>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            className="asst-input-form"
            onSubmit={(e) => {
              e.preventDefault()
              handleSend(queryInput)
            }}
          >
            <input
              type="text"
              className="asst-input-field"
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="Ask about architecture, ML approach, Docker, or experience..."
              aria-label="Question to assistant"
            />
            <button type="submit" className="asst-send-btn" disabled={!queryInput.trim()}>
              Send &rarr;
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
