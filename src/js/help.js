export function createHelpOverlay(root) {
  const el = document.createElement("div");
  el.className = "help-overlay";
  el.hidden = true;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", "Keyboard shortcuts");
  el.innerHTML = `
    <div class="help-overlay__card">
      <h2>Shortcuts</h2>
      <ul>
        <li><kbd>→</kbd> <kbd>Space</kbd> <kbd>PageDown</kbd> Next step / slide</li>
        <li><kbd>←</kbd> <kbd>PageUp</kbd> Previous step / slide</li>
        <li><kbd>Home</kbd> / <kbd>End</kbd> First / last</li>
        <li><kbd>1</kbd>–<kbd>9</kbd> then <kbd>Enter</kbd> Jump to slide</li>
        <li><kbd>F</kbd> Fullscreen</li>
        <li><kbd>N</kbd> Notes</li>
        <li><kbd>P</kbd> Presenter window</li>
        <li><kbd>O</kbd> Overview</li>
        <li><kbd>B</kbd> Blank screen</li>
        <li><kbd>?</kbd> This help</li>
        <li><kbd>Esc</kbd> Close overlays / exit fullscreen</li>
      </ul>
      <p class="help-overlay__hint">N notes · hold arrows to skim the deck</p>
    </div>
  `;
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
