import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { chapters, type Chapter } from './chapters';

// Sweep an elliptical cross-section along the S while retaining the shared
// vertex order used to morph between chapters.
const spine = new THREE.Path();
spine.moveTo(1.58, 2.19);
spine.bezierCurveTo(0.58, 3.08, -1.72, 2.85, -1.72, 1.42);
spine.bezierCurveTo(-1.72, 0.5, -0.94, 0.26, 0, 0);
spine.bezierCurveTo(0.94, -0.26, 1.72, -0.5, 1.72, -1.42);
spine.bezierCurveTo(1.72, -2.85, -0.58, -3.08, -1.58, -2.19);

function shopifySurface(x: number, angle: number): [number, number, number] {
  const t = (x + 1) / 2;
  const center = spine.getPointAt(t);
  const tangent = spine.getTangentAt(t);
  const width = (0.52 + 0.14 * Math.sin(Math.PI * t)) * Math.cos(angle);
  const point = center.addScaledVector(
    new THREE.Vector2(-tangent.y, tangent.x),
    width,
  );
  // Counter the scene's roll so the letter stays upright.
  point.rotateAround(new THREE.Vector2(), 0.35);
  return [point.x, point.y, 0.42 * Math.sin(angle)];
}

function surface(
  chapter: Chapter,
  x: number,
  y: number,
): [number, number, number] {
  const { sin, cos, PI } = Math;
  const u = PI * x,
    v = PI * y,
    a = u * 1.55 + y * 0.6;
  switch (chapter) {
    case 'home':
      return [
        x * 11,
        y * 2 - 1 + 0.9 * sin(u * 2 + v) + 0.45 * cos(v * 3),
        -y * 5,
      ];
    case 'experience':
      return [x * 5, 2 * sin(u * 1.3) + y * 1.8 * cos(u), y * 2 * sin(u)];
    case 'shopify':
      return shopifySurface(x, v);
    case 'product':
      return [x * 4, 1.5 * sin(u * 1.5 + v) + y * 2, 2 * cos(v)];
    case 'accessibility':
      return [2.1 * cos(a), x * 4, 2.1 * sin(a) + y * 1.8];
    case 'contact':
      return [3 * cos(u) * cos(v / 2), 3 * sin(v / 2), 3 * sin(u) * cos(v / 2)];
  }
}

function createScene(canvas: HTMLCanvasElement, initial: Chapter) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(1.6, window.devicePixelRatio));
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.z = 12;
  const geo = new THREE.PlaneGeometry(2, 2, 72, 38);
  const p = geo.attributes.position;
  const shapes = new Map(
    chapters.map((key) => [
      key,
      Array.from({ length: p.count }, (_, i) =>
        surface(key, p.getX(i), p.getY(i)),
      ),
    ]),
  );
  const colors = new THREE.BufferAttribute(new Float32Array(p.count * 3), 3);
  geo.setAttribute('color', colors);
  const options = {
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  };
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({
      ...options,
      wireframe: true,
      vertexColors: true,
      opacity: 0.67,
    }),
  );
  const dots = new THREE.Points(
    geo,
    new THREE.PointsMaterial({ ...options, size: 0.038, opacity: 0.85 }),
  );
  mesh.add(dots);
  scene.add(mesh);
  mesh.frustumCulled = dots.frustumCulled = false;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const origin = new Float32Array(p.count * 3);
  let current = initial,
    changed = -2000,
    last = -100,
    frame = 0;
  let letterWeight = initial === 'shopify' ? 1 : 0;
  let previousWeight = letterWeight;
  function render(now: number) {
    const time = motion.matches ? 0 : now * 0.00048;
    const target = shapes.get(current)!;
    const green = current === 'shopify';
    dots.material.color.setHex(green ? 0xc2f980 : 0xffd890);
    const progress = motion.matches
      ? 1
      : Math.min(1, Math.max(0, (now - changed) / 1100));
    const f = progress * progress * (3 - 2 * progress);
    const mix = THREE.MathUtils.lerp;
    letterWeight = mix(previousWeight, green ? 1 : 0, f);
    const wave = mix(0.24, 0.08, letterWeight);
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = target[i];
      const px = mix(origin[i * 3], x, f);
      const py = mix(
        origin[i * 3 + 1],
        y + wave * Math.sin(x * 1.22 + z + time),
        f,
      );
      const pz = mix(origin[i * 3 + 2], z + 0.2 * Math.cos(y * 2 + time), f);
      p.setXYZ(i, px, py, pz);
      const q = (Math.sin(px + pz * 0.7 + time) + 1) / 2;
      if (green)
        colors.setXYZ(i, 0.04 + 0.28 * q, 0.22 + 0.69 * q, 0.025 + 0.085 * q);
      else
        colors.setXYZ(i, 0.21 + 0.76 * q, 0.058 + 0.39 * q, 0.005 + 0.065 * q);
    }
    p.needsUpdate = colors.needsUpdate = true;
    const mobile = window.innerWidth <= 850;
    mesh.position.set(
      mobile ? Math.min(1.25, camera.aspect * 2.3) : camera.aspect * 2.35,
      mobile ? 2.8 : 0,
      0,
    );
    const scale = mobile ? 0.64 : 1;
    const letterScale = mobile ? 0.46 : Math.min(0.94, camera.aspect * 0.86);
    mesh.scale.setScalar(mix(scale, letterScale, letterWeight));
    mesh.rotation.set(
      0.25 * Math.sin(time * 0.5),
      0.36 * Math.cos(time * 0.65),
      -0.35 + 0.12 * Math.sin(time),
    );
    renderer.render(scene, camera);
  }
  function tick(t: number) {
    if (t - last >= 30) {
      render(t);
      last = t;
    }
    frame = requestAnimationFrame(tick);
  }
  function restart() {
    cancelAnimationFrame(frame);
    if (document.hidden) return;
    render(performance.now());
    if (!motion.matches) frame = requestAnimationFrame(tick);
  }
  const observer = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    restart();
  });
  observer.observe(canvas);
  motion.addEventListener('change', restart);
  document.addEventListener('visibilitychange', restart);
  return {
    change(next: Chapter) {
      if (next === current) return;
      origin.set(p.array);
      previousWeight = letterWeight;
      current = next;
      changed = performance.now();
      restart();
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', restart);
      document.removeEventListener('visibilitychange', restart);
      geo.dispose();
      mesh.material.dispose();
      dots.material.dispose();
      renderer.dispose();
    },
  };
}
export default function HeroCanvas({ chapter }: { chapter: Chapter }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof createScene>>();
  const initial = useRef(chapter);
  useEffect(() => {
    if (!ref.current) return;
    try {
      scene.current = createScene(ref.current, initial.current);
    } catch {
      return;
    }
    return () => scene.current?.dispose();
  }, []);
  useEffect(() => scene.current?.change(chapter), [chapter]);
  return <canvas ref={ref} aria-hidden="true" />;
}
