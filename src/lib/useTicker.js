import { useEffect, useRef, useState } from 'react';

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Shared animation clock. Returns seconds since start, throttled to `fps`.
 * Returns `still` and schedules no frames while the user prefers reduced
 * motion, the referenced element is off screen, or the tab is hidden.
 * Resumes from where it paused. While `paused` is true it also schedules no
 * frames and returns the last time value (the frame freezes in place).
 * @param {{ current: Element | null }} ref element whose visibility gates the clock
 * @param {{ fps?: number, still?: number, paused?: boolean }} [options]
 * @returns {number} seconds
 */
export function useTicker(ref, { fps = 20, still = 1.2, paused = false } = {}) {
  const [reduced, setReduced] = useState(
    () => typeof window.matchMedia === 'function' && window.matchMedia(REDUCED_QUERY).matches,
  );
  const [visible, setVisible] = useState(true);
  const [hidden, setHidden] = useState(() => document.hidden);
  const [time, setTime] = useState(0);
  const elapsed = useRef(0);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia(REDUCED_QUERY);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = ref ? ref.current : null;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver((entries) => {
      const last = entries[entries.length - 1];
      if (last) setVisible(last.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  const active = !reduced && visible && !hidden && !paused;

  useEffect(() => {
    if (!active) return undefined;
    const interval = 1000 / fps;
    let raf = 0;
    let lastFrame = null;
    let lastRender = -Infinity;

    const frame = (now) => {
      if (lastFrame !== null) elapsed.current += (now - lastFrame) / 1000;
      lastFrame = now;
      if (now - lastRender >= interval - 4) { // 4 ms slack so 60 Hz frames land on 20 fps, not 15
        lastRender = now;
        setTime(elapsed.current);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active, fps]);

  return reduced ? still : time;
}
