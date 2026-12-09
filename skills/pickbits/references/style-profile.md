# The 8-Dimension Quantified Style Profile

Generic AI interfaces happen when an agent jumps straight from a mood word ("clean", "luxury", "playful", "minimal") to code or image prompts. Without measurable constraints, models collapse to the statistical average: 16px rounded white cards, system sans-serif, soft gray shadows, and identical top-nav + bottom-tab skeletons.

Before writing a single line of CSS or an image generation prompt, complete this **8-dimension Style Profile** using concrete numbers and visual specifics—never vague adjectives.

---

## Step 1: Deconstruct First (When Working From a Reference)

Record what makes the reference unmistakably itself before changing the topic:

1. **Composition & focal hierarchy**: Where does the eye land first? What occupies the largest visual area?
2. **Component count & placement**: Keep the structural placement (e.g., if filters live inside the hero rather than a sticky bar, preserve that structure).
3. **One-sentence product job**: Write *"Who encounters what problem in what moment, and what concrete outcome do they get after interacting?"* Build all original copy and screens from this job—never copy third-party copy or brands.
4. **Domain separation**: If no topic is specified, pick a fresh domain that naturally fits the aesthetic's rhythm rather than recycling generic demo tropes.

---

## Step 2: Fill All 8 Quantified Dimensions

Every value below must map directly into your `tokens.css` variables or your image prompt template.

| # | Dimension | What to Measure & Specify | Where It Maps |
| --- | --- | --- | --- |
| 1 | **Signature Elements** | **3 concrete visual motifs** that make the style recognizable within 1 second (e.g., perforated ticket edges, 2px black sticker outlines, oversized tabular serif numerals, handwritten margin callouts). All 3 must appear above the fold or in the primary image. | Component CSS / every image prompt |
| 2 | **Typography** | Exact font categories for Display, Body, and Numerals (editorial serif, grotesque sans, geometric rounded, monospace, condensed black), weights, Display-to-Body size ratio (e.g., `2.6x`), and letter-spacing (`-0.03em` / `+0.12em`). | `--pb-font-display`, `--pb-font`, `--pb-font-mono` |
| 3 | **Shape Language** | Exact corner radii (`0px`, `4px`, `12px`, `9999px`), border widths (`0px`, `1px`, `2px`), shadow type (none, soft diffuse, hard offset `4px 4px 0 #141414`), chamfered or organic cutouts. | `--pb-radius`, `--pb-border-w`, `--pb-shadow` |
| 4 | **Density & Grid** | Information density per viewport, whitespace ratio (e.g., 40% open paper vs. 15% dense zine), column count, alignment (strict Swiss grid, centered editorial, staggered collage). | Layout CSS, spacing scale, `--pb-control-h` |
| 5 | **Color Proportions** | Not just a palette list—specify **surface ratios**: e.g., 70% warm paper `#F2EEE4`, 20% deep charcoal `#120B06`, 8% muted stone `#987051`, 2% vermilion accent `#C84B31`; light vs. dark polarity; flat vs. subtle gradient. | `--pb-paper`, `--pb-surface`, `--pb-ink`, `--pb-brand` |
| 6 | **Texture & Imagery** | Surface craft (cotton paper grain, risograph halftone, frosted acrylic, pixel crisp, glossy vinyl) and visual medium (editorial photography, matte 3D clay, fine-line ink, flat vector), crop framing, and subject scale. | Background layers, blend modes, image prompts |
| 7 | **Motion Personality** | Choose **one** explicit character—**Crisp**, **Springy**, **Soft-Slow**, or **Still**—with exact easing curves and durations (see [`motion-tokens.md`](motion-tokens.md)). | `--ease-spring`, `--pb-press`, `--pb-change`, `--pb-enter` |
| 8 | **Copy Tone** | Voice and rhythm (editorial restraint, warm artisanal menu, playful arcade log, technical manual), headline word count, punctuation habits, uppercase vs. sentence case. | UI labels, microcopy, poster lettering |

---

## Example: Bad vs. Quantified Profile

**Weak (triggers AI slop):**
> "Modern Japanese restaurant app, clean, minimalist, high-end dark theme with smooth animations."

**Quantified (reproducible & distinctive):**
> - **Signature Elements**: (1) Hairline vertical Japanese-inspired section rules (`1px solid rgba(242,238,228,0.14)`), (2) Warm charcoal hearth photography framed in `2px` sharp-cornered plates, (3) Oversized serif course numbers (`01 / 02 / 03`) paired with uppercase micro-captions.
> - **Typography**: High-contrast editorial serif Display (`32px`, `font-weight: 500`, `-0.02em`), clean grotesque Body (`14px`, ratio `2.3x`), tabular monospace prices (`12px`, `+0.08em`).
> - **Shape Language**: Sharp `2px` architectural corners on cards, `999px` pill only for the primary reservation CTA, zero drop shadows (depth via `#120B06` → `#1C130D` tonal stepping).
> - **Color Proportions**: 74% obsidian `#120B06`, 16% roasted umber `#2A1A10`, 8% warm rice-paper text `#F2EEE4`, 2% ember bronze accent `#987051`.
> - **Motion Personality**: Soft-Slow (`cubic-bezier(.4, 0, .2, 1)`, `360ms` panel transitions, subtle `0.985` press scale, zero bounce).
