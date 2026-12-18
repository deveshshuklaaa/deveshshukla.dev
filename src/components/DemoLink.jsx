import styles from './DemoLink.module.css';

/**
 * Live demo link plus the public demo login, when a project has them.
 * Renders nothing when project.demoUrl is null.
 * @param {{ project: { demoUrl: string | null, demoLogin: { username: string, password: string, note: string } | null }, tone?: 'light' | 'dark' }} props
 */
export default function DemoLink({ project, tone = 'light' }) {
  if (!project.demoUrl) return null;
  const login = project.demoLogin;
  return (
    <div className={`${styles.demo} ${tone === 'dark' ? styles.dark : ''}`}>
      <a className={styles.link} href={project.demoUrl} target="_blank" rel="noreferrer">
        Live demo ↗
      </a>
      {login && (
        <p className={styles.login}>
          <span className={styles.label}>Demo login</span>{' '}
          <code className={styles.code}>{login.username}</code>
          {' / '}
          <code className={styles.code}>{login.password}</code>
          {login.note && <span className={styles.note}> · {login.note}</span>}
        </p>
      )}
    </div>
  );
}
