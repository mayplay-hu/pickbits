#!/usr/bin/env node
/**
 * Sync ALL live featured styles (featured === true) and the full lightweight
 * public catalog index from https://pickbits.mayplay.app/api/items (scope=market).
 *
 * Also refreshes showcase/README.md and updates the featured gallery sections
 * inside README.md and README.zh-CN.md.
 */

import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_BASE_URL,
  CARRIERS,
  absoluteAssetUrl,
  itemPageUrl,
  parseThreePartPrompt,
} from '../skills/pickbits/scripts/pickbits.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'pickbits-showcase-sync/2.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.json();
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': 'pickbits-showcase-sync/2.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(destPath, buf);
  return buf.length;
}

function escHtml(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escMd(s = '') {
  return String(s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

function buildItemReadme(carrier, item, slot, hasTokens) {
  const liveUrl = itemPageUrl(item.id, carrier);
  const palette = (item.palette || []).slice(0, 6).map((h) => `\`${h}\``).join(' · ');
  const tags = (item.tags || []).map((t) => `\`#${t}\``).join(' ');
  const filesList = carrier === 'web'
    ? [
        hasTokens ? '- [`tokens.css`](./tokens.css) — Extracted CSS custom properties & design tokens' : null,
        '- [`prompt.md`](./prompt.md) — Complete 3-part executable UI replication prompt (Spec + Tokens + Live Demo HTML)',
      ].filter(Boolean).join('\n')
    : '- [`prompt.md`](./prompt.md) — Complete generation style formula & per-shot prompts';

  return `# ${item.title}

${item.subtitle ? `> ${item.subtitle}\n\n` : ''}<p>
  <img src="./cover.webp" alt="${escHtml(item.title)}" width="320" />
</p>

- **Live Preview & Interactive Demo**: [${liveUrl}](${liveUrl})
- **Style ID**: \`${item.id}\`
- **Carrier**: \`${carrier}\`${slot.coverStyle && slot.coverStyle !== carrier ? ` (${slot.coverStyle})` : ''} · **Category**: \`${item.category || 'general'}\` · **Featured**: \`✦\`
- **Palette**: ${palette || '—'}
${tags ? `- **Tags**: ${tags}\n` : ''}
## Included Files

${filesList}

## Use With the PICKBITS Agent Skill

\`\`\`bash
node skills/pickbits/scripts/pickbits.mjs get ${item.id} --carrier ${carrier} --out ./style-ref
\`\`\`

---

*License: Prompt & CSS tokens under [MIT](../../../LICENSE); original sample artwork under [CC0 1.0](../../../LICENSE).*
`;
}

function buildGridTable(items, relPrefix, lang = 'en') {
  const cols = 4;
  const rows = [];
  for (let i = 0; i < items.length; i += cols) {
    const chunk = items.slice(i, i + cols);
    const cells = chunk.map((r) => {
      const liveUrl = itemPageUrl(r.id, r.carrier);
      const itemReadme = `${relPrefix}${r.carrier}/${r.id}/README.md`;
      const coverSrc = `${relPrefix}${r.carrier}/${r.id}/cover.webp`;
      const fileLink = r.carrier === 'web' && r.hasTokens
        ? `[tokens.css](${relPrefix}${r.carrier}/${r.id}/tokens.css)`
        : `[prompt.md](${relPrefix}${r.carrier}/${r.id}/prompt.md)`;
      const liveLabel = r.carrier === 'web'
        ? (lang === 'zh' ? 'Live Demo ↗' : 'Live Demo ↗')
        : (lang === 'zh' ? '官网查看 ↗' : 'Live ↗');
      const palette = (r.palette || []).slice(0, 3).map((h) => `\`${h}\``).join(' ');
      return `<a href="${itemReadme}"><img src="${coverSrc}" width="170" alt="${escHtml(r.title)}" /></a><br><strong><a href="${itemReadme}">${escHtml(r.title)}</a></strong><br><sub>${palette || r.category}</sub><br>${fileLink} · [${liveLabel}](${liveUrl})`;
    });
    while (cells.length < cols) cells.push('');
    rows.push(`| ${cells.join(' | ')} |`);
  }
  const header = `| ${Array(cols).fill(' ').join(' | ')} |`;
  const sep = `| ${Array(cols).fill(':---:').join(' | ')} |`;
  return [header, sep, ...rows].join('\n');
}

function buildGallerySections(featuredList, relPrefix, lang = 'en') {
  const byCarrier = {
    web: featuredList.filter((x) => x.carrier === 'web'),
    image: featuredList.filter((x) => x.carrier === 'image'),
    wallpaper: featuredList.filter((x) => x.carrier === 'wallpaper'),
  };

  if (lang === 'zh') {
    return [
      `### 网页 & 小程序 UI 精选（\`web\` · ${byCarrier.web.length} 套）\n\n${buildGridTable(byCarrier.web, relPrefix, 'zh')}`,
      `### 视觉 & 生图风格精选（\`image\` · ${byCarrier.image.length} 套）\n\n${buildGridTable(byCarrier.image, relPrefix, 'zh')}`,
      `### 手机壁纸精选（\`wallpaper\` · ${byCarrier.wallpaper.length} 套）\n\n${buildGridTable(byCarrier.wallpaper, relPrefix, 'zh')}`,
    ].join('\n\n');
  }

  return [
    `### Featured Web & Mini-App UI (\`web\` · ${byCarrier.web.length})\n\n${buildGridTable(byCarrier.web, relPrefix, 'en')}`,
    `### Featured Visual & Image Styles (\`image\` · ${byCarrier.image.length})\n\n${buildGridTable(byCarrier.image, relPrefix, 'en')}`,
    `### Featured Mobile Wallpapers (\`wallpaper\` · ${byCarrier.wallpaper.length})\n\n${buildGridTable(byCarrier.wallpaper, relPrefix, 'en')}`,
  ].join('\n\n');
}

function replaceBetweenMarkers(filePath, markerName, replacement) {
  if (!existsSync(filePath)) return;
  const start = `<!-- ${markerName}_START -->`;
  const end = `<!-- ${markerName}_END -->`;
  const text = readFileSync(filePath, 'utf8');
  const si = text.indexOf(start);
  const ei = text.indexOf(end);
  if (si === -1 || ei === -1 || ei < si) return;
  const updated = `${text.slice(0, si + start.length)}\n${replacement}\n${text.slice(ei)}`;
  writeFileSync(filePath, updated);
}

async function run() {
  // 1. Fetch all live public styles across all carriers
  const allEntries = [];
  const featuredCandidates = [];
  const counts = {};
  const featuredCounts = {};

  for (const carrier of CARRIERS) {
    let offset = 0;
    let total = Infinity;
    const carrierItems = [];
    while (offset < total) {
      const data = await fetchJson(
        `${DEFAULT_BASE_URL}/api/items?scope=market&carrier=${carrier}&limit=100&offset=${offset}`
      );
      const batch = data.items || [];
      total = typeof data.total === 'number' ? data.total : offset + batch.length;
      if (!batch.length) break;
      carrierItems.push(...batch);
      offset += batch.length;
    }
    counts[carrier] = carrierItems.length;
    let fCount = 0;
    for (const it of carrierItems) {
      const slot = (it.carriers || {})[carrier] || {};
      const entry = {
        id: it.id,
        title: it.title,
        carrier,
        coverStyle: slot.coverStyle || carrier,
        category: it.category || '',
        featured: Boolean(it.featured),
        palette: (it.palette || []).slice(0, 6),
        tags: (it.tags || []).slice(0, 6),
        url: itemPageUrl(it.id, carrier),
      };
      allEntries.push(entry);
      if (it.featured) {
        fCount += 1;
        featuredCandidates.push(entry);
      }
    }
    featuredCounts[carrier] = fCount;
  }

  mkdirSync(join(ROOT, 'catalog'), { recursive: true });
  const syncedAt = new Date().toISOString().slice(0, 10);
  writeFileSync(
    join(ROOT, 'catalog', 'index.json'),
    JSON.stringify({
      source: DEFAULT_BASE_URL,
      syncedAt,
      counts: { total: allEntries.length, ...counts },
      featuredCounts: { total: featuredCandidates.length, ...featuredCounts },
      items: allEntries,
    }, null, 2) + '\n'
  );
  console.log(`Synced catalog/index.json: ${allEntries.length} total, ${featuredCandidates.length} featured`, featuredCounts);

  // 2. Clean showcase/ and export every live featured style
  const showcaseRoot = join(ROOT, 'showcase');
  rmSync(showcaseRoot, { recursive: true, force: true });
  mkdirSync(showcaseRoot, { recursive: true });

  const exported = [];
  for (const entry of featuredCandidates) {
    const data = await fetchJson(`${DEFAULT_BASE_URL}/api/items/${encodeURIComponent(entry.id)}`);
    const item = data.item;
    const slot = (item.carriers || {})[entry.carrier];
    if (!slot) continue;

    const dir = join(showcaseRoot, entry.carrier, entry.id);
    mkdirSync(dir, { recursive: true });

    const firstImg = (slot.images || [])[0] || {};
    const coverUrl = absoluteAssetUrl(firstImg.url || firstImg.original || item.cover || '');
    if (!coverUrl) throw new Error(`No cover image for ${entry.id}`);
    const bytes = await downloadFile(coverUrl, join(dir, 'cover.webp'));

    let hasTokens = false;
    const rawPrompt = String(slot.prompt || '').trim();
    if (entry.carrier === 'web') {
      const parsed = parseThreePartPrompt(rawPrompt);
      if (parsed.tokensCss) {
        writeFileSync(join(dir, 'tokens.css'), parsed.tokensCss + '\n');
        hasTokens = true;
      }
      writeFileSync(join(dir, 'prompt.md'), rawPrompt + '\n');
    } else {
      const perImage = (slot.images || [])
        .map((img, i) => {
          if (!img.prompt) return '';
          const heading = img.label || img.title || `Shot ${i + 1}`;
          return `## Shot ${i + 1}: ${heading}\n\n${img.prompt.trim()}`;
        })
        .filter(Boolean)
        .join('\n\n');
      const doc = [
        `# ${item.title} — Generation Prompt`,
        '',
        rawPrompt ? `## Shared Style Prompt\n\n${rawPrompt}` : '',
        perImage,
      ].filter(Boolean).join('\n\n');
      writeFileSync(join(dir, 'prompt.md'), doc + '\n');
    }

    writeFileSync(join(dir, 'README.md'), buildItemReadme(entry.carrier, item, slot, hasTokens));
    exported.push({
      id: item.id,
      title: item.title,
      carrier: entry.carrier,
      coverStyle: slot.coverStyle || entry.carrier,
      category: item.category || '',
      palette: (item.palette || []).slice(0, 6),
      tags: (item.tags || []).slice(0, 6),
      hasTokens,
      coverBytes: bytes,
      url: itemPageUrl(item.id, entry.carrier),
    });
    console.log(`Exported [${entry.carrier}] ${item.id} (${escMd(item.title)}) — ${Math.round(bytes / 1024)} KB`);
  }

  writeFileSync(
    join(ROOT, 'catalog', 'featured.json'),
    JSON.stringify({
      source: DEFAULT_BASE_URL,
      syncedAt,
      counts: { total: exported.length, ...featuredCounts },
      items: exported,
    }, null, 2) + '\n'
  );

  // 3. Write showcase/README.md with all live featured styles
  const showcaseIndex = `# PICKBITS Live Featured Showcase (${exported.length} Styles)

All **${exported.length} live featured (\`✦ 精选\`) styles** synced directly from [pickbits.mayplay.app](https://pickbits.mayplay.app/) (**${featuredCounts.web}** Web/Mini-App UI · **${featuredCounts.image}** Visual/Image · **${featuredCounts.wallpaper}** Mobile Wallpapers). Every folder includes a local preview image, palette, and ready-to-use prompt (plus extracted \`tokens.css\` for UI styles).

${buildGallerySections(exported, './', 'en')}

---

Browse all **${allEntries.length}+ public styles** interactively at **[pickbits.mayplay.app](https://pickbits.mayplay.app/)**.
`;
  writeFileSync(join(showcaseRoot, 'README.md'), showcaseIndex);

  // 4. Update markers inside README.md & README.zh-CN.md if present
  replaceBetweenMarkers(join(ROOT, 'README.md'), 'FEATURED_GALLERY', buildGallerySections(exported, './showcase/', 'en'));
  replaceBetweenMarkers(join(ROOT, 'README.zh-CN.md'), 'FEATURED_GALLERY', buildGallerySections(exported, './showcase/', 'zh'));

  console.log(`Done! Exported ${exported.length} live featured styles.`);
}

await run();
