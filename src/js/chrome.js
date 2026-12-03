import { createIcons, ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide";
import { PRESENTATION } from "../data/slides.content.js";

/**
 * Slide navigation, counter, progress bar, and fullscreen control.
 */
export function createChrome(root, { onPrevious, onNext }) {
  const el = document.createElement("div");
  el.className = "chrome";
  el.innerHTML = `
    <div class="chrome__progress" aria-hidden="true">
      <div class="chrome__progress-bar" data-progress></div>
    </div>

    <div class="chrome__bar" data-chrome-bar>
      <div class="chrome__left">
        <span class="chrome__counter" data-counter aria-live="polite">01 / 20</span>
      </div>
      <div class="chrome__right">
        <button type="button" class="chrome__button" data-previous aria-label="Previous slide or step">
          <i data-lucide="chevron-left"></i>
        </button>
        <button type="button" class="chrome__button" data-next aria-label="Next slide or step">
          <i data-lucide="chevron-right"></i>
        </button>
        <button type="button" class="chrome__button chrome__fs" data-fullscreen aria-label="Toggle fullscreen">
          <i data-lucide="maximize"></i>
        </button>
      </div>
    </div>

    <p class="chrome__hint" data-hero-hint hidden>Press → to begin</p>
    <p class="chrome__notes-toast" data-notes-toast hidden>N notes</p>
  `;

  root.appendChild(el);

  const progress = el.querySelector("[data-progress]");
  const counter = el.querySelector("[data-counter]");
  const previousBtn = el.querySelector("[data-previous]");
  const nextBtn = el.querySelector("[data-next]");
  const fsBtn = el.querySelector("[data-fullscreen]");
  const bar = el.querySelector("[data-chrome-bar]");
  const hint = el.querySelector("[data-hero-hint]");
  const toast = el.querySelector("[data-notes-toast]");

  const paintIcons = () => {
    createIcons({
      icons: { ChevronLeft, ChevronRight, Maximize, Minimize },
      attrs: { "stroke-width": 1.6, "aria-hidden": "true" },
      root: el,
    });
  };
  paintIcons();

  let idleTimer = 0;
  let idle = false;

  const setIdle = (value) => {
    idle = value;
    el.classList.toggle("is-idle", idle);
    document.documentElement.classList.toggle("cursor-idle", idle);
  };

  const bump = () => {
    setIdle(false);
    window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(() => setIdle(true), 2500);
  };

  const onMove = () => bump();
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("keydown", bump);
  bump();

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const onFsChange = () => {
    fsBtn.innerHTML = document.fullscreenElement
      ? '<i data-lucide="minimize"></i>'
      : '<i data-lucide="maximize"></i>';
    fsBtn.setAttribute(
      "aria-label",
      document.fullscreenElement ? "Exit fullscreen" : "Toggle fullscreen"
    );
    paintIcons();
  };

  fsBtn.addEventListener("click", toggleFullscreen);
  previousBtn.addEventListener("click", onPrevious);
  nextBtn.addEventListener("click", onNext);
  document.addEventListener("fullscreenchange", onFsChange);

  // First-load notes toast
  toast.hidden = false;
  window.setTimeout(() => {
    toast.hidden = true;
  }, 3000);

  return {
    el,
    update({ index, total = PRESENTATION.totalSlides }) {
      const display = String(index + 1).padStart(2, "0");
      const tot = String(total).padStart(2, "0");
      counter.textContent = `${display} / ${tot}`;
      previousBtn.disabled = index === 0;
      nextBtn.disabled = index >= total - 1;
      const p = total <= 1 ? 1 : index / (total - 1);
      progress.style.width = `${Math.max(p, 0.04) * 100}%`;
      hint.hidden = index !== 0;
      bar.classList.toggle("is-hero", index === 0);
      progress.parentElement?.classList.toggle("is-hero", index === 0);
    },
    toggleFullscreen,
    destroy() {
      window.clearTimeout(idleTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", bump);
      fsBtn.removeEventListener("click", toggleFullscreen);
      previousBtn.removeEventListener("click", onPrevious);
      nextBtn.removeEventListener("click", onNext);
      document.removeEventListener("fullscreenchange", onFsChange);
      el.remove();
    },
  };
}
