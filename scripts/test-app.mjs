import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

// Load pure TypeScript helpers without adding a test framework or a browser dependency.
async function loadModule(filename) {
  const source = fs.readFileSync(filename, 'utf8');
  const result = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.ESNext },
  });
  return import(`data:text/javascript;base64,${Buffer.from(result.outputText).toString('base64')}`);
}

const { parseNavigation, findProjectIndex } = await loadModule('src/utils/navigation.ts');
assert.deepEqual(parseNavigation('#/'), { path: '/', selection: '' });
assert.deepEqual(parseNavigation('#/contact'), { path: '/contact', selection: '' });
assert.deepEqual(parseNavigation('#/projets?selection=stage'), { path: '/projets', selection: 'stage' });
assert.deepEqual(parseNavigation('#/projets/stage'), { path: '/projets', selection: 'stage' });
assert.equal(parseNavigation('#/inconnu').path, '/inconnu');
assert.equal(findProjectIndex(['stage', 'universitaire'], 'universitaire'), 1);
assert.equal(findProjectIndex(['stage'], 'inconnu'), 0);

const { resolveLink } = await loadModule('src/utils/links.ts');
assert.equal(resolveLink('[À COMPLÉTER]'), '');
assert.equal(resolveLink('javascript:alert(1)'), '');
assert.equal(resolveLink('https://example.com/\n'), '');
assert.equal(resolveLink('https://example.com/projet'), 'https://example.com/projet');
assert.equal(resolveLink('hello@example.com', true), 'mailto:hello@example.com');

const { createMailDraft } = await loadModule('src/utils/contact.ts');
const fields = { name: 'Test', email: 'test@example.com', subject: 'Entretien & stage', message: 'Un message suffisamment long.' };
assert.equal(createMailDraft('[À COMPLÉTER]', fields), null);
assert.equal(createMailDraft('contact@example.com', { ...fields, message: '' }), null);
assert.equal(createMailDraft('contact@example.com', { ...fields, email: 'invalide' }), null);
const draft = createMailDraft('contact@example.com', fields);
assert.ok(draft?.startsWith('mailto:'));
assert.ok(draft.includes('subject=Entretien%20%26%20stage'));

const { projects } = await loadModule('src/data/projects.ts');
const ids = projects.map(project => project.id);
assert.equal(new Set(ids).size, ids.length, 'Les identifiants des projets doivent être uniques.');
for (const id of ids) {
  assert.match(id, /^[a-z0-9-]+$/);
}
for (const project of projects) {
  assert.ok(
    project.screenshot.startsWith('./content/screenshots/'),
    `Chemin de capture incompatible avec le déploiement : ${project.screenshot}`,
  );
  assert.ok(
    fs.existsSync(`public/${project.screenshot.slice(2)}`),
    `Capture manquante : ${project.screenshot}`,
  );
}
console.log('Tests application réussis : sélection intégrée, navigation, liens et contact.');
