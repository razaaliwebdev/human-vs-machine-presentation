/** Procedural SVG / CSS visuals — no raster. Copy stays in slides.content.js. */

export function iconApps() {
  return `
  <svg class="viz-svg" viewBox="0 0 240 280" role="img" aria-label="Everyday apps using AI">
    <rect x="20" y="16" width="200" height="248" rx="28" fill="none" stroke="#1d1d1f" stroke-width="2"/>
    <rect x="48" y="48" width="144" height="28" rx="6" fill="#f5f5f7" stroke="#d2d2d7"/>
    <rect x="48" y="92" width="100" height="22" rx="6" fill="#f5f5f7" stroke="#d2d2d7"/>
    <rect x="88" y="128" width="104" height="22" rx="6" fill="#1d1d1f" opacity="0.08"/>
    <rect x="48" y="164" width="120" height="22" rx="6" fill="#f5f5f7" stroke="#d2d2d7"/>
    <circle cx="120" cy="230" r="10" fill="none" stroke="#86868b" stroke-width="1.5"/>
  </svg>`;
}

export function iconFacets(labels) {
  const positions = [
    [120, 36],
    [196, 80],
    [196, 168],
    [120, 212],
    [44, 168],
    [44, 80],
  ];
  const nodes = labels
    .slice(0, 6)
    .map((label, i) => {
      const [x, y] = positions[i];
      return `
        <g transform="translate(${x},${y})">
          <circle r="28" fill="#f5f5f7" stroke="#d2d2d7"/>
          <text text-anchor="middle" dy="0.35em" font-size="11" fill="#1d1d1f" font-family="Inter,sans-serif">${escape(label)}</text>
        </g>`;
    })
    .join("");
  return `
  <svg class="viz-svg viz-svg--facets" viewBox="0 0 240 248" role="img" aria-label="Facets of human intelligence">
    <circle cx="120" cy="124" r="42" fill="none" stroke="#1d1d1f" stroke-width="1.5"/>
    <text x="120" y="128" text-anchor="middle" font-size="12" fill="#86868b" font-family="Inter,sans-serif">Mind</text>
    ${nodes}
  </svg>`;
}

export function iconLadder() {
  return `
  <svg class="viz-svg" viewBox="0 0 200 260" role="img" aria-label="AI capability ladder">
    <line x1="40" y1="240" x2="40" y2="20" stroke="#d2d2d7" stroke-width="2"/>
    <g>
      <rect x="40" y="180" width="120" height="44" fill="#f5f5f7" stroke="#1d1d1f"/>
      <text x="100" y="206" text-anchor="middle" font-size="13" fill="#1d1d1f" font-family="Inter,sans-serif">Narrow</text>
      <text x="168" y="206" font-size="11" fill="#1d1d1f" font-family="Inter,sans-serif">← here</text>
    </g>
    <g opacity="0.55">
      <rect x="40" y="110" width="120" height="44" fill="#fff" stroke="#d2d2d7"/>
      <text x="100" y="136" text-anchor="middle" font-size="13" fill="#6e6e73" font-family="Inter,sans-serif">General</text>
    </g>
    <g opacity="0.35">
      <rect x="40" y="40" width="120" height="44" fill="#fff" stroke="#d2d2d7"/>
      <text x="100" y="66" text-anchor="middle" font-size="13" fill="#86868b" font-family="Inter,sans-serif">Super</text>
    </g>
  </svg>`;
}

export function iconTokens() {
  const toks = ["10", "20", "30", "40", "→", "50"];
  return `
  <svg class="viz-svg" viewBox="0 0 320 120" role="img" aria-label="Illustrative pattern prediction tokens">
    <text x="0" y="28" font-size="14" fill="#86868b" font-family="Inter,sans-serif">Illustrative · pattern → next token</text>
    ${toks
      .map((t, i) => {
        const on = t === "50";
        const bg = on ? "#1d1d1f" : "#f5f5f7";
        const fg = on ? "#ffffff" : "#1d1d1f";
        return `<rect x="${i * 50}" y="48" width="44" height="40" rx="6" fill="${bg}" stroke="#d2d2d7"/>
           <text x="${i * 50 + 22}" y="74" text-anchor="middle" font-size="16" fill="${fg}" font-family="Inter,sans-serif">${t}</text>`;
      })
      .join("")}
  </svg>`;
}

export function iconBerry() {
  return `
  <svg class="viz-svg viz-svg--berry" viewBox="0 0 280 160" role="img" aria-label="Illustrative tokenization of strawberry">
    <text x="140" y="28" text-anchor="middle" font-size="13" letter-spacing="0.2em" fill="#86868b" font-family="Inter,sans-serif">ILLUSTRATIVE</text>
    <g font-family="Inter,sans-serif" font-size="22" fill="#1d1d1f">
      <rect x="16" y="56" width="72" height="48" rx="8" fill="#f5f5f7" stroke="#1d1d1f"/>
      <text x="52" y="88" text-anchor="middle">straw</text>
      <rect x="104" y="56" width="72" height="48" rx="8" fill="#f5f5f7" stroke="#1d1d1f"/>
      <text x="140" y="88" text-anchor="middle">ber</text>
      <rect x="192" y="56" width="72" height="48" rx="8" fill="#f5f5f7" stroke="#1d1d1f"/>
      <text x="228" y="88" text-anchor="middle">ry</text>
    </g>
    <text x="140" y="140" text-anchor="middle" font-size="14" fill="#6e6e73" font-family="Inter,sans-serif">tokens ≠ letters</text>
  </svg>`;
}

export function iconGenGrid() {
  const cells = [
    ["lines", "text"],
    ["circles", "image"],
    ["blocks", "code"],
    ["waves", "audio"],
  ];
  return `
  <svg class="viz-svg" viewBox="0 0 280 280" role="img" aria-label="Illustrative generative outputs">
    <text x="140" y="22" text-anchor="middle" font-size="12" letter-spacing="0.16em" fill="#86868b" font-family="Inter,sans-serif">ILLUSTRATIVE</text>
    ${cells
      .map(([kind, label], i) => {
        const x = (i % 2) * 130 + 20;
        const y = Math.floor(i / 2) * 120 + 40;
        let art = "";
        if (kind === "lines") {
          art = [0, 1, 2, 3]
            .map((n) => `<line x1="16" y1="${24 + n * 14}" x2="${90 - n * 8}" y2="${24 + n * 14}" stroke="#1d1d1f" stroke-width="2"/>`)
            .join("");
        } else if (kind === "circles") {
          art = `<circle cx="52" cy="48" r="28" fill="none" stroke="#1d1d1f"/><circle cx="64" cy="40" r="14" fill="#f5f5f7" stroke="#d2d2d7"/>`;
        } else if (kind === "blocks") {
          art = `<rect x="18" y="22" width="70" height="10" fill="#1d1d1f"/><rect x="18" y="40" width="48" height="10" fill="#d2d2d7"/><rect x="18" y="58" width="60" height="10" fill="#86868b"/>`;
        } else {
          art = `<path d="M16 50 Q36 20 56 50 T96 50" fill="none" stroke="#1d1d1f" stroke-width="2"/>`;
        }
        return `<g transform="translate(${x},${y})">
          <rect width="110" height="100" rx="8" fill="#fff" stroke="#d2d2d7"/>
          <g transform="translate(4,8)">${art}</g>
          <text x="55" y="92" text-anchor="middle" font-size="11" fill="#86868b" font-family="Inter,sans-serif">${label}</text>
        </g>`;
      })
      .join("")}
  </svg>`;
}

export function iconCurve() {
  return `
  <svg class="viz-svg" viewBox="0 0 320 180" role="img" aria-label="Illustrative rising capability curve">
    <text x="8" y="18" font-size="12" fill="#86868b" font-family="Inter,sans-serif">Illustrative · not measured data</text>
    <line x1="24" y1="150" x2="300" y2="150" stroke="#d2d2d7"/>
    <line x1="24" y1="150" x2="24" y2="28" stroke="#d2d2d7"/>
    <path d="M24 140 C 80 138, 120 130, 160 100 S 240 40, 300 32" fill="none" stroke="#1d1d1f" stroke-width="2.5"/>
    <circle cx="300" cy="32" r="5" fill="#1d1d1f"/>
  </svg>`;
}

export function iconForecast() {
  return `
  <svg class="viz-svg" viewBox="0 0 360 120" role="img" aria-label="Illustrative forecast range 2030 to 2100">
    <text x="0" y="20" font-size="12" fill="#86868b" font-family="Inter,sans-serif">Illustrative range from survey discussion</text>
    <line x1="10" y1="70" x2="350" y2="70" stroke="#d2d2d7" stroke-width="2"/>
    <circle cx="90" cy="70" r="7" fill="#fff" stroke="#1d1d1f" stroke-width="2"/>
    <text x="90" y="98" text-anchor="middle" font-size="12" fill="#6e6e73" font-family="Inter,sans-serif">2030</text>
    <circle cx="200" cy="70" r="9" fill="#1d1d1f"/>
    <text x="200" y="44" text-anchor="middle" font-size="13" fill="#1d1d1f" font-family="Inter,sans-serif">~2047</text>
    <circle cx="310" cy="70" r="7" fill="#fff" stroke="#86868b" stroke-width="2"/>
    <text x="310" y="98" text-anchor="middle" font-size="12" fill="#6e6e73" font-family="Inter,sans-serif">2100</text>
  </svg>`;
}

export function iconPakistan() {
  return `
  <svg class="viz-svg viz-svg--map" viewBox="0 0 200 240" role="img" aria-label="Illustrative outline map of Pakistan">
    <text x="100" y="18" text-anchor="middle" font-size="11" fill="#86868b" font-family="Inter,sans-serif">ILLUSTRATIVE</text>
    <path d="M110 36 L128 48 L140 70 L148 100 L142 130 L150 160 L130 190 L100 210 L78 200 L70 170 L60 140 L52 110 L58 80 L70 55 L90 40 Z"
      fill="#f5f5f7" stroke="#1d1d1f" stroke-width="1.5"/>
  </svg>`;
}

export function iconVenn() {
  return `
  <svg class="viz-svg" viewBox="0 0 320 200" role="img" aria-label="Human and AI overlapping strengths">
    <circle cx="120" cy="100" r="70" fill="none" stroke="#1d1d1f" stroke-width="2"/>
    <circle cx="200" cy="100" r="70" fill="none" stroke="#86868b" stroke-width="2"/>
    <text x="90" y="104" text-anchor="middle" font-size="14" fill="#1d1d1f" font-family="Inter,sans-serif">Human</text>
    <text x="230" y="104" text-anchor="middle" font-size="14" fill="#6e6e73" font-family="Inter,sans-serif">AI</text>
    <text x="160" y="104" text-anchor="middle" font-size="12" fill="#86868b" font-family="Inter,sans-serif">team</text>
  </svg>`;
}

export function iconArtA() {
  return `
  <svg class="viz-svg" viewBox="0 0 200 160" aria-hidden="true">
    <rect width="200" height="160" fill="#f5f5f7"/>
    <path d="M0 120 Q50 40 100 90 T200 70 L200 160 L0 160 Z" fill="#d2d2d7"/>
    <circle cx="150" cy="40" r="18" fill="#fff" stroke="#86868b"/>
  </svg>`;
}

export function iconArtB() {
  return `
  <svg class="viz-svg" viewBox="0 0 200 160" aria-hidden="true">
    <rect width="200" height="160" fill="#f5f5f7"/>
    <g stroke="#1d1d1f" fill="none" stroke-width="1.2">
      <path d="M20 130 L60 40 L100 130 Z"/>
      <path d="M90 130 L130 50 L170 130 Z"/>
      <circle cx="100" cy="70" r="22"/>
    </g>
  </svg>`;
}

function escape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
