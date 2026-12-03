export function createBlankScreen(root) {
  const el = document.createElement("div");
  el.className = "blank-screen";
  el.hidden = true;
  el.setAttribute("aria-hidden", "true");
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
    destroy() {
      el.remove();
    },
  };
}
