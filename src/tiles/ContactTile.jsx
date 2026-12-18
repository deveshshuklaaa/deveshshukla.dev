import Tile from '../components/Tile.jsx';
import { profile } from '../content/profile.js';
import styles from './tiles.module.css';

export default function ContactTile() {
  return (
    <Tile variant="accent" id="contact" className={styles.contact}>
      <h2 className={styles.contactHeading}>Hiring for backend, ML or systems work?</h2>
      <p className={styles.contactLine}>Email is the fastest way to reach me.</p>
      <div className={styles.actions}>
        <a className={`${styles.btn} ${styles.btnWhite}`} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <a className={`${styles.btn} ${styles.btnGhost}`} href={profile.links.resume}>
          Résumé (PDF)
        </a>
      </div>
    </Tile>
  );
}
