import { useEffect, useMemo, useRef, useState } from 'react';
import { getProject } from '../content/projects.js';

/** Hash for the home page. */
export const HOME_HREF = '#/';

/**
 * Build the hash link for a project case study.
 * @param {string} slug
 * @returns {string} '#/work/<slug>'
 */
export function projectHref(slug) {
  return `#/work/${slug}`;
}

const PROJECT_RE = /^#\/work\/([^/?#]+)\/?$/;

/**
 * Pure hash parser. '' and '#/' are home; '#/work/<slug>' is a project;
 * any other hash (for example '#contact') is home with an anchor.
 * When knownSlugs is given, an unknown slug yields notFound.
 * @param {string} hash
 * @param {string[]} [knownSlugs]
 * @returns {{ page: 'home' } | { page: 'project', slug: string } | { page: 'notFound' }}
 */
export function parseHash(hash, knownSlugs) {
  const h = hash || '';
  if (h.startsWith('#/work/') || h === '#/work') {
    const match = PROJECT_RE.exec(h);
    if (!match) return { page: 'notFound' };
    let slug;
    try {
      slug = decodeURIComponent(match[1]);
    } catch {
      return { page: 'notFound' };
    }
    if (knownSlugs && !knownSlugs.includes(slug)) return { page: 'notFound' };
    return { page: 'project', slug };
  }
  return { page: 'home' };
}

/** Anchor id for hashes like '#contact'; null for route hashes. */
function anchorId(hash) {
  if (!hash || hash.startsWith('#/') || hash === '#') return null;
  try {
    return decodeURIComponent(hash.slice(1));
  } catch {
    return hash.slice(1);
  }
}

function routeKey(route) {
  return route.page === 'project' ? `project:${route.slug}` : route.page;
}

/**
 * Subscribe to location.hash and return the current route. Scrolls to the top
 * on page changes and to the anchor element for hashes like '#contact'.
 * No scroll happens on first load with an empty hash.
 * @returns {{ page: 'home' } | { page: 'project', slug: string } | { page: 'notFound' }}
 */
export function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const route = useMemo(() => {
    const parsed = parseHash(hash);
    if (parsed.page === 'project' && !getProject(parsed.slug)) return { page: 'notFound' };
    return parsed;
  }, [hash]);

  const key = routeKey(route);
  const previous = useRef(null);

  useEffect(() => {
    const first = previous.current === null;
    previous.current = key;
    const id = route.page === 'home' ? anchorId(hash) : null;
    if (id) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    if (!first) window.scrollTo(0, 0);
  }, [key, hash, route.page]);

  return route;
}
