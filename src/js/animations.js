import gsap from "gsap";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function splitLines(element, lines) {
  if (!element) return [];

  element.textContent = "";
  const masks = lines.map((text) => {
    const mask = document.createElement("span");
    mask.className = "line-mask";
    mask.setAttribute("aria-hidden", "true");

    const inner = document.createElement("span");
    inner.className = "line-mask__inner";
    inner.textContent = text;

    mask.appendChild(inner);
    element.appendChild(mask);
    return inner;
  });

  const sr = document.createElement("span");
  sr.className = "sr-only";
  sr.textContent = lines.join(" ");
  element.appendChild(sr);

  return masks;
}

export function addFadeIn(tl, targets, position = "+=0", vars = {}) {
  const reduced = prefersReducedMotion();
  return tl.fromTo(
    targets,
    { autoAlpha: 0, y: reduced ? 0 : vars.y ?? 12 },
    {
      autoAlpha: 1,
      y: 0,
      duration: reduced ? 0.01 : vars.duration ?? 0.35,
      ease: vars.ease ?? "power2.out",
      stagger: reduced ? 0 : vars.stagger ?? 0,
    },
    position
  );
}

export function addRevealLines(tl, lineInners, position = "+=0", vars = {}) {
  const reduced = prefersReducedMotion();
  return tl.fromTo(
    lineInners,
    { yPercent: reduced ? 0 : 110, autoAlpha: reduced ? 1 : 0 },
    {
      yPercent: 0,
      autoAlpha: 1,
      duration: reduced ? 0.01 : vars.duration ?? 0.4,
      ease: vars.ease ?? "power3.out",
      stagger: reduced ? 0 : vars.stagger ?? 0.06,
    },
    position
  );
}

/** Fast interruptible slide crossfade (250–350ms). */
export function createSlideTransition(outgoing, incoming, direction = 1) {
  const reduced = prefersReducedMotion();
  const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

  if (reduced) {
    if (outgoing) gsap.set(outgoing, { autoAlpha: 0, x: 0 });
    gsap.set(incoming, { autoAlpha: 1, x: 0 });
    return tl;
  }

  const dur = 0.3;
  if (outgoing) {
    tl.to(outgoing, { autoAlpha: 0, x: -12 * direction, duration: dur }, 0);
  }
  tl.fromTo(
    incoming,
    { autoAlpha: 0, x: 12 * direction },
    { autoAlpha: 1, x: 0, duration: dur },
    0
  );

  return tl;
}
