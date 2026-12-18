import Tile from '../components/Tile.jsx';
import { toolkit } from '../content/toolkit.js';
import styles from './tiles.module.css';

export default function ToolkitTile() {
  return (
    <Tile variant="light" className={styles.toolkit}>
      <h2 className={styles.eyebrow}>TOOLKIT</h2>
      {toolkit.map((g) => (
        <div className={styles.group} key={g.group}>
          <strong className={styles.groupLabel}>{g.group}</strong>
          <span className={styles.groupItems}>{g.items.join(', ')}</span>
        </div>
      ))}
    </Tile>
  );
}
