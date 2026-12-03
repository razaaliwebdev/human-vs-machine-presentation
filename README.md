# AI Presentation — Human × Machine

Premium light-mode university keynote:

**Artificial Intelligence: Will Machines Eventually Replace Human Intelligence?**

Built with Vite, vanilla JavaScript (ES modules), GSAP, Three.js, and Lucide.

## Design system (light mode)

Monochrome Apple-inspired editorial UI:

| Token | Value |
| --- | --- |
| `--background` | `#FFFFFF` |
| `--background-secondary` | `#F7F7F7` |
| `--text-primary` | `#111111` |
| `--text-secondary` | `#666666` |
| `--text-muted` | `#999999` |
| `--border` | `#E5E5E5` |
| `--accent` | `#111111` |

No colorful accents. Slides target a 1920×1080 / 16:9 presentation canvas.

## Implemented slides

All **20 slides** are implemented.

| Range | Member | Section |
| --- | --- | --- |
| 01 | — | Hero |
| 02–05 | Member 1 | Frame the question |
| 06–10 | Member 2 | AI is catching up |
| 11–15 | Member 3 | What AI still lacks |
| 16–20 | Member 4 | Reality check and verdict |

Press **N** to toggle speaker notes on the active slide.

## Install

```bash
npm install
```

## Develop

```bash
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Dependencies

- **vite** — bundler and local development server
- **gsap** — slide and UI animation timelines
- **three** — subtle light-mode particle/orbit background on the hero
- **lucide** — navigation icons

## Project structure

```text
public/
  images/
    raza-portrait.jpg          # required presenter portrait (identity-preserving)
    hero-robot.png             # robot artwork
    hero-light-reference.png   # optional design reference
src/
  main.js                      # app bootstrap
  styles/
    variables.css              # light design tokens
    main.css                   # global presentation chrome
    hero.css / outro.css
    navigation.css
    patterns.css               # reusable layouts for future slides
    responsive.css
  js/
    navigation.js              # keyboard / button / fullscreen / progress
    animations.js              # shared GSAP helpers
    three-scene.js             # hero WebGL scene
    interactions.js            # pointer parallax
  slides/
    hero.js
    outro.js
index.html
```

## Required image assets

Drop the hero image here (preferred):

`src/assets/images/` — any `.png` / `.jpg` / `.webp` (a filename containing `hero` is preferred)

Fallback:

`public/images/hero-light.png`

The hero auto-picks the first matching asset file. Do **not** use personal photographs. Typography stays in HTML/CSS.

Group/member names are edited in `src/data/slides.content.js` → `PRESENTATION.members`.

## Navigation

- `ArrowRight` / `Space` — next implemented slide
- `ArrowLeft` — previous implemented slide
- `Home` / `End` — first / last implemented slide
- `F` — toggle fullscreen
- `Escape` — exit fullscreen

Unimplemented slides are never shown as blank destinations.

## Adding a future slide

1. Create `src/slides/slide-01.js` exporting `createSlide01()` with:
   - `index` (1–15)
   - `el` (section.slide)
   - `onEnter` / `onLeave` / `destroy`
2. Import and append it in `src/main.js`
3. Pass it into `createNavigation({ slides: [...] })` **or** call `navigation.registerSlide(index, slide)`
4. Add slide-specific CSS under `src/styles/` and import it from `main.css`
5. Reuse classes from `patterns.css` for editorial / comparison / timeline layouts

## Accessibility & motion

- Buttons include accessible labels and visible `:focus-visible` rings
- `prefers-reduced-motion: reduce` short-circuits cinematic timelines and disables parallax / Three.js motion

## License

Course / presentation project use.
