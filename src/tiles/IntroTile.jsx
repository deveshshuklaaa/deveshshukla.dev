import { useEffect, useRef, useState } from 'react';
import Tile from '../components/Tile.jsx';
import { profile } from '../content/profile.js';
import styles from './tiles.module.css';

function initialsOf(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .join('')
    .slice(0, 2);
}

function Photo() {
  const imgRef = useRef(null);
  const [state, setState] = useState('loading'); // loading | loaded | error

  // The image may finish loading (or fail) before React attaches handlers.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete) {
      setState(img.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, []);

  const { photo } = profile;
  return (
    <div className={styles.photoBox}>
      <span className={styles.initials} aria-hidden="true">
        {initialsOf(profile.name)}
      </span>
      {state !== 'error' && (
        <img
          ref={imgRef}
          className={`${styles.photo} ${state === 'loaded' ? styles.photoLoaded : ''}`}
          src={photo.src}
          srcSet={photo.srcSet}
          sizes="(max-width: 660px) 88px, 120px"
          width="120"
          height="120"
          alt={photo.alt}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
        />
      )}
    </div>
  );
}

export default function IntroTile() {
  const { links } = profile;
  return (
    <Tile variant="light" className={styles.intro}>
      <span className={styles.pill}>
        <span className={styles.pillDot} aria-hidden="true" />
        {profile.availability}
      </span>
      <div className={styles.nameRow}>
        <h1 className={styles.name}>{profile.name}</h1>
        <Photo />
      </div>
      <p className={styles.pitch}>{profile.pitch}</p>
      <p className={styles.summary}>{profile.summary}</p>
      <div className={styles.actions}>
        <a className={`${styles.btn} ${styles.btnPrimary}`} href={links.resume}>
          Download résumé
        </a>
        <a className={`${styles.btn} ${styles.btnOutline}`} href={links.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className={`${styles.btn} ${styles.btnOutline}`} href={links.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a className={`${styles.btn} ${styles.btnOutline}`} href={links.leetcode} target="_blank" rel="noreferrer">
          LeetCode
        </a>
      </div>
    </Tile>
  );
}
