import { useEffect, useReducer } from 'react';
import Tile from '../components/Tile.jsx';
import DemoLink from '../components/DemoLink.jsx';
import { projectHref } from '../lib/router.js';
import demo from './demos.module.css';
import styles from './CyberLabXTile.module.css';

const STATES = ['IDLE', 'REQUESTED', 'PROVISIONING', 'RUNNING', 'TERMINATING', 'STOPPED'];
const [IDLE, REQUESTED, PROVISIONING, RUNNING, TERMINATING, STOPPED] = [0, 1, 2, 3, 4, 5];
const STEP_MS = 600;
const IDLE_SECONDS = 30;
const WARN_AT = 10;

const ANNOUNCE = {
  [IDLE]: '',
  [REQUESTED]: 'Lab requested.',
  [PROVISIONING]: 'Provisioning the lab container.',
  [RUNNING]: 'Lab running.',
  [TERMINATING]: 'Stopping the lab.',
  [STOPPED]: 'Lab stopped.',
};

function fmt(s) {
  return `0:${String(s).padStart(2, '0')}`;
}

function reducer(s, a) {
  switch (a.type) {
    case 'start':
      return { phase: REQUESTED, left: IDLE_SECONDS, auto: false };
    case 'stop':
      return s.phase === RUNNING ? { ...s, phase: TERMINATING } : s;
    case 'advance':
      return { ...s, phase: s.phase + 1 };
    case 'tick': {
      if (s.phase !== RUNNING) return s;
      const left = Math.max(0, s.left - 1);
      return left === 0 ? { phase: TERMINATING, left, auto: true } : { ...s, left };
    }
    default:
      return s;
  }
}

function announce({ phase, left, auto }) {
  if (auto && (phase === TERMINATING || phase === STOPPED)) return 'Session time limit reached. Lab removed automatically.';
  if (phase === RUNNING && left <= WARN_AT) return `Session ends in ${WARN_AT} seconds or less.`;
  return ANNOUNCE[phase];
}

export default function CyberLabXTile({ project }) {
  const [state, dispatch] = useReducer(reducer, { phase: IDLE, left: IDLE_SECONDS, auto: false });
  const { phase, left } = state;

  // Timed steps between transient states.
  useEffect(() => {
    if (phase !== REQUESTED && phase !== PROVISIONING && phase !== TERMINATING) return undefined;
    const id = setTimeout(() => dispatch({ type: 'advance' }), STEP_MS);
    return () => clearTimeout(id);
  }, [phase]);

  // Session countdown while running; paused when the tab is hidden.
  useEffect(() => {
    if (phase !== RUNNING) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) dispatch({ type: 'tick' });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  const start = () => dispatch({ type: 'start' });
  const stop = () => dispatch({ type: 'stop' });
  const note = announce(state);

  const running = phase === RUNNING;
  const busy = phase === REQUESTED || phase === PROVISIONING || phase === TERMINATING;
  let action = start;
  let label = 'Start a lab';
  if (running) { action = stop; label = 'Stop lab'; }
  else if (busy) label = 'Working…';
  else if (phase === STOPPED) label = 'Start another lab';

  return (
    <Tile variant="light">
      <span className={demo.eyebrow}>{`${project.number} · ${project.label}`}</span>
      <h2 className={demo.title}>{project.title}</h2>
      <p className={demo.oneLiner}>{project.oneLiner}</p>

      <div className={styles.stage}>
        <ol className={styles.chips} aria-label="Lab lifecycle">
          {STATES.map((name, i) => (
            <li
              key={name}
              className={`${styles.chip} ${i === phase ? styles.chipOn : ''}`}
              aria-current={i === phase ? 'step' : undefined}
            >
              {name}
            </li>
          ))}
        </ol>

        <div className={`${styles.panel} ${running ? '' : styles.panelOff}`} aria-hidden={!running}>
          <span className={styles.line}>Container lab-7f3a · own network</span>
          <span className={styles.line}>0.5 vCPU · 512 MB RAM · 128 processes</span>
          <span className={styles.timer}>
            <span>Time left (45 min, sped up)</span>
            <span className={styles.time}>{fmt(left)}</span>
          </span>
          <span className={styles.note}>Time limit: removed automatically</span>
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.btn} onClick={action} disabled={busy}>
            {label}
          </button>
        </div>
      </div>

      <span className="visually-hidden" role="status">{note}</span>

      <span className={demo.meta}>{project.stack.join(' · ')}</span>
      <span className={demo.meta}>{'My part: ' + project.role}</span>
      <DemoLink project={project} />
      <a className={demo.link} href={projectHref(project.slug)}>Case study →</a>
    </Tile>
  );
}
