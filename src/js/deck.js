import gsap from "gsap";
import { PRESENTATION } from "../data/slides.content.js";
import { createSlideTransition, prefersReducedMotion } from "./animations.js";

/**
 * Interruptible deck engine.
 * - Never drops input: active timeline is force-completed, then next starts.
 * - Steps: Right advances step; after last step → next slide.
 * - Hash routing: #/slide-7
 */
export function createDeck({
  stage,
  slides,
  chrome,
  meter,
  chapters,
  notes,
  presenter,
  overview,
  help,
  blank,
}) {
  const ordered = [...slides].sort((a, b) => a.index - b.index);
  const byIndex = new Map(ordered.map((s) => [s.index, s]));

  let currentIndex = 0;
  let stepIndex = 0;
  let activeTl = null;
  let jumpBuffer = "";
  let jumpTimer = 0;
  let touchX = null;
  let navGen = 0;
  let pendingIndex = null;

  const ctx = () => ({
    index: currentIndex,
    step: stepIndex,
    reduced: prefersReducedMotion(),
    stage,
  });

  const finishActive = () => {
    if (!activeTl) return;
    const tl = activeTl;
    activeTl = null;
    try {
      tl.progress(1);
    } catch {
      /* ignore */
    }
    try {
      tl.kill();
    } catch {
      /* ignore */
    }
  };

  const setHash = (index) => {
    const hash = `#/slide-${index + 1}`;
    if (location.hash !== hash) {
      history.replaceState(null, "", hash);
    }
  };

  const parseHash = () => {
    const m = location.hash.match(/slide-(\d+)/i);
    if (!m) return null;
    const n = Number(m[1]);
    if (!Number.isFinite(n)) return null;
    return Math.min(Math.max(n - 1, 0), ordered.length - 1);
  };

  const publish = ({ instant = false } = {}) => {
    chrome?.update({ index: currentIndex, total: PRESENTATION.totalSlides });
    meter?.update(currentIndex, { instant });
    notes?.update(currentIndex);
    overview?.highlight(currentIndex);
    presenter?.publish({
      index: currentIndex,
      notesOpen: notes?.open,
    });
    setHash(currentIndex);
  };

  const setActiveClass = (index, { keepPrev = null } = {}) => {
    byIndex.forEach((slide, i) => {
      const on = i === index || i === keepPrev;
      slide.el.classList.toggle("is-active", on);
      if (on) slide.el.style.zIndex = i === index ? "3" : "2";
      else slide.el.style.zIndex = "1";
    });
  };

  const runEnter = (slide, { firstHero = false } = {}) => {
    if (!slide?.enter) return null;
    const result = slide.enter(ctx(), { firstHero });
    if (result && typeof result.progress === "function") return result;
    return null;
  };

  const applySlide = (nextIndex, prev, next, dir, { instant = false } = {}) => {
    currentIndex = nextIndex;
    stepIndex = 0;
    next?.goToStep?.(0, { instant: true });

    const reduced = prefersReducedMotion();
    if (instant || reduced) {
      setActiveClass(nextIndex);
      gsap.set(next.el, { autoAlpha: 1, x: 0 });
      if (prev && prev !== next) gsap.set(prev.el, { autoAlpha: 0, x: 0 });
      const enterTl = runEnter(next, { firstHero: nextIndex === 0 });
      enterTl?.progress(1);
      enterTl?.kill();
      publish({ instant: true });
      return;
    }

    const prevIndex = prev && prev !== next ? prev.index : null;
    setActiveClass(nextIndex, { keepPrev: prevIndex });

    const tl = gsap.timeline({
      onComplete: () => {
        if (activeTl === tl) activeTl = null;
        setActiveClass(nextIndex);
        if (prev && prev !== next) {
          gsap.set(prev.el, { autoAlpha: 0, x: 0, clearProps: "transform" });
        }
      },
    });
    activeTl = tl;

    tl.add(createSlideTransition(prev?.el, next.el, dir), 0);

    const enterTl = runEnter(next, { firstHero: nextIndex === 0 });
    if (enterTl) tl.add(enterTl, 0.05);

    publish({ instant });
  };

  const goTo = (nextIndex, { instant = false, direction = 1 } = {}) => {
    if (nextIndex < 0 || nextIndex >= ordered.length) return Promise.resolve();
    if (nextIndex === currentIndex && !instant) return Promise.resolve();
    if (nextIndex === pendingIndex) return Promise.resolve();

    const gen = ++navGen;

    // Skip chapter beat if navigating away to a different slide
    if (chapters?.isActive) chapters.skip();

    finishActive();

    const prev = byIndex.get(currentIndex);
    const next = byIndex.get(nextIndex);
    const dir = direction || (nextIndex > currentIndex ? 1 : -1);

    prev?.leave?.(ctx());

    // Chapter beat before revealing chapter-start slides (forward only).
    // Only await when a beat actually plays — keep normal nav synchronous
    // so rapid key repeat never drops frames between microtasks.
    const beat =
      !instant && dir > 0 ? chapters?.maybePlay(nextIndex, dir) : null;

    if (beat && typeof beat.then === "function") {
      pendingIndex = nextIndex;
      return beat.then(() => {
        if (gen !== navGen) {
          if (pendingIndex === nextIndex) pendingIndex = null;
          return;
        }
        pendingIndex = null;
        applySlide(nextIndex, prev, next, dir, { instant });
      });
    }

    pendingIndex = null;
    applySlide(nextIndex, prev, next, dir, { instant });
    return Promise.resolve();
  };

  const nextStepOrSlide = () => {
    if (chapters?.isActive) {
      chapters.skip();
      return;
    }
    if (blank?.open) {
      blank.close();
      return;
    }
    if (help?.open) {
      help.close();
      return;
    }
    if (overview?.open) {
      overview.close();
      return;
    }

    finishActive();
    const slide = byIndex.get(currentIndex);
    const steps = Math.max(1, slide?.steps ?? 1);

    if (stepIndex < steps - 1) {
      stepIndex += 1;
      slide?.goToStep?.(stepIndex, { instant: false });
      presenter?.publish({ index: currentIndex, notesOpen: notes?.open });
      return;
    }

    goTo(currentIndex + 1, { direction: 1 });
  };

  const prevStepOrSlide = () => {
    if (chapters?.isActive) {
      chapters.skip();
      return;
    }
    if (blank?.open) {
      blank.close();
      return;
    }
    if (help?.open) {
      help.close();
      return;
    }
    if (overview?.open) {
      overview.close();
      return;
    }

    finishActive();
    const slide = byIndex.get(currentIndex);
    const steps = Math.max(1, slide?.steps ?? 1);

    if (stepIndex > 0) {
      stepIndex -= 1;
      slide?.goToStep?.(stepIndex, { instant: false });
      presenter?.publish({ index: currentIndex, notesOpen: notes?.open });
      return;
    }

    goTo(currentIndex - 1, { direction: -1 });
  };

  const isEditable = (target) => {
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
    if (isEditable(event.target)) return;

    // Any key skips chapter beat only — pending goTo then reveals that slide.
    if (chapters?.isActive) {
      event.preventDefault();
      chapters.skip();
      return;
    }

    const key = event.key;
    if (key === " " && event.target instanceof Element &&
        event.target.closest(".chrome__button")) return;

    if (/^[0-9]$/.test(key)) {
      jumpBuffer += key;
      window.clearTimeout(jumpTimer);
      jumpTimer = window.setTimeout(() => {
        jumpBuffer = "";
      }, 900);
      return;
    }

    if (key === "Enter" && jumpBuffer) {
      event.preventDefault();
      const n = Number(jumpBuffer);
      jumpBuffer = "";
      if (n >= 1 && n <= ordered.length) goTo(n - 1, { instant: true });
      return;
    }

    switch (key) {
      case "ArrowRight":
      case " ":
      case "PageDown":
        event.preventDefault();
        nextStepOrSlide();
        break;
      case "ArrowLeft":
      case "PageUp":
        event.preventDefault();
        prevStepOrSlide();
        break;
      case "Home":
        event.preventDefault();
        goTo(0, { instant: true });
        break;
      case "End":
        event.preventDefault();
        goTo(ordered.length - 1, { instant: true });
        break;
      case "f":
      case "F":
        event.preventDefault();
        chrome?.toggleFullscreen?.();
        break;
      case "n":
      case "N":
        event.preventDefault();
        notes?.toggle();
        presenter?.publish({ index: currentIndex, notesOpen: notes?.open });
        break;
      case "p":
      case "P":
        event.preventDefault();
        presenter?.openWindow();
        presenter?.publish({ index: currentIndex, notesOpen: notes?.open });
        break;
      case "o":
      case "O":
        event.preventDefault();
        overview?.toggle();
        overview?.highlight(currentIndex);
        break;
      case "b":
      case "B":
        event.preventDefault();
        blank?.toggle();
        break;
      case "?":
        event.preventDefault();
        help?.toggle();
        break;
      case "Escape":
        if (blank?.open) blank.close();
        else if (help?.open) help.close();
        else if (overview?.open) overview.close();
        else if (notes?.open) notes.setOpen(false);
        else if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
        break;
      default:
        break;
    }
  };

  const onTouchStart = (event) => {
    touchX = event.changedTouches?.[0]?.clientX ?? null;
  };
  const onTouchEnd = (event) => {
    if (touchX == null) return;
    const x = event.changedTouches?.[0]?.clientX ?? touchX;
    const dx = x - touchX;
    touchX = null;
    if (Math.abs(dx) < 48) return;
    if (dx < 0) nextStepOrSlide();
    else prevStepOrSlide();
  };

  const onHash = () => {
    const idx = parseHash();
    if (idx == null || idx === currentIndex) return;
    goTo(idx, { instant: true });
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("hashchange", onHash);
  stage.addEventListener("touchstart", onTouchStart, { passive: true });
  stage.addEventListener("touchend", onTouchEnd, { passive: true });

  // Mount slides
  ordered.forEach((slide) => {
    stage.appendChild(slide.el);
    gsap.set(slide.el, { autoAlpha: 0 });
  });

  const boot = parseHash() ?? 0;
  currentIndex = boot;
  setActiveClass(boot);
  gsap.set(byIndex.get(boot).el, { autoAlpha: 1, x: 0 });
  const enterTl = runEnter(byIndex.get(boot), { firstHero: boot === 0 });
  if (prefersReducedMotion()) {
    enterTl?.progress(1);
    enterTl?.kill();
  } else {
    activeTl = enterTl;
  }
  publish();

  return {
    next: nextStepOrSlide,
    prev: prevStepOrSlide,
    goTo,
    getCurrentIndex: () => currentIndex,
    destroy() {
      finishActive();
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHash);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchend", onTouchEnd);
    },
  };
}
