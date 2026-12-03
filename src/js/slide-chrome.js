export function buildTopbar({ section }) {
  return `
    <header class="slide-topbar slide-topbar--content" data-slide-topbar>
      <div class="slide-topbar__brand">
        <span class="slide-topbar__mark" aria-hidden="true"></span>
        <span class="slide-topbar__brand-text">AI Presentation</span>
      </div>
      <div class="slide-topbar__center">${section || "The Human × Machine Debate"}</div>
      <div class="slide-topbar__right"></div>
    </header>
  `;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
