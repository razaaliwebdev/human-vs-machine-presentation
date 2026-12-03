import gsap from "gsap";
import { prefersReducedMotion } from "./animations.js";

/**
 * Subtle cinematic pointer parallax for layered hero elements.
 */
export function createPointerParallax(root, layers = []) {
  if (!root || prefersReducedMotion() || layers.length === 0) {
    return { destroy() {} };
  }

  const state = { x: 0, y: 0, tx: 0, ty: 0 };
  let raf = 0;
  let active = true;

  const onMove = (event) => {
    const rect = root.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    state.tx = Number.isFinite(nx) ? nx : 0;
    state.ty = Number.isFinite(ny) ? ny : 0;
  };

  const tick = () => {
    if (!active) return;
    state.x += (state.tx - state.x) * 0.06;
    state.y += (state.ty - state.y) * 0.06;

    layers.forEach(({ el, depth = 1 }) => {
      if (!el) return;
      gsap.set(el, {
        x: state.x * depth,
        y: state.y * depth,
        force3D: true,
      });
    });

    raf = requestAnimationFrame(tick);
  };

  root.addEventListener("pointermove", onMove, { passive: true });
  raf = requestAnimationFrame(tick);

  return {
    destroy() {
      active = false;
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      layers.forEach(({ el }) => {
        if (el) gsap.set(el, { clearProps: "x,y" });
      });
    },
  };
}
