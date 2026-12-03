import * as THREE from "three";
import { prefersReducedMotion } from "./animations.js";

/**
 * One shared WebGL canvas for the whole deck.
 * Scenes swap per slide; geometries/materials disposed on leave.
 */
export function createSharedWebGL(stage) {
  const host = document.createElement("div");
  host.className = "webgl-layer";
  host.setAttribute("aria-hidden", "true");
  stage.appendChild(host);

  let renderer = null;
  let camera = null;
  let active = null; // { scene, objects, update?, resize? }
  let raf = 0;
  let running = false;
  let visible = !document.hidden;

  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    host.appendChild(renderer.domElement);

    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.z = 8;
  } catch {
    renderer = null;
  }

  const sizeToStage = () => {
    if (!renderer || !camera) return;
    const w = stage.clientWidth || 1920;
    const h = stage.clientHeight || 1080;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    active?.resize?.(w, h, camera);
  };

  const stopLoop = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const tick = (t) => {
    if (!running || !renderer || !active) return;
    active.update?.(t * 0.001);
    renderer.render(active.scene, camera);
    raf = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (!renderer || !active || !visible || prefersReducedMotion()) {
      stopLoop();
      if (renderer && active) renderer.render(active.scene, camera);
      return;
    }
    if (running) return;
    running = true;
    raf = requestAnimationFrame(tick);
  };

  const disposeActive = () => {
    stopLoop();
    if (!active) return;
    active.objects?.forEach((obj) => {
      obj.geometry?.dispose?.();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
        else obj.material.dispose?.();
      }
    });
    active.dispose?.();
    active = null;
    if (renderer) renderer.clear();
    host.classList.remove("is-on");
  };

  const onVisibility = () => {
    visible = !document.hidden;
    if (visible) startLoop();
    else stopLoop();
  };
  document.addEventListener("visibilitychange", onVisibility);

  sizeToStage();

  return {
    host,
    /** @param {null | ((api: { THREE: typeof THREE, camera: THREE.PerspectiveCamera }) => object)} factory */
    setScene(factory) {
      disposeActive();
      if (!renderer || !factory || prefersReducedMotion()) {
        host.classList.remove("is-on");
        return;
      }
      const built = factory({ THREE, camera });
      if (!built?.scene) return;
      active = built;
      host.classList.add("is-on");
      sizeToStage();
      startLoop();
    },
    clear() {
      disposeActive();
    },
    resize: sizeToStage,
    pause: stopLoop,
    resume: startLoop,
    destroy() {
      document.removeEventListener("visibilitychange", onVisibility);
      disposeActive();
      renderer?.dispose?.();
      host.remove();
    },
  };
}

/** Soft particle field — hero / ambient. */
export function sceneParticles({ THREE }) {
  const scene = new THREE.Scene();
  const objects = [];

  const count = 90;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0xb0b0b0,
    size: 0.035,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const points = new THREE.Points(geometry, material);
  scene.add(points);
  objects.push(points);

  const orbitPts = [];
  for (let i = 0; i < 48; i += 1) {
    const a = (i / 48) * Math.PI * 2;
    orbitPts.push(Math.cos(a) * 3.4, Math.sin(a) * 2.1, -1.2);
  }
  const orbitGeom = new THREE.BufferGeometry();
  orbitGeom.setAttribute("position", new THREE.Float32BufferAttribute(orbitPts, 3));
  const orbitMat = new THREE.LineBasicMaterial({
    color: 0xcccccc,
    transparent: true,
    opacity: 0.3,
  });
  const orbit = new THREE.LineLoop(orbitGeom, orbitMat);
  scene.add(orbit);
  objects.push(orbit);

  return {
    scene,
    objects,
    update(t) {
      points.rotation.y = t * 0.35;
      points.rotation.x = Math.sin(t * 0.4) * 0.05;
      orbit.rotation.z = t * 0.12;
    },
  };
}

/** Sparse network nodes — “intelligence / systems” slides. */
export function sceneNetwork({ THREE }) {
  const scene = new THREE.Scene();
  const objects = [];
  const nodes = [];
  for (let i = 0; i < 18; i += 1) {
    nodes.push(
      new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4.5,
        (Math.random() - 0.5) * 3
      )
    );
  }
  const positions = new Float32Array(nodes.length * 3);
  nodes.forEach((n, i) => {
    positions[i * 3] = n.x;
    positions[i * 3 + 1] = n.y;
    positions[i * 3 + 2] = n.z;
  });
  const pGeom = new THREE.BufferGeometry();
  pGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x888888,
    size: 0.08,
    transparent: true,
    opacity: 0.7,
  });
  const pts = new THREE.Points(pGeom, pMat);
  scene.add(pts);
  objects.push(pts);

  const linePos = [];
  for (let i = 0; i < nodes.length; i += 1) {
    for (let j = i + 1; j < nodes.length; j += 1) {
      if (nodes[i].distanceTo(nodes[j]) < 2.8) {
        linePos.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
      }
    }
  }
  const lGeom = new THREE.BufferGeometry();
  lGeom.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));
  const lMat = new THREE.LineBasicMaterial({
    color: 0xd0d0d0,
    transparent: true,
    opacity: 0.45,
  });
  const lines = new THREE.LineSegments(lGeom, lMat);
  scene.add(lines);
  objects.push(lines);

  return {
    scene,
    objects,
    update(t) {
      pts.rotation.y = t * 0.15;
      lines.rotation.y = t * 0.15;
    },
  };
}

/** Rising curve ribbon — progress / acceleration. */
export function sceneCurve({ THREE }) {
  const scene = new THREE.Scene();
  const objects = [];
  const pts = [];
  for (let i = 0; i <= 40; i += 1) {
    const x = (i / 40) * 8 - 4;
    const y = Math.pow(i / 40, 2.2) * 3.2 - 1.4;
    pts.push(new THREE.Vector3(x, y, 0));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geom = new THREE.TubeGeometry(curve, 64, 0.03, 8, false);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x1d1d1f,
    transparent: true,
    opacity: 0.35,
  });
  const mesh = new THREE.Mesh(geom, mat);
  scene.add(mesh);
  objects.push(mesh);

  return {
    scene,
    objects,
    update(t) {
      mesh.rotation.z = Math.sin(t * 0.4) * 0.04;
    },
  };
}
