const STAGE_W = 1920;
const STAGE_H = 1080;

/**
 * Fixed 1920×1080 stage, uniformly scaled to fit the viewport with white letterboxing.
 */
export function createStage(root) {
  const shell = document.createElement("div");
  shell.className = "stage-shell";
  shell.setAttribute("data-stage-shell", "");

  const stage = document.createElement("div");
  stage.className = "stage";
  stage.id = "stage";
  stage.setAttribute("data-stage", "");
  stage.style.width = `${STAGE_W}px`;
  stage.style.height = `${STAGE_H}px`;

  shell.appendChild(stage);
  root.appendChild(shell);

  const fit = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / STAGE_W, vh / STAGE_H);
    stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
    shell.style.setProperty("--stage-scale", String(scale));
  };

  fit();
  window.addEventListener("resize", fit, { passive: true });

  return {
    shell,
    stage,
    width: STAGE_W,
    height: STAGE_H,
    fit,
    destroy() {
      window.removeEventListener("resize", fit);
      shell.remove();
    },
  };
}

export { STAGE_W, STAGE_H };
