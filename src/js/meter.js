import gsap from "gsap";
import { meterLeanForIndex } from "../data/chapters.js";
import { prefersReducedMotion } from "./animations.js";

export function createVerdictMeter(root) {
  const el = document.createElement("div");
  el.className = "verdict-meter";
  el.hidden = true;
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <span class="verdict-meter__label">YES</span>
    <div class="verdict-meter__track">
      <div class="verdict-meter__marker" data-marker></div>
    </div>
    <span class="verdict-meter__label">NO</span>
  `;
  root.appendChild(el);

  const marker = el.querySelector("[data-marker]");
  let lean = 0;

  const setLean = (next, { instant = false } = {}) => {
    lean = next;
    // lean +1 YES (left) … -1 NO (right) → percent 0..100 from left
    const pct = ((1 - lean) / 2) * 100;
    gsap.killTweensOf(marker);
    if (instant || prefersReducedMotion()) {
      marker.style.left = `${pct}%`;
    } else {
      gsap.to(marker, { left: `${pct}%`, duration: 0.45, ease: "power2.out" });
    }
  };

  return {
    el,
    update(index, { instant = false } = {}) {
      const value = meterLeanForIndex(index);
      if (value == null) {
        el.hidden = true;
        return;
      }
      el.hidden = false;
      setLean(value, { instant });
    },
    destroy() {
      el.remove();
    },
  };
}
