import Tile from '../components/Tile.jsx';
import DemoLink from '../components/DemoLink.jsx';
import { projectHref } from '../lib/router.js';
import styles from './ProjectTile.module.css';

const MAX_CHIPS = 4;

export default function ProjectTile({ project, wide = false }) {
  const stack = project.stack || [];
  const shown = stack.slice(0, MAX_CHIPS);
  const extra = stack.length - shown.length;
  const caveat = project.caseStudy?.caveats?.[0];
  const titleId = `project-tile-${project.slug}`;

  return (
    <Tile variant="light" as="article" className={styles.tile} aria-labelledby={titleId}>
      <div className={wide ? styles.wideGrid : styles.stack}>
        <div className={styles.main}>
          <p className={styles.eyebrowRow}>
            <span className={styles.eyebrow}>
              {project.number} · {project.label}
            </span>
            <span className={styles.year}>{project.year}</span>
          </p>
          <h3 id={titleId} className={styles.title}>
            {project.title}
          </h3>
          <p className={styles.text}>{project.oneLiner}</p>
          <p className={styles.muted}>
            <strong className={styles.strong}>My part: </strong>
            {project.role}
          </p>
          <ul className={styles.chips} aria-label="Stack">
            {shown.map((s) => (
              <li key={s} className={styles.chip}>
                {s}
              </li>
            ))}
            {extra > 0 && <li className={styles.chip}>+{extra}</li>}
          </ul>
        </div>
        {wide && (project.status || caveat) && (
          <div className={styles.side}>
            {project.status && (
              <p className={styles.muted}>
                <strong className={styles.strong}>Status: </strong>
                {project.status}
              </p>
            )}
            {caveat && <p className={styles.muted}>{caveat}</p>}
          </div>
        )}
      </div>
      <DemoLink project={project} />
      <div className={styles.links}>
        <a className={styles.link} href={projectHref(project.slug)}>
          Case study →
        </a>
        {project.repoUrl && (
          <a className={styles.source} href={project.repoUrl} target="_blank" rel="noreferrer">
            Source ↗
          </a>
        )}
      </div>
    </Tile>
  );
}
