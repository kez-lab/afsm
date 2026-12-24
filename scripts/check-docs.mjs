// Run with node scripts/check-docs.mjs. No browser or package installation needed.
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
const element = () => ({dataset: {}, classList: {add(){},remove(){},toggle(){}},
  addEventListener(){}, setAttribute(){}, querySelector(){return element();},
  querySelectorAll(){return [];}, append(){}, replaceChildren(){}, scrollIntoView(){}});
const context = {window:{}, document:{documentElement:{dataset:{language:'ko'}},
  querySelector:element, querySelectorAll:()=>[], createElement:element}, setTimeout(){}};
runInNewContext(readFileSync('docs/js/trace-lab.js','utf8'),context);
// Language selection resets the lab before the app selects its initial example.
assert.doesNotThrow(() => context.window.afsmTraceLab.resetExampleLab());
for (const key of ['draft','auth','checkout','product-editor']) {
  assert.doesNotThrow(() => context.window.afsmTraceLab.selectExample(key, false));
}
console.log('PASS: initial language reset and all four example initializations');
// Bundled guide data must match its Markdown source files.
runInNewContext(readFileSync('docs/js/guide-data.js','utf8'),context);
const guideData = context.window.afsmGuideData;
const expectedGuides = ['getting-started','modeling-rules','testing-guide','graph-generation',
  'restoration-command-ui-policy','sample-shop-afsm-guide','afsm-public-api','release-readiness',
  'auth-walkthrough','checkout-walkthrough','product-editor-walkthrough','examples'];
for (const key of expectedGuides) {
  assert.ok(guideData[key], `missing bundled guide: ${key}`);
  assert.equal(guideData[key].en, readFileSync(`docs/${key}.md`,'utf8'),
    `bundled EN guide differs from docs/${key}.md`);
  assert.equal(guideData[key].ko, readFileSync(`docs/${key}.ko.md`,'utf8'),
    `bundled KO guide differs from docs/${key}.ko.md`);
}
console.log(`PASS: bundled guide data matches all ${expectedGuides.length} EN/KO Markdown sources`);
