import { CHANNEL } from "./presenter.js";

const timerEl = document.querySelector("[data-timer]");
const nowTitle = document.querySelector("[data-now-title]");
const nowMeta = document.querySelector("[data-now-meta]");
const nowNotes = document.querySelector("[data-now-notes]");
const nextTitle = document.querySelector("[data-next-title]");
const nextMeta = document.querySelector("[data-next-meta]");
const status = document.querySelector("[data-status]");

const fmt = (ms) => {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
};

let channel;
try {
  channel = new BroadcastChannel(CHANNEL);
} catch {
  status.textContent = "BroadcastChannel unavailable in this browser.";
}

channel?.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "deck-state") return;

  status.hidden = true;
  timerEl.textContent = fmt(data.elapsedMs || 0);

  const slide = data.slide;
  const next = data.next;

  nowTitle.textContent = slide?.title || "—";
  nowMeta.textContent = slide
    ? `Slide ${String(data.index + 1).padStart(2, "0")} / ${String(data.total).padStart(2, "0")} · Member ${slide.member} · ${slide.section}`
    : "";
  nowNotes.innerHTML = (slide?.script || [])
    .map((line) => `<p>${line}</p>`)
    .concat(slide?.tip ? [`<p class="tip">${slide.tip}</p>`] : [])
    .join("");

  nextTitle.textContent = next?.title || "End";
  nextMeta.textContent = next
    ? `Slide ${String(data.index + 2).padStart(2, "0")} · ${next.section}`
    : "No more slides";
});
