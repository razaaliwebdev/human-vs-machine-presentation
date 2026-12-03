import { getSlide, PRESENTATION } from "../data/slides.content.js";

const CHANNEL = "ai-presentation-deck";

export function createNotesPanel(root) {
  const el = document.createElement("aside");
  el.className = "notes-panel";
  el.hidden = true;
  el.setAttribute("aria-label", "Speaker notes");
  el.innerHTML = `
    <p class="notes-panel__label">Speaker notes</p>
    <div class="notes-panel__body" data-body></div>
  `;
  root.appendChild(el);
  const body = el.querySelector("[data-body]");

  return {
    el,
    get open() {
      return !el.hidden;
    },
    toggle() {
      el.hidden = !el.hidden;
      return !el.hidden;
    },
    setOpen(value) {
      el.hidden = !value;
    },
    update(index) {
      const slide = getSlide(index + 1);
      if (!slide) {
        body.innerHTML = "<p>No notes.</p>";
        return;
      }
      const lines = (slide.script || []).map((s) => `<p>${escape(s)}</p>`).join("");
      const tip = slide.tip ? `<p class="notes-panel__tip">${escape(slide.tip)}</p>` : "";
      body.innerHTML = `<h3>${escape(slide.title)}</h3>${lines}${tip}`;
    },
    destroy() {
      el.remove();
    },
  };
}

function escape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export function createPresenterBridge() {
  let channel = null;
  try {
    channel = new BroadcastChannel(CHANNEL);
  } catch {
    channel = null;
  }

  const startedAt = Date.now();
  let presenterWin = null;

  const publish = (state) => {
    const payload = {
      type: "deck-state",
      index: state.index,
      total: PRESENTATION.totalSlides,
      slide: getSlide(state.index + 1),
      next: getSlide(state.index + 2),
      elapsedMs: Date.now() - startedAt,
      notesOpen: state.notesOpen,
    };
    channel?.postMessage(payload);
  };

  return {
    publish,
    openWindow() {
      if (presenterWin && !presenterWin.closed) {
        presenterWin.focus();
        return presenterWin;
      }
      presenterWin = window.open(
        new URL("./presenter.html", document.baseURI).href,
        "ai-presenter",
        "width=960,height=720,menubar=no,toolbar=no"
      );
      return presenterWin;
    },
    destroy() {
      channel?.close();
    },
  };
}

export { CHANNEL };
