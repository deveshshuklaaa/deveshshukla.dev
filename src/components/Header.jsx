import { profile } from '../content/profile.js'
import { HOME_HREF } from '../lib/router.js'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <a href={HOME_HREF} className={styles.brand}>
        <span className={styles.mark} aria-hidden="true">DS</span>
        {profile.name}
      </a>
      <nav aria-label="Main" className={styles.nav}>
        <a href="#work" className={styles.link}>Work</a>
        <a href="#about" className={styles.link}>About</a>
        <a href={profile.links.resume} className={styles.link} target="_blank" rel="noreferrer">
          Résumé
        </a>
        <a href="#contact" className={styles.cta}>Get in touch</a>
      </nav>
    </header>
  )
}
