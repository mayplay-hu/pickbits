import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseArgs,
  parseThreePartPrompt,
  itemPageUrl,
  absoluteAssetUrl,
  CARRIERS,
  CATEGORIES,
} from '../skills/pickbits/scripts/pickbits.mjs';

test('parseArgs handles commands, positionals, boolean and value flags', () => {
  const res = parseArgs(['search', 'nordic', 'cabin', '--carrier', 'web', '--featured', '--limit=5']);
  assert.equal(res.command, 'search');
  assert.deepEqual(res.positionals, ['nordic', 'cabin']);
  assert.equal(res.flags.carrier, 'web');
  assert.equal(res.flags.featured, true);
  assert.equal(res.flags.limit, '5');
});

test('parseThreePartPrompt extracts spec, tokens.css, and index.html cleanly', () => {
  const sample = `# My Style Spec

## Style Profile
- Radius: 2px

## Actual Styles (tokens.css)

\`\`\`css
:root { --pb-brand: #1e82ff; }
\`\`\`

## Page Source (index.html)

\`\`\`html
<!doctype html>
<html><body>Hello</body></html>
\`\`\`
`;
  const parsed = parseThreePartPrompt(sample);
  assert.match(parsed.spec, /# My Style Spec/);
  assert.doesNotMatch(parsed.spec, /--pb-brand/);
  assert.equal(parsed.tokensCss, ':root { --pb-brand: #1e82ff; }');
  assert.match(parsed.html, /<html><body>Hello<\/body><\/html>/);
});

test('itemPageUrl and absoluteAssetUrl build valid public URLs', () => {
  assert.equal(
    itemPageUrl('st-123', 'web'),
    'https://pickbits.mayplay.app/#/item/st-123?carrier=web'
  );
  assert.equal(
    absoluteAssetUrl('/files/st-123/pub/a.webp'),
    'https://pickbits.mayplay.app/files/st-123/pub/a.webp'
  );
  assert.equal(
    absoluteAssetUrl('https://cdn.example.com/a.webp'),
    'https://cdn.example.com/a.webp'
  );
});

test('CARRIERS and CATEGORIES cover web, image, and wallpaper', () => {
  assert.deepEqual(CARRIERS, ['web', 'image', 'wallpaper']);
  for (const carrier of CARRIERS) {
    assert.ok(CATEGORIES.some((c) => c.group === carrier), `missing categories for ${carrier}`);
  }
});
