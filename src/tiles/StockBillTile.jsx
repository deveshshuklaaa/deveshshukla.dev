import { useEffect, useRef, useState } from 'react';
import Tile from '../components/Tile.jsx';
import DemoLink from '../components/DemoLink.jsx';
import { projectHref } from '../lib/router.js';
import demo from './demos.module.css';
import styles from './StockBillTile.module.css';

const STEP_MS = 550;

const SCENARIOS = {
  lock: {
    lines: [
      'T1 BEGIN · SELECT … FOR UPDATE (lock acquired)',
      'T2 BEGIN · SELECT … FOR UPDATE (waiting for T1)',
      'T1 stock 3 → 1 · COMMIT ✓',
      'T2 lock acquired · stock 1 < 2 · ROLLBACK',
      'Result: 2 sold, stock 1, nothing oversold ✓',
    ],
    stockAt: [3, 3, 1, 1, 1],
    ok: true,
  },
  nolock: {
    lines: [
      'T1 reads stock 3',
      'T2 reads stock 3',
      'T1 writes 3 − 2 = 1 · COMMIT',
      'T2 writes 3 − 2 = 1 · COMMIT',
      'Result: 4 sold, but stock shows 1, so 2 units were oversold ✗',
    ],
    stockAt: [3, 3, 1, 1, 1],
    ok: false,
  },
};

export default function StockBillTile({ project }) {
  const [mode, setMode] = useState('lock');
  const [shown, setShown] = useState(0); // number of log lines visible
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('');
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const scenario = SCENARIOS[mode];
  const finished = !running && shown === scenario.lines.length;
  const stock = shown === 0 ? 3 : scenario.stockAt[shown - 1];

  const run = () => {
    clearTimers();
    setStatus('');
    const total = scenario.lines.length;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShown(total);
      setRunning(false);
      setStatus(scenario.lines[total - 1]);
      return;
    }
    setShown(0);
    setRunning(true);
    for (let i = 1; i <= total; i += 1) {
      timers.current.push(
        setTimeout(() => {
          setShown(i);
          if (i === total) {
            setRunning(false);
            setStatus(scenario.lines[total - 1]);
          }
        }, i * STEP_MS),
      );
    }
  };

  const pick = (next) => {
    if (running || next === mode) return;
    setMode(next);
    setShown(0);
    setStatus('');
  };

  return (
    <Tile variant="light">
      <span className={demo.eyebrow}>{`${project.number} · ${project.label}`}</span>
      <h2 className={demo.title}>{project.title}</h2>
      <p className={demo.oneLiner}>{project.oneLiner}</p>
      <div className={styles.panel}>
        <p className={styles.caption}>Two checkouts, one item left</p>
        <div className={styles.product} aria-hidden="true">
          <span>Tea 500g · T1, T2 sell 2 each</span>
          <strong className={styles.stock}>stock {stock}</strong>
        </div>
        <div className={styles.controls}>
          <div role="group" aria-label="Locking" className={styles.toggle}>
            <button
              type="button"
              className={`${styles.seg} ${mode === 'lock' ? styles.segOn : ''}`}
              aria-pressed={mode === 'lock'}
              disabled={running}
              onClick={() => pick('lock')}
            >
              With row lock
            </button>
            <button
              type="button"
              className={`${styles.seg} ${mode === 'nolock' ? styles.segOn : ''}`}
              aria-pressed={mode === 'nolock'}
              disabled={running}
              onClick={() => pick('nolock')}
            >
              Without lock
            </button>
          </div>
          <button type="button" className={styles.run} disabled={running} onClick={run}>
            {finished ? 'Run again' : 'Run both checkouts'}
          </button>
        </div>
        <ol className={styles.log} aria-hidden="true">
          {scenario.lines.map((line, i) => {
            const isResult = i === scenario.lines.length - 1;
            const cls = [
              styles.line,
              isResult ? styles.result : '',
              isResult ? (scenario.ok ? styles.good : styles.bad) : '',
              i < shown ? '' : styles.hidden,
            ].join(' ');
            return (
              <li key={line} className={cls}>
                {line}
              </li>
            );
          })}
        </ol>
        <span role="status" className="visually-hidden">
          {status}
        </span>
      </div>
      <span className={demo.meta}>{project.stack.join(' · ')}</span>
      <span className={demo.meta}>{'My part: ' + project.role}</span>
      <DemoLink project={project} />
      <a className={demo.link} href={projectHref(project.slug)}>Case study →</a>
    </Tile>
  );
}
