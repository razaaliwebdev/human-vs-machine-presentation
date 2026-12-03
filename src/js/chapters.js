import gsap from "gsap";
import { CHAPTERS } from "../data/chapters.js";
import { prefersReducedMotion } from "./animations.js";

export function createChapterBeats(root) {
  const el = document.createElement("div");
  el.className = "chapter-beat";
  el.hidden = true;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-modal", "true");
  el.innerHTML = `
    <div class="chapter-beat__card" data-card>
      <p class="chapter-beat__part" data-part></p>
      <h2 class="chapter-beat__title" data-title></h2>
      <p class="chapter-beat__sub" data-sub></p>
      <p class="chapter-beat__member" data-member></p>
    </div>
  `;
  root.appendChild(el);

  const part = el.querySelector("[data-part]");
  const title = el.querySelector("[data-title]");
  const sub = el.querySelector("[data-sub]");
  const member = el.querySelector("[data-member]");

  let active = false;
  let tl = null;
  let resolveWait = null;

  const finish = () => {
    if (!active) return;
    active = false;
    tl?.progress(1);
    tl?.kill();
    tl = null;
    el.hidden = true;
    gsap.set(el, { clearProps: "opacity" });
    if (resolveWait) {
      resolveWait();
      resolveWait = null;
    }
  };

  const skip = () => finish();

  const maybePlay = (index, direction) => {
    if (direction <= 0) return null;
    const chapter = CHAPTERS.find((c) => c.atIndex === index);
    if (!chapter) return null;

    part.textContent = chapter.part;
    title.textContent = chapter.title;
    sub.textContent = chapter.subtitle;
    member.textContent = chapter.member;
    el.hidden = false;
    active = true;

    if (prefersReducedMotion()) {
      return new Promise((resolve) => {
        resolveWait = resolve;
        window.setTimeout(finish, 400);
      });
    }

    return new Promise((resolve) => {
      resolveWait = resolve;
      tl?.kill();
      tl = gsap.timeline({
        onComplete: finish,
      });
      tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 });
      tl.to({}, { duration: 0.8 });
      tl.to(el, { autoAlpha: 0, duration: 0.2 });
    });
  };

  return {
    el,
    maybePlay,
    skip,
    get isActive() {
      return active;
    },
    destroy() {
      finish();
      el.remove();
    },
  };
}
