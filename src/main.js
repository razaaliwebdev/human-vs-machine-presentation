import "./styles/main.css";
import { createStage } from "./js/stage.js";
import { createDeck } from "./js/deck.js";
import { createChrome } from "./js/chrome.js";
import { createVerdictMeter } from "./js/meter.js";
import { createChapterBeats } from "./js/chapters.js";
import { createNotesPanel, createPresenterBridge } from "./js/presenter.js";
import { createHelpOverlay } from "./js/help.js";
import { createOverview } from "./js/overview.js";
import { createBlankScreen } from "./js/blank.js";
import { createSharedWebGL } from "./js/webgl.js";
import { createHeroSlide } from "./slides/hero.js";
import { createMiddleSlides } from "./slides/content-slide.js";
import { createOutroSlide } from "./slides/outro.js";

function init() {
  const app = document.getElementById("app");
  if (!app) throw new Error("#app not found");

  const stageApi = createStage(app);
  const { stage, shell } = stageApi;
  let deck;

  // UI overlays live on the stage so they scale with the 1920×1080 frame.
  const webgl = createSharedWebGL(stage);
  const chrome = createChrome(stage, {
    onPrevious: () => deck.prev(),
    onNext: () => deck.next(),
  });
  const meter = createVerdictMeter(stage);
  const chapters = createChapterBeats(stage);
  const notes = createNotesPanel(stage);
  const help = createHelpOverlay(stage);
  const blank = createBlankScreen(stage);
  const presenter = createPresenterBridge();

  const hero = createHeroSlide({ webgl });
  const middle = createMiddleSlides({ webgl });
  const outro = createOutroSlide({ webgl });
  const slides = [hero, ...middle, outro];

  const overview = createOverview(stage, {
    onJump: (index) => deck?.goTo(index, { instant: true }),
  });

  deck = createDeck({
    stage,
    slides,
    chrome,
    meter,
    chapters,
    notes,
    presenter,
    overview,
    help,
    blank,
  });

  const onResize = () => {
    stageApi.fit();
    webgl.resize();
    slides.forEach((slide) => slide.resize?.());
  };
  window.addEventListener("resize", onResize, { passive: true });

  window.__presentation = {
    deck,
    slides,
    stage: stageApi,
    chrome,
    shell,
    webgl,
  };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
