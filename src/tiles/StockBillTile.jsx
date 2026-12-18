import { useRef } from 'react';
import Tile from '../components/Tile.jsx';
import { useTicker } from '../lib/useTicker.js';
import { projectHref } from '../lib/router.js';
import styles from './demos.module.css';

const BASE = [
  ['Biscuits 250g', 120],
  ['Tea 500g', 64],
  ['Detergent 1kg', 38],
];

export default function StockBillTile({ project }) {
  const ref = useRef(null);
  const t = useTicker(ref);
  const sales = Math.floor(t / 2.2) % 30;
  const last = (sales + 2) % 3;

  return (
    <Tile ref={ref} variant="light">
      <span className={styles.eyebrow}>{`${project.number} · ${project.label}`}</span>
      <h2 className={styles.title}>{project.title}</h2>
      <p className={styles.oneLiner}>{project.oneLiner}</p>
      <div className={styles.demo}>
        <span className="visually-hidden">
          Illustration: stock counts drop one sale at a time, each sale locking its row inside a single database transaction.
        </span>
        {BASE.map(([name, qty], i) => (
          <div
            key={name}
            className={`${styles.row} ${sales > 0 && i === last ? styles.rowHit : ''}`}
            aria-hidden="true"
          >
            <span>{name}</span>
            <strong>{qty - Math.floor((sales - i + 2) / 3)}</strong>
          </div>
        ))}
        <div className={styles.log} aria-hidden="true">BEGIN · SELECT … FOR UPDATE · COMMIT ✓</div>
      </div>
      <span className={styles.meta}>{project.stack.join(' · ')}</span>
      <span className={styles.meta}>{'My part: ' + project.role}</span>
      <a className={styles.link} href={projectHref(project.slug)}>Case study →</a>
    </Tile>
  );
}
