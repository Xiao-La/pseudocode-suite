const { loadMain, suite } = require('./harness');

const { scanFences, locateFence, prefixed, CSS_LENGTH, codeFenceAt, blockBetween, unquoted, Main } = loadMain();
const { ok, eq, done } = suite();

const note = [
  'intro',           // 0
  '```pseudo',       // 1
  '\\State a',       // 2
  '```',             // 3
  'text',            // 4
  '```pseudo',       // 5
  '\\State a',       // 6
  '```',             // 7
  '> [!note]',       // 8
  '> ```pseudo',     // 9
  '> \\State q',     // 10
  '>',               // 11
  '> ```',           // 12
  '````pseudo',      // 13
  '```',             // 14  (shorter fence does not close a ```` block)
  '````',            // 15
  '```js',           // 16
  'x',               // 17
  '```',             // 18
];
const fences = scanFences(note);
eq(fences.map((f) => [f.start, f.end]), [[1, 3], [5, 7], [9, 12], [13, 15]], 'fences found, incl. callout and long fence');
eq(fences[2].source, '\\State q\n', 'callout prefix stripped from content');
eq(fences[2].prefix, '> ', 'callout prefix recorded');

eq(locateFence(note, '\\State a', 5).start, 5, 'identical blocks: the one at the hint');
eq(locateFence(note, '\\State a', 0).start, 1, 'identical blocks: nearest to the hint');
eq(locateFence(note, '\\State a', null).start, 1, 'no hint: first match');
eq(locateFence(note, '\\State zzz', 1), null, 'changed block is not matched');

eq(prefixed('\\State x\n\n\\State y', '> '), ['> \\State x', '>', '> \\State y'], 'prefix re-applied, blank quote lines kept');
eq(prefixed('\\State x', ''), ['\\State x'], 'no prefix');

ok(['1.2em', '16px', '.5rem', '2ch'].every((v) => CSS_LENGTH.test(v)), 'valid indent widths');
ok(!['', '12', 'red', '1.2 em', 'calc(1em)'].some((v) => CSS_LENGTH.test(v)), 'invalid indent widths rejected');

// Any code block under the cursor (for "Convert to pseudocode").
{
  const lines = ['text', '```python', 'def f(x):', '    return x', '```', '', '> ~~~c', '> int x;', '> ~~~', '```'];
  const py = codeFenceAt(lines, 2);
  eq([py.start, py.end, py.language, py.source], [1, 4, 'python', 'def f(x):\n    return x'], 'python block found from inside');
  eq(codeFenceAt(lines, 1).start, 1, 'on the opening line');
  eq(codeFenceAt(lines, 0), null, 'outside any block');
  const quoted = codeFenceAt(lines, 7);
  eq([quoted.language, quoted.source, quoted.prefix], ['c', 'int x;', '> '], 'callout / quote block with ~~~');
  eq(codeFenceAt(lines, 9), null, 'an unclosed fence is not a block');
}

/* ---- fences behind quote and list marks ---- */
{
  const doc = ['> - item', '>   ```pseudo', '>   \\State a', '>', '>   ```', '1. ```pseudo', '   \\State b', '   ```', '````md', '```pseudo', '\\State c', '```', '````', '> ```js', 'after', '```pseudo', '\\State d', '```'];
  const found = scanFences(doc);
  eq(found.map((f) => [f.start, f.end, f.source]), [[1, 4, '\\State a\n'], [5, 7, '\\State b'], [15, 17, '\\State d']], 'list in a callout, list mark, nested fence, quote that ends');
  eq(prefixed('x\n\ny', found[0].prefix), ['>   x', '>', '>   y'], 'indent inside a callout is kept');
  eq(prefixed('x', found[1].prefix), ['   x'], 'content of a fence behind a list mark is indented');
  eq([codeFenceAt(['- ```js', '  x', '  ```'], 1).lead, codeFenceAt(['a', '```'], 1)], ['- ', null], 'code block behind a list mark');
}

/* ---- a new block goes inside the callout or list item it is inserted in ---- */
{
  const put = (before, after = '') => (before + blockBetween(before, after, 'a\n\nb')).split('\n');
  eq(put(''), ['```pseudo', 'a', '', 'b', '```'], 'empty line');
  eq(put('text', ' more'), ['text', '```pseudo', 'a', '', 'b', '```', 'more'], 'middle of a line');
  eq(put('> '), ['> ```pseudo', '> a', '>', '> b', '> ```'], 'empty callout line');
  eq(put('> text', ' more'), ['> text', '> ```pseudo', '> a', '>', '> b', '> ```', '> more'], 'middle of a callout line');
  eq(put('- item').slice(0, 3), ['- item', '  ```pseudo', '  a'], 'list item');
  eq(put('- [ ] ').slice(0, 2), ['- [ ] ', '  ```pseudo'], 'task');
  eq(put('> 1. ').slice(0, 2), ['> 1. ```pseudo', '>    a'], 'empty list item in a callout');
  ['> ', '> x', '- x', '> - ', '1. '].forEach((lead) => eq(scanFences(put(lead)).map((f) => f.source), ['a\n\nb'], `found again behind "${lead}"`));

  eq(unquoted('> if x:', { line: 3, ch: 0 }, '> if x:\n>     y\n> z'), { from: { line: 3, ch: 2 }, text: 'if x:\n    y\nz' }, 'selected code in a callout');
  eq(unquoted('> if x:', { line: 3, ch: 5 }, 'x:\n> z'), { from: { line: 3, ch: 5 }, text: 'x:\nz' }, 'selection from the middle');
  eq(unquoted('a > b', { line: 0, ch: 0 }, 'a > b\n> c').text, 'a > b\n> c', 'no callout: nothing removed');
}

/* ---- the same through the editor, with the cursor afterwards ---- */
{
  const insert = (text, line, ch) => {
    const e = {
      lines: text.split('\n'),
      cursor: { line, ch },
      lineCount: () => e.lines.length,
      getLine: (n) => e.lines[n],
      getCursor: () => ({ ...e.cursor }),
      setCursor: (c) => { e.cursor = c; },
      replaceRange: (s, a, b) => { e.lines.splice(a.line, b.line - a.line + 1, ...(e.lines[a.line].slice(0, a.ch) + s + e.lines[b.line].slice(b.ch)).split('\n')); },
    };
    const plugin = Object.create(Main.prototype);
    plugin.app = { workspace: { getActiveViewOfType: () => null, getActiveFile: () => null } };
    plugin.openBuilder = (model, path, save) => save('a');
    plugin.openInsert(e);
    return [e.lines, e.cursor.line, e.cursor.ch];
  };
  eq(insert('x', 0, 1), [['x', '```pseudo', 'a', '```', ''], 4, 0], 'end of the note: a line to go on in');
  eq(insert('> x y\nz', 0, 4), [['> x ', '> ```pseudo', '> a', '> ```', '> y', 'z'], 4, 2], 'callout: the cursor is in front of the rest');
  eq(insert('> x\n> y', 0, 3), [['> x', '> ```pseudo', '> a', '> ```', '> y'], 4, 2], 'callout: on to its next line, behind the mark');
  eq(insert('> x\n> y', 1, 0), [['> x', '> ```pseudo', '> a', '> ```', '> y'], 4, 2], 'in front of the mark: the callout stays whole');
  eq(insert('- x\nz', 0, 3), [['- x', '  ```pseudo', '  a', '  ```', 'z'], 4, 0], 'list: the cursor is below the block');
}

// the blocks of a note are kept between lookups, until its text changes
{
  let text = '```pseudo\n\\State a\n```\n\n```js\nx\n```';
  let line = 1;
  const editor = { getValue: () => text, getCursor: () => ({ line, ch: 0 }), getSelection: () => '' };
  const at = () => { const fence = Main.prototype.fenceAtCursor(editor); return fence && fence.source; };
  const convert = () => { const found = Main.prototype.convertibleAt(editor); return found && found.text; };
  eq([at(), convert()], ['\\State a', null], 'block at the cursor');
  line = 5;
  eq([at(), convert(), convert()], [null, 'x', 'x'], 'another line, same text');
  text = `new\n${text.replace('x', 'y')}`;
  line = 6;
  eq([at(), convert()], [null, 'y'], 'edited text is read again');
  text = 'no code';
  line = 0;
  eq([at(), convert()], [null, null], 'a note without blocks');
}

done();
