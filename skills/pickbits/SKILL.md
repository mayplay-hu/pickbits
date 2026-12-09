---
name: pickbits
description: Curated visual & UI style skill powered by PICKBITS (pickbits.mayplay.app). Use when building web pages, mini-apps, mobile UIs, posters, illustrations, or wallpapers that need a distinctive, non-generic aesthetic instead of default AI-slop templates. Supports searching live PICKBITS styles, pulling Design Tokens and 3-part UI prompts, or deriving a quantified 8-dimension Style Profile from scratch or a reference image.
---

# PICKBITS — Anti-Slop Visual & UI Style Skill

PICKBITS ([pickbits.mayplay.app](https://pickbits.mayplay.app/)) is a unified visual and interface style library covering **Web & Mini-App UI (`web`)**, **Image Generation (`image`)**, and **Mobile Wallpapers (`wallpaper`)**.

This skill solves one core problem: **AI coding and image agents default to the same generic aesthetic** (rounded-16px white cards, system fonts, generic sticky headers, flat spring transitions, vague prompt adjectives like "sleek, modern, premium").

Use this skill in either of two modes:

| Situation | Mode | Start Here |
| --- | --- | --- |
| User wants to browse, search, or apply an existing style from PICKBITS | **Mode A: Fetch & Apply** | Run `scripts/pickbits.mjs` to search & pull live tokens/prompts |
| User gives a reference image, mood, or blank brief without a specific PICKBITS ID | **Mode B: Design from Principles** | Read `references/style-profile.md` + `references/anti-default.md` first |

---

## Mode A: Fetch & Apply a Live PICKBITS Style

The bundled zero-dependency CLI (`scripts/pickbits.mjs`, Node 18+) queries the public read-only catalog at `https://pickbits.mayplay.app/api/items` (no API key or login required).

### Step 1 — Discover candidate styles

```bash
# Browse featured styles for a carrier (web | image | wallpaper)
node scripts/pickbits.mjs featured --carrier web --limit 8

# Search by mood, scene, palette, or keyword
node scripts/pickbits.mjs search "nordic cabin" --carrier web
node scripts/pickbits.mjs search "receipt" --carrier image
node scripts/pickbits.mjs search "capybara" --carrier wallpaper

# List all official carriers and categories
node scripts/pickbits.mjs categories
```

When the user has not chosen a specific style yet, present **2–3 contrasting candidates** with:
- Title & style ID
- Color palette hex values
- Brief aesthetic character
- Direct Live Demo URL (`https://pickbits.mayplay.app/#/item/<id>?carrier=<carrier>`) so the user can inspect it interactively in the browser

### Step 2 — Pull the style's tokens & structured prompt

```bash
# Inspect full structured summary & design spec
node scripts/pickbits.mjs get <itemId> --carrier web --section spec

# Extract tokens.css directly
node scripts/pickbits.mjs get <itemId> --carrier web --section tokens

# Export spec.md, tokens.css, index.html (or prompt.md for image/wallpaper) to a local folder
node scripts/pickbits.mjs get <itemId> --carrier web --out ./style-ref
```

### Step 3 — Adapt faithfully without copying placeholder content

- **Preserve the visual DNA**: Keep the exact palette proportions, typography contrast, border/radius geometry, density, signature motifs, and motion personality from the style's `tokens.css` and Style Profile.
- **Replace the domain completely**: Rewrite all copy, domain data, icons, and imagery for the user's actual product or subject.
- **Migrate cleanly to the user's stack**: Translate the CSS variables and structural rhythm into React, Vue, Next.js, Tailwind CSS, Mini-Program WXML/WXSS, or vanilla HTML/CSS according to the target project.

---

## Mode B: Build an Original Anti-Slop Style (Offline or From Reference)

When designing from scratch or taking inspiration from a reference image/site, **never start writing CSS or image prompts until Step 1 & Step 2 are complete**.

1. **Write an 8-Dimension Quantified Style Profile** — Read [`references/style-profile.md`](references/style-profile.md). Record concrete measurements (signature elements, font families/ratios, corner radii/borders/shadows, density/grid, color surface ratios, texture/imagery, motion personality, copy tone). Ban vague adjectives ("clean", "premium", "modern", "minimalist").
2. **Audit Against the Anti-Default Checklist** — Read [`references/anti-default.md`](references/anti-default.md). Strip out generic AI-template defaults (cookie-cutter nav+filter+drawer skeletons, uncustomized component libraries, boilerplate UI helper text).
3. **Define Motion & Resilience Tokens** — Read [`references/motion-tokens.md`](references/motion-tokens.md). Pick one deliberate motion personality (`crisp`, `springy`, `soft-slow`, or `still`), declare semantic CSS variables with `prefers-reduced-motion`, and follow CJK IME & sandbox rules.
4. **Deliver in Reusable 3-Part Format (Optional)** — Read [`references/prompt-format.md`](references/prompt-format.md) if producing a portable UI specification or self-contained Live Demo (`Spec + tokens.css + index.html`).

---

## Core Guardrails

1. **Borrow structure and craft, never third-party content**: Only transfer composition, palette proportions, typography, textures, and interaction rhythm. Always author original copy, subjects, and imagery.
2. **Numbers over adjectives**: Every design decision must trace to a measurable value (e.g., `0px radius, 1.5px solid #141414, 3px 3px 0 #141414`, not "retro brutalist feel").
3. **Zero UI filler copy**: Remove patronizing helper lines like *"Click here to explore more"*, *"Try switching tabs"*, or *"AI-powered seamless workflow"*. Empty states stay 2–4 words.
4. **No Base64 blobs in code or prompts**: Keep image assets external or local file paths so prompts and tokens stay readable and lightweight.

---

## File Map

```text
skills/pickbits/
├── SKILL.md                       # Entry point & dual-mode workflow
├── scripts/
│   └── pickbits.mjs               # Zero-dependency read-only CLI for pickbits.mayplay.app
└── references/
    ├── style-profile.md           # 8-dimension quantified Style Profile methodology
    ├── anti-default.md            # Anti-AI-slop checklist (UI & image) + batch differentiation
    ├── prompt-format.md           # 3-part executable UI Prompt & image/wallpaper prompt specs
    └── motion-tokens.md           # Motion personalities, CSS variables, sandbox & IME safety
```
