import Tile from '../components/Tile.jsx';
import { profile } from '../content/profile.js';
import styles from './tiles.module.css';

export default function ExperienceTile() {
  const { experience, education } = profile;
  return (
    <Tile variant="light" id="about" className={styles.experience}>
      <h2 className={styles.eyebrow}>EXPERIENCE</h2>
      {experience.map((e) => (
        <div key={`${e.role}-${e.org}`}>
          <h3 className={styles.entryTitle}>{e.role}</h3>
          <p className={styles.entryMeta}>
            {e.org} · {e.duration}
          </p>
          <p className={styles.entrySummary}>{e.summary}</p>
        </div>
      ))}
      <div>
        <h3 className={styles.entryTitle}>{education.degree}</h3>
        <p className={styles.entryMeta}>
          {education.institution} · {education.year}
        </p>
      </div>
    </Tile>
  );
}
