// The gallery corridor, lifted from the original Fashi tour (public/fashi/index.html) so every
// tour shares one copy: screens alternate left/right along a corridor, the camera glides
// between stations, and the project's centerpiece stands at the far end.
import * as THREE from 'three';
import { CSS3DRenderer, CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';

const SCREEN_W = 980;
const SCREEN_H = 680;
const SCREEN_SCALE = 0.0108;
const SW = SCREEN_W * SCREEN_SCALE;
const SH = SCREEN_H * SCREEN_SCALE;
const DIST = 11.5;
const DZ = 13;

export function createCorridor({ canvas, cssHost, screensRoot, roomIds, theme, buildCenterpiece, reducedMotion, onStation, safeArea }) {
  const glr = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  glr.setPixelRatio(Math.min(devicePixelRatio, 2));
  const cssr = new CSS3DRenderer();
  cssHost.appendChild(cssr.domElement);

  const sceneGL = new THREE.Scene();
  sceneGL.fog = new THREE.FogExp2(theme.fog, 0.02);
  const sceneCSS = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 500);

  const centerpiece = buildCenterpiece ? buildCenterpiece(THREE) : new THREE.Group();
  sceneGL.add(centerpiece);
  sceneGL.add(particles(THREE, theme.particles, 110, 50, 110, 0.09));
  addLights(THREE, sceneGL, theme);

  const screenObjs = roomIds.map((id) => {
    const el = screensRoot.querySelector(`[data-room="${id}"]`).cloneNode(true);
    const o = new CSS3DObject(el);
    o.scale.setScalar(SCREEN_SCALE);
    sceneCSS.add(o);
    return o;
  });

  // A playable screen sits on its own GPU layer. With the camera still, a DOM change inside it
  // (a step of the widget, a picked option) is not re-rastered until something invalidates the
  // layer, so a click inside a screen flips it out of layout and back (a synchronous reflow), and
  // the loop nudges the camera a hair for a few frames. kick(ms) keeps nudging through an animation.
  let kickUntil = 0;
  function repaint(node) {
    const d = node.style.display;
    node.style.display = 'none';
    void node.offsetHeight;
    node.style.display = d;
    kick(120);
  }
  function kick(ms) {
    kickUntil = Math.max(kickUntil, performance.now() + ms);
  }
  screenObjs.forEach((o) => o.element.addEventListener('click', () => setTimeout(() => repaint(o.element), 0), true));

  // Chrome's hit-testing of a preserve-3d tree is unreliable: with the camera settled head-on on
  // a screen, a real click can land on the renderer's root instead of the button drawn under it
  // (measured: every point of the room in front missed at 1024x768). Layout boxes are still
  // projected correctly, so when a click or a wheel misses, find the element from the boxes of
  // the room in front: the last one in document order under the pointer, inside every clipping
  // ancestor, is the one painted on top.
  function pickIn(room, x, y) {
    const inside = (r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
    let hit = null;
    for (const el of room.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height || !inside(r)) continue;
      const cs = getComputedStyle(el);
      if (cs.pointerEvents === 'none' || cs.visibility === 'hidden') continue;
      let clipped = false;
      for (let p = el.parentElement; p && p !== room; p = p.parentElement) {
        if (getComputedStyle(p).overflow !== 'visible' && !inside(p.getBoundingClientRect())) {
          clipped = true;
          break;
        }
      }
      if (!clipped) hit = el;
    }
    return hit;
  }
  const activeRoom = () => screenObjs.find((o) => o.element.classList.contains('active-room'))?.element;
  const missed = (e) => {
    const room = activeRoom();
    return room && e.isTrusted && !room.contains(e.target) ? room : null;
  };
  cssHost.addEventListener('click', (e) => {
    const room = missed(e);
    const t = room && pickIn(room, e.clientX, e.clientY);
    if (!t) return;
    e.stopPropagation();
    // An icon's <svg>/<path> has no click(): hand the click to its nearest HTML element.
    let h = t;
    while (h && typeof h.click !== 'function') h = h.parentElement;
    h?.closest('button,label,a,input,[data-close]')?.focus?.({ preventScroll: true });
    h?.click();
  });
  cssHost.addEventListener(
    'wheel',
    (e) => {
      const room = missed(e);
      let t = room && pickIn(room, e.clientX, e.clientY);
      while (t && t !== room && !(t.scrollHeight > t.clientHeight && /auto|scroll/.test(getComputedStyle(t).overflowY))) t = t.parentElement;
      if (!t || t === room) return;
      t.scrollTop += e.deltaY;
      repaint(room);
    },
    { passive: true },
  );

  const env = new THREE.Group();
  sceneGL.add(env);
  const N = roomIds.length;
  const layout = roomIds.map((_, i) => {
    const side = i % 2 ? 1 : -1;
    return { pos: new THREE.Vector3(side * 7.5, 0.4, -i * DZ), ry: side * -0.52 };
  });
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(46, (N + 2) * DZ),
    // See-through, so a figure floating behind the corridor still shows below the horizon.
    new THREE.MeshStandardMaterial({ color: theme.floor, roughness: 0.35, metalness: 0.45, transparent: true, opacity: 0.72 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -4, -(N - 1) * DZ / 2);
  env.add(floor);
  centerpiece.position.set(0, -0.3, -(N * DZ) - 4);
  centerpiece.scale.setScalar(1.4);

  const roomStations = layout.map((L, i) => {
    const o = screenObjs[i];
    o.position.copy(L.pos);
    o.rotation.set(0, L.ry, 0);
    const fr = frameMesh(THREE, SW + 0.5, SH + 0.5, theme.frame, 0.5, theme.frameEdge);
    const n = new THREE.Vector3(Math.sin(L.ry), 0, Math.cos(L.ry));
    fr.position.copy(L.pos).addScaledVector(n, -0.04);
    fr.rotation.set(0, L.ry, 0);
    env.add(fr);
    return { normal: n, target: L.pos.clone(), room: i };
  });
  const overview = {
    pos: new THREE.Vector3(0, 11, 32),
    target: new THREE.Vector3(0, -0.5, -(N - 1) * DZ * 0.5),
    overview: true,
  };
  const stations = [overview, ...roomStations];

  const camPos = new THREE.Vector3();
  const camTarget = new THREE.Vector3();
  const goalPos = new THREE.Vector3();
  const goalTarget = new THREE.Vector3();
  let idx = 0;
  let resting = false;

  function goTo(i, instant) {
    idx = (i + stations.length) % stations.length;
    const st = stations[idx];
    // The page fills in the station's text first, so the free band is measured with it.
    onStation?.(idx, st);
    frame();
    goalTarget.copy(st.target);
    // A portrait screen needs the camera further back for the whole screen to fit.
    if (st.overview) goalPos.copy(st.pos);
    else goalPos.copy(st.target).addScaledVector(st.normal, viewDistance());
    if (instant || reducedMotion) {
      camPos.copy(goalPos);
      camTarget.copy(goalTarget);
    }
  }

  // On a narrow or short window the page's own text covers part of the viewport (cue, room
  // text, dock). safeArea() returns the free box between them, { top, bottom, left, right } in
  // px, or null when the whole viewport is free. The projection is shifted so the screen is
  // centred in that box, and viewDistance() backs off until the screen fits it both ways.
  let band = null;
  function frame() {
    band = safeArea?.() || null;
    if (band) {
      band.left ??= 0;
      band.right ??= innerWidth;
      camera.setViewOffset(innerWidth, innerHeight, innerWidth / 2 - (band.left + band.right) / 2, innerHeight / 2 - (band.top + band.bottom) / 2, innerWidth, innerHeight);
    }
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
  }

  // While the intro is up the corridor is only a blurred backdrop: once the camera has
  // settled there is nothing new to draw, so the loop stops spending frames on it.
  function setResting(value) {
    resting = value;
  }

  const clock = new THREE.Clock();
  let raf = 0;
  (function loop() {
    raf = requestAnimationFrame(loop);
    const settled = camPos.distanceToSquared(goalPos) < 1e-4 && camTarget.distanceToSquared(goalTarget) < 1e-4;
    if (resting && settled && clock.elapsedTime > 1) return;
    if (!reducedMotion) centerpiece.rotation.y = clock.getElapsedTime() * 0.12;
    camPos.lerp(goalPos, 0.055);
    camTarget.lerp(goalTarget, 0.055);
    // Land exactly: a screen left a hair off head-on misses clicks in its middle.
    if (camPos.distanceToSquared(goalPos) < 4e-4) camPos.copy(goalPos);
    if (camTarget.distanceToSquared(goalTarget) < 4e-4) camTarget.copy(goalTarget);
    camera.position.copy(camPos);
    camera.lookAt(camTarget);
    if (performance.now() < kickUntil) camera.position.x += (Math.round(performance.now() / 16) & 1 ? 0.002 : -0.002);
    glr.render(sceneGL, camera);
    cssr.render(sceneCSS, camera);
  })();

  function viewDistance() {
    const halfV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fitW = band
      ? ((SW / 2 + 0.3) * innerWidth) / (halfV * camera.aspect * Math.max(120, band.right - band.left))
      : (SW / 2 + 0.8) / (halfV * camera.aspect);
    const fitH = band ? ((SH / 2 + 0.3) * innerHeight) / (halfV * Math.max(120, band.bottom - band.top)) : 0;
    return Math.max(DIST, fitW, fitH);
  }

  function resize() {
    glr.setSize(innerWidth, innerHeight);
    cssr.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    if (stations.length) goTo(idx, true);
  }
  addEventListener('resize', resize);
  resize();

  return {
    // Unmounting (the tour closed inside the portfolio app): stop drawing and free the GPU.
    destroy() {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      glr.dispose();
      glr.forceContextLoss?.();
    },
    goTo,
    next: () => goTo(idx + 1),
    prev: () => goTo(idx - 1),
    get index() {
      return idx;
    },
    get count() {
      return stations.length;
    },
    setResting,
    screens: screenObjs.map((o) => o.element),
    repaint,
    kick,
  };
}

export function particles(THREE, color, w, h, d, size, zOffset = 0) {
  const n = 320;
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - 0.5) * w;
    pos[i * 3 + 1] = (Math.random() - 0.5) * h;
    pos[i * 3 + 2] = (Math.random() - 0.5) * d + zOffset;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  return new THREE.Points(
    g,
    new THREE.PointsMaterial({
      color,
      size,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
}

export function addLights(THREE, scene, theme) {
  scene.add(new THREE.AmbientLight(theme.ambient, 0.8));
  const key = new THREE.DirectionalLight(theme.key, 2.4);
  key.position.set(6, 10, 8);
  scene.add(key);
  const rim = new THREE.PointLight(theme.rim, 45, 70);
  rim.position.set(-8, 2, 6);
  scene.add(rim);
}

function frameMesh(THREE, w, h, color, op, edge) {
  const g = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op }),
  );
  g.add(
    new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h)),
      new THREE.LineBasicMaterial({ color: edge, transparent: true, opacity: 0.5 }),
    ),
  );
  return g;
}
