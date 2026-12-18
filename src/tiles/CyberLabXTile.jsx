import { useRef } from 'react';
import Tile from '../components/Tile.jsx';
import { useTicker } from '../lib/useTicker.js';
import { projectHref } from '../lib/router.js';
import styles from './demos.module.css';

const STATES = ['IDLE', 'REQUESTED', 'PROVISIONING', 'RUNNING', 'TERMINATING', 'STOPPED'];

export default function CyberLabXTile({ project }) {
  const ref = useRef(null);
  const t = useTicker(ref);
  const active = Math.floor(t / 1.2) % STATES.length;

  return (
    <Tile ref={ref} variant="light">
      <span className={styles.eyebrow}>{`${project.number} · ${project.label}`}</span>
      <h2 className={styles.title}>{project.title}</h2>
      <p className={styles.oneLiner}>{project.oneLiner}</p>
      <div className={styles.chips}>
        <span className="visually-hidden">
          Illustration: a lab container moves through the states idle, requested, provisioning, running, terminating and stopped.
        </span>
        {STATES.map((label, i) => (
          <span key={label} className={`${styles.chip} ${i === active ? styles.chipOn : ''}`} aria-hidden="true">
            {label}
          </span>
        ))}
      </div>
      <span className={styles.meta}>{project.stack.join(' · ')}</span>
      <span className={styles.meta}>{'My part: ' + project.role}</span>
      <a className={styles.link} href={projectHref(project.slug)}>Case study →</a>
    </Tile>
  );
}
