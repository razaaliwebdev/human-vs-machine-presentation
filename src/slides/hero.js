import gsap from "gsap";
import { PRESENTATION, getSlide } from "../data/slides.content.js";
import { addFadeIn, addRevealLines, prefersReducedMotion, splitLines } from "../js/animations.js";
import { HERO_ART_SRC } from "../js/hero-art.js";
import { createPointerParallax } from "../js/interactions.js";
import { sceneParticles } from "../js/webgl.js";

const content = getSlide(1);

export function createHeroSlide({ webgl } = {}) {
  const el = document.createElement("section");
  el.className = "slide slide--hero";
  el.dataset.slideIndex = "0";
  el.setAttribute("aria-label", content.title);

  const agendaText = (content.agenda || PRESENTATION.agenda).join(" · ");

  el.innerHTML = `
    <div class="hero">
      <div class="hero__art" data-hero-art>
        <img
          class="hero__art-img"
          src="${HERO_ART_SRC}"
          alt="Fictional human and humanoid robot facing each other"
          decoding="async"
          loading="eager"
          data-hero-img
        />
      </div>

      <div class="hero__art-fallback placeholder-asset" data-hero-fallback hidden>
        <strong>Hero artwork missing</strong>
        <span>Add an image to src/assets/images/</span>
      </div>

      <header class="hero__top" data-hero-topbar>
        <div class="hero__brand">
          <span class="hero__mark" aria-hidden="true"></span>
          <span>AI Presentation</span>
        </div>
      </header>

      <div class="hero__content">
        <div class="hero__content-inner" data-hero-copy>
          <p class="hero__eyebrow" data-hero-eyebrow>Artificial Intelligence</p>
          <h1 class="hero__title" data-hero-title></h1>
          <p class="hero__subtitle" data-hero-subtitle>${content.subtitle}</p>
          <p class="hero__meta" data-hero-meta>
            ${PRESENTATION.groupName}
            <span aria-hidden="true"> · </span>
            ${content.tagline || PRESENTATION.tagline}
          </p>
          <p class="hero__agenda" data-hero-agenda>${agendaText}</p>
        </div>
      </div>
    </div>
  `;

  const primaryImg = el.querySelector("[data-hero-img]");
  const art = el.querySelector("[data-hero-art]");
  const fallback = el.querySelector("[data-hero-fallback]");

  primaryImg?.addEventListener("error", () => {
    if (art) art.hidden = true;
    if (fallback) fallback.hidden = false;
  });

  const titleLines = splitLines(el.querySelector("[data-hero-title]"), [
    "WILL MACHINES",
    "EVENTUALLY REPLACE",
    "HUMAN INTELLIGENCE?",
  ]);

  let parallax = null;
  let seen = false;

  const canUseEffects = () => !prefersReducedMotion();

  const enableParallax = () => {
    parallax?.destroy?.();
    if (!canUseEffects()) return;
    parallax = createPointerParallax(el, [
      { el: el.querySelector("[data-hero-copy]"), depth: 1.5 },
    ]);
  };

  const enter = (_ctx, { firstHero = false } = {}) => {
    const topbar = el.querySelector("[data-hero-topbar]");
    const artImg = el.querySelector("[data-hero-img]");
    const eyebrow = el.querySelector("[data-hero-eyebrow]");
    const subtitle = el.querySelector("[data-hero-subtitle]");
    const meta = el.querySelector("[data-hero-meta]");
    const agenda = el.querySelector("[data-hero-agenda]");

    webgl?.setScene(canUseEffects() ? sceneParticles : null);

    const long = firstHero || !seen;
    seen = true;

    if (prefersReducedMotion()) {
      gsap.set([topbar, artImg, eyebrow, subtitle, meta, agenda, ...titleLines], {
        autoAlpha: 1,
        x: 0,
        y: 0,
        yPercent: 0,
      });
      return gsap.timeline();
    }

    const tl = gsap.timeline({
      defaults: { ease: "power2.out" },
      onComplete: enableParallax,
    });

    if (long) {
      tl.fromTo(artImg, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.7 }, 0);
      addFadeIn(tl, topbar, 0.2, { duration: 0.35, y: 8 });
      addFadeIn(tl, eyebrow, 0.3, { duration: 0.3, y: 8 });
      addRevealLines(tl, titleLines, 0.4, { duration: 0.55, stagger: 0.08 });
      addFadeIn(tl, subtitle, 0.7, { duration: 0.3, y: 8 });
      addFadeIn(tl, meta, 0.8, { duration: 0.28, y: 6 });
      addFadeIn(tl, agenda, 0.9, { duration: 0.28, y: 6 });
    } else {
      gsap.set(artImg, { autoAlpha: 1 });
      addFadeIn(tl, [topbar, eyebrow], 0, { duration: 0.25, y: 8, stagger: 0.04 });
      addRevealLines(tl, titleLines, 0.08, { duration: 0.35, stagger: 0.05 });
      addFadeIn(tl, [subtitle, meta, agenda], 0.2, { duration: 0.25, y: 6, stagger: 0.04 });
    }

    return tl;
  };

  const leave = () => {
    parallax?.destroy?.();
    parallax = null;
    webgl?.clear?.();
  };

  return {
    index: 0,
    el,
    steps: 1,
    enter,
    leave,
    goToStep() {},
    resize() {
      webgl?.resize?.();
    },
    dispose() {
      leave();
    },
  };
}
