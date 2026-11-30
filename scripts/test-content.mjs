import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

const source = fs.readFileSync('src/utils/markdown.ts', 'utf8');
const result = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
});
const { parseDocument, parseInline, safeUrl } = await import(
  `data:text/javascript;base64,${Buffer.from(result.outputText).toString('base64')}`
);
assert.equal(safeUrl('javascript:alert(1)'), '');
assert.equal(safeUrl('//untrusted.example/file'), '');
assert.equal(safeUrl('https://example.com/a\nb'), '');
assert.equal(safeUrl('./images/test.webp'), './images/test.webp');
assert.equal(safeUrl('https://example.com/project'), 'https://example.com/project');
assert.equal(safeUrl('#/projets/stage'), '#/projets/stage');
const tokens = parseInline('Texte **gras** et ++souligné++ puis _italique_ et `code`.');
assert.deepEqual(tokens.filter(token => token.kind !== 'text').map(token => token.kind), ['bold', 'underline', 'italic', 'code']);
assert.equal(parseInline('[Lien](javascript:bad)')[0].kind, 'text');
assert.equal(parseInline('<script>alert(1)</script>')[0].kind, 'text');
const blocks = parseDocument('## Contexte\n\nMon texte.\n\n### Détail\n\n- Un\n- Deux\n\n![Description](./images/test.webp)\n\n> Bilan\n\n---\n\n```\nconst a = 1;\n```');
assert.deepEqual(blocks.map(block => block.kind), ['h2', 'paragraph', 'h3', 'list', 'image', 'quote', 'rule', 'code']);
assert.equal(blocks[3].items.length, 2);
assert.equal(blocks[4].src, './images/test.webp');
assert.equal(parseDocument('![Description]([À COMPLÉTER])')[0].src, '');
assert.equal(parseDocument('```js\ncode non fermé')[0].text, 'code non fermé');
assert.deepEqual(parseDocument(''), []);
console.log('Tests de contenu réussis : formats, captures, liens et protocoles interdits.');
