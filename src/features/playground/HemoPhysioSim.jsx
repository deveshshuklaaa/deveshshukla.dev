import { useState } from 'react'
import { hemophysioExercises, hemophysioFeatureCategories } from '../../data/playgroundData'

export default function HemoPhysioSim() {
  const [selectedExerciseId, setSelectedExerciseId] = useState(hemophysioExercises[0].id)
  const [activeTab, setActiveTab] = useState('pipeline') // pipeline, features, loso
  const currentExercise = hemophysioExercises.find((e) => e.id === selectedExerciseId) || hemophysioExercises[0]

  return (
    <div className="playground-card hemophysio-sim">
      <div className="sim-meta-header">
        <div>
          <span className="sim-badge">HEMOPHYSIO // BIOMECHANICAL ML &amp; KINEMATICS</span>
          <h4 className="sim-title">Haemophilia Physiotherapy Analysis Pipeline</h4>
        </div>
        <div className="pipeline-tab-group" role="tablist" aria-label="HemoPhysio analysis views">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'pipeline' ? 'active' : ''}`}
            onClick={() => setActiveTab('pipeline')}
          >
            Temporal Pipeline
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`}
            onClick={() => setActiveTab('features')}
          >
            34 Kinematic Features
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'loso' ? 'active' : ''}`}
            onClick={() => setActiveTab('loso')}
          >
            LOSO Validation
          </button>
        </div>
      </div>

      {/* Exercise Selector (11 Supported Exercises) */}
      <div className="exercise-selector-row">
        <span className="selector-label">SUPPORTED REHABILITATION EXERCISES (11 TOTAL):</span>
        <div className="exercise-pills-scroll" role="tablist">
          {hemophysioExercises.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className={`ex-pill ${ex.id === selectedExerciseId ? 'active' : ''}`}
              onClick={() => setSelectedExerciseId(ex.id)}
            >
              <span className="ex-num">{ex.id.replace('ex-', '')}</span>
              <span className="ex-name">{ex.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Exercise Detail Banner */}
      <div className="exercise-dossier-bar">
        <div className="dossier-col">
          <span className="dossier-meta">ACTIVE EXERCISE</span>
          <strong>{currentExercise.name}</strong>
        </div>
        <div className="dossier-col">
          <span className="dossier-meta">CLINICAL FOCUS</span>
          <span>{currentExercise.focus}</span>
        </div>
        <div className="dossier-col">
          <span className="dossier-meta">MONITORED JOINTS</span>
          <span>{currentExercise.joints}</span>
        </div>
        <div className="dossier-col">
          <span className="dossier-meta">PRIMARY KINEMATIC SIGNAL</span>
          <code>{currentExercise.primaryFeature}</code>
        </div>
      </div>

      {/* Viewport Content by Tab */}
      {activeTab === 'pipeline' && (
        <div className="hp-tab-content pipeline-view">
          <div className="pipeline-step-cards">
            <div className="hp-step-card">
              <span className="step-tag">STAGE 01</span>
              <h5>RGB Video Frame Capture</h5>
              <p>Monocular 30 FPS video of patient performing repetition. No specialized depth sensors required.</p>
              <div className="metric-tag">30 FPS Ingestion</div>
            </div>

            <div className="hp-step-card">
              <span className="step-tag">STAGE 02</span>
              <h5>33 Skeletal Landmarks</h5>
              <p>MediaPipe BlazePose extracts 3D joint coordinate vectors with anatomical visibility confidences.</p>
              <div className="metric-tag">33 3D Keypoints</div>
            </div>

            <div className="hp-step-card highlight">
              <span className="step-tag">STAGE 03</span>
              <h5>34 Kinematic Features</h5>
              <p>Computes joint flexion angles, angular velocities $(d\theta/dt)$, accelerations, and trunk symmetry.</p>
              <div className="metric-tag">34 Engineered Features</div>
            </div>

            <div className="hp-step-card">
              <span className="step-tag">STAGE 04</span>
              <h5>Temporal Sequence LSTM</h5>
              <p>Multi-layer recurrent LSTM tracks velocity smooth transitions and fatigue curves across repetition time.</p>
              <div className="metric-tag">Sliding Window LSTM</div>
            </div>

            <div className="hp-step-card">
              <span className="step-tag">STAGE 05</span>
              <h5>Exercise Evaluation</h5>
              <p>Provides objective range of motion scores, cadence tracking, and compensatory movement alerts.</p>
              <div className="metric-tag">Cohort Validated</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'features' && (
        <div className="hp-tab-content features-view">
          <div className="feature-categories-grid">
            {hemophysioFeatureCategories.map((cat) => (
              <div key={cat.name} className="feature-cat-card">
                <h5>{cat.name}</h5>
                <p>{cat.description}</p>
              </div>
            ))}
          </div>
          <div className="features-rationale-box">
            <strong>Why 34 Biomechanical Features Matter:</strong>
            <p>
              Unlike raw coordinate models that easily overfit to individual body shapes and camera angles, computing relative kinematic angles and higher-order derivatives isolates the genuine mechanics of joint flexion and compensatory cheating (e.g. leaning the torso to assist elbow elevation).
            </p>
          </div>
        </div>
      )}

      {activeTab === 'loso' && (
        <div className="hp-tab-content loso-view">
          <div className="loso-comparison-grid">
            <div className="loso-box flawed">
              <span className="box-badge danger">COMMON FLAW: RANDOM K-FOLD</span>
              <h5>Massive Inter-Subject Data Leakage</h5>
              <p>
                When random k-fold partitions video frames or repetitions, frames from Patient A appear in both training and test sets.
              </p>
              <p className="consequence">
                <strong>Result:</strong> The network memorizes Patient A’s clothing, body geometry, and room background, yielding artificially high accuracy (&gt;95%) that collapses on new patients.
              </p>
            </div>

            <div className="loso-box correct">
              <span className="box-badge success">OUR PROTOCOL: LEAVE-ONE-SUBJECT-OUT</span>
              <h5>Strict Zero-Leakage Cross-Validation</h5>
              <p>
                The model is trained on $N - 1$ participants and evaluated strictly on the single withheld participant, repeated across all cohorts.
              </p>
              <div className="benchmark-stat-card">
                <div className="stat-unit">
                  <span className="stat-number">~78.97%</span>
                  <span className="stat-desc">Overall Accuracy (Full 34-feature model)</span>
                </div>
                <div className="stat-unit">
                  <span className="stat-number">77.42%</span>
                  <span className="stat-desc">Balanced Accuracy (195 verified repetitions)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="sim-footer-note">
        <strong>Research Qualification &amp; Medical Disclaimer:</strong> HemoPhysio is a research prototype for computer-vision-based assisted physical therapy evaluation. It is NOT a medical diagnostic system and does not claim clinical validation.
      </footer>
    </div>
  )
}

