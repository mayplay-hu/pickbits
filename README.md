<div align="center">
  <a href="https://pickbits.mayplay.app/">
    <img src="./assets/logo.png" alt="PICKBITS Logo" width="76" />
  </a>
  <h1>PICKBITS 拾点</h1>
  <p>
    <strong>Curated Visual &amp; UI Style Library + Open-Source Anti-Slop Agent Skill</strong><br />
    Stop shipping generic AI template faces — browse 400+ cohesive styles, test interactive Live Demos, and apply quantified Design Tokens &amp; prompts directly in your AI coding workflow.
  </p>

  <p>
    <a href="https://pickbits.mayplay.app/"><img src="https://img.shields.io/badge/Live_Site-pickbits.mayplay.app-1E82FF?style=flat-square" alt="Live Site" /></a>
    <a href="./showcase/README.md"><img src="https://img.shields.io/badge/Curated_Styles-400%2B-141417?style=flat-square" alt="400+ Curated Styles" /></a>
    <a href="./skills/pickbits/SKILL.md"><img src="https://img.shields.io/badge/Agent_Skill-Claude_%7C_Cursor_%7C_Codex_%7C_AGY-DFFC45?style=flat-square&labelColor=141417" alt="Agent Skill" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT_%2B_CC0-2ea44f?style=flat-square" alt="License MIT + CC0" /></a>
  </p>

  <p>
    <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a> · <a href="https://pickbits.mayplay.app/">Browse Live Site ↗</a> · <a href="./showcase/README.md">12-Style Starter Pack</a>
  </p>
</div>

<p align="center">
  <a href="https://pickbits.mayplay.app/">
    <img src="./assets/hero-collage.png" alt="PICKBITS Curated Style Collage" width="100%" />
  </a>
</p>

---

## Why PICKBITS?

Ask an AI coding or image agent for a *"clean, modern UI"* or *"aesthetic poster"*, and it almost always falls back to the same statistical average: `16px` rounded white cards, system fonts, boilerplate sticky headers, generic spring hovers, and hollow prompt buzzwords.

**PICKBITS** fixes that at two levels:

1. **A Curated Style Library ([pickbits.mayplay.app](https://pickbits.mayplay.app/))**: **400+ cohesive styles** across **Web & Mini-App UI (`web`)**, **Image Generation (`image`)**, and **Mobile Wallpapers (`wallpaper`)** — every UI entry ships with an interactive **Live Demo** and one-click structured prompt.
2. **An Open-Source Design Methodology & Agent Skill (`skills/pickbits/`)**: Quantified **8-Dimension Style Profiles**, an **Anti-Default Checklist**, a **3-Part Executable UI Prompt Standard**, and a **zero-dependency CLI** so Claude Code, Cursor, Codex, and Antigravity can search live styles, pull `tokens.css`, and build non-generic interfaces on demand.

---

## Quick Start (30 Seconds)

### Option 1 — Browse & Copy on the Web

Jump straight into the live catalog with interactive previews and one-click prompt copy:

- **Web & Mini-App UI (47+ Live Demos)** → [pickbits.mayplay.app/#/?carrier=web](https://pickbits.mayplay.app/#/?carrier=web)
- **Visual & Image Styles (205+ Sets)** → [pickbits.mayplay.app/#/?carrier=image](https://pickbits.mayplay.app/#/?carrier=image)
- **Mobile Wallpapers (150+ Sets)** → [pickbits.mayplay.app/#/?carrier=wallpaper](https://pickbits.mayplay.app/#/?carrier=wallpaper)

### Option 2 — Install the PICKBITS Agent Skill

Give your coding agent direct access to live PICKBITS styles + the Anti-Slop design workflow:

```bash
# Install via skills CLI (works across Claude Code, Cursor, Codex, Antigravity, etc.)
npx skills add mayplay-hu/pickbits
```

Or copy [`skills/pickbits`](./skills/pickbits) manually into your agent's skills directory (e.g. `.claude/skills/pickbits/`, `.cursor/skills/pickbits/`, or `.agents/skills/pickbits/`).

Then just talk to your agent naturally:

> *"Search PICKBITS for a dark editorial dining UI style, show me 2 options with Live Demo links, then apply the one I pick to my Next.js menu page."*
>
> *"Use the PICKBITS 8-dimension Style Profile and Anti-Default Checklist to redesign this dashboard so it doesn't look like a default template."*
>
> *"Pull `tokens.css` from PICKBITS style `st-052f21ec-9362-48db-95cd-e50be5c10dcc` and adapt its obsidian & warm-paper palette to our React reservation flow."*

### Option 3 — Use the Zero-Dependency CLI Directly (Node 18+)

```bash
# List featured Web / Mini-App UI styles
node skills/pickbits/scripts/pickbits.mjs featured --carrier web --limit 6

# Search public styles across carriers (web | image | wallpaper)
node skills/pickbits/scripts/pickbits.mjs search "nordic" --carrier web
node skills/pickbits/scripts/pickbits.mjs search "capybara" --carrier wallpaper

# Extract tokens.css or export a complete style pack locally
node skills/pickbits/scripts/pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --section tokens
node skills/pickbits/scripts/pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --out ./koji-ref
```

---

## Curated 12-Style Starter Pack (`showcase/`)

A hand-picked sample of 12 original styles included right in this repo (preview image + palette + full prompts + extracted `tokens.css` for UI styles). See the full index in [`showcase/README.md`](./showcase/README.md).

### Web & Mini-App UI (`web`)

| Preview | Style | Palette | Inspect |
| :---: | --- | --- | --- |
| [<img src="./showcase/web/koji-hearth/cover.webp" width="96" alt="Koji Hearth" />](./showcase/web/koji-hearth/README.md) | [**Kōji · Modern Japanese Hearth**](./showcase/web/koji-hearth/README.md)<br><sub>Obsidian & warm rice-paper editorial dining UI</sub> | `#120b06` `#f2eee4` `#472a1b` `#987051` | [tokens.css](./showcase/web/koji-hearth/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-052f21ec-9362-48db-95cd-e50be5c10dcc?carrier=web) |
| [<img src="./showcase/web/duskside-diary/cover.webp" width="96" alt="Duskside Diary" />](./showcase/web/duskside-diary/README.md) | [**Duskside · Evening Dream Diary**](./showcase/web/duskside-diary/README.md)<br><sub>Twilight lavender & cream wellness journaling UI</sub> | `#db9cd6` `#f3eae3` `#dfb0d7` `#503e5f` | [tokens.css](./showcase/web/duskside-diary/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-5c03c3f6-8146-42a2-891b-684661da45a1?carrier=web) |
| [<img src="./showcase/web/fjordline-cabin/cover.webp" width="96" alt="Fjordline Cabin" />](./showcase/web/fjordline-cabin/README.md) | [**Fjordline · Nordic Cabin Booking**](./showcase/web/fjordline-cabin/README.md)<br><sub>Serene Nordic stone, birch & alpine booking flow</sub> | `#edeee9` `#b3b9b4` `#5d594e` `#e5e6e4` | [tokens.css](./showcase/web/fjordline-cabin/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-10a51e89-5b25-4ef8-aba9-644d979a2867?carrier=web) |
| [<img src="./showcase/web/harbor-post-arcade/cover.webp" width="96" alt="Harbor Post" />](./showcase/web/harbor-post-arcade/README.md) | [**Harbor Post · Coastal Airship Arcade**](./showcase/web/harbor-post-arcade/README.md)<br><sub>Playful cobalt maritime illustration & arcade UI</sub> | `#f1f1f2` `#fbfcfb` `#4450b4` `#d3d3da` | [tokens.css](./showcase/web/harbor-post-arcade/tokens.css) · [Live Demo ↗](https://pickbits.mayplay.app/#/item/st-dfeac769-50f0-4df6-b11e-981d9bb2bec2?carrier=web) |

### Visual & Image Generation (`image`)

| Preview | Style | Palette | Inspect |
| :---: | --- | --- | --- |
| [<img src="./showcase/image/handheld-3d-collectible/cover.webp" width="96" alt="Hand-Held 3D Collectible" />](./showcase/image/handheld-3d-collectible/README.md) | [**Hand-Held 3D Collectible Board**](./showcase/image/handheld-3d-collectible/README.md)<br><sub>Real-hand photo mixed with glossy 3D vinyl toys</sub> | `#ffffff` `#2563eb` `#ef4444` `#facc15` | [prompt.md](./showcase/image/handheld-3d-collectible/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2?carrier=image) |
| [<img src="./showcase/image/acid-receipt-desk/cover.webp" width="96" alt="Acid Receipt Desk" />](./showcase/image/acid-receipt-desk/README.md) | [**Acid Green Thermal Receipt Desk**](./showcase/image/acid-receipt-desk/README.md)<br><sub>Acid-lime tile desk & tactile orange receipt printer</sub> | `#8bff5c` `#ffffff` `#ff7a00` `#18181b` | [prompt.md](./showcase/image/acid-receipt-desk/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b?carrier=image) |
| [<img src="./showcase/image/violet-graffiti-ip/cover.webp" width="96" alt="Violet Graffiti IP" />](./showcase/image/violet-graffiti-ip/README.md) | [**Violet & Yellow 3D Graffiti IP**](./showcase/image/violet-graffiti-ip/README.md)<br><sub>Stylized 3D street-art character worldbuilding</sub> | `#7c3aed` `#facc15` `#ffffff` `#d97706` | [prompt.md](./showcase/image/violet-graffiti-ip/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/st-78aeef38-d64f-4d3f-b2f8-150d2048e66b?carrier=image) |
| [<img src="./showcase/image/cobalt-bento-brand/cover.webp" width="96" alt="Cobalt Bento Brand" />](./showcase/image/cobalt-bento-brand/README.md) | [**Cobalt & Yellow Modular Bento**](./showcase/image/cobalt-bento-brand/README.md)<br><sub>Bauhaus cobalt, lemon yellow & 3D product grid</sub> | `#123cdb` `#f8dd0c` `#ee3c29` `#f8f1e7` | [prompt.md](./showcase/image/cobalt-bento-brand/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/ig-graph-colorful-bento?carrier=image) |

### Mobile Wallpapers (`wallpaper`)

| Preview | Style | Palette | Inspect |
| :---: | --- | --- | --- |
| [<img src="./showcase/wallpaper/capybara-clay-onsen/cover.webp" width="96" alt="Capybara Clay Onsen" />](./showcase/wallpaper/capybara-clay-onsen/README.md) | [**Capybara Onsen · Polymer Clay**](./showcase/wallpaper/capybara-clay-onsen/README.md)<br><sub>Matte hand-sculpted clay with lock-screen sky</sub> | `#fbf4e8` `#c68b59` `#f4a259` `#84a98c` | [prompt.md](./showcase/wallpaper/capybara-clay-onsen/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/st-2933aba4-7c20-493a-a3b5-79f9939f03bf?carrier=wallpaper) |
| [<img src="./showcase/wallpaper/capybara-paper-lightbox/cover.webp" width="96" alt="Capybara Paper Lightbox" />](./showcase/wallpaper/capybara-paper-lightbox/README.md) | [**Capybara Bamboo · Paper Lightbox**](./showcase/wallpaper/capybara-paper-lightbox/README.md)<br><sub>Backlit multi-layer 3D cotton paper-cut diorama</sub> | `#fbf3e4` `#e6b87d` `#84a98c` `#f4a261` | [prompt.md](./showcase/wallpaper/capybara-paper-lightbox/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/st-7030915f-9035-4c19-855e-6fc8949a6ac7?carrier=wallpaper) |
| [<img src="./showcase/wallpaper/ginger-cat-oil-pastel/cover.webp" width="96" alt="Ginger Cat Oil Pastel" />](./showcase/wallpaper/ginger-cat-oil-pastel/README.md) | [**Ginger Cat · Oil Pastel Storybook**](./showcase/wallpaper/ginger-cat-oil-pastel/README.md)<br><sub>Buttery oil-pastel strokes on cold-press cotton</sub> | `#6c8ead` `#e89f65` `#f4c95d` `#a7c957` | [prompt.md](./showcase/wallpaper/ginger-cat-oil-pastel/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/st-c0f2ca91-d149-4267-ac6f-1af250c9e7af?carrier=wallpaper) |
| [<img src="./showcase/wallpaper/pink-hippo-dopamine-grid/cover.webp" width="96" alt="Pink Hippo Dopamine Grid" />](./showcase/wallpaper/pink-hippo-dopamine-grid/README.md) | [**Daydreaming Hippo · Dopamine Grid**](./showcase/wallpaper/pink-hippo-dopamine-grid/README.md)<br><sub>3-card macaron color-block lock-screen partition</sub> | `#fbf6ec` `#70a9c4` `#f7b2c4` `#f4a261` | [prompt.md](./showcase/wallpaper/pink-hippo-dopamine-grid/prompt.md) · [View Set ↗](https://pickbits.mayplay.app/#/item/st-279bb4d5-3b0b-46c1-a406-526594987d28?carrier=wallpaper) |

> Want more? Browse all **402+ public styles** interactively at **[pickbits.mayplay.app](https://pickbits.mayplay.app/)** or inspect the lightweight metadata index in [`catalog/index.json`](./catalog/index.json).

---

## Open-Source Anti-Slop Design Methodology

Everything that powers PICKBITS style curation is documented openly inside [`skills/pickbits/references/`](./skills/pickbits/references/):

| Spec | What It Solves |
| --- | --- |
| [**1. Quantified Style Profile**](./skills/pickbits/references/style-profile.md) | Replaces vague words ("clean, luxury, modern") with **8 measurable dimensions** (signature motifs, typography ratios, radius/border geometry, density, color surface ratios, texture, motion personality, copy tone). |
| [**2. Anti-AI-Slop Checklist**](./skills/pickbits/references/anti-default.md) | Catches and strips cookie-cutter defaults—generic component rows, reflex nav+filter+drawer skeletons, filler UI helper text, and near-duplicate batch outputs. |
| [**3. 3-Part Executable UI Prompt**](./skills/pickbits/references/prompt-format.md) | Stores **Replication Spec + `tokens.css` + Self-Contained `index.html`** in one Markdown document so the prompt *is* the Live Demo (zero doc-to-code drift). |
| [**4. Motion Tokens & Runtime Safety**](./skills/pickbits/references/motion-tokens.md) | Defines **4 motion personalities** (`Crisp`, `Springy`, `Soft-Slow`, `Still`) via semantic CSS variables, `prefers-reduced-motion`, CJK IME-safe inputs, and sandboxed iframe resilience. |

---

## Repository Structure

```text
pickbits/
├── README.md / README.zh-CN.md        # Bilingual overview & starter guide
├── LICENSE / NOTICE.md                # MIT + CC0 dual license & rights contact
├── assets/                            # Brand logo & editorial hero collage
├── skills/pickbits/                   # Installable Agent Skill + zero-dep CLI + 4 design specs
├── showcase/                          # 12 curated styles (cover + tokens.css + prompts)
├── catalog/index.json                 # Lightweight public metadata index (400+ styles)
├── scripts/                           # Showcase sync & red-line public safety checks
└── tests/                             # Node built-in unit tests for CLI & prompt parser
```

Run tests and integrity checks locally (Node 18+):

```bash
node --test tests/*.test.mjs
node scripts/check-public.mjs
```

---

## License & Takedown Notice

- **Code, CLI, Agent Skill, Design Specs, and Prompts**: [MIT License](./LICENSE)
- **Original Redesigned Sample Artwork & Style Keywords**: [CC0 1.0 Universal](./LICENSE)
- All featured styles are independent creative redesigns for aesthetic study and developer reference. For copyright or takedown inquiries, see [NOTICE.md](./NOTICE.md) or email `mayplayhu@gmail.com` (resolved within 24–48 hours).
