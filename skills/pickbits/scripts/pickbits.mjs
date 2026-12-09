#!/usr/bin/env node
/**
 * PICKBITS Read-Only CLI
 * Zero-dependency Node 18+ client for browsing and pulling public styles
 * from https://pickbits.mayplay.app/api/items (scope=market).
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const DEFAULT_BASE_URL = 'https://pickbits.mayplay.app';

export const CARRIERS = ['web', 'image', 'wallpaper'];

export const CATEGORIES = [
  // Web / Mini-App UI
  { id: 'dining', name: 'Dining & Beverage (餐饮茶饮)', group: 'web' },
  { id: 'travel', name: 'Travel & Hospitality (旅行出行)', group: 'web' },
  { id: 'commerce', name: 'Retail & Commerce (零售电商)', group: 'web' },
  { id: 'productivity', name: 'Productivity & Tools (效率创作)', group: 'web' },
  { id: 'wellness', name: 'Wellness & Mind (健康疗愈)', group: 'web' },
  { id: 'social', name: 'Social & Community (社交社区)', group: 'web' },
  { id: 'entertainment', name: 'Media & Play (影音趣玩)', group: 'web' },
  { id: 'ui', name: 'Other Interfaces (其他界面)', group: 'web' },
  // Image / Visual
  { id: 'poster', name: 'Poster (海报)', group: 'image' },
  { id: 'character', name: 'Character IP (人物 IP)', group: 'image' },
  { id: 'sticker', name: 'Stickers & Emoji (表情)', group: 'image' },
  { id: 'icon', name: 'Icons & Widgets (图标微件)', group: 'image' },
  { id: 'object', name: 'Collectibles & Objects (潮玩静物)', group: 'image' },
  { id: 'illustration', name: 'Illustration & Storybook (插画绘本)', group: 'image' },
  { id: 'ad', name: 'Commercial & Ad (商业广告)', group: 'image' },
  { id: 'style', name: 'Material & Texture (质感画风)', group: 'image' },
  { id: 'game', name: 'Game Art (游戏)', group: 'image' },
  // Wallpaper
  { id: 'wp-3d', name: '3D Blind Box Figurine (3D 盲盒手办)', group: 'wallpaper' },
  { id: 'wp-grid', name: 'White-Canvas Character Grid (白底排排站)', group: 'wallpaper' },
  { id: 'wp-felt', name: 'Needle-Felt Miniature (羊毛毡微缩)', group: 'wallpaper' },
  { id: 'wp-scene', name: 'Healing Minimalist Scene (日系治愈场景)', group: 'wallpaper' },
  { id: 'wp-clay', name: 'Polymer Clay Craft (软陶捏捏)', group: 'wallpaper' },
  { id: 'wp-dopamine', name: 'Dopamine Color-Block (多巴胺色块)', group: 'wallpaper' },
  { id: 'wp-oil', name: 'Oil Pastel Storybook (油画棒童话)', group: 'wallpaper' },
  { id: 'wp-dark', name: 'Dark / 3D Paper-Cut Lightbox (暗黑潮酷 / 纸雕)', group: 'wallpaper' },
];

export function itemPageUrl(id, carrier = '', baseUrl = DEFAULT_BASE_URL) {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const suffix = carrier ? `?carrier=${encodeURIComponent(carrier)}` : '';
  return `${cleanBase}/#/item/${encodeURIComponent(id)}${suffix}`;
}

export function absoluteAssetUrl(url, baseUrl = DEFAULT_BASE_URL) {
  if (!url) return '';
  if (/^https?:\/\//i.test(url)) return url;
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return `${cleanBase}${url.startsWith('/') ? '' : '/'}${url}`;
}

/**
 * Parse a 3-part PICKBITS Web UI Markdown prompt into:
 * - spec: Markdown specification before the first css/html fenced block
 * - tokensCss: contents of the first ```css code block
 * - html: contents of the first ```html code block
 */
export function parseThreePartPrompt(markdown = '') {
  const text = String(markdown || '');
  const cssMatch = text.match(/```css[ \t]*\r?\n([\s\S]*?)```/i);
  const htmlMatch = text.match(/```html[ \t]*\r?\n([\s\S]*?)```/i);

  let spec = text;
  const firstFenceIdx = [cssMatch?.index, htmlMatch?.index]
    .filter((n) => typeof n === 'number')
    .sort((a, b) => a - b)[0];

  if (typeof firstFenceIdx === 'number') {
    spec = text.slice(0, firstFenceIdx).replace(/\n##\s+[^\n]*\s*$/, '').trim();
  }

  return {
    spec: spec.trim(),
    tokensCss: cssMatch ? cssMatch[1].trim() : '',
    html: htmlMatch ? htmlMatch[1].trim() : '',
  };
}

export function parseArgs(argv) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith('--')) {
      const eq = token.indexOf('=');
      if (eq > 2) {
        flags[token.slice(2, eq)] = token.slice(eq + 1);
      } else {
        const key = token.slice(2);
        const next = argv[i + 1];
        if (!next || next.startsWith('--')) {
          flags[key] = true;
        } else {
          flags[key] = next;
          i += 1;
        }
      }
    } else {
      positionals.push(token);
    }
  }
  return { command: positionals[0] || 'help', positionals: positionals.slice(1), flags };
}

async function fetchJson(url, timeoutMs = 20000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'pickbits-skill-cli/1.0',
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status} from ${url}${body ? `: ${body.slice(0, 160)}` : ''}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function summarizeItem(item, preferredCarrier = '', baseUrl = DEFAULT_BASE_URL) {
  const availableCarriers = Object.keys(item.carriers || {});
  const carrier = preferredCarrier && availableCarriers.includes(preferredCarrier)
    ? preferredCarrier
    : item.primaryCarrier || availableCarriers[0] || '';
  const slot = (item.carriers || {})[carrier] || {};
  const firstImg = (slot.images || [])[0] || {};
  return {
    id: item.id,
    title: item.title,
    subtitle: item.subtitle || '',
    carrier,
    carriers: availableCarriers,
    coverStyle: slot.coverStyle || carrier,
    category: item.category || '',
    featured: Boolean(item.featured),
    palette: item.palette || [],
    tags: item.tags || [],
    styleWords: item.styleWords || '',
    imageCount: (slot.images || []).length,
    coverUrl: absoluteAssetUrl(firstImg.url || item.cover || '', baseUrl),
    url: itemPageUrl(item.id, carrier, baseUrl),
  };
}

function formatListMarkdown(items) {
  if (!items.length) return 'No matching public styles found.';
  return items.map((it, idx) => {
    const badge = it.featured ? ' [FEATURED]' : '';
    const palette = it.palette.length ? it.palette.join(' ') : '—';
    const tags = it.tags.length ? it.tags.map((t) => `#${t}`).join(' ') : '';
    return [
      `${idx + 1}. **${it.title}**${badge}`,
      `   - ID: \`${it.id}\` | Carrier: \`${it.carrier}\` (${it.coverStyle}) | Category: \`${it.category || 'general'}\``,
      `   - Palette: ${palette}${tags ? ` | Tags: ${tags}` : ''}`,
      `   - Live Preview: ${it.url}`,
    ].join('\n');
  }).join('\n\n');
}

function printHelp() {
  console.log(`PICKBITS Read-Only Style CLI (https://pickbits.mayplay.app)

Usage:
  node pickbits.mjs categories [web|image|wallpaper]
  node pickbits.mjs featured [--carrier web|image|wallpaper] [--limit 10] [--json]
  node pickbits.mjs search [query] [--carrier web|image|wallpaper] [--category <id>] [--tag <tag>] [--featured] [--limit 10] [--json]
  node pickbits.mjs get <itemId> [--carrier web|image|wallpaper] [--section all|spec|tokens|html|prompt] [--out <dir>] [--json]

Examples:
  node pickbits.mjs featured --carrier web --limit 6
  node pickbits.mjs search "nordic" --carrier web
  node pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --section tokens
  node pickbits.mjs get st-052f21ec-9362-48db-95cd-e50be5c10dcc --carrier web --out ./koji-ref
`);
}

async function cmdCategories(carrierFilter, asJson) {
  const list = carrierFilter
    ? CATEGORIES.filter((c) => c.group === carrierFilter)
    : CATEGORIES;
  if (asJson) {
    console.log(JSON.stringify({ carriers: CARRIERS, categories: list }, null, 2));
    return;
  }
  for (const group of CARRIERS) {
    const rows = list.filter((c) => c.group === group);
    if (!rows.length) continue;
    console.log(`\n## ${group.toUpperCase()}`);
    for (const row of rows) {
      console.log(`- \`${row.id}\` — ${row.name}`);
    }
  }
}

async function cmdSearch(query, flags, forceFeatured = false) {
  const baseUrl = String(flags['base-url'] || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const carrier = flags.carrier ? String(flags.carrier).trim().toLowerCase() : '';
  if (carrier && !CARRIERS.includes(carrier)) {
    throw new Error(`Invalid --carrier "${carrier}". Expected one of: ${CARRIERS.join(', ')}`);
  }
  const limit = Math.min(100, Math.max(1, Number(flags.limit) || 10));
  const wantFeatured = forceFeatured || Boolean(flags.featured);

  const params = new URLSearchParams({ scope: 'market', limit: String(wantFeatured ? Math.max(limit, 50) : limit) });
  if (carrier) params.set('carrier', carrier);
  if (flags.category) params.set('category', String(flags.category));
  if (flags.tag) params.set('tag', String(flags.tag));
  if (query) params.set('q', query);

  const data = await fetchJson(`${baseUrl}/api/items?${params.toString()}`);
  let items = (data.items || []).map((it) => summarizeItem(it, carrier, baseUrl));
  if (wantFeatured) items = items.filter((it) => it.featured);
  items = items.slice(0, limit);

  if (flags.json) {
    console.log(JSON.stringify({ total: data.total ?? items.length, count: items.length, items }, null, 2));
    return;
  }
  console.log(formatListMarkdown(items));
}

async function cmdGet(itemId, flags) {
  if (!itemId) throw new Error('Missing <itemId>. Run `node pickbits.mjs search` to find style IDs.');
  const baseUrl = String(flags['base-url'] || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const data = await fetchJson(`${baseUrl}/api/items/${encodeURIComponent(itemId)}`);
  const item = data.item;
  if (!item) throw new Error(`Style "${itemId}" not found.`);

  const requestedCarrier = flags.carrier ? String(flags.carrier).trim().toLowerCase() : '';
  const summary = summarizeItem(item, requestedCarrier, baseUrl);
  const slot = (item.carriers || {})[summary.carrier] || {};
  const rawPrompt = String(slot.prompt || '');
  const parsed = summary.carrier === 'web' ? parseThreePartPrompt(rawPrompt) : null;
  const images = (slot.images || []).map((img, i) => ({
    index: i,
    label: img.label || img.title || `Image ${i + 1}`,
    width: img.width || null,
    height: img.height || null,
    url: absoluteAssetUrl(img.original || img.url || '', baseUrl),
    thumbUrl: absoluteAssetUrl(img.url || '', baseUrl),
    prompt: img.prompt || '',
  }));

  if (flags.out) {
    const outDir = resolve(String(flags.out));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'meta.json'), JSON.stringify({ ...summary, images }, null, 2) + '\n');
    if (summary.carrier === 'web' && parsed) {
      if (parsed.spec) writeFileSync(join(outDir, 'spec.md'), parsed.spec + '\n');
      if (parsed.tokensCss) writeFileSync(join(outDir, 'tokens.css'), parsed.tokensCss + '\n');
      if (parsed.html) writeFileSync(join(outDir, 'index.html'), parsed.html + '\n');
      writeFileSync(join(outDir, 'prompt.md'), rawPrompt + '\n');
    } else {
      const perImage = images
        .filter((img) => img.prompt)
        .map((img) => `## ${img.label}\n\n${img.prompt}`)
        .join('\n\n');
      const combined = [rawPrompt, perImage].filter(Boolean).join('\n\n---\n\n');
      writeFileSync(join(outDir, 'prompt.md'), combined + '\n');
    }
    console.log(`Exported "${summary.title}" (${summary.id}) to ${outDir}`);
    return;
  }

  if (flags.json) {
    console.log(JSON.stringify({
      ...summary,
      prompt: rawPrompt,
      parsed,
      images,
    }, null, 2));
    return;
  }

  const section = String(flags.section || 'all').toLowerCase();
  if (section === 'tokens') {
    if (!parsed?.tokensCss) throw new Error('No ```css tokens block found for this style.');
    console.log(parsed.tokensCss);
    return;
  }
  if (section === 'html') {
    if (!parsed?.html) throw new Error('No ```html block found for this style.');
    console.log(parsed.html);
    return;
  }
  if (section === 'spec') {
    console.log(parsed?.spec || rawPrompt || '(No spec available)');
    return;
  }
  if (section === 'prompt') {
    console.log(rawPrompt || images.map((img) => `## ${img.label}\n${img.prompt}`).join('\n\n'));
    return;
  }

  // Default: readable summary + spec/prompt overview
  console.log(`# ${summary.title}`);
  console.log(`- **ID**: \`${summary.id}\``);
  console.log(`- **Carrier**: \`${summary.carrier}\` (${summary.coverStyle}) | **Category**: \`${summary.category || 'general'}\``);
  console.log(`- **Palette**: ${summary.palette.join(' ') || '—'}`);
  if (summary.tags.length) console.log(`- **Tags**: ${summary.tags.map((t) => `#${t}`).join(' ')}`);
  console.log(`- **Live Demo / Detail**: ${summary.url}`);
  if (images.length) {
    console.log(`\n## Preview Images (${images.length})`);
    for (const img of images) {
      console.log(`- ${img.label}: ${img.url}`);
    }
  }
  if (summary.carrier === 'web' && parsed) {
    console.log(`\n## Design Spec\n\n${parsed.spec || '(See full prompt)'}`);
    console.log(`\n> Tip: Use \`--section tokens\` for \`tokens.css\`, \`--section html\` for \`index.html\`, or \`--out ./dir\` to export all files.`);
  } else {
    if (rawPrompt) console.log(`\n## Style Prompt\n\n${rawPrompt}`);
    const perImg = images.filter((img) => img.prompt);
    if (perImg.length) {
      console.log('\n## Per-Image Prompts');
      for (const img of perImg) {
        console.log(`\n### ${img.label}\n${img.prompt}`);
      }
    }
  }
}

export async function main(argv = process.argv.slice(2)) {
  const { command, positionals, flags } = parseArgs(argv);
  if (command === 'help' || command === '--help' || command === '-h' || flags.help) {
    printHelp();
    return;
  }
  if (command === 'categories') {
    await cmdCategories(positionals[0] || flags.carrier || '', Boolean(flags.json));
    return;
  }
  if (command === 'featured') {
    await cmdSearch(positionals.join(' '), flags, true);
    return;
  }
  if (command === 'search') {
    await cmdSearch(positionals.join(' '), flags, false);
    return;
  }
  if (command === 'get') {
    await cmdGet(positionals[0], flags);
    return;
  }
  throw new Error(`Unknown command "${command}". Run with --help for usage.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((err) => {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  });
}
