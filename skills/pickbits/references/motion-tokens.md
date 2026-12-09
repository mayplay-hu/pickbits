# Motion Personalities, Semantic Tokens & Runtime Resilience

Motion is part of a brand's silhouette. Giving a minimalist editorial layout the same bouncy spring as a playful arcade app breaks visual coherence.

---

## 1. Semantic CSS Motion Variables

Declare these standard custom properties in `tokens.css` so motion stays consistent across components and easy to port between frameworks:

```css
:root {
  --ease-spring: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
  --pb-press: 140ms;
  --pb-change: 260ms;
  --pb-enter: 400ms;
  --pb-press-scale: 0.968;
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --pb-press: 1ms;
    --pb-change: 1ms;
    --pb-enter: 1ms;
    --pb-press-scale: 1;
  }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 2. Four Motion Personalities

Pick **one** personality in your Style Profile and tune the variables accordingly:

| Personality | Best For | `--ease-spring` | `--ease-bounce` | Press / Change / Enter | `--pb-press-scale` |
| --- | --- | --- | --- | --- | --- |
| **Crisp** | Swiss grids, developer tools, brutalism, receipts | `cubic-bezier(0.2, 0, 0, 1)` | `cubic-bezier(0.2, 0, 0, 1)` | `80ms / 140ms / 220ms` | `0.985` |
| **Springy** | Consumer apps, playful arcades, tactile cards | `cubic-bezier(0.22, 1, 0.36, 1)` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `140ms / 260ms / 400ms` | `0.965` |
| **Soft-Slow** | Luxury dining, wellness, hospitality, editorial | `cubic-bezier(0.4, 0, 0.2, 1)` | `cubic-bezier(0.25, 0.8, 0.25, 1)` | `200ms / 380ms / 560ms` | `0.985` |
| **Still** | Print zines, archival manuals, newspapers | `linear` | `linear` | `60ms / 100ms / 120ms` | `1` (color/opacity only) |

Every animation must correspond to a real state change (compact → active → complete, filter change, drawer reveal). Avoid decorative idle loops that distract from reading.

---

## 3. Runtime & Interaction Resilience

### CJK / IME-Safe Search & Inputs
When building search boxes or forms in vanilla JS or lightweight prototypes:
- **Never** destroy or re-render the `<input>` element inside an `input` event handler (it breaks Chinese/Japanese/Korean IME composition mid-stroke).
- Track `compositionstart` and `compositionend`; only trigger filtering/re-rendering of the *results container* outside active composition.

```js
let isComposing = false;
input.addEventListener('compositionstart', () => { isComposing = true; });
input.addEventListener('compositionend', () => { isComposing = false; renderResults(input.value); });
input.addEventListener('input', () => { if (!isComposing) renderResults(input.value); });
```

### Sandboxed Iframe Compatibility
If your prototype may run inside `<iframe sandbox="allow-scripts">` (without `allow-same-origin`):
- Wrap every `localStorage` read/write in `try { ... } catch { ... }` and fall back gracefully to in-memory state.
- Detect embed mode via `?embed=1` or `window.self !== window.top`, add `document.body.classList.add('is-embed')`, and hide outer showcase chrome so the UI fills the host viewport cleanly.
