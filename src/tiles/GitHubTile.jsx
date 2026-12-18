import { useEffect, useState } from 'react';
import Tile from '../components/Tile.jsx';
import { fetchGitHubRepositories } from '../services/githubService.js';
import { profile } from '../content/profile.js';
import styles from './GitHubTile.module.css';

const OWN_ACCOUNT = 'deveshshuklaaa';
const TEAM_REPOS = ['pura-air-platform', 'reserve-juggler', 'SkillConnect'];

const isTeam = (r) => r.owner !== OWN_ACCOUNT || TEAM_REPOS.includes(r.repo);

function formatDate(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' });
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

/** One short line: stars, forks only when there are any, and the last push month. */
function statsLine(r, pushed) {
  const parts = [plural(r.stars ?? 0, 'star')];
  if (r.forks) parts.push(plural(r.forks, 'fork'));
  if (pushed) parts.push(`pushed ${pushed}`);
  return parts.join(' · ');
}

export default function GitHubTile() {
  const [state, setState] = useState({ status: 'loading', repos: [], source: null });

  useEffect(() => {
    let cancelled = false;
    fetchGitHubRepositories()
      .then(({ data, source, cachedSource }) => {
        const effective = source === 'cache' ? cachedSource : source;
        if (!cancelled) setState({ status: 'ready', repos: data, source: effective });
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', repos: [], source: null });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const offline = state.source === 'offline';

  return (
    <Tile variant="light" aria-busy={state.status === 'loading'}>
      <h2 className={styles.eyebrow}>{offline ? 'ON GITHUB' : 'ON GITHUB · LIVE'}</h2>
      {state.status === 'ready' && offline && (
        <p className={styles.note}>Live stats unavailable right now.</p>
      )}
      {state.status === 'loading' && <p className={styles.note}>Loading repositories…</p>}
      {state.status === 'error' && <p className={styles.note}>Live stats unavailable</p>}
      {state.status === 'ready' && (
        <ul className={styles.list}>
          {state.repos.map((r) => {
            const pushed = r.live && r.lastUpdated ? formatDate(r.lastUpdated) : null;
            return (
              <li key={r.key} className={styles.item}>
                <div className={styles.head}>
                  <a className={styles.name} href={r.repoUrl} target="_blank" rel="noreferrer">
                    {r.repo + (isTeam(r) ? ' (team)' : '')}
                  </a>
                  <span className={styles.lang}>{r.primaryLanguage}</span>
                </div>
                {r.live && <span className={styles.stats}>{statsLine(r, pushed)}</span>}
              </li>
            );
          })}
        </ul>
      )}
      <a className={styles.profile} href={profile.links.github} target="_blank" rel="noreferrer">
        View GitHub profile →
      </a>
    </Tile>
  );
}
