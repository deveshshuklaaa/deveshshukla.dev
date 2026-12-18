import { useEffect } from 'react';
import DemoLink from '../components/DemoLink.jsx';
import { projects, getProject } from '../content/projects.js';
import { projectHref } from '../lib/router.js';
import styles from './CaseStudy.module.css';

const CHOSEN_RE = /^Chosen\.?\s*/;

/** Content marks the picked option with a verdict that starts with 'Chosen.' */
function isChosen(option) {
  return CHOSEN_RE.test(option.verdict);
}

export default function CaseStudy({ slug }) {
  const project = getProject(slug);
  const title = project?.title;

  useEffect(() => {
    if (title) document.title = `${title}, case study · Devesh Shukla`;
  }, [title]);

  if (!project) return null;

  const { caseStudy: cs, result } = project;
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? projects[index - 1] : null;
  const next = index < projects.length - 1 ? projects[index + 1] : null;

  return (
    <article className={styles.page} aria-labelledby="cs-title">
      <a className={styles.back} href="#work">
        <span aria-hidden="true">←</span> All projects
      </a>

      <header className={styles.head}>
        <p className={styles.eyebrow}>
          {project.number} · {project.label}
        </p>
        <h1 id="cs-title" className={styles.title}>
          {project.title}
        </h1>
        <p className={styles.lede}>{project.oneLiner}</p>

        <dl className={styles.facts}>
          <div className={styles.fact}>
            <dt>My part</dt>
            <dd>{project.role}</dd>
          </div>
          <div className={styles.fact}>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div className={styles.fact}>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div className={styles.fact}>
            <dt>Team project</dt>
            <dd>{project.team ? 'Yes' : 'No'}</dd>
          </div>
        </dl>
        <a className={styles.repo} href={project.repoUrl} target="_blank" rel="noreferrer">
          View source on GitHub <span aria-hidden="true">↗</span>
        </a>
        {project.demoUrl && (
          <div className={styles.demo}>
            <DemoLink project={project} />
            {project.demoLogins?.length > 0 && (
              <p className={styles.demoNote}>Shared demo accounts on sample data. Please leave them usable for the next visitor.</p>
            )}
          </div>
        )}
      </header>

      <section className={styles.section} aria-labelledby="cs-problem">
        <h2 id="cs-problem" className={styles.h2}>The problem</h2>
        <p className={styles.text}>{cs.problem}</p>
      </section>

      <section className={styles.section} aria-labelledby="cs-built">
        <h2 id="cs-built" className={styles.h2}>What was built</h2>
        <p className={styles.text}>{cs.built}</p>
      </section>

      <section className={styles.section} aria-labelledby="cs-part">
        <h2 id="cs-part" className={styles.h2}>My part</h2>
        <ul className={styles.list}>
          {cs.myPart.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="cs-flow">
        <h2 id="cs-flow" className={styles.h2}>How it works</h2>
        <ol className={styles.flow}>
          {cs.flow.map((step, i) => (
            <li key={step.label} className={styles.step}>
              <span className={styles.stepNum} aria-hidden="true">{i + 1}</span>
              <span className={styles.stepLabel}>{step.label}</span>
              <span className={styles.stepDetail}>{step.detail}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.section} aria-labelledby="cs-decisions">
        <h2 id="cs-decisions" className={styles.h2}>Key decisions</h2>
        <div className={styles.cards}>
          {cs.decisions.map((d) => (
            <article key={d.title} className={styles.card}>
              <h3 className={styles.h3}>{d.title}</h3>
              <p className={styles.text}>{d.problem}</p>
              <ul className={styles.options}>
                {d.options.map((o) => {
                  const chosen = isChosen(o);
                  return (
                    <li key={o.name} className={chosen ? styles.optionChosen : styles.option}>
                      <span className={styles.optionName}>
                        {o.name}
                        {chosen && <span className={styles.badge}>Chosen</span>}
                      </span>
                      <span className={styles.optionVerdict}>{o.verdict.replace(CHOSEN_RE, '')}</span>
                    </li>
                  );
                })}
              </ul>
              <p className={styles.tradeoff}>
                <strong>Trade-off.</strong> {d.tradeoff}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="cs-results">
        <h2 id="cs-results" className={styles.h2}>Results</h2>
        {result && (
          <>
            <p className={styles.headline}>{result.headline}</p>
            {result.qualification && <p className={styles.muted}>{result.qualification}</p>}
          </>
        )}
        {cs.results.length > 0 && (
          <ul className={styles.list}>
            {cs.results.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </section>

      {cs.caveats.length > 0 && (
        <section className={styles.section} aria-labelledby="cs-caveats">
          <h2 id="cs-caveats" className={styles.h2}>Caveats</h2>
          <div className={styles.callout}>
            <ul className={styles.list}>
              {cs.caveats.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className={styles.section} aria-labelledby="cs-stack">
        <h2 id="cs-stack" className={styles.h2}>Stack</h2>
        <ul className={styles.chips}>
          {project.stack.map((s) => (
            <li key={s} className={styles.chip}>{s}</li>
          ))}
        </ul>
      </section>

      <nav className={styles.pager} aria-label="More case studies">
        {prev ? (
          <a className={styles.pagerLink} href={projectHref(prev.slug)} rel="prev">
            <span className={styles.pagerDir}>← Previous</span>
            <span className={styles.pagerTitle}>{prev.title}</span>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a className={`${styles.pagerLink} ${styles.pagerNext}`} href={projectHref(next.slug)} rel="next">
            <span className={styles.pagerDir}>Next →</span>
            <span className={styles.pagerTitle}>{next.title}</span>
          </a>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
