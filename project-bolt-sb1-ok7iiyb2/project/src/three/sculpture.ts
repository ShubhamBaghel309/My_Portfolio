import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Three owns the scene. GSAP owns rig scroll; a spring owns model rotation.
export function createSculpture(host: HTMLDivElement, onContextLost: () => void) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.domElement.setAttribute('aria-hidden', 'true');
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
  camera.position.set(0, 0.15, 7.8);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose(); pmrem.dispose();
  const rig = new THREE.Group();
  const model = new THREE.Group();
  model.rotation.set(0.35, -0.4, -0.15);
  rig.add(model); scene.add(rig);
  const blue = new THREE.MeshStandardMaterial({ color: '#2755d5', metalness: 0.72, roughness: 0.23 });
  const silver = new THREE.MeshStandardMaterial({ color: '#cbd3e3', metalness: 0.92, roughness: 0.2 });
  const knotGeometry = new THREE.TorusKnotGeometry(0.87, 0.26, 160, 24, 2, 3);
  const knot = new THREE.Mesh(knotGeometry, blue);
  knot.rotation.x = 0.3; model.add(knot);
  const ringGeometry = new THREE.TorusGeometry(1.74, 0.025, 12, 120);
  const ring = new THREE.Mesh(ringGeometry, silver);
  ring.rotation.set(0.85, 0.3, -0.6); model.add(ring);
  const ring2Geometry = new THREE.TorusGeometry(1.53, 0.012, 8, 100);
  const ring2 = new THREE.Mesh(ring2Geometry, silver);
  ring2.rotation.set(-0.55, 0.6, 0.65); model.add(ring2);
  const nodeGeometry = new THREE.SphereGeometry(0.115, 20, 16);
  for (let index = 0; index < 5; index++) {
    const angle = index * Math.PI * 0.4;
    const node = new THREE.Mesh(nodeGeometry, index % 2 ? silver : blue);
    node.position.set(Math.cos(angle) * 1.74, Math.sin(angle) * 1.1, Math.sin(angle) * 1.2);
    model.add(node);
  }
  scene.add(new THREE.HemisphereLight(0xffffff, 0x6576a8, 1.8));
  const light = new THREE.DirectionalLight(0xffffff, 3);
  light.position.set(-3, 4, 5); scene.add(light);
  let visible = true, alive = true, ticking = false, dragging = false, contextAvailable = true;
  const target = { x: 0.35, y: -0.4 };
  const velocity = { x: 0, y: 0 };
  const render = () => { if (alive && visible && contextAvailable && !document.hidden) renderer.render(scene, camera); };
  const tick = (_time: number, delta: number) => {
    if (!visible || !contextAvailable || document.hidden) { stop(); return; }
    const dt = Math.min(delta / 1000, 0.032);
    let moving = false;
    for (const axis of ['x', 'y'] as const) {
      const distance = target[axis] - model.rotation[axis];
      velocity[axis] += (180 * distance - 27 * velocity[axis]) * dt;
      model.rotation[axis] += velocity[axis] * dt;
      if (Math.abs(distance) + Math.abs(velocity[axis]) > 0.0005) moving = true;
    }
    render(); if (!moving) stop();
  };
  function stop() { gsap.ticker.remove(tick); ticking = false; }
  const wake = () => { if (!ticking && alive && visible && contextAvailable && !document.hidden) { gsap.ticker.add(tick); ticking = true; } };
  const resize = new ResizeObserver(() => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height); camera.aspect = width / height;
    camera.updateProjectionMatrix(); render();
  });
  resize.observe(host);
  const visibility = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) { render(); wake(); } else stop();
  });
  visibility.observe(host);
  const pageVisibility = () => { if (document.hidden) stop(); else { render(); wake(); } };
  document.addEventListener('visibilitychange', pageVisibility);
  const scroll = ScrollTrigger.create({ trigger: host.closest('.hero') ?? host, start: 'top top', end: 'bottom top', onUpdate: self => { rig.rotation.z = self.progress * -0.25; render(); } });
  let lastX = 0, lastY = 0, lastTime = 0;
  let history: { x: number; y: number; time: number }[] = [];
  const down = (event: PointerEvent) => {
    if (event.button !== 0) return;
    dragging = true; host.setPointerCapture(event.pointerId);
    lastX = event.clientX; lastY = event.clientY; lastTime = event.timeStamp;
    history = [{ x: lastX, y: lastY, time: lastTime }];
    velocity.x = 0; velocity.y = 0;
    target.x = model.rotation.x; target.y = model.rotation.y;
    stop(); host.classList.add('is-dragging');
  };
  const move = (event: PointerEvent) => {
    if (!dragging) return;
    const dx = (event.clientX - lastX) * 0.008, dy = (event.clientY - lastY) * 0.008;
    model.rotation.x += dy; model.rotation.y += dx;
    history.push({ x: event.clientX, y: event.clientY, time: event.timeStamp });
    history = history.filter(sample => event.timeStamp - sample.time < 80).slice(-5);
    const first = history[0];
    const dt = Math.max((event.timeStamp - first.time) / 1000, 0.008);
    velocity.x = (event.clientY - first.y) * 0.008 / dt;
    velocity.y = (event.clientX - first.x) * 0.008 / dt;
    target.x = model.rotation.x; target.y = model.rotation.y;
    lastX = event.clientX; lastY = event.clientY; lastTime = event.timeStamp; render();
  };
  const up = (event: PointerEvent) => {
    if (!dragging) return;
    dragging = false; host.classList.remove('is-dragging');
    if (event.type === 'pointercancel' || event.timeStamp - lastTime > 80) { velocity.x = 0; velocity.y = 0; }
    target.x += Math.max(-0.45, Math.min(0.45, velocity.x * 0.06));
    target.y += Math.max(-0.6, Math.min(0.6, velocity.y * 0.06)); wake();
  };
  const reset = () => { target.x = 0.35; target.y = -0.4; wake(); };
  const key = (event: KeyboardEvent) => {
    if (event.key.startsWith('Arrow')) {
      event.preventDefault();
      if (event.key === 'ArrowLeft') target.y -= 0.25;
      if (event.key === 'ArrowRight') target.y += 0.25;
      if (event.key === 'ArrowUp') target.x -= 0.25;
      if (event.key === 'ArrowDown') target.x += 0.25;
      wake();
    } else if (event.key === 'Home') { event.preventDefault(); reset(); }
  };
  const lost = (event: Event) => { event.preventDefault(); contextAvailable = false; stop(); onContextLost(); };
  host.addEventListener('pointerdown', down); host.addEventListener('pointermove', move);
  host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  host.addEventListener('lostpointercapture', up); host.addEventListener('keydown', key);
  renderer.domElement.addEventListener('webglcontextlost', lost); render();
  return { reset, dispose: () => {
    alive = false; stop(); resize.disconnect(); visibility.disconnect(); scroll.kill();
    document.removeEventListener('visibilitychange', pageVisibility);
    host.removeEventListener('pointerdown', down); host.removeEventListener('pointermove', move);
    host.removeEventListener('pointerup', up); host.removeEventListener('pointercancel', up);
    host.removeEventListener('lostpointercapture', up); host.removeEventListener('keydown', key);
    renderer.domElement.removeEventListener('webglcontextlost', lost);
    knotGeometry.dispose(); ringGeometry.dispose(); ring2Geometry.dispose(); nodeGeometry.dispose();
    blue.dispose(); silver.dispose(); environment.dispose(); renderer.dispose(); renderer.domElement.remove();
  } };
}
