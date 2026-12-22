// Chinese interface:  node tests/test-i18n.js
// Every text the interface can show needs a Chinese one in src/zh.js, and nothing else belongs there.
const fs = require('fs');
const path = require('path');
const { scan } = require('./scan-texts.js');

let passed = 0;
let failed = 0;
const eq = (got, want, label) => {
  if (JSON.stringify(got) === JSON.stringify(want)) { passed++; return; }
  failed++;
  console.log(`FAIL ${label}\n  got:  ${JSON.stringify(got)}\n  want: ${JSON.stringify(want)}`);
};
const read = (file) => fs.readFileSync(path.join(__dirname, '..', 'src', file), 'utf8');
const load = (lang) => new Function('require', `${read('i18n.js')}\n${read('zh.js')}\nreturn { T, ZH };`)(() => ({ getLanguage: () => lang }));
const { T, ZH } = load('zh');

const files = ['main.js', 'builder.js'];
const used = new Set(files.flatMap((file) => scan(read(file))));

const real = [...used].filter((text) => /[A-Za-z]{2}/.test(text));
eq(real.filter((text) => !(text in ZH)), [], 'texts without a Chinese one');
eq(Object.keys(ZH).filter((text) => !used.has(text)), [], 'Chinese texts that nothing uses');
for (const [en, zh] of Object.entries(ZH)) {
  const parts = en.split('{}').length - 1;
  const taken = [...zh.matchAll(/\{(\d)T?\}/g)].map((m) => Number(m[1]));
  if (taken.some((n) => n < 1 || n > parts)) eq(zh, en, 'a part that does not exist');
}
// A text that is shown without T() would stay English.
for (const file of files) {
  const bare = [...read(file).matchAll(/(?:new Notice|\.setName|\.setDesc|\.setTitle|\.setButtonText|\.setTooltip)\((?=['"`])[^\n]{0,60}/g)].map((m) => m[0]);
  eq(bare, [], `${file}: texts shown without T()`);
}

eq(T('Save failed: the block changed in the meantime'), '保存失败：这个代码块在此期间被改动了', 'a text inside a text');
eq(T('Label: a (\\ref{a} shows this line\'s number)'), '标签：a（\\ref{a} 会显示这一行的行号）', 'braces around a part');

eq(load('en').T('Edit pseudocode block'), 'Edit pseudocode block', 'English stays English');
eq(T('something new'), 'something new', 'an unknown text stays as it is');

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
