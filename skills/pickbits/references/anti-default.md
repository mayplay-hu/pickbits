# The Anti-AI-Slop Checklist

Common UI frameworks and LLM defaults pull every design toward the same look. Even if you swap colors, two products still feel like clones if they share the same geometry, navigation skeleton, and animation physics.

Audit every UI or image output against this checklist before finishing. Only keep a listed pattern if the user or reference explicitly calls for it—and document why in the Style Profile.

---

## 1. Interface & Layout Anti-Defaults (Web / Mini-App)

- **Hand-craft primary surfaces**: Never render hero sections, feature cards, or core lists with unstyled stock component-library rows (e.g., default Material cards, default Vant `van-cell` rows, default shadcn gray boxes). Use component primitives only for heavy behavioral widgets (date pickers, modals, form validation) and override their geometry and typography completely.
- **Break the default token cluster**: If your CSS still has `border-radius: 16px`, `44px–48px` pill buttons everywhere, system UI font stacks, and `rgba(0,0,0,0.08)` soft drop shadows, stop and reset typography, radius, borders, and control heights from your Style Profile.
- **No reflex navigation skeleton**: Do not blindly add a sticky top NavBar + horizontal filter pills + bottom Tabbar + slide-out drawer. Derive navigation directly from the product's one-sentence job.
- **No reflex motion defaults**: Do not reuse the same `45ms` stagger, `scale(0.968)` press, or `translateY(-3px)` hover lift across unrelated aesthetics. A Swiss newspaper layout should feel crisp or near-still; a tactile arcade toy can bounce.
- **Ban patronizing UI filler copy**: Remove instructional fluff such as:
  - *"Click a card to view details"*
  - *"Try switching categories or clearing filters"*
  - *"Tap the bubble to learn more"*
  - *"Real-time AI-powered seamless optimization"*
  - Keep empty states to 2–4 crisp words (e.g., `No results`, `Empty tray`).
  - *Note*: Cutting filler explanations does **not** mean forcing minimalism. If the chosen aesthetic is a maximalist poster, nostalgic receipt, or dense Japanese magazine layout, preserve its decorative typography and information richness.
- **Real layout flow, not rigid pixel coordinates**: Use semantic HTML + Flexbox / CSS Grid + `position: sticky` + scrollable regions. Never hard-code business cards with percentage `left/top/width/height` positioning; reserve `position: absolute` for corner badges, floating indicators, and decorative stickers.

---

## 2. Image & Visual Generation Anti-Defaults

- **Ban empty aesthetic buzzwords**: Do not stuff prompts with *"aesthetic, minimalist, high-end, soft lighting, 8k, masterpiece, trending"*. Replace them with concrete craft specs: paper tooth, lens focal length, ink bleed, lighting angle, exact surface materials, and hex color proportions.
- **Vary composition across a set**: When generating a 3-image style set, change **subject, framing/camera distance, and layout composition** across the 3 shots—not just swapping one object in the exact same centered pose.
- **Respect functional negative space (for Wallpapers & Posters)**: Vertical mobile wallpapers must reserve a clean, calm upper zone (~40–45% height) for the lock-screen clock with zero fake clock digits, zero phone frames, and zero status icons baked into the artwork.

---

## 3. Batch Differentiation Rule

When generating multiple styles or landing page concepts in one session, place their 8-dimension Style Profiles side by side:

- Check four high-impact axes: **Typography**, **Shape Language**, **Navigation Pattern**, and **Motion Personality**.
- If **3 or more of those 4 axes match** between two outputs, they will feel like color-swapped templates. Redesign one of them along at least two axes before delivering.
