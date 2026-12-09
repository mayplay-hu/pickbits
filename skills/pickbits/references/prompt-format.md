# The 3-Part Executable UI Prompt Standard

PICKBITS stores every Web & Mini-App style as a **single Markdown document** that serves as both a **human/AI-readable implementation spec** and a **runnable Live Demo**. There is no drift between documentation and preview because the Live Demo parser directly executes the CSS and HTML blocks inside the prompt.

---

## Structure of a 3-Part UI Prompt

Assemble the prompt in this exact three-section order:

### Part 1 — Replication Spec & Quantified Style Profile

Written directly for the receiving developer or coding agent:

1. **Execution Directive**: Explain whether to render the static prototype as-is or port the visual tokens, proportions, motion variables, and interaction states to the target stack (React, Vue, Next.js, Tailwind, WeChat Mini-Program, etc.).
2. **8-Dimension Style Profile**: Full quantified table from [`style-profile.md`](style-profile.md) (signature elements, typography, shape language, density/grid, color proportions, texture, motion personality, copy tone).
3. **Functional Spec**: Target viewport (`440×956` for mobile/mini-app or `1440×900` responsive for desktop web), primary user flows, entry points, and state transitions.
4. **External Asset Manifest (Zero Base64)**: One line per image asset with dimensions and clean external URL or relative path—never inline `data:image/...` strings.

### Part 2 — Design Tokens & Styles (`tokens.css`)

A single ```` ```css ```` fenced block containing:
- `:root` palette, typography, radius, border, shadow, and spacing custom properties matching Part 1 exactly
- Semantic motion variables (`--ease-spring`, `--ease-bounce`, `--pb-press`, `--pb-change`, `--pb-enter`, `--pb-press-scale`)
- `@media (prefers-reduced-motion: reduce)` fallback
- `body.is-embed` rules when supporting iframe preview embeds

### Part 3 — Runnable Prototype (`index.html`)

A single ```` ```html ```` fenced block containing a complete, self-contained single-page prototype:
- Links `<link rel="stylesheet" href="tokens.css">` in `<head>` (embed runners inline Part 2 automatically; local previews work out of the box when both files sit in the same folder)
- Implements real interactive states (tabs, filters, drawers, calculators, forms, or detail transitions) using semantic HTML and zero Base64 image blobs
- Follows sandbox & CJK IME safety rules from [`motion-tokens.md`](motion-tokens.md)

---

## Extracting Parts Automatically

With the bundled PICKBITS CLI (`scripts/pickbits.mjs`), you can pull any live style's 3-part prompt into ready-to-use files in one command:

```bash
node scripts/pickbits.mjs get <itemId> --carrier web --out ./style-export
# Outputs:
#   ./style-export/meta.json
#   ./style-export/spec.md      (Part 1)
#   ./style-export/tokens.css   (Part 2)
#   ./style-export/index.html   (Part 3)
#   ./style-export/prompt.md    (Complete 3-part Markdown)
```

---

## Image & Wallpaper Prompt Structure

For **Image (`image`)** and **Wallpaper (`wallpaper`)** styles, prompts follow a clean two-layer format:

1. **Shared Style Formula**: Medium/craft material, lighting setup, color proportions with Hex anchors, texture/grain, camera lens/perspective, and strict negative constraints (no watermarks, no accidental UI overlays).
2. **Per-Shot Composition (3 Shots per Style)**: Distinct subject, framing, and layout per shot so the user gets a cohesive visual system rather than one lucky render.
