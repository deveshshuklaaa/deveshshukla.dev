import { useRef, useState } from 'react';
import Tile from '../components/Tile.jsx';
import { useTicker } from '../lib/useTicker.js';
import { projectHref } from '../lib/router.js';
import styles from './demos.module.css';

const WEEDS = [
  [86, 48],
  [196, 52],
  [244, 76],
];
const MODES = ['AUTO', 'ASSISTED', 'MANUAL'];

const MODE_ANNOUNCE = {
  AUTO: 'Auto mode: weeds are sprayed automatically.',
  ASSISTED: 'Assisted mode: each spray waits for operator approval.',
  MANUAL: 'Manual mode: vision paused, operator has direct control.',
};

function statusText(mode, locked) {
  if (mode === 'MANUAL') return 'Vision paused · operator has direct control';
  if (!locked) return 'Scanning the row…';
  return mode === 'AUTO' ? 'Weed locked → pump pulse sent to ESP32' : 'Weed found → waiting for operator approval';
}

export default function SmartSprayTile({ project }) {
  const ref = useRef(null);
  const t = useTicker(ref);
  const [mode, setMode] = useState('AUTO');

  const step = t / 1.6;
  const target = WEEDS[Math.floor(step) % 3];
  const locked = step % 1 > 0.5;

  return (
    <Tile ref={ref} variant="light">
      <span className={styles.eyebrow}>{`${project.number} · ${project.label}`}</span>
      <h2 className={styles.title}>{project.title}</h2>
      <p className={styles.oneLiner}>{project.oneLiner}</p>
      <svg
        className={styles.scene}
        viewBox="0 0 280 110"
        role="img"
        aria-label="Illustration of a camera view: a detection box moving between weeds"
      >
        <g fill="#93A89B">
          <ellipse cx="32" cy="66" rx="6" ry="13" />
          <ellipse cx="42" cy="70" rx="6" ry="12" transform="rotate(35 42 70)" />
          <ellipse cx="142" cy="70" rx="6" ry="13" />
          <ellipse cx="152" cy="74" rx="6" ry="12" transform="rotate(35 152 74)" />
        </g>
        <g fill="#C77F22">
          <ellipse cx="86" cy="44" rx="10" ry="5" />
          <ellipse cx="88" cy="50" rx="5" ry="9" />
          <ellipse cx="196" cy="48" rx="10" ry="5" />
          <ellipse cx="198" cy="54" rx="5" ry="9" />
          <ellipse cx="244" cy="72" rx="10" ry="5" />
          <ellipse cx="246" cy="78" rx="5" ry="9" />
        </g>
        {mode !== 'MANUAL' && (
          <rect
            x={target[0] - 20}
            y={target[1] - 20}
            width="40"
            height="40"
            rx="4"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            opacity={locked ? 1 : 0.45}
          />
        )}
      </svg>
      <div className={styles.modes} role="group" aria-label="Operating mode">
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            className={`${styles.mode} ${m === mode ? styles.modeOn : ''}`}
            aria-pressed={m === mode}
            onClick={() => setMode(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <span className={styles.status}>{statusText(mode, locked)}</span>
      <span className="visually-hidden" role="status">{MODE_ANNOUNCE[mode]}</span>
      <span className={styles.meta}>{project.stack.join(' · ')}</span>
      <span className={styles.meta}>{'My part: ' + project.role}</span>
      <a className={styles.link} href={projectHref(project.slug)}>Case study →</a>
    </Tile>
  );
}
