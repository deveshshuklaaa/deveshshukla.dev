import styles from './DemoLink.module.css';

/**
 * Live demo link plus the public demo logins, when a project has them.
 * Renders nothing when project.demoUrl is null.
 * @param {{ project: { demoUrl: string | null, demoLogins?: { label: string, username: string, password: string }[] }, tone?: 'light' | 'dark' }} props
 */
export default function DemoLink({ project, tone = 'light' }) {
  if (!project.demoUrl) return null;
  const logins = project.demoLogins ?? [];
  return (
    <div className={`${styles.demo} ${tone === 'dark' ? styles.dark : ''}`}>
      <a className={styles.link} href={project.demoUrl} target="_blank" rel="noreferrer">
        Live demo ↗
      </a>
      {logins.map((login) => (
        <p key={login.username} className={styles.login}>
          <span className={styles.label}>{login.label}:</span>{' '}
          <code className={styles.code}>{login.username}</code>
          {' / '}
          <code className={styles.code}>{login.password}</code>
        </p>
      ))}
    </div>
  );
}
