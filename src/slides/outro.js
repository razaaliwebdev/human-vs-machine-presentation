import gsap from "gsap";
import { getSlide } from "../data/slides.content.js";
import { addFadeIn, addRevealLines, prefersReducedMotion, splitLines } from "../js/animations.js";

const content = getSlide(20);

export function createOutroSlide({ webgl } = {}) {
  const el = document.createElement("section");
  el.className = "slide slide--outro";
  el.dataset.slideIndex = "19";
  el.setAttribute("aria-label", content.title);

  el.innerHTML = `
    <div class="outro">
      <header class="slide-topbar slide-topbar--outro" data-outro-topbar>
        <div class="slide-topbar__brand">
          <span class="slide-topbar__mark" aria-hidden="true"></span>
          <span class="slide-topbar__brand-text">AI Presentation</span>
        </div>
        <div class="slide-topbar__center">Our Verdict</div>
        <div class="slide-topbar__right"></div>
      </header>

      <div class="outro__visual" aria-hidden="true">
        <div class="outro__rings">
          <div class="outro__ring outro__ring--human" data-ring-human></div>
          <div class="outro__ring outro__ring--ai" data-ring-ai></div>
          <div class="outro__intersection" data-ring-intersection></div>
        </div>
      </div>

      <div class="outro__content">
        <p class="outro__eyebrow" data-outro-eyebrow>Our Verdict</p>
        <h2 class="outro__headline" data-outro-headline></h2>
        <p class="outro__secondary" data-outro-secondary></p>
        <p class="outro__thanks" data-outro-thanks>${content.closing || "Thank you. Questions?"}</p>
        <p class="outro__qa" data-outro-qa>${content.advice || "Learn to work with AI."}</p>
      </div>
    </div>
  `;

  const headlineLines = splitLines(el.querySelector("[data-outro-headline]"), [
    "REPLACE TASKS? YES, ALREADY.",
    "REPLACE HUMAN INTELLIGENCE?",
  ]);

  const secondaryLines = splitLines(el.querySelector("[data-outro-secondary]"), [
    "NOT TODAY — AND “EVENTUALLY”",
    "IS STILL AN OPEN QUESTION.",
  ]);

  let seen = false;

  const enter = (_ctx, { firstHero = false } = {}) => {
    webgl?.clear?.();
    const topbar = el.querySelector("[data-outro-topbar]");
    const eyebrow = el.querySelector("[data-outro-eyebrow]");
    const human = el.querySelector("[data-ring-human]");
    const ai = el.querySelector("[data-ring-ai]");
    const intersection = el.querySelector("[data-ring-intersection]");
    const thanks = el.querySelector("[data-outro-thanks]");
    const qa = el.querySelector("[data-outro-qa]");
    const long = !seen || firstHero;
    seen = true;

    if (prefersReducedMotion()) {
      gsap.set([topbar, eyebrow, human, ai, intersection, thanks, qa], {
        autoAlpha: 1,
        x: 0,
        scale: 1,
      });
      gsap.set(human, { xPercent: -18 });
      gsap.set(ai, { xPercent: 18 });
      gsap.set(headlineLines, { autoAlpha: 1, yPercent: 0 });
      gsap.set(secondaryLines, { autoAlpha: 1, yPercent: 0 });
      return gsap.timeline();
    }

    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    if (long) {
      addFadeIn(tl, topbar, 0, { duration: 0.35, y: 8 });
      tl.fromTo(human, { autoAlpha: 0, xPercent: -55 }, { autoAlpha: 1, xPercent: -18, duration: 0.7 }, 0.05);
      tl.fromTo(ai, { autoAlpha: 0, xPercent: 55 }, { autoAlpha: 1, xPercent: 18, duration: 0.7 }, 0.12);
      tl.fromTo(intersection, { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 1, scale: 1, duration: 0.45 }, 0.55);
      addFadeIn(tl, eyebrow, 0.6, { duration: 0.28, y: 8 });
      addRevealLines(tl, headlineLines, 0.7, { duration: 0.45, stagger: 0.06 });
      addRevealLines(tl, secondaryLines, 0.9, { duration: 0.4, stagger: 0.06 });
      addFadeIn(tl, thanks, 1.1, { duration: 0.3, y: 8 });
      addFadeIn(tl, qa, 1.2, { duration: 0.28, y: 6 });
    } else {
      gsap.set([human, ai, intersection], { autoAlpha: 1 });
      gsap.set(human, { xPercent: -18 });
      gsap.set(ai, { xPercent: 18 });
      addFadeIn(tl, [topbar, eyebrow], 0, { duration: 0.25, y: 8, stagger: 0.04 });
      addRevealLines(tl, headlineLines, 0.08, { duration: 0.35, stagger: 0.05 });
      addRevealLines(tl, secondaryLines, 0.18, { duration: 0.3, stagger: 0.05 });
      addFadeIn(tl, [thanks, qa], 0.28, { duration: 0.25, y: 6, stagger: 0.04 });
    }

    return tl;
  };

  return {
    index: 19,
    el,
    steps: 1,
    enter,
    leave() {},
    goToStep() {},
    resize() {},
    dispose() {},
  };
}
