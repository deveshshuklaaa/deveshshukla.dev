import { useCallback, useEffect, useRef, useState } from 'react';
import Tile from '../components/Tile.jsx';
import DemoLink from '../components/DemoLink.jsx';
import { projectHref } from '../lib/router.js';
import styles from './demos.module.css';
import local from './SmartSprayTile.module.css';

// Firmware hard limit on one pump pulse. The lead verifies this against the firmware.
const PULSE_CAP_MS = 3000;
const HOP_MS = 700;

// Detection targets: infected leaves found by the YOLO model.
const WEEDS = [
  [86, 48],
  [196, 52],
  [244, 76],
];
const MODES = ['AUTO', 'ASSISTED', 'MANUAL'];

const MODE_ANNOUNCE = {
  AUTO: 'Auto mode: infected leaves are sprayed automatically.',
  ASSISTED: 'Assisted mode: each spray waits for operator approval.',
  MANUAL: 'Manual mode: vision paused, operator has direct control.',
};

const FRESH_RUN = { phase: 'idle', idx: -1, marks: [null, null, null] };
const FRESH_HOLD = { holding: false, ms: 0, cut: false, used: false };

function runStatus(mode, run) {
  const sprayed = run.marks.filter((m) => m === 'sprayed').length;
  const skipped = run.marks.filter((m) => m === 'skipped').length;
  switch (run.phase) {
    case 'moving':
      return 'Scanning the row…';
    case 'locked':
      return `Leaf ${run.idx + 1}/${WEEDS.length} · pulse, max ${PULSE_CAP_MS} ms`;
    case 'awaiting':
      return 'Infected leaf · approve spray?';
    case 'done':
      return mode === 'AUTO'
        ? `Row done · ${sprayed} leaves sprayed`
        : `Row done · ${sprayed} sprayed, ${skipped} skipped`;
    default:
      return mode === 'AUTO'
        ? 'Ready · sprays infected leaves'
        : 'Ready · you approve each spray';
  }
}

function manualStatus(hold) {
  if (hold.cut) return `Firmware cut-off at ${PULSE_CAP_MS} ms`;
  if (hold.holding) return `Pulse running · cut-off at ${PULSE_CAP_MS} ms`;
  if (hold.used) return `Pulse ${hold.ms} ms · released`;
  return 'Vision off · direct control';
}

export default function SmartSprayTile({ project }) {
  const [mode, setModeState] = useState('AUTO');
  const [run, setRun] = useState(FRESH_RUN);
  const [hold, setHold] = useState(FRESH_HOLD);
  const timers = useRef([]);
  const pulse = useRef({ id: 0, start: 0 });

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    clearInterval(pulse.current.id);
    pulse.current.id = 0;
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const later = (fn, ms) => {
    timers.current.push(setTimeout(fn, ms));
  };

  const switchMode = (m) => {
    if (m === mode) return;
    clearTimers();
    setRun(FRESH_RUN);
    setHold(FRESH_HOLD);
    setModeState(m);
  };

  const mark = (marks, i, v) => marks.map((x, k) => (k === i ? v : x));

  const advance = (i) => {
    if (i + 1 < WEEDS.length) hop(i + 1);
    else setRun((r) => ({ ...r, phase: 'done' }));
  };

  const arrive = (i) => {
    if (mode === 'AUTO') {
      setRun((r) => ({ ...r, phase: 'locked', idx: i, marks: mark(r.marks, i, 'sprayed') }));
      later(() => advance(i), HOP_MS);
    } else {
      setRun((r) => ({ ...r, phase: 'awaiting', idx: i }));
    }
  };

  const hop = (i) => {
    setRun((r) => ({ ...r, phase: 'moving', idx: i }));
    later(() => arrive(i), HOP_MS);
  };

  const scan = () => {
    clearTimers();
    setRun({ ...FRESH_RUN, marks: [null, null, null] });
    hop(0);
  };

  const decide = (choice) => {
    const i = run.idx;
    setRun((r) => ({ ...r, marks: mark(r.marks, i, choice) }));
    advance(i);
  };

  const startHold = () => {
    if (pulse.current.id) return;
    pulse.current.start = performance.now();
    setHold({ holding: true, ms: 0, cut: false, used: true });
    pulse.current.id = setInterval(() => {
      const elapsed = performance.now() - pulse.current.start;
      if (elapsed >= PULSE_CAP_MS) {
        clearInterval(pulse.current.id);
        setHold((h) => ({ ...h, ms: PULSE_CAP_MS, cut: true }));
      } else {
        setHold((h) => ({ ...h, ms: Math.round(elapsed) }));
      }
    }, 50);
  };

  const endHold = () => {
    if (!hold.holding) return;
    clearInterval(pulse.current.id);
    pulse.current.id = 0;
    setHold((h) => ({ ...h, holding: false }));
  };

  const onHoldKeyDown = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat) startHold();
    }
  };
  const onHoldKeyUp = (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      endHold();
    }
  };

  const manual = mode === 'MANUAL';
  const status = manual ? manualStatus(hold) : runStatus(mode, run);
  const idle = manual ? !hold.used : run.phase === 'idle';
  const announce = idle ? MODE_ANNOUNCE[mode] : status;
  const target = WEEDS[Math.max(run.idx, 0)];
  const boxVisible = !manual && run.idx >= 0;
  const locked = run.phase === 'locked' || run.phase === 'awaiting';
  const busy = run.phase === 'moving' || run.phase === 'locked' || run.phase === 'awaiting';

  return (
    <Tile variant="light">
      <span className={styles.eyebrow}>{`${project.number} · ${project.label}`}</span>
      <h2 className={styles.title}>{project.title}</h2>
      <p className={styles.oneLiner}>{project.oneLiner}</p>
      <svg className={styles.scene} viewBox="0 0 280 110" aria-hidden="true" focusable="false">
        <g fill="#93A89B">
          <ellipse cx="32" cy="66" rx="6" ry="13" />
          <ellipse cx="42" cy="70" rx="6" ry="12" transform="rotate(35 42 70)" />
          <ellipse cx="142" cy="70" rx="6" ry="13" />
          <ellipse cx="152" cy="74" rx="6" ry="12" transform="rotate(35 152 74)" />
        </g>
        <g fill="#C77F22">
          {WEEDS.map(([x, y], i) => (
            <g key={i} transform={`rotate(-30 ${x} ${y})`}>
              <ellipse cx={x} cy={y} rx="14" ry="8" />
              <circle cx={x - 4} cy={y - 1} r="2" fill="#6B3F0A" />
              <circle cx={x + 3} cy={y + 2} r="1.6" fill="#6B3F0A" />
              <circle cx={x + 6} cy={y - 2} r="1.2" fill="#6B3F0A" />
            </g>
          ))}
        </g>
        {!manual &&
          run.marks.map(
            (m, i) =>
              m === 'sprayed' && (
                <ellipse key={i} className={local.spray} cx={WEEDS[i][0]} cy={WEEDS[i][1] + 22} rx="12" ry="3" />
              ),
          )}
        {!manual && (
          <g
            className={local.box}
            style={{
              transform: `translate(${target[0]}px, ${target[1]}px)`,
              opacity: boxVisible ? (locked ? 1 : 0.5) : 0,
            }}
          >
            <rect x="-20" y="-20" width="40" height="40" rx="4" fill="none" stroke="var(--accent)" strokeWidth="2.5" />
          </g>
        )}
      </svg>
      <div className={styles.modes} role="group" aria-label="Operating mode">
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            className={`${styles.mode} ${m === mode ? styles.modeOn : ''}`}
            aria-pressed={m === mode}
            onClick={() => switchMode(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <span className={`${styles.status} ${local.statusLine}`} title={status}>
        {status}
      </span>
      <div className={local.controls}>
        {manual && (
          <>
            <button
              type="button"
              className={local.act}
              onPointerDown={(e) => {
                try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* no active pointer: keep going without capture */ }
                startHold();
              }}
              onPointerUp={endHold}
              onPointerCancel={endHold}
              onKeyDown={onHoldKeyDown}
              onKeyUp={onHoldKeyUp}
              onBlur={endHold}
              onContextMenu={(e) => e.preventDefault()}
            >
              Hold to spray
            </button>
            <span className={`${local.timer} ${hold.cut ? local.timerCut : ''}`} aria-hidden="true">
              {hold.used ? `${hold.ms} ms` : `max ${PULSE_CAP_MS} ms`}
            </span>
          </>
        )}
        {!manual && run.phase === 'awaiting' && (
          <>
            <button type="button" className={local.act} onClick={() => decide('sprayed')}>
              Spray
            </button>
            <button type="button" className={`${local.act} ${local.actAlt}`} onClick={() => decide('skipped')}>
              Skip
            </button>
          </>
        )}
        {!manual && run.phase !== 'awaiting' && (
          <button type="button" className={local.act} onClick={scan} disabled={busy}>
            {run.phase === 'done' ? 'Scan again' : 'Scan the row'}
          </button>
        )}
      </div>
      <span className="visually-hidden" role="status">{announce}</span>
      <span className={styles.meta}>{project.stack.join(' · ')}</span>
      <span className={styles.meta}>{'My part: ' + project.role}</span>
      <DemoLink project={project} />
      <a className={styles.link} href={projectHref(project.slug)}>Case study →</a>
    </Tile>
  );
}
