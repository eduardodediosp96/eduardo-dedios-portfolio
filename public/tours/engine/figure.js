// The floating figure behind the intro and the corridor: the company's object (Fashi: a
// garment on its hanger), drawn with the corridor's own lights and particles so the intro
// and the tour read as one space. Every chapter and every room can place it somewhere else
// and show a different piece; a change shrinks the old one away and grows the new one in.
import * as THREE from 'three';
import { addLights, particles } from './corridor.js';

const SWAP_SPEED = 3.2; // scale units per second, out and back in

export function createFigure({ canvas, theme, pieces, placements, reducedMotion }) {
  const glr = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  glr.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(theme.fog, 0.02);
  const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 200);
  camera.position.set(0, 0, 14);

  const holder = new THREE.Group();
  scene.add(holder);
  scene.add(particles(THREE, theme.particles, 60, 30, 30, 0.06, -6));
  addLights(THREE, scene, theme);

  const built = {};
  const piece = (name) => (built[name] ??= pieces[name](THREE));

  let spot = null;
  let showing = null; // name of the piece in the holder
  let wanted = null; // name of the piece asked for
  let grow = 1; // 0 = gone, 1 = full size
  let baseScale = 1;
  let y0 = 0;
  let running = true;

  function place(where, name) {
    spot = [where, name];
    const set = innerWidth < 700 ? placements.phone : placements.desk;
    const [x, y, s, o, tilt] = set[where] ?? [0, 0, 1, 0, 0];
    holder.position.set(x, y, 0);
    holder.rotation.z = tilt;
    baseScale = s;
    y0 = y;
    canvas.style.opacity = String(o);
    wanted = name in pieces ? name : Object.keys(pieces)[0];
    if (!showing || reducedMotion) swapNow();
  }

  function swapNow() {
    holder.clear();
    holder.add(piece(wanted));
    showing = wanted;
    grow = 1;
  }

  function resize() {
    glr.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    if (spot) place(...spot);
  }
  addEventListener('resize', resize);
  resize();

  const clock = new THREE.Clock();
  let raf = 0;
  (function loop() {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!running || !showing) return;
    if (wanted !== showing) {
      grow -= dt * SWAP_SPEED;
      if (grow <= 0) {
        holder.clear();
        holder.add(piece(wanted));
        showing = wanted;
        grow = 0;
      }
    } else if (grow < 1) {
      grow = Math.min(1, grow + dt * SWAP_SPEED);
    }
    const eased = 1 - Math.pow(1 - Math.max(grow, 0), 3);
    holder.scale.setScalar(baseScale * eased);
    const t = reducedMotion ? 1.2 : clock.elapsedTime + 1.2;
    // Flat pieces (userData.sway) swing gently instead of spinning, so they never show their edge.
    holder.rotation.y = holder.children[0]?.userData.sway ? Math.sin(t * 0.45) * 0.55 : t * 0.18;
    holder.position.y = y0 + Math.sin(t * 0.9) * 0.12;
    glr.render(scene, camera);
  })();

  return {
    destroy() {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      glr.dispose();
      glr.forceContextLoss?.();
    },
    place,
    setRunning(value) {
      running = value;
    },
  };
}
