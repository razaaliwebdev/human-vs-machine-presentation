import gsap from "gsap";
import { getSlide } from "../data/slides.content.js";
import { addFadeIn, prefersReducedMotion } from "../js/animations.js";
import { escapeHtml } from "../js/slide-chrome.js";
import {
  iconApps,
  iconArtA,
  iconArtB,
  iconBerry,
  iconFacets,
  iconForecast,
  iconGenGrid,
  iconPakistan,
  iconTokens,
  iconVenn,
} from "../js/visuals.js";
import { sceneCurve, sceneNetwork } from "../js/webgl.js";

function list(items, className = "c-list") {
  return `<ul class="${className}">${items
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("")}</ul>`;
}

function metaRow(content) {
  const bits = [];
  if (content.keyIdea) {
    bits.push(`<p class="c-key"><span>Key idea</span>${escapeHtml(content.keyIdea)}</p>`);
  }
  if (content.quickFact) {
    bits.push(`<p class="c-fact"><span>Quick fact</span>${escapeHtml(content.quickFact)}</p>`);
  }
  if (content.rule) {
    bits.push(`<p class="c-rule"><span>Rule</span>${escapeHtml(content.rule)}</p>`);
  }
  if (content.source) {
    bits.push(`<p class="c-source">${escapeHtml(content.source)}</p>`);
  }
  if (content.handoff) {
    bits.push(`<p class="c-handoff">${escapeHtml(content.handoff)}</p>`);
  }
  if (content.teaser) {
    bits.push(`<p class="c-teaser">${escapeHtml(content.teaser)}</p>`);
  }
  if (content.careful) {
    bits.push(`<p class="c-careful">${escapeHtml(content.careful)}</p>`);
  }
  return bits.join("");
}

function header(content) {
  return `
    <p class="c-eyebrow" data-anim>Member ${content.member} · ${escapeHtml(content.section)}</p>
    <h2 class="c-title" data-anim>${escapeHtml(content.title)}</h2>
  `;
}

/** Layout recipes — each slide should feel compositionally different. */
function renderLayout(content) {
  switch (content.id) {
    case 2:
      return {
        layout: "layout-immersive",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-immersive__main" data-anim-main>
            <p class="c-lede c-lede--xl">${escapeHtml(content.onSlide)}</p>
            <div class="layout-immersive__row">
              <div class="layout-immersive__copy">
                <p class="c-label">${escapeHtml(content.lead)}</p>
                ${list(content.bullets, "c-list c-list--dense")}
              </div>
              <aside class="viz-panel" aria-hidden="false">
                ${iconApps()}
                <p class="viz-caption">Everyday AI · illustrative UI</p>
              </aside>
            </div>
          </div>`,
      };

    case 3: {
      const facets = content.bullets.map((b) => b.split(":")[0]);
      return {
        layout: "layout-orbit",
        scene: sceneNetwork,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-orbit__main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="layout-orbit__grid">
              <aside class="viz-panel viz-panel--center">${iconFacets(facets)}</aside>
              <div class="c-cards c-cards--2 c-cards--flush">
                ${content.bullets
                  .map((item) => {
                    const [title, ...rest] = item.split(":");
                    return `<article class="c-card c-card--quiet"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(rest.join(":").trim())}</p></article>`;
                  })
                  .join("")}
              </div>
            </div>
            ${metaRow(content)}
          </div>`,
      };
    }

    case 4: {
      return {
        layout: "layout-ladder",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-ladder__main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="layout-ladder__row">
              <div class="c-levels c-levels--stack">
                ${content.levels
                  .map((level) => {
                    const isHere = level.name === "Narrow AI";
                    return `
                  <article class="c-level ${isHere ? "is-here" : ""}">
                    ${isHere ? '<span class="c-level__badge">We are here</span>' : ""}
                    <h3>${escapeHtml(level.name)}</h3>
                    <p>${escapeHtml(level.detail)}</p>
                    <p class="c-level__examples">${escapeHtml(level.examples)}</p>
                  </article>`;
                  })
                  .join("")}
              </div>
              <aside class="viz-panel c-capability">
                <h3>What exists today?</h3>
                <ol>${content.capability.map(({ label, status }) =>
                  `<li><strong>${escapeHtml(label)}</strong><span>${escapeHtml(status)}</span></li>`
                ).join("")}</ol>
              </aside>
            </div>
            <div class="layout-ladder__meta">
              <p class="c-note">${escapeHtml(content.note)}</p>
              ${metaRow(content)}
            </div>
          </div>`,
      };
    }

    case 5:
      return {
        layout: "layout-pipeline",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-pipeline__main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-flow c-flow--stage">
              ${content.flow
                .map(
                  (step, i) =>
                    `<div class="c-flow__step"><span>${String(i + 1).padStart(2, "0")}</span><p>${escapeHtml(step)}</p></div>${
                      i < content.flow.length - 1
                        ? '<span class="c-flow__arrow" aria-hidden="true">→</span>'
                        : ""
                    }`
                )
                .join("")}
            </div>
            <p class="c-example">Example: ${escapeHtml(content.example)}</p>
            <div class="viz-panel viz-panel--wide">${iconTokens()}</div>
            <div class="c-glossary">
              ${content.glossary
                .map(
                  (g) =>
                    `<div class="c-glossary__item"><strong>${escapeHtml(g.term)}</strong><p>${escapeHtml(g.def)}</p></div>`
                )
                .join("")}
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 6:
      return {
        layout: "layout-spine",
        scene: sceneCurve,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-spine__main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-timeline c-timeline--spine">
              ${content.milestones
                .map(
                  (m) => `
                <article class="c-timeline__item">
                  <span class="c-timeline__year">${escapeHtml(m.year)}</span>
                  <h3>${escapeHtml(m.title)}</h3>
                  <p>${escapeHtml(m.text)}</p>
                </article>`
                )
                .join("")}
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 7:
      return {
        layout: "layout-wins",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-cards c-cards--2 c-cards--tall">
              ${content.bullets
                .map((item) => {
                  const [title, ...rest] = item.split(":");
                  return `<article class="c-card c-card--feature"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(rest.join(":").trim())}</p></article>`;
                })
                .join("")}
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 8:
      return {
        layout: "layout-studio",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-studio__main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="layout-studio__row">
              <div>
                <p class="c-label">What generative AI can do today</p>
                ${list(content.bullets)}
                ${metaRow(content)}
              </div>
              <aside class="viz-panel">${iconGenGrid()}</aside>
            </div>
          </div>`,
      };

    case 9:
      return {
        layout: "layout-engines",
        scene: sceneCurve,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-cards c-cards--3">
                ${content.engines
                  .map((item) => {
                    const [title, ...rest] = item.split(":");
                    return `<article class="c-card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(rest.join(":").trim())}</p></article>`;
                  })
                  .join("")}
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 10:
      return {
        layout: "layout-forecast",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-stat-banner c-stat-banner--hero">
              <div><strong>50%</strong><span>chance by 2047</span></div>
              <div><strong>2,778</strong><span>AI researchers surveyed</span></div>
              <div><strong>2048–2103</strong><span>work automation range</span></div>
            </div>
            <div class="viz-panel viz-panel--wide">${iconForecast()}</div>
            ${list(content.bullets, "c-list c-list--tight")}
            ${metaRow(content)}
          </div>`,
      };

    case 11:
      return {
        layout: "layout-token",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-token__main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="layout-token__row">
              <div>${list(content.bullets)}</div>
              <aside class="viz-panel">
                ${iconBerry()}
                <p class="c-example">${escapeHtml(content.example)}</p>
              </aside>
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 12:
      return {
        layout: "layout-failures",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-cards c-cards--3">
              ${content.failures
                .map(
                  (f) =>
                    `<article class="c-card"><h3>${escapeHtml(f.name)}</h3><p>${escapeHtml(f.example)}</p></article>`
                )
                .join("")}
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 13:
      return {
        layout: "layout-human",
        scene: sceneNetwork,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-cards c-cards--2 c-cards--soft">
              ${content.strengths
                .map(
                  (s) =>
                    `<article class="c-card"><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.example)}</p></article>`
                )
                .join("")}
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 14:
      return {
        layout: "layout-versus",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <div class="c-compare c-compare--big">
              <section>
                <h3>Machine</h3>
                ${list(content.machine, "c-list c-list--plain c-list--xl")}
              </section>
              <section>
                <h3>Human</h3>
                ${list(content.human, "c-list c-list--plain c-list--xl")}
              </section>
            </div>
            <div class="c-scorecard">
              ${content.scorecard
                .map(
                  (row) => `
                <div class="c-scorecard__row">
                  <span>${escapeHtml(row.skill)}</span>
                  <strong class="is-${row.winner}">${escapeHtml(row.winner)} wins</strong>
                </div>`
                )
                .join("")}
            </div>
            ${metaRow(content)}
          </div>`,
      };

    case 15:
      return {
        layout: "layout-vote",
        scene: null,
        steps: 2,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <p class="c-question">${escapeHtml(content.audienceQuestion)}</p>
            <div class="c-ab">
              <button type="button" class="c-ab__card" data-ab="A" data-step="1">
                ${iconArtA()}
                <span>A</span><em>Artwork A · illustrative</em>
              </button>
              <button type="button" class="c-ab__card" data-ab="B" data-step="1">
                ${iconArtB()}
                <span>B</span><em>Artwork B · illustrative</em>
              </button>
            </div>
            <p class="c-ab__reveal" data-step-panel="2" hidden>A single visual clue rarely tells you how an image was made.</p>
            <div data-step-panel="2" hidden>
              ${list(content.bullets)}
              ${metaRow(content)}
            </div>
          </div>`,
      };

    case 16:
      return {
        layout: "layout-jobs",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <div class="c-stat-banner c-stat-banner--jobs">
              ${content.stats
                .map(
                  (s) =>
                    `<div><strong>${escapeHtml(s.value)}</strong><span>${escapeHtml(s.label)}</span></div>`
                )
                .join("")}
            </div>
            <div class="c-compare">
              <section>
                <h3>At risk</h3>
                ${list(content.atRisk, "c-list c-list--plain")}
              </section>
              <section>
                <h3>Rising</h3>
                ${list(content.growing, "c-list c-list--plain")}
              </section>
            </div>
            <p class="c-advice">${escapeHtml(content.advice)}</p>
            ${metaRow(content)}
          </div>`,
      };

    case 17:
      return {
        layout: "layout-risks",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide)}</p>
            <div class="c-cards c-cards--3 c-cards--dense">
              ${content.risks
                .map(
                  (r) =>
                    `<article class="c-card"><h3>${escapeHtml(r.name)}</h3><p>${escapeHtml(r.detail)}</p></article>`
                )
                .join("")}
            </div>
            <p class="c-label">Three habits</p>
            ${list(content.habits, "c-list c-list--inline")}
            ${metaRow(content)}
          </div>`,
      };

    case 18:
      return {
        layout: "layout-map",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-map__main" data-anim-main>
            <div class="layout-map__row">
              <div>
                <p class="c-lede">${escapeHtml(content.onSlide)}</p>
                <p class="c-example">${escapeHtml(content.goal)}</p>
                ${list(content.bullets)}
                ${metaRow(content)}
              </div>
              <aside class="viz-panel">${iconPakistan()}</aside>
            </div>
          </div>`,
      };

    case 19:
      return {
        layout: "layout-venn",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main layout-venn__main" data-anim-main>
            <div class="layout-venn__row">
              <div class="c-compare c-compare--compact">
                <section>
                  <h3>Human</h3>
                  ${list(content.human, "c-list c-list--plain")}
                </section>
                <section>
                  <h3>AI</h3>
                  ${list(content.ai, "c-list c-list--plain")}
                </section>
              </div>
              <aside class="viz-panel">${iconVenn()}</aside>
            </div>
            <p class="c-label">Together · augmentation</p>
            ${list(content.pairings)}
            ${metaRow(content)}
          </div>`,
      };

    default:
      return {
        layout: "layout-default",
        scene: null,
        steps: 1,
        html: `
          ${header(content)}
          <div class="c-main" data-anim-main>
            <p class="c-lede">${escapeHtml(content.onSlide || content.title)}</p>
          </div>`,
      };
  }
}

export function createContentSlide(slideId, { webgl } = {}) {
  const content = getSlide(slideId);
  if (!content) {
    throw new Error(`Missing slide content for id ${slideId}`);
  }

  const index = slideId - 1;
  const recipe = renderLayout(content);
  const el = document.createElement("section");
  el.className = `slide slide--content slide--${slideId} ${recipe.layout}`;
  el.dataset.slideIndex = String(index);
  el.setAttribute("aria-label", content.title);

  el.innerHTML = `
    <div class="content-slide">
      <div class="content-slide__body" data-content-body>
        ${recipe.html}
      </div>
    </div>
  `;

  if (slideId === 15) {
    el.querySelectorAll("[data-ab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        el.querySelectorAll("[data-ab]").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
      });
    });
  }

  const applyStep = (step, { instant = false } = {}) => {
    el.querySelectorAll("[data-step-panel]").forEach((node) => {
      const need = Number(node.getAttribute("data-step-panel"));
      const show = step + 1 >= need;
      if (instant || prefersReducedMotion()) {
        node.hidden = !show;
      } else if (show && node.hidden) {
        node.hidden = false;
        gsap.fromTo(node, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.25 });
      } else if (!show) {
        node.hidden = true;
      }
    });
  };

  const enter = (ctx) => {
    webgl?.setScene(recipe.scene || null);

    const anim = [...el.querySelectorAll("[data-anim]")];
    const facets = el.querySelectorAll("[data-facet]");
    const main = el.querySelector("[data-anim-main]");
    const blocks = main?.children ? [...main.children] : [];

    applyStep(ctx?.step ?? 0, { instant: true });

    if (prefersReducedMotion()) {
      gsap.set([...anim, ...blocks], { autoAlpha: 1, y: 0, clearProps: "opacity" });
      if (facets.length) gsap.set(facets, { clearProps: "opacity,visibility,transform" });
      return gsap.timeline();
    }

    gsap.set([...anim, ...blocks], { autoAlpha: 0, y: 10 });
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    addFadeIn(tl, anim, 0, { duration: 0.28, y: 10, stagger: 0.04 });
    if (blocks.length) {
      addFadeIn(tl, blocks[0], 0.08, { duration: 0.28, y: 10 });
      if (blocks.length > 1) {
        addFadeIn(tl, blocks.slice(1), 0.12, {
          duration: 0.25,
          y: 8,
          stagger: 0.04,
        });
      }
    }
    if (facets.length) {
      gsap.set(facets, { autoAlpha: 0, scale: 0.84, transformOrigin: "50% 50%" });
      tl.to(facets, { autoAlpha: 1, scale: 1, duration: 0.28, stagger: 0.08 }, 0.24);
    }
    return tl;
  };

  const leave = () => {
    webgl?.clear?.();
  };

  return {
    index,
    el,
    content,
    steps: recipe.steps || 1,
    enter,
    leave,
    goToStep(step, opts) {
      applyStep(step, opts);
    },
    resize() {
      webgl?.resize?.();
    },
    dispose() {
      leave();
    },
  };
}

export function createMiddleSlides(opts = {}) {
  const ids = Array.from({ length: 18 }, (_, i) => i + 2);
  return ids.map((id) => createContentSlide(id, opts));
}
