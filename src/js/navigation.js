import gsap from "gsap";
import { createIcons, ChevronLeft, ChevronRight, Maximize, Minimize } from "lucide";
import { createSlideTransition, prefersReducedMotion } from "./animations.js";

import { PRESENTATION } from "../data/slides.content.js";

const TOTAL_SLIDES = PRESENTATION.totalSlides; // 20 slides (indices 0–19)
const LAST_INDEX = TOTAL_SLIDES - 1;

/**
 * Navigation only moves between registered (implemented) slides.
 * Future slides register via registerSlide(index, { el, onEnter, onLeave }).
 */
export function createNavigation({ stage, slides }) {
  const registry = new Map();
  slides.forEach((slide) => {
    registry.set(slide.index, slide);
  });

  const implemented = [...registry.keys()].sort((a, b) => a - b);
  let currentPos = 0;
  let transitioning = false;

  const counterCurrent = document.querySelector(".global-nav__current");
  const counterTotal = document.querySelector(".global-nav__total");
  const progressBar = document.getElementById("progress-bar");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnFullscreen = document.getElementById("btn-fullscreen");

  if (counterTotal) {
    counterTotal.textContent = String(TOTAL_SLIDES).padStart(2, "0");
  }

  const refreshIcons = () => {
    createIcons({
      icons: { ChevronLeft, ChevronRight, Maximize, Minimize },
      attrs: { "stroke-width": 1.6, "aria-hidden": "true" },
    });
  };

  /** Display as 01–20 while registry uses 0–19. */
  const formatIndex = (index) => String(index + 1).padStart(2, "0");

  const updateChrome = () => {
    const index = implemented[currentPos];
    if (counterCurrent) counterCurrent.textContent = formatIndex(index);

    document.querySelectorAll("[data-slide-counter]").forEach((node) => {
      node.textContent = `${formatIndex(index)} / ${String(TOTAL_SLIDES).padStart(2, "0")}`;
    });

    if (progressBar) {
      const progress = implemented.length <= 1 ? 1 : currentPos / (implemented.length - 1);
      progressBar.style.width = `${Math.max(progress, 0.08) * 100}%`;
    }

    if (btnPrev) btnPrev.disabled = currentPos <= 0;
    if (btnNext) btnNext.disabled = currentPos >= implemented.length - 1;
  };

  const setActiveClasses = (nextIndex) => {
    registry.forEach((slide, index) => {
      slide.el.classList.toggle("is-active", index === nextIndex);
    });
  };

  const goToPos = async (nextPos, { instant = false } = {}) => {
    if (nextPos < 0 || nextPos >= implemented.length) return;
    if (nextPos === currentPos && !instant) return;
    if (transitioning) return;

    const prevIndex = implemented[currentPos];
    const nextIndex = implemented[nextPos];
    const prevSlide = registry.get(prevIndex);
    const nextSlide = registry.get(nextIndex);
    const direction = nextPos > currentPos ? 1 : -1;

    transitioning = true;

    if (prevSlide?.onLeave) prevSlide.onLeave();

    if (!instant && prevSlide && nextSlide && !prefersReducedMotion()) {
      nextSlide.el.classList.add("is-active");
      await new Promise((resolve) => {
        createSlideTransition(prevSlide.el, nextSlide.el, direction).eventCallback(
          "onComplete",
          () => {
            prevSlide.el.classList.remove("is-active");
            gsap.set([prevSlide.el, nextSlide.el], { clearProps: "opacity,visibility,transform" });
            resolve();
          }
        );
      });
    } else {
      setActiveClasses(nextIndex);
    }

    currentPos = nextPos;
    updateChrome();
    // Visibility can be instant on boot; slide intros still animate.
    if (nextSlide?.onEnter) nextSlide.onEnter({ instant: false });
    transitioning = false;
  };

  const next = () => goToPos(currentPos + 1);
  const prev = () => goToPos(currentPos - 1);
  const first = () => goToPos(0);
  const last = () => goToPos(implemented.length - 1);

  const isEditableTarget = (target) => {
    if (!(target instanceof Element)) return false;
    const tag = target.tagName;
    return (
      target.isContentEditable ||
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT"
    );
  };

  const onKeyDown = (event) => {
    if (isEditableTarget(event.target)) return;

    switch (event.key) {
      case "ArrowRight":
      case " ":
      case "Spacebar":
        event.preventDefault();
        next();
        break;
      case "ArrowLeft":
        event.preventDefault();
        prev();
        break;
      case "Home":
        event.preventDefault();
        first();
        break;
      case "End":
        event.preventDefault();
        last();
        break;
      case "f":
      case "F":
        event.preventDefault();
        toggleFullscreen();
        break;
      case "n":
      case "N":
        event.preventDefault();
        toggleSpeakerNotes();
        break;
      case "Escape":
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
        break;
      default:
        break;
    }
  };

  const toggleSpeakerNotes = () => {
    const active = registry.get(implemented[currentPos]);
    const notes = active?.el?.querySelector("[data-speaker-notes]");
    if (notes) notes.hidden = !notes.hidden;
  };

  const toggleFullscreen = () => {
    const root = document.documentElement;
    if (!document.fullscreenElement) {
      root.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const onFullscreenChange = () => {
    if (!btnFullscreen) return;
    btnFullscreen.innerHTML = document.fullscreenElement
      ? '<i data-lucide="minimize"></i>'
      : '<i data-lucide="maximize"></i>';
    btnFullscreen.setAttribute(
      "aria-label",
      document.fullscreenElement ? "Exit fullscreen" : "Toggle fullscreen"
    );
    refreshIcons();
  };

  btnPrev?.addEventListener("click", prev);
  btnNext?.addEventListener("click", next);
  btnFullscreen?.addEventListener("click", toggleFullscreen);
  window.addEventListener("keydown", onKeyDown);
  document.addEventListener("fullscreenchange", onFullscreenChange);

  refreshIcons();
  goToPos(0, { instant: true });

  return {
    registerSlide(index, slide) {
      registry.set(index, slide);
      implemented.length = 0;
      implemented.push(...[...registry.keys()].sort((a, b) => a - b));
      updateChrome();
    },
    next,
    prev,
    first,
    last,
    getCurrentIndex: () => implemented[currentPos],
    destroy() {
      btnPrev?.removeEventListener("click", prev);
      btnNext?.removeEventListener("click", next);
      btnFullscreen?.removeEventListener("click", toggleFullscreen);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    },
  };
}

export { TOTAL_SLIDES, LAST_INDEX };
