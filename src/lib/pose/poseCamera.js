import { jointAngle } from './poseMath.js';

/**
 * @typedef {{ x: number, y: number }} Point
 * @typedef {{ shoulder: Point, elbow: Point, wrist: Point, angle: number,
 *   side: 'left'|'right', confidence: number }} PoseFrame
 */

const BASE = import.meta.env.BASE_URL;
const WASM_PATH = `${BASE}mediapipe/wasm`;
const MODEL_PATH = `${BASE}mediapipe/pose_landmarker_lite.task`;

const LEFT = [11, 13, 15];
const RIGHT = [12, 14, 16];

function fail(code, message, cause) {
  const err = new Error(message, cause ? { cause } : undefined);
  err.code = code;
  return err;
}

function meanVisibility(landmarks, ids) {
  let sum = 0;
  for (const i of ids) sum += landmarks[i]?.visibility ?? 0;
  return sum / ids.length;
}

async function createLandmarker(vision, PoseLandmarker) {
  const make = (delegate) =>
    PoseLandmarker.createFromOptions(vision, {
      baseOptions: { modelAssetPath: MODEL_PATH, delegate },
      runningMode: 'VIDEO',
      numPoses: 1,
    });
  try {
    return await make('GPU');
  } catch {
    return make('CPU');
  }
}

/**
 * Start the camera and run pose tracking on it. Loaded lazily; the MediaPipe
 * library is a separate chunk. The only network requests are the wasm files
 * and the model, both served from this site.
 *
 * If `signal` aborts before the camera is running, the landmarker is closed,
 * any camera tracks are stopped, and the promise rejects with code 'aborted'.
 * The camera is never requested once the signal has aborted.
 * @param {HTMLVideoElement} video
 * @param {(frame: PoseFrame) => void} onFrame
 * @param {{ signal?: AbortSignal, onEnded?: () => void }} [options]
 *   `onEnded` runs once if a camera track ends by itself (permission revoked,
 *   device unplugged). The camera is already stopped when it runs.
 * @returns {Promise<{ stop(): void }>}
 * @throws {Error} with .code 'denied' | 'unsupported' | 'load-failed' | 'aborted'
 */
export async function startPoseCamera(video, onFrame, { signal, onEnded } = {}) {
  if (!navigator.mediaDevices?.getUserMedia || typeof WebAssembly === 'undefined') {
    throw fail('unsupported', 'Camera or WebAssembly is not available in this browser.');
  }

  let landmarker;
  try {
    const { FilesetResolver, PoseLandmarker } = await import('@mediapipe/tasks-vision');
    const vision = await FilesetResolver.forVisionTasks(WASM_PATH);
    landmarker = await createLandmarker(vision, PoseLandmarker);
  } catch (e) {
    if (signal?.aborted) throw fail('aborted', 'Camera start was cancelled.');
    throw fail('load-failed', 'The pose model could not be loaded.', e);
  }

  if (signal?.aborted) {
    landmarker.close();
    throw fail('aborted', 'Camera start was cancelled.');
  }

  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      audio: false,
    });
  } catch (e) {
    landmarker.close();
    if (e?.name === 'NotAllowedError' || e?.name === 'SecurityError') {
      throw fail('denied', 'Camera permission was denied.', e);
    }
    throw fail('unsupported', 'No usable camera was found.', e);
  }

  if (signal?.aborted) {
    stream.getTracks().forEach((t) => t.stop());
    landmarker.close();
    throw fail('aborted', 'Camera start was cancelled.');
  }

  let stopped = false;
  let raf = 0;
  let lastTime = -1;
  const tracks = stream.getTracks();

  const stop = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(raf);
    tracks.forEach((t) => {
      t.removeEventListener('ended', handleEnded);
      t.stop();
    });
    // Only touch the video if it still shows our stream; a newer run may own it.
    if (video.srcObject === stream) {
      video.pause();
      video.srcObject = null;
    }
    try {
      landmarker.close();
    } catch {
      /* already closed */
    }
  };

  function handleEnded() {
    if (stopped) return;
    stop();
    onEnded?.();
  }
  tracks.forEach((t) => t.addEventListener('ended', handleEnded));

  try {
    video.srcObject = stream;
    video.muted = true;
    video.playsInline = true;
    await video.play();
  } catch (e) {
    stop();
    if (signal?.aborted) throw fail('aborted', 'Camera start was cancelled.');
    throw fail('unsupported', 'The camera video could not be played.', e);
  }

  if (signal?.aborted) {
    stop();
    throw fail('aborted', 'Camera start was cancelled.');
  }

  if (stopped) {
    // A track ended while play() was pending; onEnded has already fired.
    throw fail('aborted', 'The camera stopped.');
  }

  const loop = () => {
    if (stopped) return;
    if (video.readyState >= 2 && video.currentTime !== lastTime) {
      lastTime = video.currentTime;
      try {
        const result = landmarker.detectForVideo(video, performance.now());
        const lm = result.landmarks?.[0];
        if (lm) {
          const leftVis = meanVisibility(lm, LEFT);
          const rightVis = meanVisibility(lm, RIGHT);
          const left = leftVis >= rightVis;
          const [s, e, w] = (left ? LEFT : RIGHT).map((i) => ({
            x: lm[i].x * video.videoWidth,
            y: lm[i].y * video.videoHeight,
          }));
          onFrame({
            shoulder: s,
            elbow: e,
            wrist: w,
            angle: jointAngle(s, e, w),
            side: left ? 'left' : 'right',
            confidence: left ? leftVis : rightVis,
          });
        }
      } catch {
        /* skip a bad frame */
      }
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return { stop };
}
