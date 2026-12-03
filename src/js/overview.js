import { slides as contentSlides } from "../data/slides.content.js";

export function createOverview(root, { onJump }) {
  const el = document.createElement("div");
  el.className = "overview";
  el.hidden = true;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Slide overview");

  const grid = document.createElement("div");
  grid.className = "overview__grid";

  contentSlides.forEach((slide) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "overview__card";
    btn.dataset.index = String(slide.id - 1);
    btn.innerHTML = `
      <span class="overview__num">${String(slide.id).padStart(2, "0")}</span>
      <span class="overview__title">${slide.title}</span>
    `;
    btn.addEventListener("click", () => {
      onJump?.(slide.id - 1);
      el.hidden = true;
    });
    grid.appendChild(btn);
  });

  el.appendChild(grid);
  root.appendChild(el);

  return {
    el,
    get open() {
      return !el.hidden;
    },
    toggle() {
      el.hidden = !el.hidden;
    },
    close() {
      el.hidden = true;
    },
    highlight(index) {
      grid.querySelectorAll(".overview__card").forEach((card) => {
        card.classList.toggle("is-active", Number(card.dataset.index) === index);
      });
    },
    destroy() {
      el.remove();
    },
  };
}
