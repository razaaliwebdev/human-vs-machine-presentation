/**
 * Capture deck slides at 1440×900, 1024×768, and 390×844.
 * Usage: npm run shots
 * Optional: npm run shots -- 2 5   (slides 2 through 5)
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(root, "..");
const outRoot = path.join(project, "shots");
const PORT = 5199;
const TOTAL = 20;

const viewports = [
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "390x844", width: 390, height: 844 },
];

const args = process.argv.slice(2).map(Number).filter((n) => Number.isFinite(n));
const from = args[0] ?? 1;
const to = args[1] ?? args[0] ?? TOTAL;

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status === 404) return;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Server not ready at ${url}`);
}

const vite = spawn(
  process.platform === "win32" ? "npx.cmd" : "npx",
  ["vite", "--host", "127.0.0.1", "--port", String(PORT), "--strictPort", "--bypass-lock"],
  { cwd: project, stdio: "pipe", shell: process.platform === "win32" }
);

let viteLog = "";
vite.stdout.on("data", (d) => {
  viteLog += d.toString();
});
vite.stderr.on("data", (d) => {
  viteLog += d.toString();
});

const browser = await chromium.launch();
try {
  await waitForServer(`http://127.0.0.1:${PORT}/`);

  for (const vp of viewports) {
    const dir = path.join(outRoot, vp.name);
    await mkdir(dir, { recursive: true });

    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    });

    await page.goto(`http://127.0.0.1:${PORT}/#/slide-1`, {
      waitUntil: "networkidle",
    });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      document.querySelectorAll("[data-notes-toast]").forEach((el) => {
        el.hidden = true;
      });
      document.documentElement.classList.add("cursor-idle");
    });
    await page.waitForTimeout(200);

    await page.waitForFunction(() => Boolean(window.__presentation?.deck), null, {
      timeout: 15000,
    });

    for (let slide = from; slide <= to; slide += 1) {
      await page.evaluate(async (index) => {
        const deck = window.__presentation?.deck;
        if (!deck) throw new Error("deck missing");
        await deck.goTo(index, { instant: true });
      }, slide - 1);
      await page.waitForTimeout(150);

      const file = path.join(dir, `slide-${String(slide).padStart(2, "0")}.png`);
      await page.screenshot({ path: file, fullPage: false });
      console.log(`wrote ${path.relative(project, file)}`);
    }

    await page.close();
  }

  await writeFile(
    path.join(outRoot, "README.txt"),
    `Shots captured ${new Date().toISOString()}\nSlides ${from}-${to}\nViewports: ${viewports.map((v) => v.name).join(", ")}\n`,
    "utf8"
  );
} finally {
  await browser.close();
  vite.kill("SIGTERM");
}
