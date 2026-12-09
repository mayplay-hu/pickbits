#!/usr/bin/env node
/**
 * Public repository red-line safety & integrity check.
 * Ensures no private paths, secrets, provenance ledgers, Base64 blobs,
 * or broken local Markdown links ever enter the public GitHub repository.
 */

import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

const FORBIDDEN_FILES = [
  'provenance',
  'records.jsonl',
  '.dev.vars',
  'wrangler.jsonc',
  'setup-admin.mjs',
  'upload_cli.mjs',
];

const FORBIDDEN_PATTERNS = [
  { name: 'macOS home path', regex: /\/Users\/[A-Za-z0-9._-]+/g },
  { name: 'Windows home path', regex: /C:\\Users\\[A-Za-z0-9._-]+/gi },
  { name: 'Base64 data URI image', regex: /data:image\/[a-z0-9.+-]+;base64,/gi },
  { name: 'Private provenance ledger reference', regex: /provenance\/records\.jsonl/gi },
  { name: 'GitHub PAT token', regex: /\b(?:ghp|gho|github_pat)_[A-Za-z0-9_]{20,}\b/g },
  { name: 'Private admin credential env', regex: /ADMIN_PASSWORD_HASH|PICKBITS_ADMIN_FILE/g },
];

const ALLOWED_EMAILS = new Set(['mayplayhu@gmail.com']);
const EMAIL_RE = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;

const TEXT_EXTS = new Set(['.md', '.mjs', '.js', '.json', '.css', '.html', '.yml', '.yaml', '.txt', '.svg']);

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const full = join(dir, name);
    if (FORBIDDEN_FILES.includes(name)) {
      throw new Error(`Forbidden private file or directory found: ${full}`);
    }
    const st = statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

const files = walk(ROOT);
const errors = [];

for (const file of files) {
  const rel = file.slice(ROOT.length + 1);
  if (rel === 'scripts/check-public.mjs') continue;
  const dot = rel.lastIndexOf('.');
  const ext = dot >= 0 ? rel.slice(dot).toLowerCase() : '';
  const isText = TEXT_EXTS.has(ext) || rel === 'LICENSE' || rel === '.gitignore';
  if (!isText) continue;

  const content = readFileSync(file, 'utf8');
  for (const rule of FORBIDDEN_PATTERNS) {
    if (rule.regex.test(content)) {
      errors.push(`[${rel}] matched forbidden pattern: ${rule.name}`);
    }
    rule.regex.lastIndex = 0;
  }

  for (const match of content.matchAll(EMAIL_RE)) {
    const email = match[0].toLowerCase();
    if (!ALLOWED_EMAILS.has(email) && !email.endsWith('@example.com')) {
      errors.push(`[${rel}] contains unexpected email address: ${email}`);
    }
  }

  if (ext === '.md') {
    // Strip fenced code blocks before validating Markdown links & <img> tags
    const prose = content.replace(/```[\s\S]*?```/g, '');
    const linkTargets = [
      ...[...prose.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)].map((m) => m[1]),
      ...[...prose.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]),
    ];
    for (const target of linkTargets) {
      if (/^(?:https?:|mailto:|#)/i.test(target)) continue;
      const abs = resolve(dirname(file), target);
      if (!existsSync(abs)) {
        errors.push(`[${rel}] broken local link or image: ${target}`);
      }
    }
  }
}

// Validate catalog/index.json
const catalogPath = join(ROOT, 'catalog', 'index.json');
if (!existsSync(catalogPath)) {
  errors.push('Missing catalog/index.json');
} else {
  const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
  if (!Array.isArray(catalog.items) || catalog.items.length < 100) {
    errors.push(`catalog/index.json has unexpectedly few items: ${catalog.items?.length}`);
  }
}

if (errors.length) {
  console.error('Public repo check FAILED:\n' + errors.map((e) => `  - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`Public repo safety & integrity check PASSED (${files.length} files scanned).`);
