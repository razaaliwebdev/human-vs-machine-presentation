import * as THREE from "three";
import { prefersReducedMotion } from "./animations.js";

/**
 * Subtle light-mode particle field for the hero background.
 */
export function createHeroScene(container) {
  if (!container || prefersReducedMotion()) {
    return { resize() {}, destroy() {} };
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
  } catch {
    return { resize() {}, destroy() {} };
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.z = 8;

  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  container.appendChild(renderer.domElement);

  const particleCount = 90;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xbbbbbb,
    size: 0.035,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  const orbitPoints = [];
  const orbitCount = 48;
  for (let i = 0; i < orbitCount; i += 1) {
    const angle = (i / orbitCount) * Math.PI * 2;
    orbitPoints.push(
      Math.cos(angle) * 3.4,
      Math.sin(angle) * 2.1,
      -1.2
    );
  }
  const orbitGeom = new THREE.BufferGeometry();
  orbitGeom.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(orbitPoints, 3)
  );
  const orbitMat = new THREE.LineBasicMaterial({
    color: 0xcccccc,
    transparent: true,
    opacity: 0.35,
  });
  const orbit = new THREE.LineLoop(orbitGeom, orbitMat);
  scene.add(orbit);

  let raf = 0;
  let running = true;
  let t = 0;

  const resize = () => {
    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };

  const render = () => {
    if (!running) return;
    t += 0.0035;
    points.rotation.y = t * 0.35;
    points.rotation.x = Math.sin(t * 0.4) * 0.05;
    orbit.rotation.z = t * 0.12;
    renderer.render(scene, camera);
    raf = requestAnimationFrame(render);
  };

  resize();
  raf = requestAnimationFrame(render);

  return {
    resize,
    destroy() {
      running = false;
      cancelAnimationFrame(raf);
      geometry.dispose();
      material.dispose();
      orbitGeom.dispose();
      orbitMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
