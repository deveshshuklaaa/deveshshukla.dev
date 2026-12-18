import { useCallback, useEffect, useRef, useState } from 'react';
import Tile from '../components/Tile.jsx';
import DemoLink from '../components/DemoLink.jsx';
import { projectHref } from '../lib/router.js';
import { useTicker } from '../lib/useTicker.js';
import { createRepCounter, demoAngleSeries, demoArm, smooth } from '../lib/pose/poseMath.js';
import styles from './PoseTile.module.css';

const MESSAGES = {
  loading: 'Loading the pose model and starting your camera…',
  denied: 'Camera access was blocked. The demo motion keeps playing; allow the camera in your browser to try it.',
  unsupported: "This browser or device can't run live camera tracking, so you're seeing the demo motion.",
  failed: "Live tracking couldn't start, so you're seeing the demo motion instead.",
};

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

function usePrefersReduced() {
  const [reduced, setReduced] = useState(
    () => typeof window.matchMedia === 'function' && window.matchMedia(REDUCED_QUERY).matches,
  );
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined;
    const mq = window.matchMedia(REDUCED_QUERY);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

const f1 = (n) => n.toFixed(1);

/** The dark HemoPhysio tile: demo elbow motion, plus opt-in live camera tracking. */
export default function PoseTile({ project }) {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const camRef = useRef(null); // { stop } once running
  const runRef = useRef(0); // increments to cancel in-flight starts
  const abortRef = useRef(null); // AbortController for the in-flight start
  const startingRef = useRef(false); // true while a start is in flight
  const counterRef = useRef(createRepCounter());
  const smoothRef = useRef(null);
  const lastPaintRef = useRef(0);
  const latestRef = useRef({ angle: 0, reps: 0 });

  const [status, setStatus] = useState('idle'); // idle|loading|live|denied|unsupported|failed
  const [frame, setFrame] = useState(null); // { shoulder, elbow, wrist, w, h, angle, reps }
  const [announce, setAnnounce] = useState('');
  const [note, setNote] = useState('');

  const [paused, setPaused] = useState(false);
  const reduced = usePrefersReduced();

  const live = status === 'live';
  const t = useTicker(rootRef, { fps: 20, still: 1.2, paused });
  const arm = demoArm(t);
  const rep = (Math.floor(t / 3) % 20) + 1;

  const stopCamera = useCallback(() => {
    runRef.current += 1;
    startingRef.current = false;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (camRef.current) {
      camRef.current.stop();
      camRef.current = null;
    }
    smoothRef.current = null;
    setFrame(null);
    setAnnounce('');
  }, []);

  const handleStop = () => {
    stopCamera();
    setStatus('idle');
  };

  const handleStart = async () => {
    if (startingRef.current) return; // a start is already in flight
    stopCamera();
    startingRef.current = true;
    const run = runRef.current;
    const controller = new AbortController();
    abortRef.current = controller;
    counterRef.current.reset();
    setNote('');
    setStatus('loading');
    try {
      const { startPoseCamera } = await import('../lib/pose/poseCamera.js');
      if (run !== runRef.current) return;
      const cam = await startPoseCamera(videoRef.current, (fr) => {
        if (run !== runRef.current) return;
        smoothRef.current = smooth(smoothRef.current, fr.angle);
        const reps = counterRef.current.update(smoothRef.current);
        latestRef.current = { angle: smoothRef.current, reps };
        const now = performance.now();
        if (now - lastPaintRef.current < 66) return;
        lastPaintRef.current = now;
        const v = videoRef.current;
        setFrame({
          shoulder: fr.shoulder,
          elbow: fr.elbow,
          wrist: fr.wrist,
          w: v?.videoWidth || 640,
          h: v?.videoHeight || 480,
          angle: smoothRef.current,
          reps,
        });
      }, {
        signal: controller.signal,
        onEnded: () => {
          if (run !== runRef.current) return;
          stopCamera();
          setStatus('idle');
          setNote('The camera stopped.');
        },
      });
      if (run !== runRef.current) {
        cam.stop();
        return;
      }
      startingRef.current = false;
      camRef.current = cam;
      setStatus('live');
    } catch (err) {
      if (run !== runRef.current) return;
      startingRef.current = false;
      const code = err?.code;
      if (code === 'aborted') {
        setStatus('idle');
        return;
      }
      setStatus(code === 'denied' ? 'denied' : code === 'unsupported' ? 'unsupported' : 'failed');
    }
  };

  // Screen-reader readout: at most once per second while live.
  useEffect(() => {
    if (!live) return undefined;
    const id = setInterval(() => {
      const { angle, reps } = latestRef.current;
      setAnnounce(`Elbow angle ${Math.round(angle)} degrees, ${reps} ${reps === 1 ? 'rep' : 'reps'}`);
    }, 1000);
    return () => clearInterval(id);
  }, [live]);

  // Stop the camera on unmount (route changes unmount this tile) and when the tab is hidden.
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState !== 'hidden') return;
      if (!camRef.current && !startingRef.current) return;
      stopCamera();
      setStatus('idle');
      setNote('Camera stopped because the tab was hidden.');
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stopCamera();
    };
  }, [stopCamera]);

  const angle = live && frame ? Math.round(frame.angle) : Math.round(arm.angle);
  const velocity = Math.round(arm.velocity);
  const repLabel = live && frame ? frame.reps : rep;
  const message = MESSAGES[status] || (status === 'idle' ? note : '');

  return (
    <Tile variant="dark" className={styles.tile}>
      <div ref={rootRef} className={styles.root}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>
            {project.number} · {project.title.toUpperCase()} · {project.label}
          </span>
          <span className={styles.headEnd}>
            {!live && !reduced && (
              <button
                type="button"
                className={styles.pause}
                aria-pressed={paused}
                aria-label={paused ? 'Play demo motion' : 'Pause demo motion'}
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? 'Play' : 'Pause'}
              </button>
            )}
            <span className={styles.chip}>{live ? 'LIVE' : 'DEMO MOTION'}</span>
          </span>
        </div>

        <h2 className={styles.title}>Video → pose landmarks → joint angles → form check</h2>

        <div className={styles.body}>
          <div className={styles.stage}>
            {!live && (
              <svg
                viewBox="0 0 300 250"
                role="img"
                aria-label="Animated pose skeleton flexing its elbow, with the elbow angle marked"
                className={styles.skeleton}
              >
                <circle cx="128" cy="36" r="16" fill="none" stroke="#6E6D78" strokeWidth="3" />
                <path
                  d="M110 70 L150 70 M110 70 L118 172 M150 70 L146 172 M118 172 L146 172 M110 70 L100 128 L96 186 M118 172 L112 250 M146 172 L152 250"
                  stroke="#6E6D78"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <line x1={f1(arm.shoulder.x)} y1={f1(arm.shoulder.y)} x2={f1(arm.elbow.x)} y2={f1(arm.elbow.y)} stroke="var(--demo)" strokeWidth="5" strokeLinecap="round" />
                <line x1={f1(arm.elbow.x)} y1={f1(arm.elbow.y)} x2={f1(arm.wrist.x)} y2={f1(arm.wrist.y)} stroke="var(--demo)" strokeWidth="5" strokeLinecap="round" />
                <path d={arm.arc} stroke="#FFFFFF" strokeWidth="2" fill="none" />
                <circle cx={f1(arm.shoulder.x)} cy={f1(arm.shoulder.y)} r="5" fill="#FFFFFF" />
                <circle cx={f1(arm.elbow.x)} cy={f1(arm.elbow.y)} r="6" fill="#FFFFFF" />
                <circle cx={f1(arm.wrist.x)} cy={f1(arm.wrist.y)} r="5" fill="#FFFFFF" />
                <circle cx="110" cy="70" r="4" fill="#6E6D78" />
                <circle cx="118" cy="172" r="4" fill="#6E6D78" />
                <circle cx="146" cy="172" r="4" fill="#6E6D78" />
              </svg>
            )}

            <div
              className={live ? styles.camBox : styles.camHidden}
              style={live && frame ? { aspectRatio: `${frame.w} / ${frame.h}` } : undefined}
              aria-hidden="true"
            >
              <div className={styles.mirror}>
                <video ref={videoRef} className={styles.video} playsInline muted />
                {live && frame && (
                  <svg viewBox={`0 0 ${frame.w} ${frame.h}`} className={styles.overlay}>
                    <line x1={frame.shoulder.x} y1={frame.shoulder.y} x2={frame.elbow.x} y2={frame.elbow.y} stroke="var(--demo)" strokeWidth="5" strokeLinecap="round" />
                    <line x1={frame.elbow.x} y1={frame.elbow.y} x2={frame.wrist.x} y2={frame.wrist.y} stroke="var(--demo)" strokeWidth="5" strokeLinecap="round" />
                    {[frame.shoulder, frame.elbow, frame.wrist].map((p, i) => (
                      <circle key={i} cx={p.x} cy={p.y} r={i === 1 ? 8 : 6} fill="#FFFFFF" />
                    ))}
                  </svg>
                )}
              </div>
            </div>
          </div>

          <div className={styles.side}>
            <div className={styles.readouts}>
              <div className={styles.card}>
                <div className={styles.label}>Elbow flexion</div>
                <div className={styles.value}>{angle}°</div>
              </div>
              <div className={styles.card}>
                <div className={styles.label}>Angular velocity</div>
                <div className={styles.value}>{live ? '—' : `${velocity}°/s`}</div>
              </div>
            </div>
            <div className={styles.card}>
              <div className={styles.sparkHead}>
                <span>{live ? 'Live elbow angle' : 'Angle over the last 3 s'}</span>
                <span>Rep {repLabel}</span>
              </div>
              <svg viewBox="0 0 200 56" aria-hidden="true" className={styles.spark}>
                <polyline points={demoAngleSeries(t)} fill="none" stroke="var(--demo)" strokeWidth="2" />
              </svg>
            </div>
            {project.result && (
              <p className={styles.result}>
                <strong>{project.result.headline}</strong> My part: {project.role}. {project.status}.
              </p>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          {live || status === 'loading' ? (
            <button type="button" className={styles.button} onClick={handleStop}>
              {live ? 'Stop camera' : 'Cancel'}
            </button>
          ) : (
            <button type="button" className={styles.button} onClick={handleStart}>
              Try it with your camera
            </button>
          )}
          <a className={styles.link} href={projectHref(project.slug)}>
            Read the case study →
          </a>
        </div>
        <DemoLink project={project} tone="dark" />

        {message && (
          <p className={styles.note} role="status">
            {message}
          </p>
        )}
        <p className={styles.note}>Your video stays on this device. Nothing is uploaded or stored.</p>
        <div className="visually-hidden" aria-live="polite">
          {announce}
        </div>
      </div>
    </Tile>
  );
}
