import CyberLabXSim from './CyberLabXSim'
import SmartSpraySim from './SmartSpraySim'
import HemoPhysioSim from './HemoPhysioSim'
import StockBillSim from './StockBillSim'

const MAPPING = {
  'haemophilia-exercise-analysis': 'hemophysio',
  'stockbill': 'stockbill',
  'smart-spray': 'smartspray',
  'cyberlabx': 'cyberlabx'
}

export default function Laboratory({ activeSimulatorId, onSimulatorChange }) {
  const activeTab = MAPPING[activeSimulatorId] || activeSimulatorId || 'cyberlabx'

  const handleTabClick = (tabId) => {
    if (onSimulatorChange) onSimulatorChange(tabId)
  }

  const tabs = [
    { id: 'cyberlabx', title: 'CyberLabX', category: 'Container Lifecycle', badge: 'SYS-04' },
    { id: 'smartspray', title: 'SmartSpray', category: 'Edge AI & Actuation', badge: 'SYS-03' },
    { id: 'hemophysio', title: 'HemoPhysio', category: 'Biomechanical ML', badge: 'SYS-01' },
    { id: 'stockbill', title: 'StockBill', category: 'ACID Transactions', badge: 'SYS-02' }
  ]

  return (
    <section className="laboratory-section section" id="laboratory" aria-labelledby="lab-title">
      <div className="shell section-inner">
        <div className="lab-header-block">
          <div>
            <p className="eyebrow">FEATURE 02 // INTERACTIVE LABORATORY</p>
            <h2 id="lab-title" className="section-heading">Systems Proving Ground</h2>
            <p className="section-description">
              Safely experiment with client simulations of the four core systems: ephemeral container lifecycles, tri-modal pump control, biomechanical ML pipelines, and atomic transaction billing.
            </p>
          </div>

          <div className="lab-tabs-nav" role="tablist" aria-label="Laboratory simulator selection">
            {tabs.map((t) => {
              const isSelected = activeTab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`lab-tab-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => handleTabClick(t.id)}
                >
                  <span className="tab-badge">{t.badge}</span>
                  <div className="tab-titles">
                    <span className="tab-name">{t.title}</span>
                    <span className="tab-cat">{t.category}</span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Simulator Window */}
        <div className="lab-viewport-container" role="tabpanel">
          {activeTab === 'cyberlabx' && <CyberLabXSim />}
          {activeTab === 'smartspray' && <SmartSpraySim />}
          {activeTab === 'hemophysio' && <HemoPhysioSim />}
          {activeTab === 'stockbill' && <StockBillSim />}
        </div>
      </div>
    </section>
  )
}
