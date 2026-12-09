#!/usr/bin/env node
/**
 * Sync curated showcase styles and lightweight public catalog index
 * from the public read-only API at https://pickbits.mayplay.app/api/items.
 *
 * Only pulls public market styles (scope=market). Never touches private data.
 */

import { mkdirSync, writeFileSync } from 'node:fs';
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

export const CURATED_SHOWCASE = [
  // Web & Mini-App UI (4 featured styles)
  {
    carrier: 'web',
    slug: 'koji-hearth',
    id: 'st-052f21ec-9362-48db-95cd-e50be5c10dcc',
    enTitle: 'Kōji · Modern Japanese Hearth',
    zhTitle: 'Kōji · 现代日式炉端烧点单',
    vibeEn: 'Obsidian & warm rice-paper editorial dining mini-app',
    vibeZh: '黑曜石与暖米纸质感日式炉端烧点单界面',
  },
  {
    carrier: 'web',
    slug: 'duskside-diary',
    id: 'st-5c03c3f6-8146-42a2-891b-684661da45a1',
    enTitle: 'Duskside · Evening Dream & Gratitude Diary',
    zhTitle: 'Duskside · 暮色梦境与感恩日记',
    vibeEn: 'Twilight lavender & cream wellness journaling interface',
    vibeZh: '暮色薰衣草紫与奶油纸治愈日记界面',
  },
  {
    carrier: 'web',
    slug: 'fjordline-cabin',
    id: 'st-10a51e89-5b25-4ef8-aba9-644d979a2867',
    enTitle: 'Fjordline · Nordic Cabin Booking',
    zhTitle: 'Fjordline · 北欧木屋度假预订',
    vibeEn: 'Serene Nordic stone, birch & architectural booking flow',
    vibeZh: '北欧冷调石膏与原木度假预订体验',
  },
  {
    carrier: 'web',
    slug: 'harbor-post-arcade',
    id: 'st-dfeac769-50f0-4df6-b11e-981d9bb2bec2',
    enTitle: 'Harbor Post · Coastal Airship & Sea-Mail Arcade',
    zhTitle: 'Harbor Post · 海岸飞艇邮局游乐场',
    vibeEn: 'Playful cobalt maritime illustration & crisp arcade cards',
    vibeZh: '钴蓝海岸插画与轻快游乐场交互卡片',
  },
  // Image / Visual Generation (4 featured styles)
  {
    carrier: 'image',
    slug: 'handheld-3d-collectible',
    id: 'st-c4827a7c-48ba-436f-8aca-9bf61fc74bb2',
    enTitle: 'Hand-Held 3D Collectible Display Board',
    zhTitle: '真人实拍手势握持 3D 潮玩合成展板',
    vibeEn: 'Real-hand photography blended with glossy 3D vinyl toys & bold graphic grids',
    vibeZh: '真人手势实拍与高光 3D 潮玩混搭展板',
  },
  {
    carrier: 'image',
    slug: 'acid-receipt-desk',
    id: 'st-ecb33dc2-a3f0-474a-8745-168fbcf70c5b',
    enTitle: 'Acid Green Thermal Receipt Summer Desk',
    zhTitle: '酸绿白格复古小票打印机夏日桌面板',
    vibeEn: 'Acid-lime tile desk, tactile orange receipt printer & retro print ephemera',
    vibeZh: '酸绿方格桌面、复古橘色热敏小票机海报',
  },
  {
    carrier: 'image',
    slug: 'violet-graffiti-ip',
    id: 'st-78aeef38-d64f-4d3f-b2f8-150d2048e66b',
    enTitle: 'Violet & Yellow 3D Street Graffiti IP',
    zhTitle: '紫黄街头涂鸦 3D 萌童 IP 世界观',
    vibeEn: 'High-contrast violet/yellow stylized 3D character IP & urban graffiti diorama',
    vibeZh: '高饱和紫黄撞色 3D 街头涂鸦角色世界观',
  },
  {
    carrier: 'image',
    slug: 'cobalt-bento-brand',
    id: 'ig-graph-colorful-bento',
    enTitle: 'Cobalt & Yellow Modular Bento Brand Grid',
    zhTitle: '亮蓝明黄积木产品 Bento 品牌视觉',
    vibeEn: 'Bauhaus-inspired cobalt, lemon yellow & tactile 3D modular product Bento',
    vibeZh: '高饱和宝蓝明黄与哑光 3D 积木 Bento 网格',
  },
  // Mobile Wallpaper (4 original non-IP styles across 4 mediums)
  {
    carrier: 'wallpaper',
    slug: 'capybara-clay-onsen',
    id: 'st-2933aba4-7c20-493a-a3b5-79f9939f03bf',
    enTitle: 'Capybara Onsen · Polymer Clay Craft',
    zhTitle: '水豚卡皮巴拉 · 温泉甜品软陶捏捏',
    vibeEn: 'Hand-sculpted matte polymer clay capybara with lock-screen sky negative space',
    vibeZh: '手作哑光软陶水豚温泉，顶部锁屏时钟大留白',
  },
  {
    carrier: 'wallpaper',
    slug: 'capybara-paper-lightbox',
    id: 'st-7030915f-9035-4c19-855e-6fc8949a6ac7',
    enTitle: 'Capybara Bamboo · 3D Paper-Cut Lightbox',
    zhTitle: '水豚卡皮巴拉 · 3D 立体纸雕灯箱',
    vibeEn: 'Warm backlit multi-layer cotton paper-cut shadow box diorama',
    vibeZh: '暖光多层棉纸立体纸雕灯箱微缩景观',
  },
  {
    carrier: 'wallpaper',
    slug: 'ginger-cat-oil-pastel',
    id: 'st-c0f2ca91-d149-4267-ac6f-1af250c9e7af',
    enTitle: 'Ginger Cat · Oil Pastel Coastal Storybook',
    zhTitle: '戴眼镜橘猫 · 油画棒治愈绘本集',
    vibeEn: 'Buttery oil-pastel strokes on cold-press cotton paper with airy coastal sky',
    vibeZh: '冷压棉纸厚涂油画棒质感，治愈海风绘本构图',
  },
  {
    carrier: 'wallpaper',
    slug: 'pink-hippo-dopamine-grid',
    id: 'st-279bb4d5-3b0b-46c1-a406-526594987d28',
    enTitle: 'Daydreaming Pink Hippo · Dopamine Color-Block',
    zhTitle: '呆呆粉河马 · 放空发呆多巴胺色块',
    vibeEn: 'Structured 3-card macaron color-block lock-screen partition on warm paper',
    vibeZh: '三段式马卡龙多巴胺色块分区锁屏构图',
  },
];

async function fetchJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'pickbits-showcase-sync/1.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.json();
}

async function downloadFile(url, destPath) {
  const res = await fetch(url, { headers: { 'User-Agent': 'pickbits-showcase-sync/1.0' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} downloading ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(destPath, buf);
  return buf.length;
}

function paletteBadges(palette = []) {
  return palette.slice(0, 5).map((hex) => `\`${hex}\``).join(' · ');
}

function buildItemReadme(entry, item, slot, hasTokens) {
  const liveUrl = itemPageUrl(entry.id, entry.carrier);
  const palette = paletteBadges(item.palette || []);
  const tags = (item.tags || []).map((t) => `\`#${t}\``).join(' ');
  const filesList = entry.carrier === 'web'
    ? [
        hasTokens ? '- [`tokens.css`](./tokens.css) — Extracted CSS custom properties & design tokens' : null,
        '- [`prompt.md`](./prompt.md) — Complete 3-part executable UI replication prompt (Spec + Tokens + Live Demo HTML)',
      ].filter(Boolean).join('\n')
    : '- [`prompt.md`](./prompt.md) — Complete generation style formula & per-shot prompts';

  return `# ${entry.enTitle}

> ${entry.zhTitle} — ${entry.vibeEn}

<p>
  <img src="./cover.webp" alt="${entry.enTitle}" width="320" />
</p>

- **Live Preview & Interactive Demo**: [${liveUrl}](${liveUrl})
- **Style ID**: \`${entry.id}\`
- **Carrier**: \`${entry.carrier}\`${slot.coverStyle && slot.coverStyle !== entry.carrier ? ` (${slot.coverStyle})` : ''} · **Category**: \`${item.category || 'general'}\`
- **Palette**: ${palette || '—'}
${tags ? `- **Tags**: ${tags}\n` : ''}
## Included Files

${filesList}

## Use With the PICKBITS Agent Skill

\`\`\`bash
# Fetch the latest live tokens or full spec directly via the PICKBITS CLI
node skills/pickbits/scripts/pickbits.mjs get ${entry.id} --carrier ${entry.carrier} --out ./style-ref
\`\`\`

---

*License: Prompt & CSS tokens under [MIT](../../../LICENSE); original sample artwork under [CC0 1.0](../../../LICENSE).*
`;
}

async function syncCatalog() {
  const allEntries = [];
  const counts = {};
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
    for (const it of carrierItems) {
      const slot = (it.carriers || {})[carrier] || {};
      allEntries.push({
        id: it.id,
        title: it.title,
        carrier,
        coverStyle: slot.coverStyle || carrier,
        category: it.category || '',
        featured: Boolean(it.featured),
        palette: (it.palette || []).slice(0, 6),
        tags: (it.tags || []).slice(0, 6),
        url: itemPageUrl(it.id, carrier),
      });
    }
  }

  mkdirSync(join(ROOT, 'catalog'), { recursive: true });
  const catalogPayload = {
    source: DEFAULT_BASE_URL,
    syncedAt: new Date().toISOString().slice(0, 10),
    counts: {
      total: allEntries.length,
      ...counts,
    },
    items: allEntries,
  };
  writeFileSync(join(ROOT, 'catalog', 'index.json'), JSON.stringify(catalogPayload, null, 2) + '\n');
  console.log(`Synced catalog/index.json: ${allEntries.length} public styles`, counts);
  return catalogPayload;
}

async function syncShowcase() {
  const results = [];
  for (const entry of CURATED_SHOWCASE) {
    const data = await fetchJson(`${DEFAULT_BASE_URL}/api/items/${encodeURIComponent(entry.id)}`);
    const item = data.item;
    const slot = (item.carriers || {})[entry.carrier];
    if (!slot) throw new Error(`Carrier ${entry.carrier} missing on ${entry.id}`);

    const dir = join(ROOT, 'showcase', entry.carrier, entry.slug);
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
        `# ${entry.enTitle} — Generation Prompt`,
        '',
        rawPrompt ? `## Shared Style Prompt\n\n${rawPrompt}` : '',
        perImage,
      ].filter(Boolean).join('\n\n');
      writeFileSync(join(dir, 'prompt.md'), doc + '\n');
    }

    writeFileSync(join(dir, 'README.md'), buildItemReadme(entry, item, slot, hasTokens));
    results.push({ ...entry, item, slot, bytes, hasTokens });
    console.log(`Exported [${entry.carrier}] ${entry.slug} (${Math.round(bytes / 1024)} KB cover)`);
  }

  // Generate showcase/README.md index
  const sectionFor = (carrier, heading) => {
    const rows = results
      .filter((r) => r.carrier === carrier)
      .map((r) => {
        const liveUrl = itemPageUrl(r.id, r.carrier);
        const palette = (r.item.palette || []).slice(0, 4).map((h) => `\`${h}\``).join(' ');
        return `| [<img src="./${r.carrier}/${r.slug}/cover.webp" width="120" alt="${r.enTitle}" />](./${r.carrier}/${r.slug}/README.md) | [**${r.enTitle}**](./${r.carrier}/${r.slug}/README.md)<br>${r.zhTitle}<br><sub>${r.vibeEn}</sub> | ${palette} | [Files](./${r.carrier}/${r.slug}/README.md) · [Live Demo ↗](${liveUrl}) |`;
      })
      .join('\n');
    return `## ${heading}\n\n| Preview | Style | Palette | Links |\n| :---: | --- | --- | --- |\n${rows}`;
  };

  const showcaseIndex = `# PICKBITS Curated Showcase

A 12-style sampler exported from the **400+ curated public styles** on [pickbits.mayplay.app](https://pickbits.mayplay.app/). Each folder includes a local preview image, color palette, and ready-to-use prompts (plus extracted \`tokens.css\` for UI styles).

${sectionFor('web', 'Web & Mini-App UI (`web`)')}

${sectionFor('image', 'Image & Visual Generation (`image`)')}

${sectionFor('wallpaper', 'Mobile Wallpapers (`wallpaper`)')}

---

Explore the complete live library with interactive Live Demos at **[pickbits.mayplay.app](https://pickbits.mayplay.app/)**.
`;
  writeFileSync(join(ROOT, 'showcase', 'README.md'), showcaseIndex);
  return results;
}

await syncCatalog();
await syncShowcase();
console.log('Done!');
