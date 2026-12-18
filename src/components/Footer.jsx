import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 Devesh Shukla · Mumbai, India</span>
      <span>
        Built with React and Vite ·{' '}
        <a href="https://github.com/deveshshuklaaa/deveshshukla.dev" target="_blank" rel="noreferrer">
          source on GitHub
        </a>
      </span>
    </footer>
  )
}
