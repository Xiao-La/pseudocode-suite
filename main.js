/*
 * Pseudocode Suite — generated bundle. Edit files in src/ and run build.py.
 */

const {
  Plugin,
  Modal,
  Scope,
  Menu,
  Notice,
  MarkdownRenderer,
  MarkdownRenderChild,
  Component,
  MarkdownView,
  TFile,
  PluginSettingTab,
  Setting,
  setIcon,
  Platform,
  renderMath,
  finishRenderMath,
  loadMathJax,
} = require('obsidian');

// Interface language: T('English text') gives the Chinese text when Obsidian runs in Chinese.
// The English text is the key of ZH (zh.js). `{}` in a key stands for a part that varies; the
// Chinese text takes the parts back as {1}, {2} …, and {1T} translates that part as well.

/** Obsidian's interface language: 'zh' or 'en'. */
function uiLanguage() {
  let l = '';
  try {
    const obs = require('obsidian');
    if (typeof obs.getLanguage === 'function') l = obs.getLanguage(); // Obsidian 1.8.7+
    else if (obs.moment) l = obs.moment.locale(); // older: moment follows the interface language
  } catch (e) { /* fall back to English */ }
  return String(l || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

const I18N = { lang: null, patterns: null };

function T(text) {
  if (I18N.lang == null) I18N.lang = uiLanguage(); // a new language needs a restart anyway
  if (I18N.lang !== 'zh' || typeof text !== 'string') return text;
  if (Object.prototype.hasOwnProperty.call(ZH, text)) return ZH[text];
  if (!I18N.patterns) {
    // The most specific first.
    I18N.patterns = Object.keys(ZH).filter((key) => key.includes('{}'))
      .sort((a, b) => b.replace(/\{\}/g, '').length - a.replace(/\{\}/g, '').length)
      .map((key) => [new RegExp(`^${key.split('{}').map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([\\s\\S]*?)')}$`), ZH[key]]);
  }
  for (const [pattern, zh] of I18N.patterns) {
    const m = pattern.exec(text);
    if (m) return zh.replace(/\{(\d)(T?)\}/g, (_, n, again) => (again ? T(m[n]) : m[n]));
  }
  return text;
}

// Chinese interface texts, by their English ones (see i18n.js).
const ZH = {
  /* ---- builder: rows and their fields ---- */
  statement: '语句',
  title: '标题',
  text: '文本',
  raw: '原文',
  'line no.': '行号',
  'next line is number': '下一行编号为',
  'x = Extract-Min(Q), or start with if / for / while / else / return …': 'x = Extract-Min(Q)，或以 if / for / while / else / return … 开头',
  'input, e.g. A, n': '输入，如 A, n',
  'output, e.g. A is sorted': '输出，如 A is sorted',
  'value, e.g. Merge-Sort(A, p, r)': '返回值，如 Merge-Sort(A, p, r)',
  value: '值',
  'procedure name': '过程名',
  'args, e.g. A, i': '参数，如 A, i',
  'args, e.g. A, x': '参数，如 A, x',
  'unrecognized raw line': '未识别的原始行',
  'unnumbered line, e.g. \\textbf{Phase 1}; empty for a blank line': '不编号的行，如 \\textbf{Phase 1}；留空则为空行',
  'value, e.g. op': '值，如 op',
  'value, e.g. 1': '值，如 1',
  'comment text': '注释内容',
  'trailing comment': '行尾注释',
  'condition, e.g. i > 0 and A[i] > key': '条件，如 i > 0 and A[i] > key',
  'condition, e.g. x == NIL': '条件，如 x == NIL',
  'condition, e.g. m == 9': '条件，如 m == 9',
  'element in set, e.g. v in G.V': '集合中的元素，如 v in G.V',
  'start, e.g. j = 2': '起始，如 j = 2',
  'start, e.g. i = 1': '起始，如 i = 1',
  'end, e.g. n': '终值，如 n',
  'name, e.g. Max-Heapify': '名称，如 Max-Heapify',

  /* ---- builder: insert buttons ---- */
  Statement: '语句',
  If: 'If',
  For: 'For',
  While: 'While',
  Return: 'Return',
  Call: '调用',
  Procedure: '过程',
  'For each': 'For each（遍历）',
  'Repeat … until': 'Repeat … until（重复直到）',
  Loop: 'Loop（无限循环）',
  'Parallel for': 'Parallel for（并行循环）',
  Switch: 'Switch（多路分支）',
  Case: 'Case（分支）',
  'Default case': 'Default（默认分支）',
  Require: 'Require（输入）',
  Ensure: 'Ensure（输出）',
  Break: 'Break（跳出）',
  Continue: 'Continue（继续）',
  Print: 'Print（输出一个值）',
  'Comment line': '注释行',
  'Unnumbered line': '不编号的行',
  'Set line number': '设置行号',
  'More…': '更多…',
  'More statement types': '更多语句类型',

  /* ---- builder: help ---- */
  'Type at the start of a line': '在行首输入',
  Keys: '按键',
  'Writing expressions': '书写表达式',
  'An if block (then, :, { and brackets are fine too)': 'if 块（带 then、:、{ 或括号也可以）',
  'A branch of the if above': '上方 if 的分支',
  'A for loop: typing “ to ” or “ downto ” jumps to the end value': 'for 循环：输入“ to ”或“ downto ”会跳到终值',
  'A for-each loop': '遍历循环',
  'Loops; until closes the repeat above': '循环；until 结束上方的 repeat',
  'A parallel loop (CLRS multithreading); spawn and sync are bold': '并行循环（CLRS 多线程）；spawn 和 sync 显示为粗体',
  'A switch and its cases': 'switch 及其分支',
  Statements: '语句',
  'A procedure: typing ( jumps to the parameters': '过程：输入 ( 会跳到参数',
  'A comment line; x = 0 // note adds a comment to a line': '注释行；x = 0 // note 会给该行加上注释',
  'Leaves the block (so does Enter on an empty last line)': '离开当前块（在末尾的空行按 Enter 也可以）',
  'Chinese keywords work too (重复 / 直到, 跳出, 继续, 过程 …)': '也可以用中文关键字（重复 / 直到、跳出、继续、过程……）',
  'New line (inside a block head: its first line). In the middle of a line: split it': '新建一行（在块首则进入块内第一行）；在行中间则拆成两行',
  'Select several lines (or {}click): move, indent, copy, duplicate and delete them together': '选中多行（或用 {1}点击），可以一起移动、缩进、复制和删除',
  'With several lines selected: copy · cut (paste them into any line)': '选中多行时：复制 · 剪切（可粘贴到任意行）',
  'On an empty line: delete it. At the start of a block head: back to a plain line': '在空行：删除该行；在块首的开头：变回普通行',
  'Indent · outdent': '缩进 · 减少缩进',
  'Move the line': '移动该行',
  'Previous · next field': '上一个 · 下一个输入框',
  'Show or hide the comment field': '显示或隐藏注释框',
  'Duplicate · delete the line': '创建副本 · 删除该行',
  'Undo · redo (also undoes an automatic conversion)': '撤销 · 重做（也能撤销自动转换）',
  'Range dots': '范围省略号',
  '≤ · ≥ · ≠ · comparison (a single = is assignment)': '≤ · ≥ · ≠ · 比较（单个 = 是赋值）',
  'Constants, in small caps': '常量，显示为小型大写字母',
  'Calls: capitalized names with ( are set in small caps': '调用：首字母大写且带 ( 的名称显示为小型大写字母',
  'Variable names in italic, as in CLRS': '变量名用斜体，与 CLRS 一致',
  '∞ · NIL · n² · not done': '∞ · NIL · n² · not done',
  'Written as typed: no need to escape TeX characters': '按输入显示，不需要转义 TeX 字符',
  'Paste several lines (Python, C, Java or Pascal, CLRS with line numbers, Chinese pseudocode, or algorithmicx LaTeX) into any line or the title to import them as rows.':
    '把多行代码（Python、C、Java、Pascal、带行号的 CLRS、中文伪代码或 algorithmicx LaTeX）粘贴到任意行或标题，就会逐行导入。',
  'The ⋯ menu of a line can highlight it or give it a label; write \\ref{label} in any line or comment to show that line’s number.':
    '每行的 ⋯ 菜单可以高亮该行或给它加标签；在任意行或注释里写 \\ref{标签} 会显示那一行的行号。',

  /* ---- builder: footer hints ---- */
  '⇥ / ⇤ buttons: indent / outdent': '⇥ / ⇤ 按钮：缩进 / 减少缩进',
  'Tab / {}Tab: indent / outdent': 'Tab / {1}Tab：缩进 / 减少缩进',
  'Enter or ↓: go to the first line · Paste several lines here to import them': 'Enter 或 ↓：到第一行 · 在这里粘贴多行即可导入',
  'Enter: new line · {}/ on an empty comment removes it': 'Enter：新建一行 · 注释为空时按 {1}/ 会移除它',
  'Enter: new line after the loop': 'Enter：在循环后新建一行',
  'Enter: new line · type “ // ” to add a comment · {}': 'Enter：新建一行 · 输入“ // ”添加注释 · {1}',
  'Enter: new line · type “ // ” to add a comment · {} · {}↑↓: move': 'Enter：新建一行 · 输入“ // ”添加注释 · {1} · {2}↑↓：移动',
  'Type if / for / while / else / return / // … to make a block · Enter on this empty line leaves the block · Backspace deletes it':
    '输入 if / for / while / else / return / // … 生成块 · 在这个空行按 Enter 离开当前块 · Backspace 删除它',
  'Type if / for / while / repeat / return / procedure / // … to make a block · or paste several lines':
    '输入 if / for / while / repeat / return / procedure / // … 生成块 · 也可以粘贴多行',
  'Enter: first line inside · type else or else if on a line below to add a branch': 'Enter：到块内第一行 · 在下方的行输入 else 或 else if 添加分支',
  'Enter: first line inside the loop': 'Enter：到循环内第一行',
  'Type “ to ” or “ downto ” to jump to the end value · “each v in S” makes a for-each loop': '输入“ to ”或“ downto ”跳到终值 · 输入“each v in S”变为遍历循环',
  'Type ( to jump to the parameters': '输入 ( 跳到参数',
  'Enter: first line of the procedure': 'Enter：到过程的第一行',
  'Type ( to jump to the arguments': '输入 ( 跳到参数',
  'Enter: new line': 'Enter：新建一行',
  'Enter: first line inside · type case 1: or default: to add cases': 'Enter：到块内第一行 · 输入 case 1: 或 default: 添加分支',
  'Enter: first line of this case · type case or default on a line below for the next one': 'Enter：到该分支的第一行 · 在下方的行输入 case 或 default 开始下一个分支',
  'The number the next line gets (as \\setcounter{ALG@line} in LaTeX)': '下一行的编号（相当于 LaTeX 的 \\setcounter{ALG@line}）',
  'An unnumbered line: a heading, or empty for a blank line': '不编号的行：可作小标题，留空则为空行',
  'Enter: new line · {}': 'Enter：新建一行 · {1}',
  'Enter: new line · {} · {}Z: undo · {}Enter: save': 'Enter：新建一行 · {1} · {2}Z：撤销 · {3}Enter：保存',
  'Several lines selected · Tab / {}Tab · {}↑↓: move · {}C / {}X · {}{}D: duplicate · Backspace: delete · Esc: clear':
    '已选中多行 · Tab / {1}Tab：缩进 · {2}↑↓：移动 · {3}C / {4}X：复制 / 剪切 · {5}{6}D：创建副本 · Backspace：删除 · Esc：取消选择',

  /* ---- builder: window, menus ---- */
  'Pseudocode builder': '伪代码搭建器',
  'Algorithm title (optional)': '算法标题（可选）',
  'Line numbers': '行号',
  Default: '默认',
  Shown: '显示',
  Hidden: '隐藏',
  'Start at': '起始编号',
  'Outdent the selected line': '减少选中行的缩进',
  'Indent the selected line': '缩进选中行',
  'Generated LaTeX': '生成的 LaTeX',
  'Copy for a LaTeX document': '复制到 LaTeX 文档',
  'Copy as standard algorithm / algpseudocode LaTeX, with the preamble it needs': '复制为标准的 algorithm / algpseudocode LaTeX，附带所需的导言区',
  'LaTeX copied (preamble lines are at the top)': '已复制 LaTeX（导言区的内容在最上面）',
  'Typing tips and shortcuts': '输入技巧与快捷键',
  Cancel: '取消',
  OK: '确定',
  Save: '保存',
  'Discard changes?': '放弃修改？',
  'This pseudocode block has unsaved changes.': '这个伪代码块有未保存的修改。',
  'Keep editing': '继续编辑',
  Discard: '放弃',
  'Lines copied': '已复制所选的行',
  'Move lines up': '上移所选行',
  'Move lines down': '下移所选行',
  'Indent lines': '缩进所选行',
  'Outdent lines': '减少所选行的缩进',
  'Copy lines': '复制所选行',
  'Duplicate lines': '创建所选行的副本',
  'Delete lines': '删除所选行',
  'Empty. Click here (or press Enter in the title) and start typing: if x > 0, for i = 1 to n, return x … — or paste pseudocode (Python, C, CLRS or LaTeX).':
    '还没有内容。点击这里（或在标题处按 Enter）开始输入：if x > 0、for i = 1 to n、return x……也可以粘贴伪代码（Python、C、CLRS 或 LaTeX）。',
  'Drag to reorder': '拖动以调整顺序',
  Expand: '展开',
  Collapse: '折叠',
  'Label: {} (\\ref{{}} shows this line\'s number)': '标签：{1}（\\ref{{2}} 会显示这一行的行号）',
  'Contains LaTeX; kept as written': '含有 LaTeX，按原样保留',
  'Add statement inside (Enter)': '在块内添加语句（Enter）',
  'Add statement after (Enter)': '在后面添加语句（Enter）',
  'More actions': '更多操作',
  'Remove branch': '移除分支',
  'Remove else': '移除 else',
  Delete: '删除',
  'Add statement inside': '在块内添加语句',
  'Add statement after': '在后面添加语句',
  'Add else-if branch': '添加 else if 分支',
  'Add else branch': '添加 else 分支',
  'Remove this branch': '移除这个分支',
  'Move up': '上移',
  'Move down': '下移',
  Indent: '缩进',
  Outdent: '减少缩进',
  'Trailing comment': '行尾注释',
  'Remove highlight': '取消高亮',
  'Highlight line': '高亮该行',
  'Label: {}…': '标签：{1}…',
  'Label for \\ref…': '供 \\ref 使用的标签…',
  'Line label': '行标签',
  'e.g. loop-test; write \\ref{loop-test} to show this line’s number': '如 loop-test；写 \\ref{loop-test} 会显示这一行的行号',
  Duplicate: '创建副本',
  'Render failed: {}': '渲染失败：{1}',
  'Procedure name is required': '请填写过程名',
  'Call needs a procedure name': '请填写要调用的过程名',
  'Save failed: {}': '保存失败：{1T}',
  Copied: '已复制',
  'Could not copy: {}': '无法复制：{1}',

  /* ---- settings ---- */
  'Write pseudocode in a ```pseudo code block, or build one without writing LaTeX:': '在 ```pseudo 代码块里写伪代码，也可以不写 LaTeX，直接用搭建器生成：',
  'Run “Insert pseudocode block” from the command palette (or the ribbon) to open the builder.': '在命令面板运行“插入伪代码块”（或点击左侧功能区的图标）打开搭建器。',
  'In the builder, type a line such as “if x > 0” or “for i = 1 to n” and it becomes a block; “else” joins the if above. Paste several lines to import existing pseudocode.':
    '在搭建器里输入“if x > 0”或“for i = 1 to n”这样的一行，它会变成块；“else”会接到上方的 if。粘贴多行可以导入已有的伪代码。',
  'To change a block later, click its Edit button, or run “Edit pseudocode block under cursor”.': '以后要修改，点击代码块上的“编辑”按钮，或运行“编辑光标处的伪代码块”。',
  'The builder lists all typing rules and shortcuts under “Typing tips and shortcuts”.': '全部输入规则和快捷键见搭建器里的“输入技巧与快捷键”。',
  'Show line numbers': '显示行号',
  'Number each statement; procedure headers stay unnumbered and every procedure restarts at 1.': '给每条语句编号；过程标题不编号，每个过程从 1 重新开始。',
  'Indent width': '缩进宽度',
  'Indent per nesting level, e.g. 1.2em or 16px.': '每层嵌套的缩进，如 1.2em 或 16px。',
  'Comment prefix': '注释前缀',
  'Shown before trailing comments.': '显示在行尾注释之前。',
  'Show typing tips in the builder': '在搭建器中显示输入技巧',
  'Open the tips panel when the builder starts. Closing the panel in the builder turns this off.': '打开搭建器时展开技巧面板。在搭建器里收起面板会关闭此项。',

  /* ---- commands, menus, notices ---- */
  'Pseudocode Suite: another plugin already renders ```pseudo blocks (for example "Pseudocode"). Turn it off and reload to use this one.':
    'Pseudocode Suite：已有其他插件在渲染 ```pseudo 代码块（例如“Pseudocode”）。请关闭它并重新加载，才能使用本插件。',
  'Insert pseudocode block': '插入伪代码块',
  'Edit pseudocode block under cursor': '编辑光标处的伪代码块',
  'Convert selection or code block to pseudocode': '将选中内容或代码块转换为伪代码',
  'Copy pseudocode block as LaTeX': '将伪代码块复制为 LaTeX',
  'Edit pseudocode block': '编辑伪代码块',
  'Copy pseudocode as LaTeX': '将伪代码复制为 LaTeX',
  'Convert code block to pseudocode': '将代码块转换为伪代码',
  'Convert selection to pseudocode': '将选中内容转换为伪代码',
  'Empty pseudocode block. Click Edit to build it, or write algorithmicx LaTeX here.': '空的伪代码块。点击“编辑”来生成，或在这里写 algorithmicx LaTeX。',
  'Pseudocode render failed: {}': '伪代码渲染失败：{1}',
  'Copy as LaTeX (algorithm + algpseudocode)': '复制为 LaTeX（algorithm + algpseudocode）',
  'Edit in pseudocode builder': '在伪代码搭建器中编辑',
  Edit: '编辑',
  'LaTeX copied (the preamble it needs is in the comment on top)': '已复制 LaTeX（所需的导言区写在最上面的注释里）',
  'File not found: {}': '找不到文件：{1}',
  'Could not find this pseudocode block in the note. Reopen the note and try again.': '在笔记中找不到这个伪代码块。请重新打开笔记再试。',
  'the block changed in the meantime': '这个代码块在此期间被改动了',
  'Pseudocode updated': '伪代码已更新',
  'Could not read the canvas: {}': '无法读取白板：{1}',
  'Could not find this pseudocode block on the canvas. Reopen it and try again.': '在白板中找不到这个伪代码块。请重新打开再试。',
  'the code block changed in the meantime': '这个代码块在此期间被改动了',
  'the selection changed in the meantime': '选中的内容在此期间被改动了',
  'Converted to pseudocode': '已转换为伪代码',
  'open a note before inserting': '请先打开一篇笔记',
  'Pseudocode appended to the end of the note': '已将伪代码添加到笔记末尾',
};

/*
 * Pseudocode Suite — core model.
 * Parses the pseudocode LaTeX dialect used by the old pseudocode-in-obs blocks
 * into a small AST, and serializes that AST back to the same dialect.
 */

const PS = {};

/* ------------------------------------------------------------------ */
/* AST helpers                                                         */
/* ------------------------------------------------------------------ */

let uid = 0;
PS.nextId = () => `n${++uid}`;

PS.node = function node(type, fields) {
  return Object.assign({ id: PS.nextId(), type }, fields || {});
};

PS.CONTAINERS = new Set(['if', 'while', 'for', 'repeat', 'function', 'loop', 'switch', 'case']);
PS.isContainer = (node) => PS.CONTAINERS.has(node.type);

/** Every statement list directly owned by `node` (if: branches, then else). */
PS.childLists = function childLists(node) {
  if (node.type === 'if') {
    const lists = node.branches.map((branch) => branch.body);
    if (Array.isArray(node.elseBody)) lists.push(node.elseBody);
    return lists;
  }
  return Array.isArray(node.body) ? [node.body] : [];
};

/** Depth-first walk; visit(node, array, index, parent). */
PS.walk = function walk(nodes, visit, parent = null) {
  nodes.forEach((node, index) => {
    visit(node, nodes, index, parent);
    PS.childLists(node).forEach((list) => walk(list, visit, node));
  });
};

/**
 * The statement list of a container that new children go into. For an if,
 * `slot` is a branch index or 'else'; without a slot it is the last segment
 * (else when present), which is what sits visually right above the next row.
 */
PS.slotBody = function slotBody(node, slot) {
  if (node.type === 'if') {
    if (slot === 'else' && node.elseBody) return node.elseBody;
    if (Number.isInteger(slot) && node.branches[slot]) return node.branches[slot].body;
    return node.elseBody || node.branches[node.branches.length - 1].body;
  }
  return node.body || [];
};
PS.bodyOf = (node) => PS.slotBody(node);

/**
 * Move a node within the tree. `mode` is 'before' | 'after' | 'inside'
 * (`slot` picks the if segment for 'inside'). Refuses to move a node into
 * its own subtree.
 */
PS.reorder = function reorder(nodes, dragId, targetId, mode, slot) {
  if (!dragId || !targetId || dragId === targetId) return false;
  const locate = (id) => {
    let found = null;
    PS.walk(nodes, (node, array, index) => {
      if (node.id === id) found = { node, array, index };
    });
    return found;
  };
  const drag = locate(dragId);
  const target = locate(targetId);
  if (!drag || !target) return false;
  if (mode === 'inside' && !PS.isContainer(target.node)) return false;
  let inside = false;
  PS.walk([drag.node], (node) => { if (node.id === targetId) inside = true; });
  if (inside) return false;

  drag.array.splice(drag.index, 1);
  if (mode === 'inside') {
    PS.slotBody(target.node, slot).push(drag.node);
  } else {
    const next = locate(targetId);
    next.array.splice(next.index + (mode === 'after' ? 1 : 0), 0, drag.node);
  }
  return true;
};

/* ------------------------------------------------------------------ */
/* Operators                                                           */
/* ------------------------------------------------------------------ */

/** LaTeX / alternative spellings → the canonical ASCII form the builder shows. */
const OPERATOR_ALIASES = [
  [/\\neq\b/g, '!='],
  [/\\ne\b/g, '!='],
  [/\\leq?\b/g, '<='],
  [/\\geq?\b/g, '>='],
  [/\\gets\b/g, '='],
  [/:=/g, '='],
  [/<-|←/g, '='],
  [/<>/g, '!='],
  [/&&/g, 'and'],
  // `||x||` where an operand is expected is a norm, not two ors.
  [/(^|[=<>+\-*/(,]|\\[A-Za-z]+)(\s*)\|\|(?=[^\s|])((?:(?!\|\|)[\s\S])*?[^\s|])\|\|/g, '$1$2\\lVert $3 \\rVert'],
  [/\|\|/g, 'or'],
  // C / Python negation `!done`, `!(a and b)`; a factorial `n!` and `!=` stay.
  [/(^|[\s(])!(?=[A-Za-z(])/g, '$1not '],
  [/\\(?:And|AND)\b/g, 'and'],
  [/\\(?:Or|OR)\b/g, 'or'],
  [/\\(?:Not|NOT)\b/g, 'not'],
  // CLRS subarray ranges A[1 . . n] (clrscode \twodots) are typed as `..`.
  [/\s*\\twodots\b\s*/g, '..'],
];

/** Canonical ASCII operators → TeX. */
const SYMBOL_TEX = [
  [/<=/g, '\\le '],
  [/>=/g, '\\ge '],
  [/!=/g, '\\ne '],
  [/->/g, '\\to '],
  [/∞/g, '\\infty '],
  [/(\s*)\.\.(?!\.)\s*/g, (match, space, offset, text) => (/[.\\]/.test(text[offset + space.length - 1] || '') ? match : ' \\twodots ')],
];
const WORD_TEX = [
  // Inside math (a field written with backslashes): roman words, as in CLRS.
  [/\b(and|or|not)\b/g, (match, word, offset, text) => (/[\\{]/.test(text[offset - 1] || '') ? match : `\\text{ ${word} }`)],
];

const applyAll = (text, table) => table.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text);

/** Normalize operators typed in the builder (or read from LaTeX) to ASCII. */
PS.normalizeOperators = function normalizeOperators(text) {
  return applyAll(String(text == null ? '' : text), OPERATOR_ALIASES);
};

/** The same for a condition, where nothing is assigned: `x<-1` compares x with -1. */
PS.normalizeCondition = (text) => PS.normalizeOperators(String(text == null ? '' : text).replace(/<-(?!-)/g, '< -'));

/** ASCII operators and logic words → TeX (inside math). */
PS.texOperators = function texOperators(text, words = true) {
  const value = applyAll(String(text), SYMBOL_TEX);
  return words ? applyAll(value, WORD_TEX) : value;
};

// Font commands keep their argument as written; mask them while rewriting. So do the
// names of environments and colors, which are not identifiers.
const FONT_GROUP = new RegExp([
  String.raw`\\(?:text|textbf|textit|texttt|textrm|textsf|textup|textsc|mathrm|mathit|mathsf|mathtt|operatorname\*?|Call|begin|end|color|textcolor)\{[^{}]*\}`,
  // Symbols, possibly with a script or accent inside: \mathbf{x_{1}}.
  String.raw`\\(?:mathbf|textbf|mathcal|mathbb|mathfrak|mathscr|boldsymbol|bm|pmb)\{(?:[^{}]|\{[^{}]*\})*\}`,
].join('|'), 'g');

PS.maskFontGroups = function maskFontGroups(tex, transform) {
  const kept = [];
  const masked = String(tex).replace(FONT_GROUP, (group) => `\u0000${kept.push(group) - 1}\u0001`);
  return transform(masked).replace(/\u0000(\d+)\u0001/g, (all, index) => kept[Number(index)]);
};

/* ------------------------------------------------------------------ */
/* LaTeX helpers                                                       */
/* ------------------------------------------------------------------ */

/** Read a balanced `{...}` group starting at text[start] (which must be "{"); `\{` and `\}` are characters. */
function readGroup(text, start) {
  if (text[start] !== '{') return null;
  let depth = 0;
  let value = '';
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\\' && i + 1 < text.length) {
      value += ch + text[++i];
      continue;
    }
    if (ch === '{') {
      depth += 1;
      if (depth === 1) continue;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return { value, end: i + 1 };
    }
    value += ch;
  }
  return { value, end: text.length }; // unbalanced: consume the rest
}

function firstGroup(text) {
  const start = text.indexOf('{');
  if (start < 0) return null;
  return readGroup(text, start);
}

/** Split a trailing `\Comment{...}` off a line. */
function splitComment(text) {
  const match = String(text).match(/^(.*?)\s*\\Comment\{([\s\S]*)\}\s*$/);
  if (!match) return { body: String(text), comment: null };
  return { body: match[1], comment: match[2] };
}

/** Math delimiters in `value`; an escaped `\$` is a dollar sign, not a delimiter. */
function countDollars(value) {
  let count = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '\\') i++;
    else if (value[i] === '$') count++;
  }
  return count;
}

/**
 * Free text (a title, a comment, a procedure name) typed in the builder, safe between
 * braces: a `$` or brace without a partner (cost $5) is a character, so it is escaped.
 */
function balanceText(text) {
  const value = String(text == null ? '' : text);
  const alone = new Set();
  const open = [];
  let dollar = -1;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === '\\') i++;
    else if (ch === '$') dollar = dollar < 0 ? i : -1;
    else if (ch === '{') open.push(i);
    else if (ch === '}' && open.length) open.pop();
    else if (ch === '}') alone.add(i);
  }
  open.forEach((i) => alone.add(i));
  if (dollar >= 0) alone.add(dollar);
  return alone.size ? value.split('').map((ch, i) => (alone.has(i) ? `\\${ch}` : ch)).join('') : value;
}

/*
 * Characters TeX treats as syntax. In a builder field written without any LaTeX they
 * mean themselves (`i % 2`, `S ∪ {u}`, `heap_size`, `cost $5`), so they are escaped on
 * the way into math and unescaped on the way back.
 */
const ESCAPED_SPECIAL = /\\([%&#{}$_])/g;

/** `heap_size` (two or more letters before `_`) is one name, not heap with subscript s. */
const SNAKE_NAME = /(^|[^\\A-Za-z0-9])([A-Za-z][A-Za-z0-9]+(?:_[A-Za-z0-9]+)+)(?![A-Za-z0-9({])/g;

/** Plain builder text → text safe inside `$...$` (no-op for text already written in LaTeX). */
function escapePlain(text) {
  const value = String(text == null ? '' : text);
  if (value.includes('\\')) return value;
  // Braces right after ^ or _ group a superscript or subscript (n^{k+1}): TeX, kept.
  let out = '';
  const groups = [];
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === '{' && /[\^_]/.test(value[i - 1] || '')) {
      groups.push(true);
      out += ch;
    } else if (ch === '{') {
      groups.push(false);
      out += '\\{';
    } else if (ch === '}') {
      out += groups.pop() ? '}' : '\\}';
    } else {
      out += /[%&#$]/.test(ch) ? `\\${ch}` : ch;
    }
  }
  return out.replace(SNAKE_NAME, (all, before, name) => `${before}\\mathit{${name.replace(/_/g, '\\_')}}`);
}

// A name escapePlain would write back (two or more characters before the first `_`).
const ESCAPED_NAME = /(^|[^\\A-Za-z0-9])([A-Za-z][A-Za-z0-9]+(?:\\_[A-Za-z0-9]+)+)(?![A-Za-z0-9({])/g;

/** The reverse, when nothing but escaped specials carries a backslash. */
function unescapePlain(text, prose = false) {
  const value = String(text == null ? '' : text);
  if (!value.includes('\\')) return value;
  const names = value
    .replace(/\\mathit\{([A-Za-z][A-Za-z0-9]+(?:\\_[A-Za-z0-9]+)+)\}(?![({])/g, '$1')
    .replace(ESCAPED_NAME, (all, before, name) => before + name.replace(/\\_/g, '_'));
  // In math any other `_` is a subscript, so `a\_b` keeps its backslash.
  if (!prose && names.includes('\\_')) return value;
  const plain = names.replace(ESCAPED_SPECIAL, '$1');
  return plain.includes('\\') ? value : plain;
}
PS.escapePlain = escapePlain;
PS.unescapePlain = unescapePlain;

function isSingleMath(text) {
  const value = String(text == null ? '' : text).trim();
  return value.startsWith('$') && value.endsWith('$') && countDollars(value) === 2;
}

const subscript = (all, letter, digits) => (digits.length === 1 ? `${letter}_${digits}` : `${letter}_{${digits}}`);
/** `x_{12}` → `x_12` in the builder; after a longer name the braces tell it from a snake_case name. */
const plainSubscripts = (text) => text.replace(/([A-Za-z])_\{(\d+)\}/g, (all, letter, digits, offset) => (precededBy(text, offset, /[A-Za-z0-9]/) ? all : subscript(all, letter, digits)));

/*
 * Fonts the builder adds by itself, so they are dropped when reading: \mathrm{key} is the
 * name `key`. Everything that says more than that stays as written:
 * - bold symbols (the matrix \mathbf{M}, not the variable M), except words older notes set bold;
 * - one upright letter (\mathrm{d}x, A^{\mathrm{T}});
 * - a group that would run into its neighbour (\mathit{A}\mathit{x} is not the name `Ax`);
 * - not before "(": an explicit \mathrm{Parent}(i) is a function name the author chose to
 *   set upright, not a procedure call (see PS.splitCalls).
 */
const UNWRAP_FONT = /\\(text(?:bf|it|rm|up)?|mathrm|mathit|mathbf)\{([^{}]*)\}(?!\()(?:_([A-Za-z0-9]))?/g;
const BOLD_LOGIC = /^(?:and|or|not|to|downto)$/;
const BOLD_CONSTANT = /^(?:error|spawn|sync|true|false|nil|null|none)$/i;
const PLAIN_GROUP = String.raw`\\(?:text(?:it|rm|up)?|mathrm|mathit)\{`;
const TOUCHES_BEFORE = new RegExp(`(?:[A-Za-z0-9]|${PLAIN_GROUP}[^{}]*[A-Za-z0-9]\\})$`);
const TOUCHES_AFTER = new RegExp(`^(?:[A-Za-z0-9]|${PLAIN_GROUP}[A-Za-z0-9])`);

function unwrapGroup(all, font, inner, sub, offset, text) {
  const word = inner.trim();
  const tail = sub ? `_${sub}` : '';
  if (/bf$/.test(font)) {
    if (BOLD_LOGIC.test(word)) return ` ${word} ${tail}`;
    if (!BOLD_CONSTANT.test(word)) return all;
  }
  if (/^[A-Za-z]$/.test(word) && !/it$/.test(font)) return all;
  // heap\_size: unescapePlain shows it as heap_size when the rest is plain as well.
  if (inner.includes('\\_')) return all;
  const before = text.slice(0, offset);
  const command = inCommand(text, offset);
  if (/^[A-Za-z0-9]/.test(inner) && !command && TOUCHES_BEFORE.test(before)) return all;
  if (!sub && /[A-Za-z0-9]$/.test(inner) && TOUCHES_AFTER.test(text.slice(offset + all.length))) return all;
  if (inner.length > 1 && /[_^]$/.test(before)) return `{${inner}}${tail}`;
  // key_1 would read as one snake_case name.
  return `${command ? ' ' : ''}${inner}${sub && word.length > 1 ? `_{${sub}}` : tail}`;
}

/** `\ ` around words is written by normalizeExpr and dropped here; any other space is the author's. */
const dropWordGaps = (text) => text.replace(/\\\\|\\ /g, (all, offset) => {
  if (all !== '\\ ') return all;
  const word = /(?:^|[^\\A-Za-z])[A-Za-z]{2,}\s*$/.test(text.slice(0, offset)) || /^\s*[A-Za-z]{2,}/.test(text.slice(offset + 2));
  return word ? ' ' : all;
});

/**
 * Normalize a LaTeX fragment into something better for the visual editor:
 * drop `$` delimiters, turn \gets into "=", unwrap \mathrm/\text/\textbf, etc.
 * (\texttt marks code identifiers and is kept; see UNWRAP_FONT for the rest.)
 */
function fromMath(text) {
  let value = String(text == null ? '' : text).trim();
  const single = isSingleMath(value);
  if (single) value = value.slice(1, -1).trim();
  value = PS.normalizeOperators(value)
    .replace(/\\To\b/g, 'to')
    .replace(/\\DownTo\b/g, 'downto');
  // Innermost first; repeat so nested \mathrm{..\text{..}..} unwraps. In mixed text
  // (`\textbf{not} $S.\mathrm{empty}()$`) only inside the math runs: outside them the
  // font is the author's (bold keywords) and must survive a save.
  const unwrap = (text) => {
    // Matrices and cases are written by hand, \text{otherwise} included.
    if (/\\begin\{/.test(text)) return text;
    // An explicit italic all-caps name (\mathit{KB}) is a variable, not the constant KB.
    const kept = [];
    let chunk = text.replace(/\\(?:mathit|textit)\{[A-Z][A-Z0-9]+\}/g, (group) => `\u0002${kept.push(group) - 1}\u0003`);
    for (let previous = null; previous !== chunk;) {
      previous = chunk;
      chunk = chunk.replace(UNWRAP_FONT, unwrapGroup);
    }
    return chunk
      .replace(/\\textsc\{([a-z]+)\}/g, (all, word) => word.toUpperCase())
      .replace(/\u0002(\d+)\u0003/g, (all, index) => kept[Number(index)]);
  };
  const mixed = countDollars(value) > 0;
  value = mixed
    ? value.split(/(\$[^$]*\$)/).map((chunk, index) => (index % 2 ? unwrap(chunk) : chunk)).join('')
    // Prose without any math (`\Return \textbf{true}`) keeps its fonts as written.
    : single ? unwrap(value) : value;
  value = dropWordGaps(plainSubscripts(value).replace(/\\textbackslash\b/g, '\\'));
  // In math, the builder's spellings of what normalizeExpr writes as TeX.
  if (single || mixed) value = plainFunctions(value);
  // `\State \text{}` is the empty placeholder of a comment-only line.
  value = value.replace(/\\text\{\}/g, '').replace(/[ \t]+/g, ' ').trim();
  return mixed ? value : unescapePlain(value, !single);
}

/** `\lfloor n/2 \rfloor` → `floor(n/2)`, `\sqrt{n}` → `sqrt(n)`, `\infty` → `∞` (see normalizeExpr). */
function plainFunctions(text) {
  let value = text;
  for (let previous = null; previous !== value;) {
    previous = value;
    value = value
      .replace(/(^|[^t])\\lfloor\s*((?:(?!\\[lr]floor)[\s\S])*?)\s*\\rfloor/g, (all, before, inner) => `${before}floor(${inner})`)
      .replace(/(^|[^t])\\lceil\s*((?:(?!\\[lr]ceil)[\s\S])*?)\s*\\rceil/g, (all, before, inner) => `${before}ceil(${inner})`)
      .replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)');
  }
  return value.replace(/\\infty\b\s?/g, '∞');
}

PS.readGroup = readGroup;
PS.firstGroup = firstGroup;
PS.splitComment = splitComment;
PS.fromMath = fromMath;
PS.isSingleMath = isSingleMath;

/* ------------------------------------------------------------------ */
/* Procedure calls inside expressions                                  */
/* ------------------------------------------------------------------ */

/*
 * In builder fields a capitalized name directly followed by "(" is a
 * procedure call, typeset like \Call (small caps): `return Merge-Sort(A, p, r)`,
 * `x = Extract-Min(Q)`. Single letters stay math (T(n), O(n)); so does any
 * field containing a backslash, which is the escape hatch (\mathrm{Pr}(A)).
 *
 * The words and / or / not are written as words, never as ∧ ∨ ¬. CLRS sets them in
 * roman between the math (clrscode: `\While $i > 0$ and $A[i] > \id{key}$`), so
 * they are saved as plain text between math runs; only `error` is bold.
 */
// No regex lookbehind anywhere: iOS before 16.4 cannot parse it. Matches that a
// lookbehind would reject are skipped by checking the character before them.
const precededBy = (text, index, pattern) => index > 0 && pattern.test(text[index - 1]);
const CALL_AT = /([A-Z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*)\(/g;
const isCallName = (name) => /^[A-Z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*$/.test(name) && (name.match(/[A-Za-z]/g) || []).length >= 2;
const LOGIC_WORD = /(and|or|not|spawn|sync)(?![A-Za-z0-9_])/g;
// CLRS's multithreading keywords (spawn, sync) are bold, like error.
const BOLD_WORDS = new Set(['error', 'spawn', 'sync']);
// `\textbf{and}` is how older notes wrote them; read, and saved back as plain words.
const LOGIC_TEX = /^\\textbf\{(and|or|not|error|spawn|sync)\}/;
const LOGIC_PLAIN = /^(and|or|not|spawn|sync)(?![A-Za-z0-9_])/;
// Quoted strings stay text, with typographic quotes: error “heap underflow”.
const STRING = /(“[^”]*”|"[^"]*")/;

/** Split text into text and keyword parts. */
function splitLogic(value) {
  const parts = [];
  let last = 0;
  LOGIC_WORD.lastIndex = 0;
  for (let match; (match = LOGIC_WORD.exec(value));) {
    if (precededBy(value, match.index, /[A-Za-z0-9_.]/)) {
      LOGIC_WORD.lastIndex = match.index + 1;
      continue;
    }
    if (match.index > last) parts.push({ type: 'text', value: value.slice(last, match.index) });
    parts.push({ type: 'keyword', value: match[1] });
    last = match.index + match[0].length;
  }
  if (last < value.length) parts.push({ type: 'text', value: value.slice(last) });
  return parts;
}

/** Split plain text into text, call and keyword parts, or null if it has none of the latter. */
function splitCalls(text) {
  const value = String(text == null ? '' : text);
  if (value.includes('\\') || value.includes('$')) return null;
  const parts = [];
  let last = 0;
  const pushText = (chunk) => {
    chunk.split(STRING).forEach((piece, index) => {
      if (!piece) return;
      if (index % 2) parts.push({ type: 'string', value: piece.slice(1, -1) });
      else parts.push(...splitLogic(piece));
    });
  };
  const lead = value.match(/^\s*error(?=\s|$)/);
  if (lead) {
    parts.push({ type: 'keyword', value: 'error' });
    last = lead[0].length;
  }
  CALL_AT.lastIndex = last;
  for (let match; (match = CALL_AT.exec(value));) {
    if (precededBy(value, match.index, /[A-Za-z0-9_.']/)) {
      CALL_AT.lastIndex = match.index + 1;
      continue;
    }
    if (!isCallName(match[1])) continue;
    const open = match.index + match[0].length - 1;
    let depth = 0;
    let close = -1;
    for (let i = open; i < value.length && close < 0; i++) {
      if (value[i] === '(') depth += 1;
      else if (value[i] === ')' && --depth === 0) close = i;
    }
    if (close < 0) continue;
    pushText(value.slice(last, match.index));
    parts.push({ type: 'call', name: match[1], args: value.slice(open + 1, close) });
    last = close + 1;
    CALL_AT.lastIndex = last;
  }
  pushText(value.slice(last));
  return parts.some((part) => part.type !== 'text') ? parts : null;
}

/**
 * Plain text with calls or logic words → inline LaTeX: math runs as `$...$`
 * (through `mathFn`), calls as \Call{Name}{args}, and / or / not as plain words,
 * error as \textbf{error}.
 * Null when there is neither.
 */
function inlineWithCalls(text, mathFn) {
  const parts = splitCalls(text);
  if (!parts) return null;
  const math = (segment) => {
    const [, before, body, after] = segment.match(/^(\s*)([\s\S]*?)(\s*)$/);
    if (!body) return segment ? ' ' : '';
    return `${before ? ' ' : ''}$${mathFn(body)}$${after ? ' ' : ''}`;
  };
  return parts.map((part) => {
    if (part.type === 'call') return `\\Call{${part.name}}{${inlineWithCalls(part.args, mathFn) || math(part.args).trim()}}`;
    if (part.type === 'keyword') return BOLD_WORDS.has(part.value) ? `\\textbf{${part.value}}` : part.value;
    if (part.type === 'string') return `“${part.value}”`;
    return math(part.value);
  }).join('').trim();
}

/**
 * The reverse, for the builder: `$x =$ \Call{Left}{$i$}` → `x = Left(i)`,
 * `$i > 0$ and $A[i] > \mathit{key}$` → `i > 0 and A[i] > key`.
 * Only for text made of nothing but math runs, calls and keywords; null otherwise.
 */
function callsToPlain(raw) {
  const text = String(raw == null ? '' : raw).trim();
  let out = '';
  let found = 0;
  let constants = 0;
  let i = 0;
  while (i < text.length) {
    if (text[i] === '“') {
      const end = text.indexOf('”', i + 1);
      if (end < 0) return null;
      out += text.slice(i, end + 1);
      i = end + 1;
      continue;
    }
    const constant = text.slice(i).match(/^\\textsc\{([a-z]+)\}/);
    if (constant) {
      out += constant[1].toUpperCase();
      constants += 1;
      i += constant[0].length;
      continue;
    }
    if (/\s/.test(text[i])) {
      while (i < text.length && /\s/.test(text[i])) i++;
      out += ' ';
      continue;
    }
    if (text[i] === '$') {
      const end = text.indexOf('$', i + 1);
      if (end < 0) return null;
      out += fromMath(text.slice(i, end + 1));
      i = end + 1;
      continue;
    }
    // Bare punctuation between calls (`\Call{A}{$i$}, \Call{B}{$j$}`); words would change font.
    if (/[,;:()[\]+\-*/=<>]/.test(text[i])) {
      out += text[i++];
      continue;
    }
    const keyword = text.slice(i).match(LOGIC_TEX) || text.slice(i).match(LOGIC_PLAIN);
    if (keyword) {
      out += ` ${keyword[1]} `;
      found += 1;
      i += keyword[0].length;
      continue;
    }
    const call = text.slice(i).match(/^\\Call\{([^{}]*)\}/);
    if (!call || !isCallName(call[1])) return null;
    const args = readGroup(text, i + call[0].length);
    if (!args) return null;
    const inner = !args.value.trim() ? ''
      : callsToPlain(args.value) ?? (isSingleMath(args.value) ? fromMath(args.value) : null);
    if (inner == null) return null;
    out += `${call[1]}(${inner})`;
    found += 1;
    i = args.end;
  }
  const plain = out.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
  // Anything still carrying LaTeX would not survive the trip back.
  if (/[\\$]/.test(plain)) return null;
  if (found) return inlineWithCalls(plain, (s) => s) ? plain : null;
  return constants ? plain : null;
}

PS.splitCalls = splitCalls;
PS.inlineWithCalls = inlineWithCalls;
PS.callsToPlain = callsToPlain;

/* ------------------------------------------------------------------ */
/* Parser                                                              */
/* ------------------------------------------------------------------ */

// Lines whose own `{...}` groups must not swallow a trailing \Comment.
const COMMENTABLE = new Set([
  'Function', 'Procedure', 'If', 'Elif', 'ElsIf', 'ElseIf', 'Else', 'While', 'For', 'ForAll', 'ForEach', 'ParFor',
  'Repeat', 'Until', 'Loop', 'Switch', 'Case', 'Default', 'Call', 'Break', 'Continue',
]);

// Fields that may be calls, constants or math joined by logic words.
const LOGIC_SOURCE = /\\Call\b|\\textbf\{(?:and|or|not|error|spawn|sync)\}|\\textsc\{|(?:^|\$)\s*(?:and|or|not)\s+\$/;

// Between the bounds of a for head, in or outside math.
const FOR_TO = /\s*(?:\\(?:text|textbf|mathbf|mathrm|textrm)\{\s*(?:to|downto)\s*\}|\\(?:to|To|DownTo)\b|\b(?:to|downto)\b)\s*/i;

// The word alone in a font group, as its own math run or outside math.
const FONT_TO = /\\(?:text|textbf|mathbf|mathrm|textrm)\{\s*(to|downto)\s*\}/gi;
const FONT_TO_RUN = new RegExp(`^\\$\\s*${FONT_TO.source}\\s*\\$$`, 'i');
const toCommand = (word) => (/^downto$/i.test(word) ? '\\DownTo' : '\\To');

/**
 * `$i = 1 \to n$`: both bounds in one math run → `$i = 1$ \To $n$`.
 * `$i = 1$ $\mathbf{to}$ $n$`: the word in a font group between them → the same.
 */
function splitForMath(content) {
  if (!isSingleMath(content)) {
    return content.split(/(\$[^$]*\$)/).map((chunk, index) => {
      if (index % 2 === 0) return chunk.replace(FONT_TO, (all, word) => toCommand(word));
      const run = chunk.match(FONT_TO_RUN);
      return run ? toCommand(run[1]) : chunk;
    }).join('');
  }
  const inner = content.trim().slice(1, -1);
  const word = inner.match(FOR_TO);
  if (!word) return content;
  const [from, to] = [inner.slice(0, word.index), inner.slice(word.index + word[0].length)].map((part) => part.replace(/^(?:\\[ ,;:]|\s)+|(?:\\[ ,;:]|\s)+$/g, ''));
  return from && to ? `$${from}$ ${/downto/i.test(word[0]) ? '\\DownTo' : '\\To'} $${to}$` : content;
}

/** `{ field: value, fieldMath: wasSingleMath }` for a math-carrying field. */
function mathField(name, raw) {
  // Older notes set the logic words bold; CLRS has them roman, as plain words.
  const source = (raw == null ? '' : raw).replace(/\\textbf\{(and|or|not)\}/g, (all, word, offset, text) => (
    `${/[A-Za-z0-9}]/.test(text[offset - 1] || '') ? ' ' : ''}${word}${/[A-Za-z0-9\\]/.test(text[offset + all.length] || '') ? ' ' : ''}`));
  const plain = LOGIC_SOURCE.test(source) ? callsToPlain(source) : null;
  if (plain != null) return { [name]: plain, [`${name}Math`]: true };
  return { [name]: fromMath(source), [`${name}Math`]: isSingleMath(source) };
}

/** A condition field: a single `=` there is a test, read (and saved) as `==`. */
function conditionField(name, raw) {
  // Nothing is assigned in a condition: `x<-1` is a test.
  const out = mathField(name, raw == null ? raw : raw.replace(/<-(?!-)/g, '< -'));
  const value = out[name];
  out[name] = out[`${name}Math`]
    ? PS.asComparison(value)
    : value.replace(/\$([^$]*)\$/g, (all, inner) => `$${PS.asComparison(inner)}$`);
  return out;
}

// Commands that start a line of their own.
const STATEMENT = /^\\(?:(?:State|Statex|Require|Ensure|Input|Output|If|Elif|ElsIf|ElseIf|Else|While|For|ForAll|ForEach|ParFor|Repeat|Until|Loop|Function|Procedure|Switch|Case|Default|Return|Break|Continue|Print|End(?:Function|Procedure|If|While|For|ParFor|ForAll|ForEach|Loop|Switch|Case|Default))(?![A-Za-z])|(?:begin|end)\{algorithm(?:ic)?\}|caption\{)/;

/** `\If{$x$} \Return $y$ \EndIf` on one line → one line per statement. */
function splitStatements(line) {
  if (/^\s*%/.test(line) || countDollars(line) % 2) return [line];
  const parts = [];
  let last = 0;
  let depth = 0;
  let math = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '\\') {
      const before = line.slice(last, i).trim();
      // \State \Return x is one statement
      if (!math && depth === 0 && before && before !== '\\State' && STATEMENT.test(line.slice(i))) {
        parts.push(line.slice(last, i).trimEnd());
        last = i;
      }
      i++;
    } else if (ch === '$') math = !math;
    else if (ch === '{') depth += 1;
    else if (ch === '}') depth -= 1;
  }
  parts.push(line.slice(last));
  return parts;
}

/**
 * Join physical lines: an odd number of `$` continues on the next line, unless that
 * line is a statement of its own (then the `$` was only a dollar sign).
 */
function logicalLines(source) {
  const lines = [];
  let pending = '';
  const pieces = String(source == null ? '' : source).split(/\r?\n/).flatMap(splitStatements);
  for (const piece of pieces) {
    if (pending && STATEMENT.test(piece.trim())) {
      lines.push(pending);
      pending = '';
    }
    pending = pending ? `${pending} ${piece.trim()}` : piece;
    if (countDollars(pending) % 2 === 0) {
      lines.push(pending);
      pending = '';
    }
  }
  if (pending) lines.push(pending);
  return lines;
}

/*
 * Per-line extras kept on whatever owns the line: `\label{…}` (for `\ref{…}` and
 * LaTeX export) and a trailing `% highlight` mark. A node keeps them as `label` /
 * `mark`; an if's else line and a repeat's until line as `elseLabel`, `untilMark` ….
 */
const metaKey = (prefix, name) => (prefix ? `${prefix}${name[0].toUpperCase()}${name.slice(1)}` : name);
PS.metaKey = metaKey;

/** Take `\label{…}` and a trailing `% highlight` off a line. */
function splitLineMeta(line) {
  let text = line;
  let mark = false;
  const highlight = text.match(/(^|[^\\])%\s*highlight\s*$/i);
  if (highlight) {
    text = text.slice(0, highlight.index + highlight[1].length).trimEnd();
    mark = true;
  }
  let label = null;
  text = text.replace(/\s*\\label\{([^{}]*)\}/, (all, name) => {
    label = name;
    return '';
  }).trim();
  return { text, label, mark };
}

// End commands → the container type they close.
const END_OF = {
  EndFunction: 'function', EndProcedure: 'function', EndIf: 'if', EndWhile: 'while',
  EndFor: 'for', EndParFor: 'for', EndForAll: 'for', EndForEach: 'for', EndLoop: 'loop',
  EndSwitch: 'switch', EndCase: 'case', EndDefault: 'case',
};

PS.parseLatex = function parseLatex(source) {
  const model = { caption: '', nodes: [] };
  const stack = [{ target: model.nodes, node: null }];
  const top = () => stack[stack.length - 1];
  // What the line just read belongs to, for a `\label` on a line of its own.
  let lastLine = null;
  const own = (holder, prefix) => { lastLine = { holder, prefix }; };
  const push = (node) => {
    top().target.push(node);
    own(node, '');
  };
  const open = (node, target) => {
    push(node);
    stack.push({ target, node });
  };
  /** Close the innermost open block of `type` (and anything left open inside it). */
  const closeTo = (type) => {
    for (let i = stack.length - 1; i > 0; i--) {
      if (stack[i].node.type === type) {
        stack.length = i;
        return true;
      }
    }
    return false; // nothing of that kind is open: a stray end changes nothing
  };
  /** The innermost open block of `type`, made the top of the stack (null if none). */
  const reopen = (type) => {
    for (let i = stack.length - 1; i > 0; i--) {
      if (stack[i].node.type === type) {
        stack.length = i + 1;
        return stack[i].node;
      }
    }
    return null;
  };

  for (const rawLine of logicalLines(source)) {
    const meta = splitLineMeta(rawLine.trim());
    const line = meta.text;
    const applyMeta = () => {
      if (!lastLine) return;
      if (meta.label != null) lastLine.holder[metaKey(lastLine.prefix, 'label')] = meta.label;
      if (meta.mark) lastLine.holder[metaKey(lastLine.prefix, 'mark')] = true;
    };
    if (!line) {
      applyMeta(); // `\label{…}` alone: names the line above
      continue;
    }
    const options = line.match(/^\\begin\{algorithmic\}\s*(?:\[\s*(\d+)\s*\])?/);
    if (options) {
      if (options[1] != null) model.numbers = Number(options[1]) > 0;
      continue;
    }
    if (/^\\(?:[Bb]egin|[Ee]nd)\{algorithm(?:ic)?\}/.test(line)) continue;
    // algorithmicx line numbering: `\setcounter{ALG@line}{4}` → the next line is 5.
    const counter = line.match(/^(?:\\makeatletter\s*)?\\setcounter\{ALG@line\}\{\s*(\d+)\s*\}(?:\s*\\makeatother)?$/);
    if (counter) {
      const next = Number(counter[1]) + 1;
      if (!model.nodes.length && stack.length === 1) model.start = next;
      else push(PS.node('counter', { value: String(next) }));
      continue;
    }

    const match = line.match(/^\\([A-Za-z]+)([\s\S]*)$/);
    if (!match) {
      const { body, comment } = splitComment(line);
      push(withComment(PS.node('raw', { text: body.trim() }), comment));
      applyMeta();
      continue;
    }
    const name = match[1];
    let rest = (match[2] || '').trim();
    let lineComment = null;
    if (COMMENTABLE.has(name)) {
      const split = splitComment(rest);
      rest = split.body.trim();
      lineComment = split.comment;
    }
    const group = firstGroup(rest);

    switch (name) {
      case 'caption':
        model.caption = group ? group.value : rest;
        break;

      case 'Function':
      case 'Procedure': {
        const args = group ? readGroup(rest, group.end) : null;
        const node = PS.node('function', Object.assign(
          { kind: name, name: group ? group.value : '' },
          mathField('args', args ? args.value : ''),
          { body: [] },
        ));
        open(withComment(node, lineComment), node.body);
        break;
      }

      case 'If': {
        const branch = Object.assign(conditionField('cond', group ? group.value : ''), { body: [] });
        const node = PS.node('if', { branches: [branch], elseBody: null });
        open(withComment(node, lineComment), branch.body);
        break;
      }
      case 'Elif':
      case 'ElsIf':
      case 'ElseIf': {
        const node = reopen('if');
        if (!node) break;
        const branch = withComment(Object.assign(conditionField('cond', group ? group.value : ''), { body: [] }), lineComment);
        node.branches.push(branch);
        stack[stack.length - 1] = { target: branch.body, node };
        own(branch, '');
        break;
      }
      case 'Else': {
        const node = reopen('if');
        if (!node) break;
        node.elseBody = [];
        if (lineComment !== null) node.elseComment = lineComment;
        stack[stack.length - 1] = { target: node.elseBody, node };
        own(node, 'else');
        break;
      }

      case 'While': {
        const node = PS.node('while', Object.assign(conditionField('cond', group ? group.value : ''), { body: [] }));
        open(withComment(node, lineComment), node.body);
        break;
      }

      case 'ForAll':
      case 'ForEach': {
        const clean = fromMath(group ? group.value : '').replace(/\$/g, '').trim();
        const node = PS.node('for', { all: true, init: clean, initMath: false, bound: '', body: [] });
        open(withComment(node, lineComment), node.body);
        break;
      }
      case 'For':
      case 'ParFor': {
        const content = splitForMath(group ? group.value : '');
        const parts = content.split(/\s*(?:\\textbf\{(?:to|downto)\}|\\To\b|\\DownTo\b|\bto\b|\bdownto\b)\s*/i);
        const bound = parts.length > 1 ? parts.slice(1).join('') : '';
        const node = PS.node('for', Object.assign(
          mathField('init', parts[0] || ''),
          parts.length > 1 ? mathField('bound', bound) : { bound: '', boundMath: false },
          { downto: /\bDownTo\b/i.test(content), body: [] },
        ));
        if (name === 'ParFor') node.parallel = true;
        open(withComment(node, lineComment), node.body);
        break;
      }

      case 'Loop': {
        const node = PS.node('loop', { body: [] });
        open(withComment(node, lineComment), node.body);
        break;
      }

      case 'Switch': {
        const node = PS.node('switch', Object.assign(mathField('cond', group ? group.value : ''), { body: [] }));
        open(withComment(node, lineComment), node.body);
        break;
      }
      case 'Case':
      case 'Default': {
        // A case ends where the next one starts, even without \EndCase.
        if (top().node && top().node.type === 'case') stack.pop();
        const node = name === 'Default'
          ? PS.node('case', { default: true, value: '', body: [] })
          : PS.node('case', Object.assign(mathField('value', group ? group.value : ''), { body: [] }));
        open(withComment(node, lineComment), node.body);
        break;
      }

      case 'Repeat': {
        const node = PS.node('repeat', { body: [], until: '' });
        open(withComment(node, lineComment), node.body);
        break;
      }
      case 'Until': {
        const node = reopen('repeat');
        if (!node) break;
        Object.assign(node, conditionField('until', group ? group.value : ''));
        if (lineComment !== null) node.untilComment = lineComment;
        stack.pop();
        own(node, 'until');
        break;
      }

      case 'EndFunction':
      case 'EndProcedure':
      case 'EndIf':
      case 'EndWhile':
      case 'EndFor':
      case 'EndParFor':
      case 'EndForAll':
      case 'EndForEach':
      case 'EndLoop':
      case 'EndSwitch':
      case 'EndCase':
      case 'EndDefault':
        closeTo(END_OF[name]);
        break;

      case 'State': {
        const { body, comment } = splitComment(rest);
        // \State \Return / \Break / \Continue / \Print are common shorthand.
        const keyword = body.match(/^\\(Return|Break|Continue|Print)\b\s*([\s\S]*)$/);
        const call = body.match(/^\\Call\{([^{}]*)\}\{([\s\S]*)\}$/);
        let node;
        if (keyword) {
          const kind = keyword[1].toLowerCase();
          node = kind === 'break' || kind === 'continue'
            ? PS.node(kind)
            : PS.node(kind, mathField('text', keyword[2]));
        } else if (call) {
          node = PS.node('call', Object.assign({ name: call[1] }, mathField('args', call[2])));
        } else {
          node = PS.node('state', mathField('text', body));
        }
        push(withComment(node, comment));
        break;
      }

      case 'Call': {
        const args = group ? readGroup(rest, group.end) : null;
        push(withComment(PS.node('call', Object.assign(
          { name: group ? group.value : '' },
          mathField('args', args ? args.value : ''),
        )), lineComment));
        break;
      }

      case 'Require':
      case 'Ensure':
      case 'Input':
      case 'Output':
      case 'Return':
      case 'Print': {
        const { body, comment } = splitComment(rest);
        const inner = body.startsWith('{') ? firstGroup(body) : null;
        const type = name === 'Input' ? 'require'
          : name === 'Output' ? 'ensure'
            : name.toLowerCase();
        push(withComment(PS.node(type, mathField('text', inner ? inner.value : body)), comment));
        break;
      }

      case 'Break':
      case 'Continue':
        push(withComment(PS.node(name.toLowerCase()), lineComment));
        break;

      case 'Comment': {
        // A standalone \Comment line belongs to the previous statement (LaTeX
        // joins the lines); only a comment that opens a body stands alone.
        const text = group ? group.value : rest;
        const array = top().target;
        const previous = array[array.length - 1];
        if (previous && !previous.comment) previous.comment = text;
        else push(PS.node('comment', { text }));
        break;
      }

      case 'Statex': {
        // An unnumbered line: blank, or a heading such as \Statex \textbf{Phase 1}.
        const { body, comment } = splitComment(rest);
        const node = PS.node('statex', mathField('text', body.trim()));
        if (!node.text) node.textMath = false;
        push(withComment(node, comment));
        break;
      }

      default: {
        const { body, comment } = splitComment(line);
        push(withComment(PS.node('raw', { text: body.trim() }), comment));
      }
    }
    applyMeta();
  }
  return model;
};

function withComment(target, comment) {
  if (comment != null) target.comment = comment;
  return target;
}

/* ------------------------------------------------------------------ */
/* Serializer                                                          */
/* ------------------------------------------------------------------ */

const KEYWORD_WORDS = new Set(['and', 'or', 'not']);

// A word rendered upright in math; spaces next to one are real word gaps.
const WORDISH = String.raw`\\(?:mathrm|text|textbf|textsc)\{[^{}]{2,}\}`;
const SPACE_AFTER_WORD = new RegExp(`(${WORDISH})\\s+(?=[A-Za-z0-9(\\[“‘"']|${WORDISH})`, 'g');
const SPACE_BEFORE_WORD = new RegExp(`([A-Za-z0-9\\])”’"'])\\s+(?=${WORDISH})`, 'g');
// True when `index` sits inside a control word like \alpha.
const inCommand = (text, index) => /\\[A-Za-z]*$/.test(text.slice(0, index));

// Upright math operators, as in CLRS: max(a, b), lg n, x mod y. Only when used as one
// (`max = A[1]` is the variable *max*).
const MATH_FUNCTIONS = new Set(['max', 'min', 'gcd', 'lcm', 'exp', 'sin', 'cos', 'lg', 'log', 'ln']);
const PREFIX_OPERATORS = new Set(['lg', 'log', 'ln']);

/** CLRS constants (NIL, TRUE, FALSE, OVERFLOW) are small caps: `\textsc{nil}`. */
const constantTex = (word) => `\\textsc{${word.toLowerCase()}}`;

/**
 * Builder typesetting rules for a math fragment, following CLRS: multi-letter
 * identifiers italic (*key*, *heap-size*), words of a phrase upright
 * ("exchange A[i] with A[j]"), constants and booleans in small caps, digits
 * after a letter as subscripts, ASCII operators as TeX. Font groups already
 * present are kept.
 */
/** Text before a word ends in a word, variable or closing bracket, then spaces. */
function endsWithPhraseWord(before) {
  const tail = before.match(/(?:[A-Za-z0-9]|[)\]”"']|\u0001)\s+$/);
  if (!tail) return false;
  return !(/[A-Za-z0-9]/.test(tail[0][0]) && inCommand(before, tail.index));
}

/** `floor(x)` → ⌊x⌋, `ceil(x)` → ⌈x⌉, `sqrt(x)` → √x, `abs(x)` → |x| (nested calls too). */
const MATH_WRAPPERS = {
  floor: (inner) => `\\lfloor ${inner} \\rfloor`,
  ceil: (inner) => `\\lceil ${inner} \\rceil`,
  sqrt: (inner) => `\\sqrt{${inner}}`,
  abs: (inner) => `\\lvert ${inner} \\rvert`,
};
function wrapFunctions(text) {
  const pattern = /(floor|ceil|sqrt|abs)\s*\(/g;
  let out = '';
  let last = 0;
  for (let match; (match = pattern.exec(text));) {
    if (precededBy(text, match.index, /[\\A-Za-z0-9_.]/)) continue;
    const open = match.index + match[0].length - 1;
    let depth = 0;
    let close = -1;
    for (let i = open; i < text.length && close < 0; i++) {
      if (text[i] === '(') depth += 1;
      else if (text[i] === ')' && --depth === 0) close = i;
    }
    if (close < 0) break;
    out += text.slice(last, match.index) + MATH_WRAPPERS[match[1]](wrapFunctions(text.slice(open + 1, close).trim()));
    last = close + 1;
    pattern.lastIndex = last;
  }
  return out + text.slice(last);
}

/** Python's `n**2`, `2 ** (k + 1)` → a superscript. */
const powers = (text) => text.replace(/\s*\*\*\s*(\([^()]*\)|-?[A-Za-z0-9.]+)/g, (all, operand) => `^{${operand.replace(/^\((.*)\)$/, '$1')}}`);

/** A builder field written without LaTeX → math: TeX specials escaped, then normalizeExpr. */
function plainMath(segment) {
  return normalizeExpr(escapePlain(segment));
}
PS.plainMath = plainMath;

function normalizeExpr(expr) {
  const out = PS.maskFontGroups(expr, (masked) => {
    const words = powers(wrapFunctions(masked))
      .replace(/([A-Za-z])_\{(\d+)\}/g, subscript)
      .replace(/([A-Za-z])_?(\d+)/g, subscript)
      .replace(/([A-Za-z])-([A-Za-z])/g, '$1\\text{-}$2')
      .replace(/\b[A-Za-z]{2,}(?![A-Za-z0-9])/g, (word, offset, text) => {
        if (text[offset - 1] === '\\') return word;
        const before = text.slice(0, offset);
        const after = text.slice(offset + word.length);
        if (/^[A-Z]{2,}$/.test(word) || /^(true|false)$/i.test(word)) return constantTex(word);
        // Python None, Java null and a lower-case nil are all CLRS's NIL.
        if (/^(nil|null|None)$/.test(word)) return constantTex('nil');
        if (/^(inf|infinity|Infinity)$/.test(word)) return '\\infty';
        if (KEYWORD_WORDS.has(word)) return word;
        if (word === 'mod') return '\\bmod';
        if (MATH_FUNCTIONS.has(word)
          && (/^\s*\(/.test(after) || (PREFIX_OPERATORS.has(word) && /^\s+[A-Za-z0-9\\]/.test(after)))) {
          return `\\${word}`;
        }
        // A word spaced off from a neighbouring word or variable is part of a phrase.
        const phrase = /^\s+(?:[A-Za-z0-9(“"']|\u0000)/.test(after)
          || endsWithPhraseWord(before);
        return phrase ? `\\mathrm{${word}}` : `\\mathit{${word}}`;
      });
    return PS.texOperators(words);
  });
  // Math mode drops spaces: "exchange A[i] with A[j]" needs explicit gaps.
  return out
    .replace(SPACE_AFTER_WORD, '$1\\ ')
    .replace(SPACE_BEFORE_WORD, (match, last, offset, text) => (inCommand(text, offset) ? match : `${last}\\ `))
    .replace(/\s+/g, ' ')
    .trim();
}

/** Turn a plain builder expression into a LaTeX math fragment (with $...$). */
function toMath(raw) {
  let expr = String(raw == null ? '' : raw).trim();
  if (isSingleMath(expr)) expr = expr.slice(1, -1).trim();
  if (!expr) return '';
  // CJK prose must stay outside math mode.
  if (/[一-鿿]/.test(expr)) return escapeProse(expr);
  if (expr.includes('\\')) return `$${normalizeExpr(expr)}$`;
  return inlineWithCalls(expr, plainMath) || `$${plainMath(expr)}$`;
}

/** Prose (text outside math) written without LaTeX: `%`, `&`, `#` are characters, not syntax. */
const escapeProse = (text) => (/\\/.test(text) ? text : text.replace(/[%&#{}$_]/g, (ch) => `\\${ch}`));

/**
 * Serialize one field. `isMath === false` marks text that was prose in the
 * source (`\State Initialize the array`): it stays prose instead of being
 * turned into math. Text already carrying `$...$` keeps its structure.
 */
function mathOrRaw(text, isMath) {
  const value = String(text == null ? '' : text);
  if (!value) return '';
  const dollars = countDollars(value);
  // A lone `$` (cost $5) is a dollar sign: escaped as a TeX special below.
  if (dollars === 0 || dollars % 2 === 1) {
    if (isMath !== false) return toMath(value);
    return value.includes('\\') ? PS.texOperators(value, false).replace(/[ \t]{2,}/g, ' ') : escapeProse(value);
  }
  return value
    .replace(/\$([^$]+)\$/g, (all, inner) =>
      `$${inner.includes('\\') ? normalizeExpr(inner) : plainMath(inner)}$`)
    .replace(/[ \t]{2,}/g, ' ');
}

PS.toMath = toMath;
PS.normalizeExpr = normalizeExpr;
PS.mathOrRaw = mathOrRaw;

// References keep their underscores: \ref{loop_test}.
const REFERENCE = /\\(?:ref|eqref|label|cite|url)\{[^{}]*\}/g;

/** Free text for a LaTeX document: `%`, `&`, `#` and `_` outside math are characters. */
function documentText(text) {
  const kept = [];
  return balanceText(text)
    .replace(REFERENCE, (all) => `\u0000${kept.push(all) - 1}\u0001`)
    // escaped characters and math runs are matched first and stay
    .replace(/\\[\s\S]|\$(?:\\[\s\S]|[^\\$])*\$|[%&#_]/g, (part) => (part.length > 1 ? part : `\\${part}`))
    .replace(/\u0000(\d+)\u0001/g, (all, index) => kept[Number(index)]);
}
const field = (node, key) => mathOrRaw(node[key], node[`${key}Math`]);

// CLRS: `=` assigns, `==` tests. A single `=` in a condition is written as `==`.
const asComparison = (tex) => tex.replace(/=(?!=)/g, (match, offset, text) => (precededBy(text, offset, /[<>=!:\\]/) ? match : '=='));
PS.asComparison = asComparison;
const condition = (node, key) => field(node, key).replace(/\$([^$]*)\$/g, (all, inner) => `$${asComparison(inner)}$`);

/** `v in S` → `$v \\in S$`; a head written with text commands stays as written. */
function forAllHead(init) {
  if (!init || /\\text(?:tt|rm|sf|up)?\{|\$/.test(init)) return init;
  const parts = init.split(/\s+(?:in|\\in)\s+/);
  if (parts.length === 2) return `$${normalizeExpr(parts[0])} \\in ${normalizeExpr(parts[1])}$`;
  return toMath(init);
}

/**
 * `standard` writes what stock algpseudocode compiles (for LaTeX export):
 * \ElsIf, `\State \Return`, bold to / print / break …; the stored dialect is
 * shorter and is what the renderer reads.
 */
function emitNodes(nodes, depth, out, standard = false, used = new Set()) {
  const pad = '  '.repeat(depth);
  const free = standard ? documentText : balanceText;
  const commentSuffix = (comment) => (comment ? ` \\Comment{${free(comment)}}` : '');
  const line = (text, comment, holder, prefix = '') => {
    const label = holder && holder[metaKey(prefix, 'label')];
    const mark = holder && holder[metaKey(prefix, 'mark')];
    out.push(`${pad}${text}${label ? ` \\label{${label}}` : ''}${commentSuffix(comment)}${mark ? ' % highlight' : ''}`);
  };
  const body = (list) => emitNodes(list, depth + 1, out, standard, used);
  const keyword = (word) => (standard ? `\\State \\textbf{${word}}` : `\\${word[0].toUpperCase()}${word.slice(1)}`);

  for (const node of nodes) {
    switch (node.type) {
      case 'state':
      {
        // A comment-only line is `\State \Comment{...}`; `\text{}` only keeps an empty one alive.
        const text = field(node, 'text');
        line(text ? `\\State ${text}` : node.comment ? '\\State' : '\\State \\text{}', node.comment, node);
      }
        break;
      case 'call':
        line(`\\State \\Call{${free(node.name)}}{${field(node, 'args')}}`, node.comment, node);
        break;
      case 'require':
      case 'ensure':
        line(`\\${node.type === 'require' ? 'Require' : 'Ensure'} ${field(node, 'text')}`, node.comment, node);
        break;
      case 'return':
        line(`${standard ? '\\State ' : ''}\\Return${node.text ? ` ${field(node, 'text')}` : ''}`, node.comment, node);
        break;
      case 'print':
        line(`${keyword('print')} ${field(node, 'text')}`, node.comment, node);
        break;
      case 'break':
      case 'continue':
        line(keyword(node.type), node.comment, node);
        break;
      case 'comment':
        line(`\\Comment{${free(node.text)}}`, null, node);
        break;
      case 'statex': {
        const text = field(node, 'text');
        line(text ? `\\Statex ${text}` : '\\Statex', node.comment, node);
        break;
      }
      case 'counter': {
        const value = Math.max(0, (parseInt(node.value, 10) || 1) - 1);
        line(standard ? `\\makeatletter\\setcounter{ALG@line}{${value}}\\makeatother` : `\\setcounter{ALG@line}{${value}}`, null, node);
        break;
      }
      case 'if':
        node.branches.forEach((branch, index) => {
          const head = index === 0 ? '\\If' : standard ? '\\ElsIf' : '\\Elif';
          line(`${head}{${condition(branch, 'cond')}}`, index === 0 ? node.comment : branch.comment, index === 0 ? node : branch);
          body(branch.body);
        });
        if (node.elseBody) {
          line('\\Else', node.elseComment, node, 'else');
          body(node.elseBody);
        }
        line('\\EndIf');
        break;
      case 'while':
        line(`\\While{${condition(node, 'cond')}}`, node.comment, node);
        body(node.body);
        line('\\EndWhile');
        break;
      case 'for': {
        const to = node.downto ? (standard ? '\\textbf{downto}' : '\\DownTo') : (standard ? '\\textbf{to}' : '\\To');
        const head = node.all
          ? forAllHead(node.init || '')
          : node.bound
            ? `${field(node, 'init')} ${to} ${field(node, 'bound')}`
            : field(node, 'init');
        const command = node.all ? 'ForAll' : node.parallel ? 'ParFor' : 'For';
        if (node.parallel && !node.all) used.add('ParFor');
        line(`\\${command}{${head}}`, node.comment, node);
        body(node.body);
        line(standard && command === 'ParFor' ? '\\EndParFor' : '\\EndFor');
        break;
      }
      case 'repeat':
        line('\\Repeat', node.comment, node);
        body(node.body);
        line(`\\Until{${condition(node, 'until')}}`, node.untilComment, node, 'until');
        break;
      case 'loop':
        line('\\Loop', node.comment, node);
        body(node.body);
        line('\\EndLoop');
        break;
      case 'switch':
        used.add('Switch');
        line(`\\Switch{${field(node, 'cond')}}`, node.comment, node);
        body(node.body);
        line('\\EndSwitch');
        break;
      case 'case':
        used.add('Switch');
        line(node.default ? '\\Default' : `\\Case{${field(node, 'value')}}`, node.comment, node);
        body(node.body);
        line(standard && node.default ? '\\EndDefault' : '\\EndCase');
        break;
      case 'function': {
        const kind = node.kind === 'Procedure' ? 'Procedure' : 'Function';
        line(`\\${kind}{${free(node.name)}}{${field(node, 'args')}}`, node.comment, node);
        body(node.body);
        line(`\\End${kind}`);
        break;
      }
      default:
        line(node.text || '', node.comment, node);
    }
  }
  return used;
}

/** Block options: `\begin{algorithmic}[0]` hides line numbers, `[1]` shows them. */
function algorithmicBegin(model, standard) {
  if (model.numbers === false) return standard ? '\\begin{algorithmic}' : '\\begin{algorithmic}[0]';
  return model.numbers === true || standard ? '\\begin{algorithmic}[1]' : '\\begin{algorithmic}';
}

function startCounter(model, standard) {
  const start = parseInt(model.start, 10);
  if (!(start > 1)) return null;
  return standard ? `  \\makeatletter\\setcounter{ALG@line}{${start - 1}}\\makeatother` : `  \\setcounter{ALG@line}{${start - 1}}`;
}

PS.serializeLatex = function serializeLatex(model) {
  const out = ['\\begin{algorithm}'];
  if (model.caption) out.push(`\\caption{${balanceText(model.caption)}}`);
  out.push(algorithmicBegin(model, false));
  const counter = startCounter(model, false);
  if (counter) out.push(counter);
  emitNodes(model.nodes, 1, out);
  out.push('\\end{algorithmic}');
  out.push('\\end{algorithm}');
  return out.join('\n');
};

/** Some lines alone, for the clipboard: parsePasted() reads them back. */
PS.serializeLines = function serializeLines(nodes) {
  const out = ['\\begin{algorithmic}'];
  emitNodes(nodes, 1, out);
  out.push('\\end{algorithmic}');
  return out.join('\n');
};

// Unicode a builder field may hold → TeX that pdfLaTeX accepts in text and math.
const UNICODE_TEX = {
  '≤': '\\le', '≥': '\\ge', '≠': '\\ne', '∞': '\\infty', '∈': '\\in', '∉': '\\notin', '∪': '\\cup', '∩': '\\cap',
  '⊆': '\\subseteq', '⊂': '\\subset', '⊇': '\\supseteq', '⊃': '\\supset', '∅': '\\emptyset', '×': '\\times', '·': '\\cdot',
  '←': '\\gets', '→': '\\to', '↑': '\\uparrow', '↓': '\\downarrow', '⌊': '\\lfloor', '⌋': '\\rfloor', '⌈': '\\lceil', '⌉': '\\rceil',
  '∧': '\\land', '∨': '\\lor', '¬': '\\neg', '±': '\\pm', '…': '\\ldots', 'Θ': '\\Theta', 'Ω': '\\Omega', 'α': '\\alpha',
  'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\epsilon', 'θ': '\\theta', 'λ': '\\lambda', 'μ': '\\mu', 'π': '\\pi',
  'σ': '\\sigma', 'φ': '\\phi', 'ω': '\\omega', 'Δ': '\\Delta', 'Σ': '\\Sigma', '−': '-', '′': "'",
};

const EXPORT_DEFINITIONS = {
  ParFor: '\\algdef{SE}[PARFOR]{ParFor}{EndParFor}[1]{\\textbf{parallel for} #1}{\\algorithmicend\\ \\textbf{parallel for}}',
  Switch: [
    '\\algdef{SE}[SWITCH]{Switch}{EndSwitch}[1]{\\textbf{switch} #1}{\\algorithmicend\\ \\textbf{switch}}',
    '\\algdef{SE}[CASE]{Case}{EndCase}[1]{\\textbf{case} #1:}{\\algorithmicend\\ \\textbf{case}}',
    '\\algdef{SE}[DEFAULT]{Default}{EndDefault}{\\textbf{default}:}{\\algorithmicend\\ \\textbf{default}}',
  ].join('\n%   '),
};

/**
 * The block as LaTeX for a paper or homework: stock algorithm + algpseudocode
 * commands, with the preamble it needs listed in a comment on top.
 */
PS.exportLatex = function exportLatex(model) {
  const out = ['\\begin{algorithm}'];
  if (model.caption) out.push(`\\caption{${documentText(model.caption)}}`);
  out.push(algorithmicBegin(model, true));
  const counter = startCounter(model, true);
  if (counter) out.push(counter);
  const used = emitNodes(model.nodes, 1, out, true);
  out.push('\\end{algorithmic}');
  out.push('\\end{algorithm}');
  const body = out.join('\n')
    .replace(/\\twodots\b\s*/g, '\\mathinner{\\ldotp\\ldotp}')
    .replace(/[≤≥≠∞∈∉∪∩⊆⊂⊇⊃∅×·←→↑↓⌊⌋⌈⌉∧∨¬±…ΘΩαβγδεθλμπσφωΔΣ−′]/g, (ch) => (
      ch === '−' || ch === '′' ? UNICODE_TEX[ch] : `\\ensuremath{${UNICODE_TEX[ch]}}`))
    .replace(/“([^”]*)”/g, '``$1\'\'');
  const preamble = [
    '% Preamble:',
    '%   \\usepackage{amsmath}',
    '%   \\usepackage{algorithm}',
    '%   \\usepackage[noend]{algpseudocode}  % CLRS style; drop [noend] for "end if" lines',
    '%   \\algrenewcommand\\algorithmiccomment[1]{\\hfill// #1}',
    ...[...used].map((name) => `%   ${EXPORT_DEFINITIONS[name]}`),
  ];
  return `${preamble.join('\n')}\n${body}`;
};

/* ------------------------------------------------------------------ */
/* Typed lines: builder shortcuts and plain-text paste                 */
/* ------------------------------------------------------------------ */

/*
 * A line of pseudocode as people type it (`if i > 0 and A[i] > key`,
 * `for j = 2 to n do`, `else:`, `} else {`, `def foo(a):`) → what it stands
 * for: `{ kind, fields, cut }`, where `cut` is how many leading characters the
 * keyword took. Null for an ordinary statement.
 *
 * `final` is for a finished line (Enter, paste). While typing (`final` false) a
 * keyword only counts once a space follows it (`if ` but not `iffy`), and
 * `else` waits until it cannot be the start of `else if`.
 */
const hasCjkText = (value) => /[一-鿿]/.test(String(value || ''));
const UNICODE_OPERATORS = [[/≠/g, '!='], [/≤/g, '<='], [/≥/g, '>='], [/−/g, '-'], [/[‥]/g, '..']];

/** Strip what other pseudocode dialects put around a condition: then / do / : / { / (...). */
function cleanCondition(raw) {
  let value = String(raw || '').trim()
    .replace(/\s*\{\s*$/, '')
    .replace(/\s*[:：]\s*$/, '')
    .replace(/\s+begin\s*$/i, '')
    .replace(/\s+(?:then|do)\s*$/i, '')
    // 如果 x > 0 则 / 当 i > 0 时执行
    .replace(/\s*(?:则|那么|时执行|时做|的时候|时|执行|做)\s*[，,]?\s*$/, '')
    .trim();
  // One pair of parentheses around the whole condition (C style).
  if (/^\(.*\)$/.test(value)) {
    let depth = 0;
    let wraps = true;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === '(') depth++;
      else if (value[i] === ')' && --depth === 0 && i < value.length - 1) wraps = false;
    }
    if (wraps) value = value.slice(1, -1).trim();
  }
  return value;
}
PS.cleanCondition = cleanCondition;

/** Split at top-level commas (not inside brackets). */
function splitTopLevel(text, separator = ',') {
  const parts = [];
  let depth = 0;
  let last = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if ('([{'.includes(ch)) depth++;
    else if (')]}'.includes(ch)) depth--;
    else if (ch === separator && depth === 0) {
      parts.push(text.slice(last, i));
      last = i + 1;
    }
  }
  parts.push(text.slice(last));
  return parts.map((part) => part.trim());
}

/** `n` → `n - 1`, `5` → `4`, `n + 1` → `n`: an exclusive end made inclusive (and back). */
function shiftBound(value, step) {
  const text = String(value).trim();
  if (/^-?\d+$/.test(text)) return String(Number(text) + step);
  const undo = step < 0 ? /^(.*\S)\s*\+\s*1$/ : /^(.*\S)\s*-\s*1$/;
  const match = text.match(undo);
  if (match) return match[1];
  const wrapped = /[+\-*/\s]/.test(text) && !/^\(.*\)$/.test(text) && !/^[A-Za-z][\w.]*\(.*\)$/.test(text) ? `(${text})` : text;
  return `${wrapped} ${step < 0 ? '-' : '+'} 1`;
}

/** C's `int i = 0; i < n; i++` → `i = 0` to `n - 1` (unit steps only). */
function cForHead(head) {
  const match = head.match(/^(?:[A-Za-z_][\w<>[\]:]*\s+)?([A-Za-z_]\w*)\s*=\s*([^;]+);\s*([A-Za-z_]\w*)\s*(<=|<|>=|>|!=)\s*([^;]+);\s*(.+)$/);
  if (!match || match[3] !== match[1]) return null;
  const [, name, start, , op, end, stepText] = match;
  const step = stepText.replace(/\s+/g, '');
  const up = [`${name}++`, `++${name}`, `${name}+=1`, `${name}=${name}+1`].includes(step);
  const down = [`${name}--`, `--${name}`, `${name}-=1`, `${name}=${name}-1`].includes(step);
  let bound = null;
  if (up && (op === '<' || op === '!=')) bound = shiftBound(end, -1);
  else if (up && op === '<=') bound = end.trim();
  else if (down && op === '>') bound = shiftBound(end, 1);
  else if (down && op === '>=') bound = end.trim();
  if (bound == null) return null;
  return { kind: 'for', fields: { init: `${name} = ${start.trim()}`, bound, downto: down, split: true } };
}

/** Python's `i in range(a, b)` → `i = a` to `b - 1` (steps of ±1 only). */
function rangeHead(head) {
  const match = head.match(/^([A-Za-z_]\w*)\s+in\s+range\((.*)\)$/);
  if (!match) return null;
  const args = splitTopLevel(match[2]).filter(Boolean);
  const name = match[1];
  if (args.length === 1) return { kind: 'for', fields: { init: `${name} = 0`, bound: shiftBound(args[0], -1), downto: false, split: true } };
  const step = args.length === 3 ? args[2].replace(/\s+/g, '') : '1';
  if (step === '1' || step === '+1') {
    return { kind: 'for', fields: { init: `${name} = ${args[0]}`, bound: shiftBound(args[1], -1), downto: false, split: true } };
  }
  if (step === '-1') {
    return { kind: 'for', fields: { init: `${name} = ${args[0]}`, bound: shiftBound(args[1], 1), downto: true, split: true } };
  }
  return null;
}

/** `i = 1 to n` → init / bound / downto; `v in S` (or ∈) → a for-each head. */
function splitForHead(rest) {
  const head = cleanCondition(rest);
  const c = head.includes(';') ? cForHead(head) : null;
  if (c) return c;
  const each = head.match(/^(?:each|all|每个|每一个)\s*(.*)$/i);
  if (each) return { kind: 'forall', fields: { init: each[1].replace(/\s*∈\s*/, ' in ') } };
  const range = rangeHead(head);
  if (range) return range;
  if (/^[^\s=]+\s+(?:in|∈)\s/.test(head) || /^[^\s=]+\s*∈\s*\S/.test(head)) {
    return { kind: 'forall', fields: { init: head.replace(/\s*∈\s*/, ' in ') } };
  }
  // 对于 i 从 1 到 n / 对于 i = 1 到 n / 对于 i = n 递减到 1
  const from = head.match(/^(\S+?)\s*从\s*(.+?)\s*(递减到|降到|到)\s*(.*)$/);
  if (from) return { kind: 'for', fields: { init: `${from[1]} = ${from[2]}`, bound: from[4], downto: from[3] !== '到', split: true } };
  const cjk = head.match(/^(.*?\S)\s*(递减到|降到|到)\s*(.*)$/);
  if (cjk && /[一-鿿]/.test(cjk[2])) return { kind: 'for', fields: { init: cjk[1], bound: cjk[3], downto: cjk[2] !== '到', split: true } };
  const to = head.match(/^(.*?)\s+(to|downto|down\s+to)(?:\s+(.*))?$/i);
  if (to) return { kind: 'for', fields: { init: to[1], bound: to[3] || '', downto: !/^to$/i.test(to[2]), split: true } };
  return { kind: 'for', fields: { init: head, bound: '', downto: false } };
}
PS.splitForHead = splitForHead;

// A typed C / Java parameter (`int x`, `int[] A`, `const vector<int>& v`) → its name.
const TYPED_PARAM = /^(?:(?:const|final|unsigned|signed)\s+)*[A-Za-z_][\w:<>,[\]]*(?:\s*[*&]+\s*|\s+)([A-Za-z_]\w*)\s*(?:\[\s*\])*$/;

/** Parameters as CLRS writes them: names only (Python annotations, C types and defaults dropped). */
function cleanParams(text) {
  return splitTopLevel(text).map((param) => {
    let value = param;
    const colon = splitTopLevel(value, ':');
    if (colon.length > 1 && /^[A-Za-z_]\w*$/.test(colon[0])) value = colon[0]; // A: list[int]
    value = value.replace(/^([A-Za-z_]\w*)\s*=\s*.+$/, '$1'); // lo=0
    const typed = value.match(TYPED_PARAM);
    return typed ? typed[1] : value;
  }).filter((param, index, all) => param || all.length > 1).join(', ');
}

/** `Max-Heapify(A, i)` → name and args; a return type after `)` is dropped; a bare name keeps empty args. */
function splitSignature(rest) {
  const value = String(rest || '').trim().replace(/\s*[:{]\s*$/, '');
  const open = value.indexOf('(');
  if (open < 0) return { name: value.replace(/\s*(?:->|\breturns?\b).*$/i, '').trim(), args: '' };
  let depth = 0;
  let close = -1;
  for (let i = open; i < value.length && close < 0; i++) {
    if (value[i] === '(') depth++;
    else if (value[i] === ')' && --depth === 0) close = i;
  }
  const inside = close < 0 ? value.slice(open + 1) : value.slice(open + 1, close);
  return { name: value.slice(0, open).trim(), args: close < 0 ? inside.trim() : cleanParams(inside) };
}
PS.splitSignature = splitSignature;

const END_LINE = /^(?:end(?:\s*(?:if|while|for|foreach|procedure|function|algorithm|repeat|loop|switch|case))?\.?|endif|endwhile|endfor|endloop|fi|od|done|esac|\}|结束(?:如果|循环|过程|函数|算法)?)\s*;?$/i;

// C / Java function headers, recognized in pasted code: `int max(int a, int b) {`.
const C_FUNCTION = /^(?:(?:public|private|protected|static|inline|final|virtual|extern|unsigned|signed|const)\s+)*(?:void|int|long|short|bool|boolean|double|float|char|string|String|auto|size_t|[A-Z]\w*(?:<[^>]*>)?(?:\[\])?|(?:std::)?vector<[^>]*>)\s*[*&]*\s+([A-Za-z_]\w*)\s*\((.*)\)\s*(?:const\s*)?\{?\s*$/;

/** `case 1: y = 2` → the value and the statement after it. */
function splitCase(rest, final) {
  const parts = final ? splitTopLevel(rest, ':') : [rest];
  if (parts.length < 2) return { value: final ? cleanCondition(rest) : rest, rest: '' };
  return { value: parts[0].trim(), rest: parts.slice(1).join(':').trim() };
}

PS.typedLine = function typedLine(raw, options = {}) {
  const final = !!options.final;
  const text = String(raw == null ? '' : raw);
  const value = text.replace(/^\s+/, '');
  const lead = text.length - value.length;
  const make = (kind, fields, rest) => ({ kind, fields: fields || {}, cut: text.length - String(rest == null ? '' : rest).length });
  let m;

  // Comment line: `// note`, `▷ note` (CLRS 2e), `# note`.
  if ((m = value.match(/^(?:\/\/|▷|#(?=\s|$))\s?(.*)$/))) return make('comment', { text: m[1] }, m[1]);
  if (final && END_LINE.test(value)) return make('end', {}, '');

  // `} else {`, `} else if (x) {`: a closing brace in front of else is noise.
  const body = value.replace(/^\}\s*(?=else\b|否则)/i, '');
  const shift = lead + value.length - body.length;
  const keyword = (pattern) => body.match(pattern);
  const restAt = (match, group) => {
    const rest = match[group];
    return rest == null ? null : rest;
  };

  if ((m = keyword(/^(?:else\s*if|elseif|elif|elsif)(?:\s+([\s\S]*))?$/i)) || (m = keyword(/^否则\s*(?:如果|若)\s*([\s\S]+)$/))) {
    const rest = restAt(m, 1);
    if (rest == null && !final) return null;
    return { kind: 'elseif', fields: { cond: final ? cleanCondition(rest || '') : (rest || '') }, cut: shift + body.length - (rest || '').length };
  }
  if ((m = keyword(/^else\s*:?\s*\{?(?:\s+([\s\S]*))?$/i)) || (final && (m = keyword(/^else\s*[:{]?\s*$/i)))
    || (m = keyword(/^否则\s*[:：,，]?\s*([\s\S]*)$/))) {
    const rest = restAt(m, 1) || '';
    // While typing, `else`, `else i` and `else if` may still become `else if` (否则 → 否则如果).
    if (!final && (rest === '' || /^(?:i|if|如|如果|若)$/i.test(rest))) return null;
    return { kind: 'else', fields: { rest: final ? rest.trim() : rest }, cut: shift + body.length - rest.length };
  }

  const simple = [
    ['if', /^if(?:\s+([\s\S]*))?$/i],
    ['if', /^(?:如果|若|假如)\s*([\s\S]+)$/],
    ['while', /^while(?:\s+([\s\S]*))?$/i],
    ['while', /^当\s+([\s\S]*)$/],
    ['while', /^当([\s\S]+?时(?:执行|做)?\s*[:：]?)$/],
    ['until', /^until(?:\s+([\s\S]*))?$/i],
    ['until', /^直到\s*([\s\S]+)$/],
    ['switch', /^(?:switch|match)(?:\s+([\s\S]*))?$/i],
  ];
  for (const [kind, pattern] of simple) {
    if ((m = value.match(pattern))) {
      const rest = restAt(m, 1);
      if (rest == null && !final) return null;
      return make(kind, { cond: final ? cleanCondition(rest || '') : (rest || '') }, rest);
    }
  }

  if ((m = value.match(/^case(?:\s+([\s\S]*))?$/i))) {
    const rest = restAt(m, 1);
    if (rest == null && !final) return null;
    // Python's `case _:` is the default case.
    if (/^_\s*:?\s*$/.test(rest || '')) return make('default', { rest: '' }, '');
    return make('case', splitCase(rest || '', final), rest);
  }
  if ((m = value.match(/^(?:default|otherwise|其他情况|其它情况)(\s*[:：])?\s*([\s\S]*)$/i))) {
    if (!m[1] && !final) return null;
    if (!m[1] && m[2]) return null; // `defaults = …` is a statement
    return make('default', { rest: final ? m[2].trim() : m[2] }, m[2]);
  }

  if ((m = value.match(/^(?:for\s*each|foreach|for\s+all)(?:\s+([\s\S]*))?$/i)) || (m = value.match(/^对于?\s*每一?个\s*([\s\S]+)$/))) {
    const rest = restAt(m, 1);
    if (rest == null && !final) return null;
    return make('forall', { init: cleanCondition(rest || '').replace(/\s*∈\s*/, ' in ') }, rest);
  }
  if ((m = value.match(/^(parallel\s+)?for(?:\s+([\s\S]*))?$/i)) || (m = value.match(/^(并行\s*)?对于\s*([\s\S]+)$/))) {
    const parallel = !!m[1];
    const rest = restAt(m, 2);
    if (rest == null && !final) return null;
    const head = splitForHead(rest || '');
    // While typing, `for i = 1 t` is not split yet (it may become `total`): only a whole
    // ` to ` / ` downto ` followed by a space splits the head.
    if (!final && head.kind === 'for' && !/\s(?:to|downto)\s|到/i.test(rest || '')) {
      return make('for', { init: rest || '', bound: '', downto: false, parallel }, rest);
    }
    if (parallel && head.kind === 'for') head.fields.parallel = true;
    return make(head.kind, head.fields, rest);
  }

  if ((m = value.match(/^(repeat|loop)(?:\s*[:{])?(?:(\s+)([\s\S]*))?$/i)) || (m = value.match(/^(重复|循环)\s*[:：]?(?:(\s+)([\s\S]*))?$/))) {
    if (m[2] == null && !final) return null;
    const rest = m[3] || '';
    return make(/^(loop|循环)$/i.test(m[1]) ? 'loop' : 'repeat', { rest: final ? rest.trim() : rest }, rest);
  }
  // C's `do {` (closed by `} while (…);`): a repeat loop. Only for a finished line.
  if (final && /^do\s*[:{]?$/i.test(value)) return make('repeat', { rest: '', doWhile: true }, '');

  if ((m = value.match(/^(return|print)(?:\s+([\s\S]*))?$/i)) || (m = value.match(/^(返回|打印|输出)(?![:：])\s*([\s\S]+)$/))) {
    const rest = restAt(m, 2);
    const kind = /^(return|返回)$/i.test(m[1]) ? 'return' : 'print';
    if (rest == null && !final) return null;
    if (kind === 'print' && rest == null) return null;
    return make(kind, { text: final ? (rest || '').trim().replace(/;$/, '') : (rest || '') }, rest);
  }
  if (final && /^返回\s*$/.test(value)) return make('return', { text: '' }, '');
  if ((m = value.match(/^(break|continue)(\s*;?\s*)$/i))) {
    if (!final && !m[2]) return null;
    return make(m[1].toLowerCase(), {}, '');
  }
  if (final && (m = value.match(/^(跳出(?:循环)?|中断|继续)\s*$/))) return make(m[1] === '继续' ? 'continue' : 'break', {}, '');
  if ((m = value.match(/^(procedure|function|algorithm|def)(?:\s+([\s\S]*))?$/i)) || (m = value.match(/^(过程|函数|算法)\s*([A-Za-z][\s\S]*)$/))) {
    const rest = restAt(m, 2);
    if (rest == null && !final) return null;
    const kind = /^(function|函数)$/i.test(m[1]) ? 'Function' : 'Procedure';
    return make('function', Object.assign({ kind }, splitSignature(rest || '')), rest);
  }
  if ((m = value.match(/^(require|ensure|input|output)s?(?:\s*:\s*|\s+)([\s\S]*)$/i)) || (m = value.match(/^(输入|输出)\s*[:：]\s*([\s\S]*)$/))) {
    const kind = /^(require|input|输入)/i.test(m[1]) ? 'require' : 'ensure';
    return make(kind, { text: m[2] }, m[2]);
  }
  if (final && (m = value.match(C_FUNCTION))) {
    return make('function', { kind: 'Function', name: m[1], args: cleanParams(m[2]) }, '');
  }
  return null;
};

/** A new node for a typed line (not else / else if / until / end, which attach to others). */
PS.nodeFromTyped = function nodeFromTyped(typed) {
  const f = typed.fields;
  const math = (key, value) => ({ [key]: key === 'cond' ? PS.normalizeCondition(value) : PS.normalizeOperators(value || ''), [`${key}Math`]: !hasCjkText(value) });
  switch (typed.kind) {
    case 'if': return PS.node('if', { branches: [Object.assign({ body: [] }, math('cond', f.cond))], elseBody: null });
    case 'while': return PS.node('while', Object.assign({ body: [] }, math('cond', f.cond)));
    case 'for': {
      const node = PS.node('for', Object.assign({ downto: !!f.downto, body: [] }, math('init', f.init), math('bound', f.bound)));
      if (f.parallel) node.parallel = true;
      return node;
    }
    case 'forall': return PS.node('for', Object.assign({ all: true, bound: '', downto: false, body: [] }, math('init', f.init)));
    case 'repeat': return PS.node('repeat', { body: [], until: '' });
    case 'loop': return PS.node('loop', { body: [] });
    case 'switch': return PS.node('switch', Object.assign({ body: [] }, math('cond', f.cond)));
    case 'case': return PS.node('case', Object.assign({ body: [] }, math('value', f.value)));
    case 'default': return PS.node('case', { default: true, value: '', body: [] });
    case 'return':
    case 'print':
    case 'require':
    case 'ensure': return PS.node(typed.kind, math('text', f.text));
    case 'break':
    case 'continue': return PS.node(typed.kind);
    // A typed `// note` line is its own (numbered) line, `\State \Comment{note}`.
    case 'comment': return PS.node('state', { text: '', textMath: true, comment: f.text || '' });
    case 'function': return PS.node('function', Object.assign({ kind: f.kind || 'Procedure', name: f.name || '', body: [] }, math('args', f.args)));
    default: return null;
  }
};

/** A plain statement node. */
PS.statementNode = (text) => PS.node('state', { text: PS.normalizeOperators(text || ''), textMath: !hasCjkText(text) });

/** A finished line of text → its node: `return x` a return, `break` a break, else a statement. */
PS.lineNode = function lineNode(text) {
  const typed = PS.typedLine(text, { final: true });
  const simple = typed && ['return', 'print', 'break', 'continue'].includes(typed.kind) ? PS.nodeFromTyped(typed) : null;
  return simple || PS.statementNode(String(text || '').trim().replace(/;$/, ''));
};

/* ---- pasted plain text → nodes ---- */

const CALL_SHAPED = /^([A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)*)\s*\((.*)\)\s*:?\s*$/;

/** `MAX-HEAPIFY` (as copied from CLRS) → `Max-Heapify`; acronyms (BFS, DFS-Visit, RB-Insert) stay. */
const ACRONYMS = new Set(['BFS', 'DFS', 'RB', 'BST', 'LCS', 'LCA', 'MST', 'SCC', 'KMP', 'FFT', 'GCD', 'CRT', 'OS', 'LU', 'LUP']);
const titleName = (name) => name.split('-').map((part) => (
  /^[A-Z][A-Z0-9]+$/.test(part) && !ACRONYMS.has(part) && /[A-Z]{2}/.test(part) ? part[0] + part.slice(1).toLowerCase() : part
)).join('-');

/** `x = y // note` → text and comment (also ▷ and ` # `), outside quotes. Python's `//` is division. */
function splitTrailingComment(line, python = false) {
  let quote = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quote) { if (ch === quote || (quote === '“' && ch === '”')) quote = null; continue; }
    if (ch === '"' || ch === '“') { quote = ch; continue; }
    const rest = line.slice(i);
    const marker = python ? /^(?:▷|#(?=\s))/ : /^(?:\/\/|▷|#(?=\s))/;
    if (i > 0 && /\s/.test(line[i - 1]) && marker.test(rest)) {
      return { text: line.slice(0, i).trimEnd(), comment: rest.replace(/^(?:\/\/|▷|#)\s?/, '') };
    }
  }
  return { text: line, comment: null };
}

/** `x > 0` → `x <= 0`: the until of a do-while is its condition negated. */
function invertCondition(cond) {
  const value = String(cond || '').trim();
  const parts = value.split(/\s*(<=|>=|==|!=|<|>)\s*/);
  if (parts.length === 3 && !/\b(?:and|or|not)\b|&&|\|\|/.test(value)) {
    const opposite = { '<': '>=', '<=': '>', '>': '<=', '>=': '<', '==': '!=', '!=': '==' }[parts[1]];
    return `${parts[0]} ${opposite} ${parts[2]}`;
  }
  if (/^not\s+/.test(value) && !/\b(?:and|or)\b/.test(value)) return value.replace(/^not\s+/, '');
  return `not (${value})`;
}
PS.invertCondition = invertCondition;

/**
 * A block head with its body on the same line: `if x > 0 then y = 1`,
 * `if x: return y`, `if (x) y = 1;`, `while (i < n) { i++; }`.
 * → { head, body } or null.
 */
function inlineBody(text) {
  const keyword = text.match(/^(?:(if|while|for|elif|else\s+if|elsif|elseif)\b|(如果|当))\s*/i);
  if (!keyword) return null;
  const rest = text.slice(keyword[0].length);
  const headOf = (cond) => `${keyword[1] || keyword[2]} ${cond.trim()}`;
  // C: if (cond) statement
  if (rest.startsWith('(')) {
    let depth = 0;
    let close = -1;
    for (let i = 0; i < rest.length && close < 0; i++) {
      if (rest[i] === '(') depth++;
      else if (rest[i] === ')' && --depth === 0) close = i;
    }
    const after = close < 0 ? '' : rest.slice(close + 1).trim();
    if (after && after !== '{' && !/^(?:then|do)$/i.test(after)) {
      const inner = after.replace(/^\{\s*/, '').replace(/\s*\}$/, '');
      return inner ? { head: headOf(rest.slice(0, close + 1)), body: inner } : null;
    }
    return null;
  }
  const word = rest.match(/^(.*?\S)\s+(?:then|do)\s+(\S.*)$/i) || rest.match(/^(.*?\S)\s*(?:则|时)\s*[，,]?\s*(\S.*)$/);
  if (word && !/^begin$/i.test(word[2])) return { head: headOf(word[1]), body: word[2] };
  const colon = splitTopLevel(rest, ':');
  if (colon.length > 1 && colon[colon.length - 1] && !/^\s*=/.test(colon[colon.length - 1])) {
    return { head: headOf(colon.slice(0, -1).join(':')), body: colon[colon.length - 1] };
  }
  const brace = rest.match(/^(.*?\S)\s*\{\s*(.+?)\s*\}$/);
  if (brace) return { head: headOf(brace[1]), body: brace[2] };
  return null;
}

// A C / Java / JavaScript declaration's type: `int s = 0` is the assignment `s = 0` in pseudocode.
const DECLARATION = /^(?:(?:const|final|static|unsigned|signed|let|var)\s+)*(?:(?:int|long|short|bool|boolean|double|float|char|string|String|auto|size_t|var|let|const)(?:\[\])*\s+)?(?=[A-Za-z_]\w*(?:\[[^\]]*\])?\s*=[^=])/;

/** Statements on one line: `a = 1; b = 2;` (C) → nodes. */
function lineNodes(text, split) {
  const parts = split ? splitTopLevel(text, ';').filter(Boolean) : [text];
  return parts
    .map((part) => (split ? part.replace(DECLARATION, '') : part))
    .filter((part) => !/^pass$/.test(part.trim()))
    .map((part) => PS.lineNode(part));
}

/** Python's floor division `(lo + hi) // 2` → `floor((lo + hi) / 2)`. */
function floorDivision(text) {
  let value = text;
  for (let guard = 0; guard < 20; guard++) {
    const at = value.search(/\s*\/\/\s*/);
    if (at < 0) break;
    const op = value.slice(at).match(/^\s*\/\/\s*/)[0];
    // Left operand: a bracketed group (with the name before it) or a token.
    let start = at;
    if (value[at - 1] === ')' || value[at - 1] === ']') {
      let depth = 0;
      for (let i = at - 1; i >= 0; i--) {
        if (')]'.includes(value[i])) depth++;
        else if ('(['.includes(value[i]) && --depth === 0) { start = i; break; }
      }
      while (start > 0 && /[\w.]/.test(value[start - 1])) start--;
    } else {
      while (start > 0 && /[\w.]/.test(value[start - 1])) start--;
    }
    let end = at + op.length;
    if (value[end] === '(') {
      let depth = 0;
      for (let i = end; i < value.length; i++) {
        if (value[i] === '(') depth++;
        else if (value[i] === ')' && --depth === 0) { end = i + 1; break; }
      }
    } else {
      while (end < value.length && /[\w.]/.test(value[end])) end++;
      while (value[end] === '[' || value[end] === '(') {
        const close = value[end] === '[' ? ']' : ')';
        const found = value.indexOf(close, end);
        if (found < 0) break;
        end = found + 1;
      }
    }
    if (start === at || end === at + op.length) break;
    value = `${value.slice(0, start)}floor(${value.slice(start, at)} / ${value.slice(at + op.length, end)})${value.slice(end)}`;
  }
  return value;
}
PS.floorDivision = floorDivision;

/**
 * Plain pseudocode → nodes. Structure comes from indentation (Python, CLRS
 * copied with its layout) or, when the text has closing lines (`end if`,
 * `}`), from those. Line numbers (`1 for ...`, `2. x = 1`) are dropped.
 */
PS.parsePlain = function parsePlain(source) {
  const lines = String(source == null ? '' : source).replace(/\r\n?/g, '\n').split('\n')
    .map((line) => line.replace(/\t/g, '    ').replace(/\s+$/, ''));
  // Python docstrings become comment lines.
  const raw = [];
  let docstring = null;
  for (const line of lines) {
    const indent = line.match(/^\s*/)[0];
    const body = line.trim();
    if (docstring) {
      const end = body.indexOf(docstring);
      const text = (end < 0 ? body : body.slice(0, end)).trim();
      if (text) raw.push(`${indent}// ${text}`);
      if (end >= 0) docstring = null;
      continue;
    }
    const open = body.match(/^(?:[rbu]?)("""|''')(.*)$/i);
    if (open) {
      const close = open[2].indexOf(open[1]);
      const text = (close < 0 ? open[2] : open[2].slice(0, close)).trim();
      if (text) raw.push(`${indent}// ${text}`);
      if (close < 0) docstring = open[1];
      continue;
    }
    if (!body) continue;
    // `begin` (Pascal) or `{` (Allman style) on a line of its own opens the block of the line above.
    if (/^(?:begin|\{)$/i.test(body)) {
      if (raw.length) raw[raw.length - 1] += body === '{' ? ' {' : ' begin';
      continue;
    }
    raw.push(line);
  }
  const all = raw.join('\n');
  const python = /^\s*(?:def|elif|class)\b|:\s*(?:#.*)?$/m.test(all) && !/[{}]\s*$/m.test(all);
  // Brace (and begin/end) languages: a head without `{` / begin owns one statement.
  const braces = /[{}]/.test(all) || /\sbegin$/im.test(all);

  const numberedCount = raw.filter((line) => /^\s*\d+[.:)]?\s/.test(line)).length;
  const dropNumbers = numberedCount >= 2 && numberedCount >= raw.length / 2;
  const items = raw.map((line) => {
    const number = dropNumbers ? line.match(/^\s*\d+[.:)]?\s+/) : null;
    const start = number ? number[0].length : line.match(/^\s*/)[0].length;
    let text = applyAll(line.slice(start), UNICODE_OPERATORS);
    const split = splitTrailingComment(text, python);
    text = split.text.replace(/\s*;\s*$/, '');
    if (python) text = floorDivision(text);
    // Procedure names copied in capitals: INSERTION-SORT(A) → Insertion-Sort(A).
    text = text.replace(/\b([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*)(?=\s*\()/g, (name) => ((name.match(/[A-Z]/g) || []).length >= 4 ? titleName(name) : name));
    return { indent: start, text, comment: split.comment, numbered: !!number };
  });
  const explicit = items.some((item) => END_LINE.test(item.text.trim()) || /^\}\s*(?:else|while)\b/i.test(item.text.trim()));

  const nodes = [];
  // Open blocks: the list new lines go into, the node owning it, its indent, and whether it
  // closes by itself after one statement (`if (x)` without a brace).
  const stack = [{ list: nodes, owner: null, indent: -1 }];
  const top = () => stack[stack.length - 1];
  const lastIn = (list) => list[list.length - 1];
  const withComment = (node, comment) => { if (comment != null) node.comment = comment; return node; };
  const opensBrace = (text) => /(?:\{|\bbegin)\s*$/i.test(text);
  /** After a statement: blocks that own a single statement are done. */
  const settle = () => {
    while (stack.length > 1 && top().single && top().list.length) stack.pop();
  };
  const pushBlock = (frame, text) => {
    stack.push(Object.assign(frame, { single: explicit && braces && !opensBrace(text) && !python }));
  };
  const addStatements = (list, text) => {
    const added = lineNodes(text, braces);
    list.push(...added);
    return added;
  };

  items.forEach((item, index) => {
    let text = item.text.trim();
    if (!explicit) while (stack.length > 1 && top().indent >= item.indent) stack.pop();

    // `} while (x > 0);` closes a do … while.
    const doWhile = explicit && text.match(/^\}\s*while\b\s*(.*)$/i);
    if (doWhile && top().owner && top().owner.type === 'repeat') {
      const repeat = top().owner;
      const cond = invertCondition(cleanCondition(doWhile[1]));
      Object.assign(repeat, { until: PS.normalizeCondition(cond), untilMath: !hasCjkText(cond) });
      if (item.comment != null) repeat.untilComment = item.comment;
      stack.pop();
      settle();
      return;
    }
    if (explicit && /^\}/.test(text) && !/^\}\s*(?:else|否则)/i.test(text)) {
      // `}` closes the innermost braced block (a switch's open case goes with it).
      while (stack.length > 1 && top().single) stack.pop();
      if (top().owner && top().owner.type === 'case') stack.pop();
      if (stack.length > 1) stack.pop();
      settle();
      text = text.replace(/^\}\s*;?/, '').trim();
      if (!text) return;
    }

    const inline = inlineBody(text);
    const headText = inline ? inline.head : text;
    const typed = PS.typedLine(headText, { final: true });
    const next = items[index + 1];

    // Procedure header: keyword, or a call-shaped line that heads a body
    // (unnumbered among numbered lines, ends with ':', or has indented lines below).
    const shaped = !typed && text.match(CALL_SHAPED);
    const header = (typed && typed.kind === 'function') ? typed.fields
      : shaped && stack.length === 1 && ((dropNumbers && !item.numbered) || /:\s*$/.test(text)
        || (!explicit && next && next.indent > item.indent && !dropNumbers))
        ? { kind: 'Procedure', name: titleName(shaped[1]), args: shaped[2] } : null;
    if (header) {
      while (stack.length > 1) stack.pop();
      const node = withComment(PS.nodeFromTyped({ kind: 'function', fields: header }), item.comment);
      nodes.push(node);
      // Its body: everything below, even when copied without indentation.
      const indent = next ? Math.min(item.indent, next.indent - 1) : item.indent;
      stack.push({ list: node.body, owner: node, indent });
      return;
    }

    if (typed && (typed.kind === 'else' || typed.kind === 'elseif')) {
      let ifNode = null;
      if (explicit && top().owner && top().owner.type === 'if' && !top().single) {
        ifNode = top().owner;
        stack.pop();
      } else if (lastIn(top().list) && lastIn(top().list).type === 'if') {
        ifNode = lastIn(top().list);
      }
      if (ifNode && !ifNode.elseBody) {
        let list;
        if (typed.kind === 'else') {
          ifNode.elseBody = [];
          if (item.comment != null) ifNode.elseComment = item.comment;
          list = ifNode.elseBody;
          if (typed.fields.rest) {
            addStatements(list, typed.fields.rest.replace(/^\{\s*/, '').replace(/\s*\}$/, ''));
            // `else x = 1;` on one line owns nothing more in brace code.
            if (explicit && braces && !opensBrace(text)) return;
          }
        } else {
          const branch = { cond: PS.normalizeCondition(typed.fields.cond), condMath: !hasCjkText(typed.fields.cond), body: [] };
          if (item.comment != null) branch.comment = item.comment;
          ifNode.branches.push(branch);
          list = branch.body;
          if (inline) {
            addStatements(list, inline.body);
            return;
          }
        }
        pushBlock({ list, owner: ifNode, indent: item.indent }, text);
        return;
      }
      // Python's `while … else:` / `for … else:` runs when the loop ends without break.
      const loop = lastIn(top().list);
      if (typed.kind === 'else' && loop && (loop.type === 'while' || loop.type === 'for')) {
        top().list.push(PS.node('state', { text: '', textMath: true, comment: item.comment || 'if the loop above ended without break:' }));
        if (typed.fields.rest) addStatements(top().list, typed.fields.rest);
        stack.push({ list: top().list, owner: null, indent: item.indent });
        return;
      }
    }
    if (typed && typed.kind === 'until') {
      const repeat = explicit && top().owner && top().owner.type === 'repeat' ? top().owner : lastIn(top().list);
      if (repeat && repeat.type === 'repeat') {
        repeat.until = PS.normalizeCondition(typed.fields.cond);
        repeat.untilMath = !hasCjkText(typed.fields.cond);
        if (item.comment != null) repeat.untilComment = item.comment;
        if (explicit && top().owner === repeat) stack.pop();
        settle();
        return;
      }
    }
    // A do … while without braces (`do` / body / `while (x > 0)` at the do's indent).
    if (typed && typed.kind === 'while' && !explicit) {
      const repeat = lastIn(top().list);
      if (repeat && repeat.type === 'repeat' && repeat.doWhile && !repeat.until && !(next && next.indent > item.indent)) {
        const cond = invertCondition(typed.fields.cond);
        Object.assign(repeat, { until: PS.normalizeCondition(cond), untilMath: !hasCjkText(cond) });
        return;
      }
    }
    if (typed && typed.kind === 'end') {
      if (explicit && stack.length > 1) {
        while (stack.length > 1 && top().single) stack.pop();
        if (top().owner && top().owner.type === 'case') stack.pop();
        if (stack.length > 1) stack.pop();
        settle();
      }
      return;
    }
    if (typed && (typed.kind === 'case' || typed.kind === 'default')) {
      // A case runs until the next case: it never owns a single statement.
      while (stack.length > 1 && top().single) stack.pop();
      if (top().owner && top().owner.type === 'case') stack.pop();
      const node = withComment(PS.nodeFromTyped(typed), item.comment);
      top().list.push(node);
      const rest = typed.kind === 'case' ? typed.fields.rest : typed.fields.rest;
      if (rest) addStatements(node.body, rest);
      stack.push({ list: node.body, owner: node, indent: item.indent });
      return;
    }

    const node = typed ? PS.nodeFromTyped(typed) : null;
    if (!node) {
      const added = addStatements(top().list, text);
      if (item.comment != null && added.length) withComment(added[added.length - 1], item.comment);
      settle();
      return;
    }
    if (node.type === 'if') {
      if (item.comment != null) node.comment = item.comment;
    } else if (typed.kind !== 'comment') withComment(node, item.comment);
    if (typed.fields && typed.fields.doWhile) node.doWhile = true;
    top().list.push(node);
    if ((node.type === 'repeat' || node.type === 'loop') && typed.fields.rest) addStatements(node.body, typed.fields.rest);
    if (PS.isContainer(node)) {
      const list = node.type === 'if' ? node.branches[0].body : node.body;
      if (inline) {
        addStatements(list, inline.body);
        settle();
        return;
      }
      pushBlock({ list, owner: node, indent: item.indent }, text);
    } else {
      settle();
    }
  });

  // C's `break` at the end of a case is how C stops falling through, not pseudocode.
  PS.walk(nodes, (node) => {
    if (node.type === 'case' && node.body.length > 1 && lastIn(node.body).type === 'break') node.body.pop();
    delete node.doWhile;
  });
  return nodes;
};

/** Clipboard text → `{ nodes, caption }`: LaTeX (algorithmic) or plain pseudocode. */
PS.parsePasted = function parsePasted(text) {
  let source = String(text == null ? '' : text).replace(/\r\n?/g, '\n');
  // A Markdown code fence copied along with the code.
  const fenced = source.trim().match(/^(`{3,}|~{3,})[^\n]*\n([\s\S]*?)\n?\1\s*$/);
  if (fenced) source = fenced[2];
  if (/\\(?:State|If|ElsIf|Elif|ElseIf|While|For|ForAll|ForEach|ParFor|Loop|Switch|Repeat|Procedure|Function|Return|begin\{algorithmic\})\b/.test(source)) {
    const model = PS.parseLatex(source);
    return { nodes: model.nodes, caption: model.caption || '', latex: true, model };
  }
  return { nodes: PS.parsePlain(source), caption: '', latex: false };
};

/*
 * Pseudocode Suite — flat renderer.
 * Turns the AST into the CLRS-looking DOM directly; no post-processing pass.
 */

((PS) => {

  const FONT_COMMANDS = {
    textbf: 'strong',
    textit: 'em',
    texttt: 'code',
    textrm: 'span',
    textsf: 'span',
    textup: 'span',
    textsc: 'span',
    textnormal: 'span',
    mathrm: 'span',
    mathit: 'em',
    mathbf: 'strong',
  };

  const SYMBOLS = {
    gets: '=',
    le: '≤',
    ge: '≥',
    ne: '≠',
    ldots: '…',
    cdots: '⋯',
    times: '×',
    pm: '±',
    infty: '∞',
    to: '→',
    DownTo: '↓',
    And: '∧',
    Or: '∨',
    Not: '¬',
    lfloor: '⌊',
    rfloor: '⌋',
    lceil: '⌈',
    rceil: '⌉',
    quad: ' ',
    qquad: ' ',
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  // In a condition a single `=` is a comparison and shows as `==`.
  const asComparison = (tex) => PS.asComparison(tex);

  /** A field value → inline source for parseInline (math wrapped in $...$). */
  const expr = (value, isMath, comparison) => {
    const text = String(value == null ? '' : value);
    if (!text) return '';
    if (isMath && !text.includes('$')) {
      // Constants and booleans are text, not a product of variables.
      if (/^[A-Z]{2,}[A-Z0-9_-]*$/.test(text) || /^(true|false)$/i.test(text)) return `\\textsc{${text.toLowerCase()}}`;
      const plain = !text.includes('\\');
      const math = (segment) => {
        const tex = plain ? PS.plainMath(segment) : PS.normalizeExpr(segment);
        return comparison ? asComparison(tex) : tex;
      };
      const source = PS.normalizeOperators(text);
      // Merge-Sort(A, p, r) inside an expression renders like \Call.
      return PS.inlineWithCalls(source, math) || `$${math(source)}$`;
    }
    // Conditions mixing text and math ($a = b$ and $c$): `=` still means `==`.
    if (comparison) return text.replace(/\$([^$]*)\$/g, (all, inner) => `$${asComparison(inner)}$`);
    return text;
  };

  /*
   * CLRS sets constants (NIL, TRUE, FALSE) in small caps. MathJax has no \textsc,
   * so they leave the formula and render like procedure names. An operator left
   * at the cut gets an empty group so TeX still spaces it as an operator.
   */
  const CONSTANT_TEX = /\\textsc\{([A-Za-z]+)\}|\\(?:text|textrm|textup|textsf|mathrm|mathsf)\{([A-Z][A-Z0-9]+)\}/g;
  const EDGE_OP = String.raw`(?:[=<>+\-*,;:]|\\(?:ne|neq|le|leq|ge|geq|to|in|notin|gets|subset|subseteq|supset|supseteq|approx|equiv|sim|mapsto|pm|mp|cdot|times|div|land|lor|wedge|vee|cup|cap|setminus|circ|oplus|otimes)(?![A-Za-z]))`;
  const ENDS_WITH_OP = new RegExp(`${EDGE_OP}\\s*$`);
  // CLRS's narrow test-for-equality sign (clrscode3e \isequal); styled by .ps-eq.
  const IS_EQUAL = String.raw`\mathrel{\class{ps-eq}{=}\mkern1.8mu\class{ps-eq}{=}}`;
  // CLRS assignment (clrscode \gets): `=` with 1pt more room on each side. Code only;
  // in comments `=` is equality.
  const GETS = String.raw`\mathrel{\mkern1.8mu{=}\mkern1.8mu}`;
  const STARTS_WITH_OP = new RegExp(`^\\s*${EDGE_OP}`);

  /** Inside braces, \left…\right or an environment, where a formula cannot be cut. */
  function isNested(before) {
    let depth = 0;
    for (const [token] of before.matchAll(/\\(?:left|right|begin|end)(?![A-Za-z])|\\[\s\S]|[{}]/g)) {
      if (token === '{' || token === '\\left' || token === '\\begin') depth += 1;
      else if (token === '}' || token === '\\right' || token === '\\end') depth -= 1;
    }
    return depth > 0;
  }

  function splitConstants(tex, prose) {
    const tokens = [];
    let last = 0;
    let previousConstant = false;
    const pushMath = (piece, nextConstant) => {
      let value = piece.trim()
        .replace(/\\textsc\{([A-Za-z]+)\}/g, (all, word) => `\\mathrm{${/[A-Z]/.test(word) ? word : word.toUpperCase()}}`);
      if (!value) return;
      if (previousConstant && STARTS_WITH_OP.test(value)) value = `{}${value}`;
      if (nextConstant && ENDS_WITH_OP.test(value)) value = `${value}{}`;
      // (No lookbehind: iOS before 16.4 cannot parse it.)
      if (!prose) value = value.replace(/=(?![=}])/g, (match, offset, text) => (/[=<>!:{]/.test(text[offset - 1] || '') ? match : GETS));
      tokens.push({ type: 'math', value: value.replace(/==(?!=)/g, (match, offset, text) => (/[=<>!]/.test(text[offset - 1] || '') ? match : IS_EQUAL)) });
    };
    CONSTANT_TEX.lastIndex = 0;
    for (let match; (match = CONSTANT_TEX.exec(tex));) {
      if (isNested(tex.slice(0, match.index))) continue;
      pushMath(tex.slice(last, match.index), true);
      // \textsc{...} as written (\textsc{Evaluate} keeps its capital); legacy \text{NIL} → nil.
      tokens.push({ type: 'constant', value: match[1] || match[2].toLowerCase() });
      previousConstant = true;
      last = match.index + match[0].length;
    }
    pushMath(tex.slice(last), false);
    return tokens;
  }

  function skipSpace(text, index) {
    let i = index;
    while (i < text.length && /\s/.test(text[i])) i++;
    return i;
  }

  /** `$...$` from the source → TeX for MathJax. */
  function normalizeMath(source, prose) {
    const tex = PS.maskFontGroups(source, (masked) => PS.texOperators(PS.normalizeOperators(masked))
      .replace(/\\To\b/g, '\\to')
      .replace(/\\DownTo\b/g, '\\downarrow'))
      .replace(/\\textbf\{([^{}]*)\}/g, '\\mathbf{$1}')
      .replace(/\\textit\{([^{}]*)\}/g, '\\mathit{$1}');
    // Comments are prose: `$ab$` there is a product, not an identifier.
    // MathJax spaces a bare `.` as punctuation (`x. key`); in TeX and CLRS the attribute
    // dot is ordinary, so it goes in a group: `x{.}\mathit{key}`. Decimals are left alone.
    return (prose ? tex : PS.normalizeExpr(tex))
      .replace(/([A-Za-z0-9}\])])\.(?=\s*(?:[A-Za-z]|\\(?:math|text)))/g, '$1{.}')
      // clrscode's \twodots: the range dots of A[1 . . n].
      .replace(/\\twodots\b\s*/g, '\\mathinner{\\ldotp\\ldotp}')
      .trim();
  }

  /**
   * Split a line into tokens that can be rendered: plain text, math, styled
   * text, calls and keyword/function markers.
   */
  function parseInline(source, prose) {
    const text = String(source == null ? '' : source);
    const tokens = [];
    let buffer = '';
    const flush = () => {
      if (!buffer) return;
      tokens.push({ type: 'text', value: buffer });
      buffer = '';
    };
    const group = (at) => PS.readGroup(text, skipSpace(text, at));

    let i = 0;
    while (i < text.length) {
      const ch = text[i];

      if (ch === '$') {
        let j = i + 1;
        while (j < text.length && text[j] !== '$') j += text[j] === '\\' ? 2 : 1;
        if (j < text.length) {
          flush();
          tokens.push(...splitConstants(normalizeMath(text.slice(i + 1, j), prose), prose));
          i = j + 1;
          continue;
        }
      }

      if (ch === '\\') {
        const command = text.slice(i).match(/^\\([A-Za-z]+)/);
        if (!command) {
          // Escaped character (\{, \_, \$, ...): show it literally.
          if (i + 1 < text.length) {
            buffer += text[i + 1];
            i += 2;
            continue;
          }
        } else {
          const name = command[1];
          const after = i + command[0].length;

          // Custom markers produced by the row builder.
          if (name === 'kw' || name === 'fn') {
            const value = group(after);
            if (value) {
              flush();
              tokens.push({ type: name === 'kw' ? 'keyword' : 'function', value: value.value });
              i = value.end;
              continue;
            }
          }

          if (name === 'Call') {
            const nameGroup = group(after);
            const argsGroup = nameGroup ? group(nameGroup.end) : null;
            if (nameGroup && argsGroup) {
              flush();
              tokens.push({ type: 'call', name: nameGroup.value, args: argsGroup.value });
              i = argsGroup.end;
              continue;
            }
          }

          if (name === 'textsc') {
            const value = group(after);
            if (value) {
              flush();
              tokens.push({ type: 'constant', value: value.value });
              i = value.end;
              continue;
            }
          }

          if (FONT_COMMANDS[name]) {
            const value = group(after);
            if (value) {
              flush();
              tokens.push({ type: 'styled', tag: FONT_COMMANDS[name], value: value.value });
              i = value.end;
              continue;
            }
          }

          // Known symbols render as Unicode; unknown commands stay visible
          // minus the backslash.
          buffer += SYMBOLS[name] != null ? SYMBOLS[name] : name;
          i = after;
          continue;
        }
      }

      buffer += ch;
      i++;
    }

    flush();
    return tokens;
  }

  /*
   * A math run cut off by a call (`\Call{Max}{$i$} $+ T(n)$`) starts or ends with a binary
   * operator, which TeX would demote to unary and set tight. An empty group on that side keeps
   * it binary; the space typed between call and math is then dropped so the gap is TeX's own.
   */
  const BIN_OP = String.raw`(?:[+\-*]|\\(?:pm|mp|cdot|times|div|land|lor|wedge|vee|cup|cap|setminus|circ|oplus|otimes)(?![A-Za-z]))`;
  const LEADING_BIN = new RegExp(`^\\s*${BIN_OP}`);
  const TRAILING_BIN = new RegExp(`${BIN_OP}\\s*$`);
  const isCallToken = (token) => token && (token.type === 'call' || token.type === 'function' || token.type === 'constant');
  const isBlank = (token) => token && token.type === 'text' && !token.value.trim();

  function bridgeOperators(tokens) {
    const out = tokens.slice();
    for (let i = 0; i < out.length; i++) {
      const token = out[i];
      if (token.type !== 'math') continue;
      let value = token.value;
      const before = isBlank(out[i - 1]) ? i - 2 : i - 1;
      if (isCallToken(out[before]) && LEADING_BIN.test(value)) {
        value = `{}${value}`;
        if (before === i - 2) { out.splice(i - 1, 1); i -= 1; }
      }
      const after = isBlank(out[i + 1]) ? i + 2 : i + 1;
      if (isCallToken(out[after]) && TRAILING_BIN.test(value)) {
        value = `${value}{}`;
        if (after === i + 2) out.splice(i + 1, 1);
      }
      if (value !== token.value) out[i] = { ...token, value };
    }
    return out;
  }

  function renderInline(container, source, prose) {
    for (const token of bridgeOperators(parseInline(source, prose))) {
      switch (token.type) {
        case 'text':
          container.appendChild(document.createTextNode(token.value));
          break;
        case 'keyword':
          container.appendChild(el('span', 'ps-kw', token.value));
          break;
        case 'function':
          container.appendChild(el('span', 'ps-fn', token.value));
          break;
        case 'styled': {
          const wrapper = el(token.tag, token.tag === 'span' ? 'ps-styled' : null);
          renderInline(wrapper, token.value, prose);
          container.appendChild(wrapper);
          break;
        }
        case 'call':
          container.appendChild(el('span', 'ps-fn', token.name));
          container.appendChild(document.createTextNode('('));
          renderInline(container, token.args, prose);
          container.appendChild(document.createTextNode(')'));
          break;
        case 'constant':
          container.appendChild(el('span', 'ps-const', token.value));
          break;
        case 'math': {
          const wrapper = el('span', 'ps-math', token.value);
          wrapper.dataset.tex = token.value;
          container.appendChild(wrapper);
          break;
        }
        default:
          break;
      }
    }
  }

  /* ---------------- row building ---------------- */

  /** Inline source of a simple (non-container) statement, or null. */
  function simpleText(node) {
    switch (node.type) {
      case 'state': return expr(node.text, node.textMath);
      case 'call': return `\\Call{${node.name || ''}}{${expr(node.args, node.argsMath)}}`;
      case 'return': return `\\kw{return}${node.text ? ` ${expr(node.text, node.textMath)}` : ''}`;
      case 'print': return `\\kw{print} ${expr(node.text, node.textMath)}`;
      case 'break':
      case 'continue': return `\\kw{${node.type}}`;
      case 'raw': return expr(node.text, node.textMath);
      default: return null;
    }
  }

  const MERGEABLE = new Set(['state', 'call', 'return', 'print', 'break', 'continue']);

  /** A line's `\label` and highlight, kept on the row for `\ref` and styling. */
  const meta = (holder, prefix = '') => ({
    label: holder ? holder[PS.metaKey(prefix, 'label')] || null : null,
    mark: !!(holder && holder[PS.metaKey(prefix, 'mark')]),
  });

  function buildRows(nodes, depth, counter, rows) {
    const row = (text, comment, numbered = true, extra = {}) => {
      if (numbered) counter.started = true;
      rows.push(Object.assign({
        number: numbered ? ++counter.value : null,
        depth,
        text,
        comment: comment || null,
      }, extra));
    };
    const body = (list) => buildRows(list || [], depth + 1, counter, rows);

    for (const node of nodes) {
      switch (node.type) {
        case 'function': {
          row(`\\fn{${node.name || ''}}(${expr(node.args, node.argsMath)})`, node.comment, false, Object.assign({ kind: 'function' }, meta(node)));
          // Each procedure numbers its own lines from 1 (a block's start option counts for the first).
          const saved = counter.value;
          if (counter.started) counter.value = 0;
          body(node.body);
          counter.value = saved;
          break;
        }

        case 'if': {
          node.branches.forEach((branch, index) => {
            const comment = index === 0 ? node.comment || branch.comment : branch.comment;
            row(`\\kw{${index === 0 ? 'if' : 'elseif'}} ${expr(branch.cond, branch.condMath, true)}`, comment, true, meta(index === 0 ? node : branch));
            body(branch.body);
          });
          if (node.elseBody) {
            // CLRS: a plain first statement goes on the else line ("else x = x.right"),
            // the rest of the branch below it.
            const [first, ...rest] = node.elseBody;
            const elseMeta = meta(node, 'else');
            if (first && MERGEABLE.has(first.type) && !(first.comment && node.elseComment)
              && !elseMeta.label && !first.label && elseMeta.mark === !!first.mark) {
              row(`\\kw{else} ${simpleText(first)}`, node.elseComment || first.comment, true, elseMeta);
              body(rest);
            } else {
              row('\\kw{else}', node.elseComment, true, elseMeta);
              body(node.elseBody);
            }
          }
          break;
        }

        case 'while':
          row(`\\kw{while} ${expr(node.cond, node.condMath, true)}`, node.comment, true, meta(node));
          body(node.body);
          break;

        case 'for': {
          let head;
          const keyword = node.parallel && !node.all ? '\\kw{parallel for}' : '\\kw{for}';
          if (node.all) {
            // CLRS: "**for** each v ∈ G.V" (only "for" is bold). A head already written with text commands
            // (\texttt{child} of \texttt{u}) is prose; math mode would swallow its spaces.
            const parts = String(node.init || '').split(/\s+(?:in|\\in)\s+/);
            if (parts.length === 2) {
              const left = expr(parts[0], true);
              const right = expr(parts[1], true);
              const single = (value) => /^\$[^$]*\$$/.test(value);
              head = single(left) && single(right)
                ? `\\kw{for} each $${left.slice(1, -1)} \\in ${right.slice(1, -1)}$`
                : `\\kw{for} each ${left} $\\in$ ${right}`;
            } else {
              head = `\\kw{for} each ${expr(node.init, !/\\text(?:tt|rm|sf|up)?\{/.test(node.init || ''))}`;
            }
          } else {
            head = node.bound
              ? `${keyword} ${expr(node.init, node.initMath)} \\kw{${node.downto ? 'downto' : 'to'}} ${expr(node.bound, node.boundMath)}`
              : `${keyword} ${expr(node.init, node.initMath)}`;
          }
          row(head, node.comment, true, meta(node));
          body(node.body);
          break;
        }

        case 'repeat':
          row('\\kw{repeat}', node.comment, true, meta(node));
          body(node.body);
          row(`\\kw{until} ${expr(node.until, node.untilMath, true)}`, node.untilComment, true, meta(node, 'until'));
          break;

        case 'loop':
          row('\\kw{loop}', node.comment, true, meta(node));
          body(node.body);
          break;

        case 'switch':
          row(`\\kw{switch} ${expr(node.cond, node.condMath)}`, node.comment, true, meta(node));
          body(node.body);
          break;

        case 'case':
          row(node.default ? '\\kw{default}' : `\\kw{case} ${expr(node.value, node.valueMath)}`, node.comment, true, meta(node));
          body(node.body);
          break;

        case 'state':
          // CLRS numbers comment lines too.
          if (!node.text && node.comment) row('', node.comment, true, Object.assign({ note: true }, meta(node)));
          else row(simpleText(node), node.comment, true, meta(node));
          break;

        case 'statex':
          // \Statex: an unnumbered line (blank, or a heading).
          row(expr(node.text, node.textMath), node.comment, false, Object.assign({ kind: 'statex' }, meta(node)));
          break;

        case 'counter': {
          // \setcounter{ALG@line}{k}: the next line is numbered k + 1.
          const next = parseInt(node.value, 10);
          if (next >= 1) counter.value = next - 1;
          counter.started = true;
          break;
        }

        case 'require':
        case 'ensure':
          row(`\\kw{${node.type === 'require' ? 'Require' : 'Ensure'}:} ${expr(node.text, node.textMath)}`, node.comment, false, meta(node));
          break;

        case 'raw':
          // `% …` is a comment of the LaTeX source, not a line of the algorithm.
          if (!/^\s*%/.test(node.text || '') || node.comment) row(simpleText(node) || '', node.comment, true, meta(node));
          break;
        case 'comment': {
          const last = rows[rows.length - 1];
          if (last && !last.comment) last.comment = node.text || '';
          else row('', node.text || '', true, Object.assign({ note: true }, meta(node)));
          break;
        }

        default:
          row(simpleText(node) || '', node.comment, true, meta(node));
      }
    }
  }

  /* ---------------- public renderer ---------------- */

  /*
   * Math typesetting. Obsidian's renderMath() is synchronous; the slow part is
   * finishRenderMath() (~100 ms while MathJax refreshes its stylesheet), and a
   * block stays hidden until it is done. Rendered formulas are cached by TeX,
   * so re-renders (editing, mode switches, settings, the builder preview)
   * clone them instead and never wait.
   */
  const MATH_CACHE_LIMIT = 4000;
  const mathCache = new Map();
  let mathJaxReady = null;

  function cachedMath(tex) {
    const hit = mathCache.get(tex);
    if (!hit) return null;
    mathCache.delete(tex); // keep recently used entries last
    mathCache.set(tex, hit);
    return hit.cloneNode(true);
  }

  function rememberMath(tex, node) {
    mathCache.set(tex, node.cloneNode(true));
    if (mathCache.size > MATH_CACHE_LIMIT) mathCache.delete(mathCache.keys().next().value);
  }

  /** Same markup Obsidian puts around inline math in a note. */
  function mathElement(tex) {
    const wrapper = document.createElement('span');
    wrapper.className = 'math math-inline is-loaded';
    wrapper.appendChild(renderMath(tex, false));
    return wrapper;
  }

  /** Fallback: let a Markdown render do it. */
  async function typesetViaMarkdown(app, span, tex, sourcePath, component) {
    const holder = document.createElement('div');
    try {
      await MarkdownRenderer.render(app, `$${tex}$`, holder, sourcePath, component);
      const math = holder.querySelector('.math');
      if (!math) throw new Error('no math output');
      span.replaceChildren(math);
      rememberMath(tex, math);
    } catch (error) {
      span.classList.add('ps-math-error');
      span.textContent = `$${tex}$`;
    }
  }

  /** Typeset every `.ps-math` span under root. */
  PS.typesetMath = async function typesetMath(app, root, sourcePath, component) {
    const missing = [];
    root.querySelectorAll('.ps-math[data-tex]').forEach((span) => {
      const tex = span.dataset.tex;
      delete span.dataset.tex;
      const hit = cachedMath(tex);
      if (hit) span.replaceChildren(hit);
      else missing.push({ span, tex });
    });
    if (!missing.length) return;

    let failed = missing;
    if (typeof renderMath === 'function') {
      try {
        if (!mathJaxReady) mathJaxReady = typeof loadMathJax === 'function' ? loadMathJax() : Promise.resolve();
        await mathJaxReady;
        failed = missing.filter(({ span, tex }) => {
          try {
            span.replaceChildren(mathElement(tex));
            return false;
          } catch (error) {
            return true;
          }
        });
        await finishRenderMath();
        missing.forEach((item) => {
          if (!failed.includes(item)) rememberMath(item.tex, item.span.firstChild);
        });
      } catch (error) {
        mathJaxReady = null;
        failed = missing.filter(({ span }) => !span.querySelector('mjx-container'));
      }
    }
    await Promise.all(failed.map(({ span, tex }) => typesetViaMarkdown(app, span, tex, sourcePath, component)));
  };

  PS.buildRows = function buildRowsForModel(model) {
    const rows = [];
    const start = parseInt(model.start, 10);
    buildRows(model.nodes || [], 0, { value: start > 1 ? start - 1 : 0, started: false }, rows);
    // \ref{name} → the number of the line carrying \label{name}.
    const numbers = new Map(rows.filter((row) => row.label).map((row) => [row.label, row.number]));
    const resolve = (text) => (text && text.includes('\\ref')
      ? text.replace(/\\ref\{([^{}]*)\}/g, (all, name) => (numbers.get(name) != null ? String(numbers.get(name)) : '??'))
      : text);
    rows.forEach((row) => {
      row.text = resolve(row.text);
      row.comment = resolve(row.comment);
    });
    return rows;
  };

  /** AST → DOM. Math is left as `.ps-math` placeholders for PS.typesetMath. */
  PS.renderBlock = function renderBlock(model, options) {
    const settings = Object.assign({ lineNumbers: true, indentSize: '1.2em', commentDelimiter: '//' }, options || {});
    // Per-block option: \begin{algorithmic}[0] / [1].
    if (typeof model.numbers === 'boolean') settings.lineNumbers = model.numbers;
    const block = el('div', 'ps-block');
    block.setCssProps({ '--ps-indent': settings.indentSize || '1.2em' });

    if (model.caption) {
      const title = el('div', 'ps-title');
      title.appendChild(el('span', 'ps-title-label', 'Algorithm'));
      const text = el('span', 'ps-title-text');
      renderInline(text, model.caption);
      title.appendChild(text);
      block.appendChild(title);
    }

    const grid = el('div', 'ps-grid');
    let commented = false;
    // A line's cells (number, code, comment) are placed straight into the block's
    // grid, so code and comments line up across lines. Each cell carries its line's
    // classes and indent.
    const rows = PS.buildRows(model);
    rows.forEach((row, index) => {
      const lineClasses = [];
      if (row.kind) lineClasses.push(`ps-row-${row.kind}`);
      if (row.kind === 'function' && index > 0) lineClasses.push('ps-fn-later');
      if (index > 0 && rows[index - 1].kind === 'function') lineClasses.push('ps-after-fn');
      if (row.mark) lineClasses.push('ps-mark');
      const cell = (className, text) => {
        const node = el('span', className, text);
        lineClasses.forEach((name) => node.classList.add(name));
        node.setCssProps({ '--ps-depth': String(row.depth) });
        grid.appendChild(node);
        return node;
      };
      cell('ps-num', settings.lineNumbers && row.number != null ? String(row.number) : '');
      // A comment-only line has no code cell: its comment starts at the code
      // column, at the line's indent, and runs to the right edge (CLRS).
      // A procedure header without a comment spans the comment column too, so a long
      // parameter list does not squeeze the comments of the lines below it.
      const span = row.kind === 'function' && !row.comment;
      if (!row.note) renderInline(cell(span ? 'ps-code ps-span' : 'ps-code'), row.text);
      if (span) return;
      const commentEl = cell(row.note ? 'ps-comment ps-note' : 'ps-comment');
      if (row.comment) {
        commented = true;
        // clrscode \CommentSymbol: bold, tightly kerned slashes.
        commentEl.appendChild(el('span', 'ps-comment-mark', settings.commentDelimiter || '//'));
        commentEl.appendChild(document.createTextNode(' '));
        renderInline(commentEl, row.comment, true);
      }
    });

    if (commented) block.addClass('ps-commented');
    block.appendChild(grid);
    return block;
  };

  /** Render and typeset into `container`, revealing it once math is done. */
  PS.paint = async function paint(app, container, model, options, sourcePath, component) {
    const block = PS.renderBlock(model, options);
    block.addClass('ps-pending'); // hidden until the math is typeset
    container.appendChild(block);
    try {
      await PS.typesetMath(app, block, sourcePath, component);
    } finally {
      block.removeClass('ps-pending');
    }
    return block;
  };

  PS.renderInline = renderInline;
  PS.parseInline = parseInline;
  PS.bridgeOperators = bridgeOperators;
})(PS);

/* Builder modal. */
((PS) => {
  const IS_MAC = typeof Platform !== 'undefined' && (Platform.isMacOS || Platform.isIosApp);
  const MOD = IS_MAC ? '⌘' : 'Ctrl+';
  const ALT = IS_MAC ? '⌥' : 'Alt+';
  const SHIFT = IS_MAC ? '⇧' : 'Shift+';
  const HISTORY_LIMIT = 100;
  // Phones and tablets: no Tab key, so indenting goes through buttons and the ⋯ menu.
  const TOUCH = typeof Platform !== 'undefined' && !!Platform.isMobile;
  const INDENT_HINT = T(TOUCH ? '⇥ / ⇤ buttons: indent / outdent' : `Tab / ${SHIFT}Tab: indent / outdent`);
  // The focused window's document (the builder may open in a popout window).
  const activeDoc = () => (typeof activeDocument !== 'undefined' ? activeDocument : document);

  const hasCjk = (value) => /[一-鿿]/.test(String(value));
  // In a condition `x<-1` compares; anywhere else `<-` assigns.
  const normalizeField = (key, value) => (key === 'cond' || key === 'until' ? PS.normalizeCondition(value) : PS.normalizeOperators(value));
  const hasTex = (value) => /[\\$]/.test(String(value || ''));

  /** Put text on the clipboard and say so. */
  PS.copyText = async function copyText(text, message) {
    try {
      await navigator.clipboard.writeText(text);
      new Notice(T(message || 'Copied'));
    } catch (error) {
      new Notice(T(`Could not copy: ${error && error.message ? error.message : error}`));
    }
  };

  function cloneNode(node) {
    const copy = JSON.parse(JSON.stringify(node));
    PS.walk([copy], (child) => { child.id = PS.nextId(); });
    return copy;
  }

  function newNode(type) {
    switch (type) {
      case 'if': return PS.node('if', { branches: [{ cond: '', body: [] }], elseBody: null });
      case 'while': return PS.node('while', { cond: '', body: [] });
      case 'for': return PS.node('for', { init: '', bound: '', downto: false, body: [] });
      case 'parfor': return PS.node('for', { parallel: true, init: '', bound: '', downto: false, body: [] });
      case 'forall': return PS.node('for', { all: true, init: '', bound: '', downto: false, body: [] });
      case 'repeat': return PS.node('repeat', { body: [], until: '' });
      // No field of their own: they start with a first line to type in.
      case 'loop': return PS.node('loop', { body: [newNode('state')] });
      case 'default': return PS.node('case', { default: true, value: '', body: [newNode('state')] });
      case 'switch': return PS.node('switch', { cond: '', body: [] });
      case 'case': return PS.node('case', { value: '', body: [] });
      case 'statex': return PS.node('statex', { text: '', textMath: false });
      case 'counter': return PS.node('counter', { value: '' });
      case 'function': return PS.node('function', { kind: 'Procedure', name: '', args: '', body: [] });
      case 'call': return PS.node('call', { name: '', args: '' });
      case 'break':
      case 'continue': return PS.node(type);
      default: return PS.node(type, { text: '' });
    }
  }

  /* Row layouts. A part is a literal word, an input ({ key }) or a select. */
  const field = (key, placeholder, math = true) => ({ key, placeholder, math });
  const ROWS = {
    state: { chip: T('statement'), parts: [field('text', T('x = Extract-Min(Q), or start with if / for / while / else / return …'))] },
    require: { chip: 'require', parts: [field('text', T('input, e.g. A, n'))] },
    ensure: { chip: 'ensure', parts: [field('text', T('output, e.g. A is sorted'))] },
    return: { chip: 'return', parts: [field('text', T('value, e.g. Merge-Sort(A, p, r)'))] },
    print: { chip: 'print', parts: [field('text', T('value'))] },
    break: { chip: 'break', parts: [] },
    continue: { chip: 'continue', parts: [] },
    call: { chip: 'call', parts: [field('name', T('procedure name'), false), '(', field('args', T('args, e.g. A, i')), ')'] },
    raw: { chip: T('raw'), parts: [field('text', T('unrecognized raw line'), false)] },
    statex: { chip: T('text'), parts: [field('text', T('unnumbered line, e.g. \\textbf{Phase 1}; empty for a blank line'), false)] },
    counter: { chip: T('line no.'), parts: [T('next line is number'), field('value', T('e.g. 5'), false)], noComment: true },
    loop: { chip: 'loop', parts: [] },
    switch: { chip: 'switch', parts: [field('cond', T('value, e.g. op'))] },
    case: { chip: 'case', parts: [field('value', T('value, e.g. 1'))] },
    default: { chip: 'default', parts: [] },
    comment: { chip: '//', parts: [field('text', T('comment text'), false)], noComment: true },
    while: { chip: 'while', parts: [field('cond', T('condition, e.g. i > 0 and A[i] > key'))] },
    forall: { chip: 'for each', parts: [field('init', T('element in set, e.g. v in G.V'))] },
    for: {
      chip: 'for',
      parts: [
        field('init', T('start, e.g. j = 2')),
        { select: 'downto', options: [['to', false], ['downto', true]] },
        field('bound', T('end, e.g. n')),
      ],
    },
    parfor: {
      chip: 'parallel for',
      parts: [
        field('init', T('start, e.g. i = 1')),
        { select: 'downto', options: [['to', false], ['downto', true]] },
        field('bound', T('end, e.g. n')),
      ],
    },
    function: {
      chip: 'procedure',
      parts: [
        { select: 'kind', options: [['Procedure', 'Procedure'], ['Function', 'Function']] },
        field('name', T('name, e.g. Max-Heapify'), false),
        '(', field('args', T('args, e.g. A, x')), ')',
      ],
    },
  };

  const PRIMARY_INSERTS = [
    [T('Statement'), 'state'], [T('If'), 'if'], [T('For'), 'for'], [T('While'), 'while'],
    [T('Return'), 'return'], [T('Call'), 'call'], [T('Procedure'), 'function'],
  ];
  const MORE_INSERTS = [
    [T('For each'), 'forall'], [T('Repeat … until'), 'repeat'], [T('Loop'), 'loop'], [T('Parallel for'), 'parfor'],
    [T('Switch'), 'switch'], [T('Case'), 'case'], [T('Default case'), 'default'],
    [T('Require'), 'require'], [T('Ensure'), 'ensure'], [T('Break'), 'break'], [T('Continue'), 'continue'], [T('Print'), 'print'],
    [T('Comment line'), 'comment'], [T('Unnumbered line'), 'statex'], [T('Set line number'), 'counter'],
  ];

  /* ---- help ---- */

  // [example(s), what it does]. Examples render as code; ' · ' separates several.
  const HELP_TYPING = [
    ['if x > 0', T('An if block (then, :, { and brackets are fine too)')],
    ['else · else if y < 0', T('A branch of the if above')],
    ['for i = 1 to n', T('A for loop: typing “ to ” or “ downto ” jumps to the end value')],
    ['for each v in G.V', T('A for-each loop')],
    ['while i > 0 · repeat · until done · loop', T('Loops; until closes the repeat above')],
    ['parallel for i = 1 to n', T('A parallel loop (CLRS multithreading); spawn and sync are bold')],
    ['switch x · case 1: · default:', T('A switch and its cases')],
    ['return x · break · continue', T('Statements')],
    ['procedure Max-Heapify(A, i)', T('A procedure: typing ( jumps to the parameters')],
    ['// note', T('A comment line; x = 0 // note adds a comment to a line')],
    ['end · }', T('Leaves the block (so does Enter on an empty last line)')],
    ['如果 · 否则 · 对于 i = 1 到 n · 当 · 返回', T('Chinese keywords work too (重复 / 直到, 跳出, 继续, 过程 …)')],
  ];
  const HELP_KEYS = [
    ['Enter', T('New line (inside a block head: its first line). In the middle of a line: split it')],
    [`${SHIFT}↑ · ${SHIFT}↓`, T(`Select several lines (or ${SHIFT}click): move, indent, copy, duplicate and delete them together`)],
    [`${MOD}C · ${MOD}X`, T('With several lines selected: copy · cut (paste them into any line)')],
    ['Backspace', T('On an empty line: delete it. At the start of a block head: back to a plain line')],
    [TOUCH ? '⇥ · ⇤' : `Tab · ${SHIFT}Tab`, T('Indent · outdent')],
    [`${ALT}↑ · ${ALT}↓`, T('Move the line')],
    ['↑ · ↓', T('Previous · next field')],
    [`${MOD}/`, T('Show or hide the comment field')],
    [`${MOD}${SHIFT}D · ${MOD}${SHIFT}K`, T('Duplicate · delete the line')],
    [`${MOD}Z · ${MOD}${SHIFT}Z`, T('Undo · redo (also undoes an automatic conversion)')],
    [`${MOD}Enter`, T('Save')],
  ];
  const HELP_MATH = [
    ['A[1..n]', T('Range dots')],
    ['<= · >= · != · ==', T('≤ · ≥ · ≠ · comparison (a single = is assignment)')],
    ['NIL · TRUE · FALSE', T('Constants, in small caps')],
    ['Insertion-Sort(A)', T('Calls: capitalized names with ( are set in small caps')],
    ['key · heap-size · heap_size', T('Variable names in italic, as in CLRS')],
    ['floor(n/2) · ceil(x) · sqrt(n) · abs(x)', T('⌊n/2⌋ · ⌈x⌉ · √n · |x|')],
    ['inf · None · n**2 · !done', T('∞ · NIL · n² · not done')],
    ['i % 2 · S ∪ {u} · cost $5', T('Written as typed: no need to escape TeX characters')],
  ];

  function renderHelp(parent) {
    const section = (title, rows, code = true) => {
      parent.createDiv({ cls: 'pb-help-heading', text: title });
      // Keys are short: two columns. Typed examples are long: example above its meaning.
      const list = parent.createDiv(code ? 'pb-help-list pb-help-stacked' : 'pb-help-list');
      rows.forEach(([examples, text]) => {
        const cell = list.createDiv('pb-help-key');
        examples.split(' · ').forEach((example, index) => {
          if (index) cell.appendText(' ');
          cell.createEl(code ? 'code' : 'kbd', { text: example });
        });
        list.createDiv({ cls: 'pb-help-text', text });
      });
    };
    section(T('Type at the start of a line'), HELP_TYPING);
    section(T('Keys'), HELP_KEYS, false);
    section(T('Writing expressions'), HELP_MATH);
    parent.createDiv({
      cls: 'pb-help-note',
      text: T('Paste several lines (Python, C, Java or Pascal, CLRS with line numbers, Chinese pseudocode, or algorithmicx LaTeX) into any line or the title to import them as rows.'),
    });
    parent.createDiv({
      cls: 'pb-help-note',
      text: T('The ⋯ menu of a line can highlight it or give it a label; write \\ref{label} in any line or comment to show that line’s number.'),
    });
  }

  /** The footer hint for a focused field. */
  function hintFor(node, kind, key, value, nested) {
    const empty = !String(value || '').trim();
    if (key === 'caption') return T('Enter or ↓: go to the first line · Paste several lines here to import them');
    if (key === 'comment') return T(`Enter: new line · ${MOD}/ on an empty comment removes it`);
    if (kind === 'until') return T('Enter: new line after the loop');
    switch (node && node.type) {
      case 'state':
        if (!empty) return T(TOUCH ? `Enter: new line · type “ // ” to add a comment · ${INDENT_HINT}` : `Enter: new line · type “ // ” to add a comment · ${INDENT_HINT} · ${ALT}↑↓: move`);
        return T(nested
          ? 'Type if / for / while / else / return / // … to make a block · Enter on this empty line leaves the block · Backspace deletes it'
          : 'Type if / for / while / repeat / return / procedure / // … to make a block · or paste several lines');
      case 'if':
        return T('Enter: first line inside · type else or else if on a line below to add a branch');
      case 'for':
        if (node.all || key === 'bound') return T('Enter: first line inside the loop');
        return T('Type “ to ” or “ downto ” to jump to the end value · “each v in S” makes a for-each loop');
      case 'while':
        return T('Enter: first line inside the loop');
      case 'function':
        return T(key === 'name' ? 'Type ( to jump to the parameters' : 'Enter: first line of the procedure');
      case 'call':
        return T(key === 'name' ? 'Type ( to jump to the arguments' : 'Enter: new line');
      case 'switch':
        return T('Enter: first line inside · type case 1: or default: to add cases');
      case 'case':
        return T('Enter: first line of this case · type case or default on a line below for the next one');
      case 'counter':
        return T('The number the next line gets (as \\setcounter{ALG@line} in LaTeX)');
      case 'statex':
        return T('An unnumbered line: a heading, or empty for a blank line');
      default:
        return T(TOUCH ? `Enter: new line · ${INDENT_HINT}` : `Enter: new line · ${INDENT_HINT} · ${MOD}Z: undo · ${MOD}Enter: save`);
    }
  }

  class ConfirmModal extends Modal {
    constructor(app, { title, message, choices }) {
      super(app);
      this.titleText = title;
      this.message = message;
      this.choices = choices;
    }

    onOpen() {
      this.modalEl.addClass('pb-confirm');
      this.titleEl.setText(this.titleText);
      this.contentEl.createEl('p', { text: this.message });
      const buttons = this.contentEl.createDiv('modal-button-container');
      this.choices.forEach(({ label, cls, run }) => {
        const button = buttons.createEl('button', { text: label, cls });
        button.addEventListener('click', () => {
          this.close();
          run();
        });
      });
    }

    onClose() {
      this.contentEl.empty();
    }
  }

  /*
   * A field that was plain text in the source (`\State Initialize the array`) stays plain text
   * while edited. Marked as `<key>Prose` so it survives undo snapshots (JSON) and duplication;
   * the serializer ignores it.
   */
  function markSourceProse(value) {
    if (Array.isArray(value)) { value.forEach(markSourceProse); return; }
    if (!value || typeof value !== 'object') return;
    for (const [key, child] of Object.entries(value)) {
      // An empty field (`\State \text{}`, a saved blank line) is not prose yet.
      if (key.endsWith('Math') && child === false && String(value[key.slice(0, -4)] || '').trim()) value[`${key.slice(0, -4)}Prose`] = true;
      else if (child && typeof child === 'object') markSourceProse(child);
    }
  }

  /** One-line text input (a line's label). */
  class PromptModal extends Modal {
    constructor(app, { title, value, placeholder, onSubmit }) {
      super(app);
      Object.assign(this, { heading: title, value: value || '', placeholder: placeholder || '', onSubmit });
    }

    onOpen() {
      this.titleEl.setText(this.heading);
      const input = this.contentEl.createEl('input', { cls: 'pb-prompt-input', attr: { type: 'text', placeholder: this.placeholder, spellcheck: 'false' } });
      input.value = this.value;
      const buttons = this.contentEl.createDiv('modal-button-container');
      const submit = () => {
        this.onSubmit(input.value.trim());
        this.close();
      };
      buttons.createEl('button', { text: T('Cancel') }).addEventListener('click', () => this.close());
      buttons.createEl('button', { cls: 'mod-cta', text: T('OK') }).addEventListener('click', submit);
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          submit();
        }
      });
      window.setTimeout(() => input.focus(), 0);
    }

    onClose() {
      this.contentEl.empty();
    }
  }

  class BuilderModal extends Modal {
    constructor(app, options) {
      super(app);
      this.model = options.model;
      this.settings = options.settings || {};
      this.sourcePath = options.sourcePath || '';
      this.onSave = options.onSave;
      this.saveSettings = options.saveSettings || null; // (patch) => void
      markSourceProse(this.model.nodes);
      this.initialLatex = PS.serializeLatex(this.model);
      this.index = new Map();
      this.undoStack = [];
      this.redoStack = [];
      this.typingKey = null;
      this.selected = null; // { id, slot }
      this.range = null; // several lines: { anchor, head }, ids of two lines of the same body
      this.pendingFocus = null; // focus key to restore after the next render
      this.pendingCaret = null; // caret for it: a position or 'end' (else: select all)
      this.collapsed = new Set();
      this.openComments = new Set();
      this.dragId = null;
      this.dropTarget = null;
      this.previewTimer = null;
      this.previewToken = 0;
      this.previewComponent = null;
      this.forceClose = false;
      // Converting text: saving always writes the block, even with nothing edited.
      this.alwaysDirty = !!options.dirty;
      // Obsidian sees Escape before the page does, and its own handler closes the panel: a
      // scope of our own lets Escape first close what is open inside.
      const outer = this.scope;
      this.scope = new Scope(outer && outer.parent);
      if (this.scope.setTabFocusContainerEl) this.scope.setTabFocusContainerEl(this.containerEl);
      this.scope.register([], 'Escape', (event) => {
        if (event.isComposing) return undefined; // the input method's
        if (!this.escapeInside()) this.close();
        return false;
      });
    }

    /** Escape: selected lines first. False when only the builder is left to close. */
    escapeInside() {
      if (!this.range) return false;
      this.setRange(null);
      return true;
    }

    onOpen() {
      this.modalEl.addClass('pb-modal');
      this.titleEl.setText(T('Pseudocode builder'));
      this.buildLayout();
      this.renderTree();
      this.renderPreview();
      this.onKey = (event) => this.handleKey(event);
      this.modalEl.addEventListener('keydown', this.onKey);
      // Start typing right away: first field, or the title for a new block.
      // (Deferred: Modal.open() moves focus after onOpen.)
      window.setTimeout(() => {
        const first = this.listEl.querySelector('input.pb-input');
        (first || this.captionInput).focus();
        // at the end: Enter goes on after the line
        if (first) first.setSelectionRange(first.value.length, first.value.length);
        this.updateHint();
      }, 0);
    }

    onClose() {
      this.modalEl.removeEventListener('keydown', this.onKey);
      clearTimeout(this.previewTimer);
      this.previewToken += 1;
      if (this.previewComponent) this.previewComponent.unload();
      this.contentEl.empty();
    }

    isDirty() {
      return this.alwaysDirty || PS.serializeLatex(this.model) !== this.initialLatex;
    }

    /** Esc, the close button and clicking outside all land here. */
    close() {
      if (this.forceClose || !this.isDirty()) {
        super.close();
        return;
      }
      new ConfirmModal(this.app, {
        title: T('Discard changes?'),
        message: T('This pseudocode block has unsaved changes.'),
        choices: [
          { label: T('Keep editing'), run: () => {} },
          { label: T('Discard'), cls: 'mod-warning', run: () => this.closeNow() },
          { label: T('Save'), cls: 'mod-cta', run: () => this.save() },
        ],
      }).open();
    }

    closeNow() {
      this.forceClose = true;
      this.close();
    }

    buildLayout() {
      const { contentEl } = this;
      contentEl.empty();
      contentEl.addClass('pb-content');

      const wrap = contentEl.createDiv('pb-wrap');
      const left = wrap.createDiv('pb-left');
      const right = wrap.createDiv('pb-right');

      const captionRow = left.createDiv('pb-caption');
      captionRow.createSpan({ cls: 'pb-chip', text: T('title') });
      this.captionInput = captionRow.createEl('input', {
        cls: 'pb-input',
        attr: { type: 'text', placeholder: T('Algorithm title (optional)') },
      });
      this.captionInput.value = this.model.caption || '';
      this.captionInput.addEventListener('input', () => {
        this.beginTyping('caption');
        this.model.caption = this.captionInput.value;
        this.schedulePreview();
      });
      this.captionInput.addEventListener('keydown', (event) => {
        if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return;
        if (event.key !== 'Enter' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        event.stopPropagation();
        this.focusFirstLine();
      });
      this.captionInput.addEventListener('paste', (event) => {
        const text = event.clipboardData ? event.clipboardData.getData('text/plain') : '';
        if (this.pasteLines(null, text)) event.preventDefault();
      });

      this.optionsEl = left.createDiv('pb-options');
      this.renderOptions(this.optionsEl);

      const toolbar = left.createDiv('pb-toolbar');
      PRIMARY_INSERTS.forEach(([label, type]) => {
        const button = toolbar.createEl('button', { text: `+ ${label}` });
        button.addEventListener('click', () => this.insertNode(newNode(type)));
      });
      const more = toolbar.createEl('button', { text: T('More…'), attr: { 'aria-label': T('More statement types') } });
      more.addEventListener('click', (event) => {
        const menu = new Menu();
        MORE_INSERTS.forEach(([label, type]) => menu.addItem((item) => item.setTitle(label).onClick(() => this.insertNode(newNode(type)))));
        this.showMenu(menu, event, more);
      });
      if (TOUCH) {
        // No Tab key on a touch keyboard.
        const current = () => (this.selected ? this.index.get(this.selected.id) : null);
        [['⇤', T('Outdent the selected line'), (node) => this.outdent(node)], ['⇥', T('Indent the selected line'), (node) => this.indent(node)]].forEach(([text, label, run]) => {
          const button = toolbar.createEl('button', { text, attr: { 'aria-label': label } });
          button.addEventListener('mousedown', (event) => event.preventDefault()); // keep the keyboard up
          button.addEventListener('click', () => {
            const info = current();
            if (info) run(info.node);
          });
        });
      }

      this.listEl = left.createDiv('pb-list');
      this.listEl.addEventListener('focusin', (event) => {
        const row = event.target.closest('.pb-row');
        if (row) this.select(row.dataset.id, row.dataset.slot);
      });
      this.listEl.addEventListener('mousedown', (event) => {
        const row = event.target.closest('.pb-row');
        if (row && event.button === 0 && event.shiftKey && this.extendTo(row.dataset.id)) {
          event.preventDefault(); // the focus stays, no text is selected
          return;
        }
        // dragging or right-clicking the selected lines keeps them
        const kept = row && this.inRange(row.dataset.id) && (event.button !== 0 || event.target.closest('.pb-drag'));
        if (!kept) this.setRange(null);
      });

      this.previewEl = right.createDiv('pb-preview');
      const details = right.createEl('details', { cls: 'pb-latex' });
      details.createEl('summary', { text: T('Generated LaTeX') });
      this.latexEl = details.createEl('pre');
      const copy = details.createEl('button', { cls: 'pb-copy-latex', text: T('Copy for a LaTeX document') });
      copy.setAttribute('aria-label', T('Copy as standard algorithm / algpseudocode LaTeX, with the preamble it needs'));
      copy.addEventListener('click', () => PS.copyText(PS.exportLatex(this.model), T('LaTeX copied (preamble lines are at the top)')));

      // Tips stay open until closed once (remembered in the settings).
      this.helpEl = right.createEl('details', { cls: 'pb-help' });
      this.helpEl.open = this.settings.builderTips !== false;
      this.helpEl.createEl('summary', { text: T('Typing tips and shortcuts') });
      renderHelp(this.helpEl.createDiv('pb-help-body'));
      this.helpEl.addEventListener('toggle', () => {
        if (this.saveSettings && (this.settings.builderTips !== false) !== this.helpEl.open) {
          this.saveSettings({ builderTips: this.helpEl.open });
        }
      });

      const footer = contentEl.createDiv('pb-footer');
      const helpButton = footer.createEl('button', {
        cls: 'pb-help-btn',
        text: '?',
        attr: { type: 'button', 'aria-label': T('Typing tips and shortcuts') },
      });
      helpButton.addEventListener('click', () => {
        this.helpEl.open = true;
        this.helpEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
      this.hintEl = footer.createDiv({ cls: 'pb-hints' });
      this.updateHint();
      // The focused field, not the event target: a conversion re-renders the row
      // and moves focus before the input event reaches this listener.
      contentEl.addEventListener('focusin', () => this.updateHint());
      contentEl.addEventListener('input', () => this.updateHint());
      footer.createEl('button', { text: T('Cancel') }).addEventListener('click', () => this.close());
      footer.createEl('button', { cls: 'mod-cta', text: T('Save') }).addEventListener('click', () => this.save());
    }

    /** Numbering for this block: the setting, always or never; and the first line number. */
    renderOptions(parent) {
      parent.empty();
      const numbering = parent.createEl('label');
      numbering.appendText(T('Line numbers'));
      const select = numbering.createEl('select', { cls: 'dropdown pb-select' });
      [[T('Default'), ''], [T('Shown'), 'on'], [T('Hidden'), 'off']].forEach(([label, value]) => {
        const option = select.createEl('option', { text: label, value });
        const current = this.model.numbers === true ? 'on' : this.model.numbers === false ? 'off' : '';
        if (current === value) option.selected = true;
      });
      select.addEventListener('change', () => this.mutate(() => {
        if (select.value === 'on') this.model.numbers = true;
        else if (select.value === 'off') this.model.numbers = false;
        else delete this.model.numbers;
      }));
      const startLabel = parent.createEl('label');
      startLabel.appendText(T('Start at'));
      const start = startLabel.createEl('input', { cls: 'pb-start', attr: { type: 'number', min: '1', placeholder: '1' } });
      start.value = this.model.start ? String(this.model.start) : '';
      start.addEventListener('input', () => {
        this.beginTyping('start');
        const value = parseInt(start.value, 10);
        if (value > 1) this.model.start = value;
        else delete this.model.start;
        this.schedulePreview();
      });
    }

    /** Say what the keyboard does in the focused field. */
    updateHint() {
      if (!this.hintEl) return;
      const lines = this.rangeInfo();
      if (lines) {
        const text = T(`Several lines selected · Tab / ${SHIFT}Tab · ${ALT}↑↓: move · ${MOD}C / ${MOD}X · ${MOD}${SHIFT}D: duplicate · Backspace: delete · Esc: clear`);
        this.hintEl.setText(text);
        this.hintEl.setAttribute('title', text);
        return;
      }
      const target = activeDoc().activeElement;
      let text = hintFor(null, null, null, '', false);
      if (target && target === this.captionInput) {
        text = hintFor(null, null, 'caption', '', false);
      } else if (target && target.tagName === 'INPUT' && target.closest) {
        const rowEl = target.closest('.pb-row');
        const info = rowEl ? this.index.get(rowEl.dataset.id) : null;
        if (info) text = hintFor(info.node, rowEl.dataset.kind, fieldKeyOf(target), target.value, !!info.parent);
      }
      this.hintEl.setText(text);
      this.hintEl.setAttribute('title', text);
    }

    /** From the title: into the first line, making one in an empty block. */
    focusFirstLine() {
      const first = this.listEl.querySelector('input.pb-input');
      if (first) {
        first.focus();
        first.setSelectionRange(first.value.length, first.value.length);
        return;
      }
      this.mutate(() => {
        const node = newNode('state');
        this.model.nodes.push(node);
        this.focusNew(node);
      });
    }

    showMenu(menu, event, anchor) {
      if (event && event.type === 'contextmenu') {
        menu.showAtMouseEvent(event);
        return;
      }
      const rect = anchor.getBoundingClientRect();
      menu.showAtPosition({ x: rect.left, y: rect.bottom + 2 });
    }

    /* ---- history ---- */

    snapshot() {
      return JSON.stringify(this.model);
    }

    record(before) {
      this.undoStack.push(before);
      if (this.undoStack.length > HISTORY_LIMIT) this.undoStack.shift();
      this.redoStack = [];
    }

    /** First keystroke of a typing run (per field) becomes one undo step. */
    beginTyping(key) {
      if (this.typingKey === key) return;
      this.record(this.snapshot());
      this.typingKey = key;
    }

    /**
     * Run a structural change. `change` returns false when nothing happened,
     * so no-op moves don't leave empty undo steps.
     */
    mutate(change, keepRange = false) {
      const before = this.snapshot();
      if (change() === false) return false;
      if (!keepRange) this.range = null;
      this.record(before);
      this.typingKey = null;
      this.renderTree();
      this.schedulePreview();
      return true;
    }

    restore(from, to) {
      if (!from.length) return;
      to.push(this.snapshot());
      this.range = null;
      this.model = JSON.parse(from.pop());
      this.typingKey = null;
      const active = activeDoc().activeElement;
      if (active && active.dataset && active.dataset.focus) this.pendingFocus = active.dataset.focus;
      const fields = () => Array.from(this.listEl.querySelectorAll('input[data-focus]'));
      const at = fields().indexOf(active);
      this.captionInput.value = this.model.caption || '';
      this.refreshOptions(active);
      this.renderTree();
      // The focused line is gone: go to the one before it, or the keys below would reach no one.
      if (at >= 0 && !this.listEl.contains(activeDoc().activeElement)) {
        (fields()[Math.max(0, at - 1)] || fields().pop() || this.captionInput).focus();
      }
      this.schedulePreview();
    }

    /** Show the model's numbering again after undo / redo, keeping the focus where it was. */
    refreshOptions(active) {
      if (!this.optionsEl) return;
      const inOptions = active && this.optionsEl.contains(active) ? active.className : '';
      this.renderOptions(this.optionsEl);
      if (inOptions) Array.from(this.optionsEl.querySelectorAll('input, select')).find((element) => element.className === inOptions)?.focus();
    }

    undo() {
      this.restore(this.undoStack, this.redoStack);
    }

    redo() {
      this.restore(this.redoStack, this.undoStack);
    }

    /* ---- keyboard ---- */

    handleKey(event) {
      // While an input method is composing, Enter and the arrows choose among its candidates.
      if (event.isComposing || event.keyCode === 229) return undefined;
      const mod = event.metaKey || event.ctrlKey;
      const key = event.key.toLowerCase();
      const run = (fn) => {
        event.preventDefault();
        event.stopPropagation();
        fn();
      };

      if (mod && event.key === 'Enter') return run(() => this.save());
      if (mod && key === 'z') return run(() => (event.shiftKey ? this.redo() : this.undo()));
      if (mod && key === 'y') return run(() => this.redo());

      const rowEl = event.target.closest && event.target.closest('.pb-row');
      const info = rowEl ? this.index.get(rowEl.dataset.id) : null;
      if (!info) return undefined;
      const row = { node: info.node, slot: parseSlot(rowEl.dataset.slot), kind: rowEl.dataset.kind };

      if (event.shiftKey && !mod && !event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
        return run(() => this.extendBy(row.node, event.key === 'ArrowUp' ? -1 : 1));
      }
      const lines = this.rangeInfo();
      if (lines) {
        const act = this.rangeKey(event, mod, key);
        if (act) return run(act);
        // a modifier alone is the start of a shortcut; anything else goes on in the field
        if (!['shift', 'control', 'alt', 'meta', 'escape'].includes(key)) this.setRange(null);
      }

      if (event.altKey && !mod && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
        return run(() => this.move(row.node, event.key === 'ArrowUp' ? -1 : 1));
      }
      if (mod && (event.key === ']' || event.key === '[')) {
        return run(() => (event.key === ']' ? this.indent(row.node) : this.outdent(row.node)));
      }
      if (mod && event.key === '/') return run(() => this.toggleComment(row));
      if (mod && event.shiftKey && key === 'd') return run(() => this.duplicate(row.node));
      if (mod && event.shiftKey && key === 'k') return run(() => this.removeRow(row));

      if (event.target.tagName !== 'INPUT') return undefined;
      // Tab / Shift+Tab indent like a code editor. Always swallowed in a row, so a
      // line that cannot move does not send focus jumping to the next control.
      if (event.key === 'Tab' && !mod && !event.altKey && !event.isComposing) {
        return run(() => (event.shiftKey ? this.outdent(row.node) : this.indent(row.node)));
      }
      if (!mod && !event.altKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
        return run(() => this.focusNeighbour(event.target, event.key === 'ArrowUp' ? -1 : 1));
      }
      if (event.key === 'Enter' && !event.isComposing) {
        return run(() => this.pressEnter(row, event.target, event.shiftKey));
      }
      if (event.key === 'Backspace' && !mod && !event.altKey && !event.isComposing
        && this.pressBackspace(row, event.target)) {
        return run(() => {});
      }
      return undefined;
    }

    /* ---- several lines ---- */

    /** The selected lines: { array, from, to, nodes, parent }, or null. */
    rangeInfo() {
      if (!this.range) return null;
      const a = this.index.get(this.range.anchor);
      const b = this.index.get(this.range.head);
      if (!a || !b || a.array !== b.array) return null;
      const from = Math.min(a.index, b.index);
      const to = Math.max(a.index, b.index);
      return { array: a.array, from, to, nodes: a.array.slice(from, to + 1), parent: a.parent };
    }

    /** Is this line, or a block around it, among the selected ones? */
    inRange(id) {
      const lines = this.rangeInfo();
      for (let info = this.index.get(id); lines && info; info = info.parent && this.index.get(info.parent.id)) {
        if (lines.nodes.includes(info.node)) return true;
      }
      return false;
    }

    setRange(anchor, head = anchor) {
      if (!anchor && !this.range) return;
      this.range = anchor ? { anchor, head } : null;
      this.showRange();
      this.updateHint();
    }

    showRange() {
      this.listEl.querySelectorAll('.pb-row').forEach((element) => {
        element.toggleClass('pb-in-range', this.inRange(element.dataset.id));
      });
    }

    /** Shift+↑ / ↓: one line more or less; past the end of a body, its whole block. */
    extendBy(node, step) {
      const { anchor, head } = this.rangeInfo() ? this.range : { anchor: node.id, head: node.id };
      const info = this.index.get(head);
      if (!info) return;
      const next = info.array[info.index + step];
      const target = next || info.parent;
      if (!target) return;
      if (next && next.id === anchor) this.setRange(null); // back to one line
      else this.setRange(next ? anchor : target.id, target.id);
      const rows = Array.from(this.listEl.querySelectorAll('.pb-row')).filter((element) => element.dataset.id === target.id);
      const edge = step > 0 ? rows[rows.length - 1] : rows[0];
      if (edge) edge.scrollIntoView({ block: 'nearest' });
    }

    /** Shift+click: from the current line to this one, whole blocks where they differ in depth. */
    extendTo(id) {
      const start = this.rangeInfo() ? this.range.anchor : this.selected && this.selected.id;
      if (!start || start === id) return false;
      const path = (from) => {
        const out = [];
        for (let info = this.index.get(from); info; info = info.parent && this.index.get(info.parent.id)) out.push(info);
        return out;
      };
      const others = path(id);
      for (const a of path(start)) {
        const b = others.find((info) => info.array === a.array);
        if (b) {
          this.setRange(a.node.id, b.node.id);
          return true;
        }
      }
      return false;
    }

    /** What a key does to the selected lines, or null. */
    rangeKey(event, mod, key) {
      if (event.altKey && !mod && event.key === 'ArrowUp') return () => this.moveRange(-1);
      if (event.altKey && !mod && event.key === 'ArrowDown') return () => this.moveRange(1);
      if ((mod && event.key === ']') || (event.key === 'Tab' && !mod && !event.altKey && !event.shiftKey)) return () => this.indentRange();
      if ((mod && event.key === '[') || (event.key === 'Tab' && !mod && !event.altKey && event.shiftKey)) return () => this.outdentRange();
      if (mod && !event.shiftKey && key === 'c') return () => this.copyRange();
      if (mod && !event.shiftKey && key === 'x') return () => { this.copyRange(); this.removeRange(); };
      if (mod && event.shiftKey && key === 'd') return () => this.duplicateRange();
      if ((mod && event.shiftKey && key === 'k') || (!mod && (event.key === 'Backspace' || event.key === 'Delete'))) return () => this.removeRange();
      return null;
    }

    moveRange(direction) {
      const lines = this.rangeInfo();
      const other = lines && lines.array[direction < 0 ? lines.from - 1 : lines.to + 1];
      if (!other) return;
      this.keepFocus();
      this.mutate(() => {
        // the line next to them hops over
        lines.array.splice(lines.array.indexOf(other), 1);
        lines.array.splice(direction < 0 ? lines.to : lines.from, 0, other);
      }, true);
    }

    indentRange() {
      const lines = this.rangeInfo();
      const previous = lines && lines.array[lines.from - 1];
      if (!previous || !PS.isContainer(previous)) return;
      this.keepFocus();
      this.mutate(() => {
        this.collapsed.delete(previous.id);
        PS.bodyOf(previous).push(...lines.array.splice(lines.from, lines.nodes.length));
      }, true);
    }

    /** Like outdent(): the lines below them in the block come along. */
    outdentRange() {
      const lines = this.rangeInfo();
      const owner = lines && lines.parent ? this.index.get(lines.parent.id) : null;
      if (!owner) return;
      this.keepFocus();
      this.mutate(() => {
        owner.array.splice(owner.index + 1, 0, ...lines.array.splice(lines.from));
      }, true);
    }

    duplicateRange() {
      const lines = this.rangeInfo();
      if (!lines) return;
      this.mutate(() => {
        const copies = lines.nodes.map(cloneNode);
        lines.array.splice(lines.to + 1, 0, ...copies);
        this.range = { anchor: copies[0].id, head: copies[copies.length - 1].id };
        this.focusNew(copies[copies.length - 1], 'end');
      }, true);
    }

    /** As LaTeX lines, which any line of a builder takes back (see pasteLines). */
    copyRange() {
      const lines = this.rangeInfo();
      if (!lines) return;
      PS.copyText(PS.serializeLines(lines.nodes), T('Lines copied'));
    }

    removeRange() {
      const lines = this.rangeInfo();
      if (!lines) return;
      const neighbour = lines.array[lines.to + 1] || lines.array[lines.from - 1] || lines.parent;
      this.mutate(() => {
        lines.array.splice(lines.from, lines.nodes.length);
        this.selected = null;
        if (neighbour) this.focusNew(neighbour, 'end');
      });
      if (!neighbour) this.captionInput.focus();
    }

    rangeMenu() {
      const menu = new Menu();
      const item = (title, icon, run, hint) => menu.addItem((entry) => {
        entry.setTitle(hint ? `${title}  ${hint}` : title).setIcon(icon).onClick(run);
      });
      item(T('Move lines up'), 'arrow-up', () => this.moveRange(-1), `${ALT}↑`);
      item(T('Move lines down'), 'arrow-down', () => this.moveRange(1), `${ALT}↓`);
      item(T('Indent lines'), 'indent', () => this.indentRange(), 'Tab');
      item(T('Outdent lines'), 'outdent', () => this.outdentRange(), `${SHIFT}Tab`);
      menu.addSeparator();
      item(T('Copy lines'), 'clipboard-copy', () => this.copyRange(), `${MOD}C`);
      item(T('Duplicate lines'), 'copy', () => this.duplicateRange(), `${MOD}${SHIFT}D`);
      item(T('Delete lines'), 'trash-2', () => this.removeRange(), `${MOD}${SHIFT}K`);
      return menu;
    }

    /**
     * Enter inside a line: what follows the caret becomes the next line, a trailing
     * comment with it. At the very start an empty line opens above. False when the
     * caret is at the end, or the cut would go through LaTeX.
     */
    splitLine(row, input) {
      const { node } = row;
      const info = this.index.get(node.id);
      const at = input.selectionStart;
      if (!info || row.kind !== 'node' || at !== input.selectionEnd || !input.value.slice(at).trim()) return false;
      const before = input.value.slice(0, at).trimEnd();
      const after = input.value.slice(at).trimStart();
      if (!before) {
        this.mutate(() => {
          info.array.splice(info.index, 0, newNode('state'));
          this.focusNew(node, 0);
        });
        return true;
      }
      const depth = before.replace(/\\./g, '').split('').reduce((n, ch) => n + (ch === '{' ? 1 : ch === '}' ? -1 : 0), 0);
      const dollars = before.replace(/\\./g, '').split('$').length - 1;
      if (hasTex(input.value) && (depth !== 0 || dollars % 2)) return false;
      this.mutate(() => {
        const next = newNode(node.type);
        const math = node.type === 'state';
        const mathOf = (text) => !node.textProse && !hasCjk(text);
        next.text = math ? PS.normalizeOperators(after) : after;
        node.text = math ? PS.normalizeOperators(before) : before;
        if (math) {
          next.textMath = mathOf(after);
          node.textMath = mathOf(before);
          if (node.textProse) next.textProse = true;
        }
        if (node.comment != null) {
          next.comment = node.comment;
          delete node.comment;
        }
        info.array.splice(info.index + 1, 0, next);
        this.focusNew(next, 0);
      });
      return true;
    }

    /*
     * Enter: an empty last line leaves its block (like a list in a Markdown editor);
     * a bare keyword line (`else`, `repeat`, `return`, `end if`) becomes what it says;
     * then a new line inside a block head, after anything else.
     */
    pressEnter(row, input, shift) {
      const { node } = row;
      const key = fieldKeyOf(input);
      const info = this.index.get(node.id);
      if (!shift && key === 'text' && ['state', 'comment', 'statex'].includes(node.type) && this.splitLine(row, input)) return;
      if (node.type === 'state' && row.kind === 'node' && key === 'text' && info) {
        const value = input.value;
        if (!value.trim() && node.comment == null && info.parent && info.index === info.array.length - 1 && !shift) {
          this.outdent(node);
          return;
        }
        if (BARE_KEYWORD.test(value)) {
          const typed = PS.typedLine(value, { final: true });
          if (typed && this.applyTyped(node, typed, { enter: true })) return;
        }
      }
      // `if x > 0 then`, `while (i < n) {`: drop what other dialects put around a condition.
      const holder = key === 'cond' && node.type === 'if' ? node.branches[Number.isInteger(row.slot) ? row.slot : 0]
        : (key === 'cond' || key === 'until' || key === 'init' || key === 'bound' || key === 'value') ? node : null;
      if (holder && typeof holder[key] === 'string') {
        const clean = PS.cleanCondition(holder[key]);
        if (clean !== holder[key].trim()) {
          holder[key] = clean;
          // `i > 0 时`: the Chinese word that made it plain text is gone.
          if (!holder[`${key}Prose`] && clean) holder[`${key}Math`] = !hasCjk(clean);
        }
      }
      if (PS.isContainer(node) && row.kind !== 'until' && !shift) this.addInside(node, row.slot);
      else this.addAfter(node);
    }

    /*
     * Backspace at the very start of a field: an empty line goes away (focus moves
     * up); a block head whose keyword was a mistake becomes a plain line again,
     * its own lines following it.
     */
    pressBackspace(row, input) {
      if (input.selectionStart !== 0 || input.selectionEnd !== 0) return false;
      const { node } = row;
      const key = fieldKeyOf(input);
      const info = this.index.get(node.id);
      if (!info || row.kind !== 'node') return false;
      if (node.type === 'state') {
        if (key !== 'text' || input.value !== '' || node.comment != null) return false;
        const inputs = Array.from(this.listEl.querySelectorAll('input.pb-input:not(.pb-comment-input)'));
        const previous = inputs[inputs.indexOf(input) - 1];
        this.mutate(() => {
          info.array.splice(info.index, 1);
          if (previous) {
            this.pendingFocus = previous.dataset.focus;
            this.pendingCaret = 'end';
          }
        });
        if (!previous) this.captionInput.focus();
        return true;
      }
      const field = {
        if: 'cond', while: 'cond', for: 'init', return: 'text', print: 'text', require: 'text', ensure: 'text', switch: 'cond', case: 'value',
      }[node.type];
      if (!field || key !== field) return false;
      if (node.type === 'if' && (node.branches.length > 1 || node.elseBody)) return false;
      const source = node.type === 'if' ? node.branches[0] : node;
      let text = source[field] || '';
      if (node.type === 'for' && !node.all && node.bound) text = `${text} ${node.downto ? 'downto' : 'to'} ${node.bound}`;
      this.mutate(() => {
        const statement = PS.node('state', { text, textMath: source[`${field}Math`] !== false });
        if (node.comment != null) statement.comment = node.comment;
        const children = PS.isContainer(node) ? PS.childLists(node).flat() : [];
        info.array.splice(info.index, 1, statement, ...children);
        this.focusNew(statement, 0);
      });
      return true;
    }

    /* ---- typing shortcuts ---- */

    /**
     * A field was edited: store it, then apply typing shortcuts. Returns true when
     * a shortcut restructured the tree (the row has been re-rendered).
     */
    fieldInput(row, target, part, value, previous, composing) {
      if (part.math) {
        target[part.key] = normalizeField(part.key, value);
        // Decided from the current text each time, so clearing the field or a stray CJK
        // character does not lock it into plain text; only source prose stays prose.
        if (!target[`${part.key}Prose`]) target[`${part.key}Math`] = !hasCjk(value);
      } else {
        target[part.key] = value;
      }
      if (composing) return false;
      return this.typedShortcut(row, target, part, value, previous);
    }

    /**
     * Shortcuts fire once, when the text first takes their shape (so editing an
     * older line that happens to start with "for" changes nothing):
     * - a keyword at the start of a plain line makes the block (`if `, `while `,
     *   `for `, `for each `, `repeat `, `return `, `procedure `, `// ` …);
     * - `else …` / `else if …` join the if above, `until …` closes the repeat;
     * - ` to ` / ` downto ` splits a for head, `in` / `each` makes it a for-each;
     * - `(` after a procedure name moves on to its arguments;
     * - the `)` that ends those arguments is already drawn after the box, so it is not added;
     * - ` // ` starts the trailing comment.
     */
    typedShortcut(row, target, part, value, previous) {
      const { node } = row;
      const fresh = (pattern) => pattern.test(value) && !pattern.test(previous);
      const COMMENT_AT = /\s\/\/(?:\s|$)/;
      if (part.math && row.comment && fresh(COMMENT_AT)) {
        const at = value.search(COMMENT_AT);
        const text = value.slice(0, at).trimEnd();
        const note = value.slice(at).replace(/^\s*\/\/\s?/, '');
        this.mutate(() => {
          target[part.key] = normalizeField(part.key, text);
          row.comment.target[row.comment.key] = note;
          const id = this.commentKey(row);
          this.openComments.add(id);
          this.pendingFocus = `comment:${id}`;
          this.pendingCaret = 'end';
        });
        return true;
      }
      if (node.type === 'state' && part.key === 'text' && row.kind === 'node') {
        const typed = PS.typedLine(value);
        return typed && !PS.typedLine(previous) ? this.applyTyped(node, typed) : false;
      }
      if (node.type === 'for' && part.key === 'init') {
        // `for (int i = 0; i < n; i++)` (C) or `for i in range(1, n)` (Python), once complete:
        // a counting loop with CLRS bounds.
        const counted = (text) => /\)\s*$/.test(text) && /;|\brange\s*\(/.test(text) && PS.splitForHead(text).fields.split;
        if (counted(value) && !counted(previous)) {
          const head = PS.splitForHead(value);
          this.mutate(() => {
            Object.assign(node, {
              all: false,
              init: PS.normalizeOperators(head.fields.init),
              initMath: true,
              bound: PS.normalizeOperators(head.fields.bound),
              boundMath: true,
              downto: !!head.fields.downto,
            });
            this.pendingFocus = `${node.id}::bound`;
            this.pendingCaret = 'end';
          });
          return true;
        }
      }
      if (node.type === 'for' && !node.all && part.key === 'init') {
        if (fresh(/^\s*(?:each|all)\s/i) || fresh(/^[^\s=]+\s+(?:in|∈)\s/i)) {
          const head = PS.splitForHead(value);
          this.mutate(() => {
            Object.assign(node, { all: true, bound: '', downto: false, init: PS.normalizeOperators(head.fields.init), initMath: !hasCjk(value) });
            this.focusNew(node, 'end');
          });
          return true;
        }
        if (fresh(/\s(?:to|downto)\s/i)) {
          const head = PS.splitForHead(value);
          if (head.kind !== 'for' || !head.fields.split) return false;
          this.mutate(() => {
            Object.assign(node, { init: PS.normalizeOperators(head.fields.init), initMath: !hasCjk(head.fields.init), downto: head.fields.downto });
            if (head.fields.bound) Object.assign(node, { bound: PS.normalizeOperators(head.fields.bound), boundMath: !hasCjk(head.fields.bound) });
            this.pendingFocus = `${node.id}::bound`;
            this.pendingCaret = 'end';
          });
          return true;
        }
      }
      if ((node.type === 'function' || node.type === 'call') && part.key === 'name' && fresh(/\(/)) {
        const signature = PS.splitSignature(value);
        this.mutate(() => {
          node.name = signature.name;
          if (signature.args) Object.assign(node, { args: PS.normalizeOperators(signature.args), argsMath: !hasCjk(signature.args) });
          this.pendingFocus = `${node.id}::args`;
          this.pendingCaret = 'end';
        });
        return true;
      }
      if ((node.type === 'function' || node.type === 'call') && part.key === 'args' && value === `${previous})`
        && value.split(')').length > value.split('(').length) {
        this.mutate(() => {
          node.args = previous;
          this.pendingFocus = `${node.id}::args`;
          this.pendingCaret = 'end';
        });
        return true;
      }
      return false;
    }

    /** The if an `else` / `else if` typed on this line belongs to, or null. */
    ifAbove(info) {
      const before = info.index > 0 ? info.array[info.index - 1] : null;
      if (before && before.type === 'if') return before.elseBody ? null : { node: before, inside: false };
      const { parent } = info;
      // Still inside the if's last branch (Enter there makes the new line inside):
      // the line and the lines below it move into the new branch.
      if (parent && parent.type === 'if' && !parent.elseBody
        && info.array === parent.branches[parent.branches.length - 1].body) return { node: parent, inside: true };
      return null;
    }

    /** Turn a plain line into what a typed keyword says. False when it does not fit here. */
    applyTyped(node, typed, { enter = false } = {}) {
      const info = this.index.get(node.id);
      if (!info) return false;
      const carry = node.comment;
      const fields = typed.fields || {};

      if (typed.kind === 'else' || typed.kind === 'elseif') {
        const host = this.ifAbove(info);
        if (!host) return false;
        const ifNode = host.node;
        this.mutate(() => {
          const followers = (host.inside ? info.array.splice(info.index) : info.array.splice(info.index, 1)).slice(1);
          if (typed.kind === 'else') {
            const rest = String(fields.rest || '');
            const first = rest.trim() ? PS.statementNode(rest) : newNode('state');
            ifNode.elseBody = [first, ...followers];
            if (carry != null) ifNode.elseComment = carry;
            this.focusNew(first, 'end');
          } else {
            const branch = { cond: PS.normalizeCondition(fields.cond || ''), condMath: !hasCjk(fields.cond), body: followers };
            if (carry != null) branch.comment = carry;
            ifNode.branches.push(branch);
            this.selected = { id: ifNode.id, slot: ifNode.branches.length - 1 };
            this.pendingFocus = `${ifNode.id}:${ifNode.branches.length - 1}:cond`;
            this.pendingCaret = 'end';
          }
          this.collapsed.delete(ifNode.id);
        });
        return true;
      }

      if (typed.kind === 'until') {
        const { parent } = info;
        if (!parent || parent.type !== 'repeat' || info.array !== parent.body) return false;
        const owner = this.index.get(parent.id);
        this.mutate(() => {
          const followers = info.array.splice(info.index).slice(1);
          Object.assign(parent, { until: PS.normalizeCondition(fields.cond || ''), untilMath: !hasCjk(fields.cond) });
          if (carry != null) parent.untilComment = carry;
          owner.array.splice(owner.index + 1, 0, ...followers);
          this.pendingFocus = `${parent.id}:until:until`;
          this.pendingCaret = 'end';
        });
        return true;
      }

      if (typed.kind === 'end') {
        // `end`, `end if`, `}`: this line (now empty) and the ones below leave the block.
        if (!info.parent) return false;
        this.mutate(() => {
          Object.assign(node, { text: '', textMath: true });
          delete node.textProse;
          const owner = this.index.get(info.parent.id);
          owner.array.splice(owner.index + 1, 0, ...info.array.splice(info.index));
          this.focusNew(node, 'end');
        });
        return true;
      }

      if (typed.kind === 'comment') {
        // `// note` at the start of a line: this line becomes a comment line.
        this.mutate(() => {
          Object.assign(node, { text: '', textMath: true, comment: fields.text || '' });
          delete node.textProse;
          const id = this.commentKey({ node, comment: { key: 'comment' } });
          this.openComments.add(id);
          this.pendingFocus = `comment:${id}`;
          this.pendingCaret = 'end';
        });
        return true;
      }

      const replacement = PS.nodeFromTyped(typed);
      if (!replacement) return false;
      this.mutate(() => {
        if (carry != null && replacement.type !== 'comment') replacement.comment = carry;
        if (replacement.type === 'case' && info.parent && info.parent.type === 'case') {
          // `case 2:` typed inside the case above starts the next case of the same switch,
          // taking the lines below it along.
          const owner = this.index.get(info.parent.id);
          replacement.body.push(...info.array.splice(info.index).slice(1));
          owner.array.splice(owner.index + 1, 0, replacement);
        } else {
          info.array.splice(info.index, 1, replacement);
        }
        const fieldless = replacement.type === 'break' || replacement.type === 'continue';
        const headless = replacement.type === 'repeat' || replacement.type === 'loop' || (replacement.type === 'case' && replacement.default);
        if (headless || (replacement.type === 'case' && fields.rest)) {
          // No condition to type yet (or one already given): straight to the first line.
          const rest = String(fields.rest || '');
          const first = rest.trim() ? PS.lineNode(rest) : newNode('state');
          replacement.body.unshift(first);
          this.focusNew(first, 'end');
        } else if (enter || fieldless) {
          // Enter on `return` / `break`: next line; on a block head: its first line.
          const next = newNode('state');
          if (PS.isContainer(replacement)) replacement.body.push(next);
          else info.array.splice(info.index + 1, 0, next);
          this.focusNew(next);
        } else if (replacement.type === 'for' && !replacement.all && fields.split) {
          this.selected = { id: replacement.id };
          this.pendingFocus = `${replacement.id}::bound`;
          this.pendingCaret = 'end';
        } else {
          this.focusNew(replacement, 'end');
        }
      });
      return true;
    }

    /* ---- paste ---- */

    /**
     * Pasting several lines (plain pseudocode in any common style, or LaTeX)
     * builds them as rows: replacing an empty line, else after this one (inside
     * the branch for an else-if / else row). Single lines paste as text.
     */
    pasteLines(row, text) {
      if (!/\n/.test(String(text || '').trim())) return false;
      const parsed = PS.parsePasted(text);
      if (!parsed.nodes.length) return false;
      if (parsed.latex) markSourceProse(parsed.nodes);
      const info = row ? this.index.get(row.node.id) : null;
      this.mutate(() => {
        if (parsed.caption && !this.model.caption) {
          this.model.caption = parsed.caption;
          this.captionInput.value = parsed.caption;
        }
        if (!info) this.model.nodes.push(...parsed.nodes);
        else if (row.kind === 'branch' || row.kind === 'else') PS.slotBody(row.node, row.slot).unshift(...parsed.nodes);
        else if (row.node.type === 'state' && !String(row.node.text || '').trim() && row.node.comment == null) {
          info.array.splice(info.index, 1, ...parsed.nodes);
        } else {
          info.array.splice(info.index + 1, 0, ...parsed.nodes);
        }
        this.focusNew(parsed.nodes[parsed.nodes.length - 1], 'end');
      });
      return true;
    }

    focusNeighbour(input, step) {
      const inputs = Array.from(this.listEl.querySelectorAll('input.pb-input:not(.pb-comment-input)'));
      const current = input.classList.contains('pb-comment-input')
        ? inputs.indexOf(input.closest('.pb-row').querySelector('input.pb-input'))
        : inputs.indexOf(input);
      const next = inputs[current + step];
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    }

    /* ---- tree rendering ---- */

    buildIndex() {
      this.index.clear();
      PS.walk(this.model.nodes, (node, array, index, parent) => {
        this.index.set(node.id, { node, array, index, parent });
      });
    }

    select(id, slot) {
      this.selected = id ? { id, slot: parseSlot(slot) } : null;
      this.listEl.querySelectorAll('.pb-row').forEach((element) => {
        element.toggleClass('pb-selected', !!this.selected
          && element.dataset.id === this.selected.id
          && parseSlot(element.dataset.slot) === this.selected.slot);
      });
    }

    renderTree() {
      this.buildIndex();
      if (this.selected && !this.index.has(this.selected.id)) this.selected = null;
      const scroll = this.listEl.scrollTop;
      this.oldRows = this.rows || new Map();
      this.rows = new Map();
      const order = [];
      this.order = order; // filled by renderRow
      if (!this.model.nodes.length) {
        const empty = createDiv({
          cls: 'pb-empty',
          text: T('Empty. Click here (or press Enter in the title) and start typing: if x > 0, for i = 1 to n, return x … — or paste pseudocode (Python, C, CLRS or LaTeX).'),
        });
        empty.addEventListener('click', () => this.focusFirstLine());
        order.push(empty);
      }
      this.renderNodes(this.model.nodes, 0);
      // Only the rows that changed touch the page.
      const wanted = new Set(order);
      Array.from(this.listEl.children).forEach((element) => {
        if (!wanted.has(element)) element.remove();
      });
      let at = this.listEl.firstElementChild;
      order.forEach((element) => {
        if (element === at) at = at.nextElementSibling;
        else this.listEl.insertBefore(element, at);
      });
      this.listEl.scrollTop = scroll;
      if (this.selected) this.select(this.selected.id, this.selected.slot);
      else this.select(null);
      this.showRange();
      if (this.pendingFocus) {
        const key = this.pendingFocus;
        this.pendingFocus = null;
        const caret = this.pendingCaret;
        this.pendingCaret = null;
        const input = this.listEl.querySelector(`[data-focus="${CSS.escape(key)}"]`);
        if (input) {
          input.focus();
          const { id, slot } = input.closest('.pb-row').dataset;
          this.select(id, slot); // no focus event when it had the focus already
          // A position (or 'end') keeps typing flowing; a new empty field is selected.
          if (caret != null && input.setSelectionRange) {
            const at = caret === 'end' ? input.value.length : Math.min(caret, input.value.length);
            input.setSelectionRange(at, at);
          } else if (input.select) input.select();
          input.scrollIntoView({ block: 'nearest' });
        }
      }
      this.pendingCaret = null;
      this.updateHint();
    }

    renderNodes(nodes, depth) {
      for (const node of nodes) this.renderNode(node, depth);
    }

    renderNode(node, depth) {
      const collapsed = this.collapsed.has(node.id);
      switch (node.type) {
        case 'if':
          node.branches.forEach((branch, index) => {
            if (collapsed && index > 0) return;
            this.renderRow({
              node, depth, slot: index, kind: index === 0 ? 'node' : 'branch',
              chip: index === 0 ? 'if' : 'else if',
              target: branch,
              parts: [field('cond', T('condition, e.g. x == NIL'))],
              comment: index === 0 ? { target: node, key: 'comment' } : { target: branch, key: 'comment' },
            });
            if (!collapsed) this.renderNodes(branch.body, depth + 1);
          });
          if (node.elseBody && !collapsed) {
            this.renderRow({
              node, depth, slot: 'else', kind: 'else', chip: 'else', parts: [],
              comment: { target: node, key: 'elseComment' },
            });
            this.renderNodes(node.elseBody, depth + 1);
          }
          return;

        case 'repeat':
          this.renderRow({ node, depth, chip: 'repeat', parts: [], comment: { target: node, key: 'comment' } });
          if (!collapsed) {
            this.renderNodes(node.body, depth + 1);
            this.renderRow({
              node, depth, kind: 'until', slot: 'until', chip: 'until',
              parts: [field('until', T('condition, e.g. m == 9'))],
              comment: { target: node, key: 'untilComment' },
            });
          }
          return;

        default: {
          const spec = ROWS[specKey(node)] || ROWS.raw;
          this.renderRow({
            node, depth, chip: spec.chip, parts: spec.parts,
            comment: spec.noComment ? null : { target: node, key: 'comment' },
          });
          if (PS.isContainer(node) && !collapsed) this.renderNodes(node.body, depth + 1);
        }
      }
    }

    /**
     * One editor row. `target` holds the edited fields (the node, or an if
     * branch); `slot` says which if segment the row heads.
     */
    renderRow({ node, depth, chip, parts, slot, kind = 'node', target = node, comment }) {
      const key = `${node.id}:${kind}:${slot != null ? slot : ''}`;
      const meta = metaAccess({ node, slot, kind });
      const shown = JSON.stringify([
        node.type, depth, chip, parts, this.collapsed.has(node.id),
        parts.map((part) => (part.select ? target[part.select] || false : 0)),
        meta.holder[PS.metaKey(meta.prefix, 'mark')], meta.holder[PS.metaKey(meta.prefix, 'label')],
        !!comment && (comment.target[comment.key] != null || this.openComments.has(this.commentKey({ node, slot, comment }))),
      ]);
      const old = this.oldRows.get(key);
      if (old && old.shown === shown && old.row.node === node && old.target === target
        && old.row.inputs.every(([input, holder, name]) => input.value === (holder[name] || ''))) {
        old.row.element.removeClass('pb-dragging', 'pb-drop-before', 'pb-drop-after', 'pb-drop-inside');
        this.rows.set(key, old);
        this.order.push(old.row.element);
        return old.row.element;
      }
      const element = createDiv('pb-row');
      this.order.push(element);
      element.dataset.id = node.id;
      element.dataset.kind = kind;
      if (slot != null) element.dataset.slot = String(slot);
      element.setCssProps({ '--pb-depth': String(depth) });
      const row = { node, slot, kind, comment, element, inputs: [] }; // inputs: [element, object, key]
      this.rows.set(key, { row, target, shown });

      const handle = element.createEl('span', {
        cls: 'pb-drag',
        text: '⠿',
        attr: { draggable: 'true', 'aria-label': T('Drag to reorder') },
      });
      this.bindDrag(handle, element, row);

      const container = PS.isContainer(node) && kind === 'node';
      if (container) {
        const collapsed = this.collapsed.has(node.id);
        const toggle = element.createEl('button', {
          cls: 'pb-toggle clickable-icon',
          attr: { type: 'button', 'aria-label': T(collapsed ? 'Expand' : 'Collapse') },
        });
        setIcon(toggle, collapsed ? 'chevron-right' : 'chevron-down');
        toggle.addEventListener('click', (event) => {
          event.stopPropagation();
          if (collapsed) this.collapsed.delete(node.id);
          else this.collapsed.add(node.id);
          this.renderTree();
        });
      } else {
        element.createSpan('pb-toggle-spacer');
      }

      element.createSpan({ cls: `pb-chip pb-chip-${kind === 'node' ? node.type : kind}`, text: chip });
      const { holder, prefix } = metaAccess(row);
      if (holder[PS.metaKey(prefix, 'mark')]) element.addClass('pb-marked');
      const label = holder[PS.metaKey(prefix, 'label')];
      if (label) element.setAttribute('title', T(`Label: ${label} (\\ref{${label}} shows this line's number)`));
      const fields = element.createDiv('pb-fields');
      parts.forEach((part) => this.renderPart(fields, row, target, part));
      if (comment) this.renderComment(fields, row);

      this.renderActions(element, row);
      element.addEventListener('click', () => this.select(node.id, slot));
      element.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        if (this.inRange(node.id)) {
          this.showMenu(this.rangeMenu(), event);
          return;
        }
        this.select(node.id, slot);
        this.showMenu(this.rowMenu(row), event);
      });
      return element;
    }

    renderPart(parent, row, target, part) {
      if (typeof part === 'string') {
        parent.createSpan({ cls: 'pb-word', text: part });
        return;
      }
      if (part.select) {
        const select = parent.createEl('select', { cls: 'dropdown pb-select' });
        part.options.forEach(([label, value], index) => {
          const option = select.createEl('option', { text: label, value: String(index) });
          if ((target[part.select] || false) === value) option.selected = true;
        });
        select.addEventListener('change', () => {
          this.mutate(() => {
            target[part.select] = part.options[Number(select.value)][1];
          });
        });
        return;
      }

      const focusKey = `${row.node.id}:${row.slot != null ? row.slot : ''}:${part.key}`;
      const input = parent.createEl('input', {
        cls: 'pb-input',
        attr: { type: 'text', placeholder: part.placeholder || '', spellcheck: 'false' },
      });
      input.value = target[part.key] || '';
      row.inputs.push([input, target, part.key]);
      input.dataset.focus = focusKey;
      if (part.key === 'name') input.addClass('pb-name');
      const markTex = () => {
        const tex = hasTex(input.value);
        input.toggleClass('pb-tex', tex);
        input.title = T(tex ? 'Contains LaTeX; kept as written' : '');
      };
      markTex();
      // The text as of the last keystroke outside an IME composition: shortcuts
      // compare against it, so they fire once, when typed.
      let settled = input.value;
      const changed = (composing) => {
        const converted = this.fieldInput(row, target, part, input.value, settled, composing);
        if (!composing) settled = input.value;
        if (converted) return;
        markTex();
        this.schedulePreview();
      };
      input.addEventListener('input', (event) => {
        this.beginTyping(focusKey);
        changed(!!event.isComposing);
      });
      input.addEventListener('compositionend', () => changed(false));
      input.addEventListener('paste', (event) => {
        const text = event.clipboardData ? event.clipboardData.getData('text/plain') : '';
        if (this.pasteLines(row, text)) event.preventDefault();
      });
    }

    commentKey(row) {
      return `${row.node.id}:${row.comment.key}:${row.slot != null ? row.slot : ''}`;
    }

    renderComment(parent, row) {
      const { target, key } = row.comment;
      const id = this.commentKey(row);
      if (target[key] == null && !this.openComments.has(id)) return;
      parent.createSpan({ cls: 'pb-word pb-comment-mark', text: '//' });
      const input = parent.createEl('input', {
        cls: 'pb-input pb-comment-input',
        attr: { type: 'text', placeholder: T('trailing comment'), spellcheck: 'false' },
      });
      input.value = target[key] || '';
      row.inputs.push([input, target, key]);
      input.dataset.focus = `comment:${id}`;
      input.addEventListener('input', () => {
        this.beginTyping(input.dataset.focus);
        target[key] = input.value;
        this.schedulePreview();
      });
    }

    toggleComment(row) {
      row.comment = row.comment || this.commentAccess(row);
      if (!row.comment) return; // comment lines have no trailing comment
      const { target, key } = row.comment;
      const id = this.commentKey(row);
      const showing = target[key] != null || this.openComments.has(id);
      if (showing && !String(target[key] || '').trim()) {
        this.openComments.delete(id);
        this.mutate(() => {
          delete target[key];
        });
        return;
      }
      this.openComments.add(id);
      this.pendingFocus = `comment:${id}`;
      this.renderTree();
    }

    /** Comment storage for a row described by node/slot/kind. */
    commentAccess({ node, slot, kind }) {
      if (node.type === 'if') {
        if (kind === 'else') return { target: node, key: 'elseComment' };
        if (Number.isInteger(slot) && slot > 0) return { target: node.branches[slot], key: 'comment' };
        return { target: node, key: 'comment' };
      }
      if (kind === 'until') return { target: node, key: 'untilComment' };
      const spec = ROWS[node.type];
      return spec && spec.noComment ? null : { target: node, key: 'comment' };
    }

    renderActions(element, row) {
      const box = element.createDiv('pb-actions');
      const button = (icon, label, handler) => {
        const control = box.createEl('button', { cls: 'clickable-icon', attr: { type: 'button', 'aria-label': label } });
        setIcon(control, icon);
        control.addEventListener('click', (event) => {
          event.stopPropagation();
          handler(event, control);
        });
      };
      if (row.kind !== 'until') {
        const inside = PS.isContainer(row.node);
        button('plus', T(inside ? 'Add statement inside (Enter)' : 'Add statement after (Enter)'), () => (
          inside ? this.addInside(row.node, row.slot) : this.addAfter(row.node)
        ));
      }
      button('more-horizontal', T('More actions'), (event, control) => {
        this.select(row.node.id, row.slot);
        this.showMenu(this.rowMenu(row), event, control);
      });
      if (row.kind !== 'until') {
        button('x', T(row.kind === 'branch' ? 'Remove branch' : row.kind === 'else' ? 'Remove else' : 'Delete'), () => this.removeRow(row));
      }
    }

    rowMenu(row) {
      const { node, slot, kind } = row;
      const menu = new Menu();
      const item = (title, icon, run, hint) => menu.addItem((entry) => {
        entry.setTitle(hint ? `${title}  ${hint}` : title).setIcon(icon).onClick(run);
      });

      if (PS.isContainer(node) && kind !== 'until') item(T('Add statement inside'), 'corner-down-right', () => this.addInside(node, slot), '↵');
      item(T('Add statement after'), 'plus', () => this.addAfter(node), PS.isContainer(node) ? `${SHIFT}↵` : '↵');
      if (node.type === 'if') {
        menu.addSeparator();
        item(T('Add else-if branch'), 'git-branch-plus', () => this.mutate(() => {
          const at = Number.isInteger(slot) ? slot + 1 : node.branches.length;
          node.branches.splice(at, 0, { cond: '', body: [] });
          this.pendingFocus = `${node.id}:${at}:cond`;
        }));
        if (!node.elseBody) item(T('Add else branch'), 'git-branch', () => this.addElse(node));
        if (kind === 'branch') item(T('Remove this branch'), 'minus', () => this.removeRow(row));
        if (kind === 'else') item(T('Remove else'), 'minus', () => this.removeRow(row));
      }
      menu.addSeparator();
      item(T('Move up'), 'arrow-up', () => this.move(node, -1), `${ALT}↑`);
      item(T('Move down'), 'arrow-down', () => this.move(node, 1), `${ALT}↓`);
      item(T('Indent'), 'indent', () => this.indent(node), 'Tab');
      item(T('Outdent'), 'outdent', () => this.outdent(node), `${SHIFT}Tab`);
      menu.addSeparator();
      if (this.commentAccess(row)) item(T('Trailing comment'), 'message-square', () => this.toggleComment(row), `${MOD}/`);
      if (node.type !== 'counter') {
        const { holder, prefix } = metaAccess(row);
        const markKey = PS.metaKey(prefix, 'mark');
        const labelKey = PS.metaKey(prefix, 'label');
        item(T(holder[markKey] ? 'Remove highlight' : 'Highlight line'), 'highlighter', () => this.mutate(() => {
          if (holder[markKey]) delete holder[markKey];
          else holder[markKey] = true;
        }));
        item(T(holder[labelKey] ? `Label: ${holder[labelKey]}…` : 'Label for \\ref…'), 'tag', () => new PromptModal(this.app, {
          title: T('Line label'),
          value: holder[labelKey] || '',
          placeholder: T('e.g. loop-test; write \\ref{loop-test} to show this line’s number'),
          onSubmit: (value) => this.mutate(() => {
            const clean = value.replace(/[{}\\\s]+/g, '-');
            if (clean) holder[labelKey] = clean;
            else delete holder[labelKey];
          }),
        }).open());
      }
      item(T('Duplicate'), 'copy', () => this.duplicate(node), `${MOD}${SHIFT}D`);
      if (kind !== 'until') item(T(kind === 'branch' ? 'Remove this branch' : kind === 'else' ? 'Remove else' : 'Delete'), 'trash-2', () => this.removeRow(row), `${MOD}${SHIFT}K`);
      return menu;
    }

    /* ---- drag and drop ---- */

    bindDrag(handle, element, row) {
      handle.addEventListener('dragstart', (event) => {
        this.dragId = row.node.id;
        if (event.dataTransfer) {
          event.dataTransfer.effectAllowed = 'move';
          try { event.dataTransfer.setData('text/plain', row.node.id); } catch (error) { /* ignore */ }
        }
        this.dragRange = this.inRange(row.node.id);
        element.addClass('pb-dragging');
      });
      handle.addEventListener('dragend', () => {
        this.dragId = null;
        element.removeClass('pb-dragging');
        this.clearDropStyles();
      });
      element.addEventListener('dragover', (event) => this.handleDragOver(event, row, element));
      element.addEventListener('dragleave', (event) => {
        if (!element.contains(event.relatedTarget)) element.removeClass('pb-drop-before', 'pb-drop-after', 'pb-drop-inside');
      });
      element.addEventListener('drop', (event) => this.handleDrop(event, row));
    }

    clearDropStyles(keepTarget = false) {
      if (!keepTarget) this.dropTarget = null;
      this.listEl.querySelectorAll('.pb-row').forEach((element) => {
        element.removeClass('pb-drop-before', 'pb-drop-after', 'pb-drop-inside');
      });
    }

    handleDragOver(event, row, element) {
      if (!this.dragId || this.dragId === row.node.id || (this.dragRange && this.inRange(row.node.id))) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
      const rect = element.getBoundingClientRect();
      const ratio = (event.clientY - rect.top) / Math.max(1, rect.height);
      let mode = ratio < 0.5 ? 'before' : 'after';
      // Branch/else/until rows only accept drops into their own segment.
      if (row.kind !== 'node') mode = row.kind === 'until' ? 'after' : 'inside';
      else if (PS.isContainer(row.node) && ratio > 0.3 && ratio < 0.7) mode = 'inside';
      this.dropTarget = { id: row.node.id, mode, slot: row.slot };
      this.clearDropStyles(true);
      element.addClass(`pb-drop-${mode}`);
    }

    handleDrop(event, row) {
      event.preventDefault();
      const target = this.dropTarget;
      const movedId = this.dragId;
      this.clearDropStyles();
      this.dragId = null;
      if (!movedId || !target || target.id !== row.node.id) return;
      const slot = target.slot === 'until' ? undefined : target.slot;
      const lines = this.dragRange ? this.rangeInfo() : null;
      const ids = lines ? lines.nodes.map((node) => node.id) : [movedId];
      if (ids.includes(row.node.id)) return;
      this.mutate(() => {
        if (!PS.reorder(this.model.nodes, ids[0], row.node.id, target.mode, slot)) return false;
        // the others follow in order
        ids.slice(1).forEach((id, k) => PS.reorder(this.model.nodes, id, ids[k], 'after'));
        this.selected = { id: movedId };
        return true;
      }, !!lines);
    }

    /* ---- structural operations ---- */

    /** Put a new node at the selection: inside a selected container, else after it. */
    insertNode(node) {
      const info = this.selected ? this.index.get(this.selected.id) : null;
      this.mutate(() => {
        if (info && PS.isContainer(info.node) && this.selected.slot !== 'until') {
          this.collapsed.delete(info.node.id);
          PS.slotBody(info.node, this.selected.slot).push(node);
        } else if (info) {
          info.array.splice(info.index + 1, 0, node);
        } else {
          this.model.nodes.push(node);
        }
        this.focusNew(node);
      });
    }

    /** Focus a node's first field after the next render (`caret`: a position or 'end'). */
    focusNew(node, caret) {
      this.selected = { id: node.id };
      // Blocks without a field of their own (loop, default) start at their first line.
      if ((node.type === 'loop' || (node.type === 'case' && node.default)) && node.body.length) {
        this.focusNew(node.body[0], caret);
        return;
      }
      const first = {
        if: '0:cond', while: ':cond', for: ':init', repeat: 'until:until', function: ':name', call: ':name',
        switch: ':cond', case: ':value', counter: ':value',
      }[node.type] || ':text';
      this.pendingFocus = `${node.id}:${first}`;
      this.pendingCaret = caret == null ? null : caret;
    }

    addInside(node, slot) {
      const child = newNode('state');
      this.mutate(() => {
        this.collapsed.delete(node.id);
        PS.slotBody(node, slot).unshift(child);
        this.focusNew(child);
      });
    }

    addAfter(node) {
      const info = this.index.get(node.id);
      if (!info) return;
      const sibling = newNode('state');
      this.mutate(() => {
        info.array.splice(info.index + 1, 0, sibling);
        this.focusNew(sibling);
      });
    }

    addElse(node) {
      this.mutate(() => {
        node.elseBody = [newNode('state')];
        this.focusNew(node.elseBody[0]);
      });
    }

    duplicate(node) {
      const info = this.index.get(node.id);
      if (!info) return;
      this.mutate(() => {
        const copy = cloneNode(node);
        info.array.splice(info.index + 1, 0, copy);
        this.selected = { id: copy.id };
      });
    }

    move(node, direction) {
      const info = this.index.get(node.id);
      if (!info) return;
      const target = info.index + direction;
      if (target < 0 || target >= info.array.length) return;
      this.keepFocus();
      this.mutate(() => {
        const [moved] = info.array.splice(info.index, 1);
        info.array.splice(target, 0, moved);
      });
    }

    indent(node) {
      const info = this.index.get(node.id);
      const previous = info && info.index > 0 ? info.array[info.index - 1] : null;
      if (!previous || !PS.isContainer(previous)) return;
      this.keepFocus();
      this.mutate(() => {
        info.array.splice(info.index, 1);
        this.collapsed.delete(previous.id);
        PS.bodyOf(previous).push(node);
      });
    }

    /**
     * Move a line out of its block, right after the block. The lines below it in
     * the same body come along (as when dedenting a run of lines in an editor), so
     * the text keeps its order: while { A; X; B } → while { A }; X; B.
     */
    outdent(node) {
      const info = this.index.get(node.id);
      const owner = info && info.parent ? this.index.get(info.parent.id) : null;
      if (!owner) return;
      this.keepFocus();
      this.mutate(() => {
        const moved = info.array.splice(info.index);
        owner.array.splice(owner.index + 1, 0, ...moved);
      });
    }

    /** Delete a node, or the if segment (else-if / else) a row heads. */
    removeRow(row) {
      const { node, slot, kind } = row;
      // The until line belongs to its loop: deleting it alone means nothing, and the whole loop was not asked for.
      if (kind === 'until') return;
      if (kind === 'branch') {
        this.mutate(() => { node.branches.splice(slot, 1); });
        return;
      }
      if (kind === 'else') {
        this.mutate(() => { node.elseBody = null; });
        return;
      }
      const info = this.index.get(node.id);
      if (!info) return;
      // Keep the keyboard flowing: focus the row that takes this one's place.
      const neighbour = info.array[info.index + 1] || info.array[info.index - 1] || info.parent;
      this.mutate(() => {
        info.array.splice(info.index, 1);
        if (this.selected && this.selected.id === node.id) this.selected = null;
        if (neighbour) {
          const input = this.listEl.querySelector(`.pb-row[data-id="${neighbour.id}"] input.pb-input`);
          if (input) this.pendingFocus = input.dataset.focus;
        }
      });
    }

    /** After a move or indent: the same field, the caret where it was. */
    keepFocus() {
      const active = activeDoc().activeElement;
      if (active && active.dataset && active.dataset.focus) {
        this.pendingFocus = active.dataset.focus;
        if (typeof active.selectionStart === 'number') this.pendingCaret = active.selectionStart;
      }
    }

    /* ---- preview and saving ---- */

    schedulePreview() {
      clearTimeout(this.previewTimer);
      this.previewTimer = setTimeout(() => this.renderPreview(), 120);
    }

    async renderPreview() {
      const token = ++this.previewToken;
      const latex = PS.serializeLatex(this.model);
      this.latexEl.setText(latex);
      const component = new Component();
      component.load();
      const holder = createDiv();
      try {
        // Same path as a saved block: LaTeX → AST → DOM.
        const block = PS.renderBlock(PS.parseLatex(latex), this.settings);
        holder.appendChild(block);
        await PS.typesetMath(this.app, block, this.sourcePath, component);
      } catch (error) {
        holder.replaceChildren();
        holder.createDiv({ cls: 'pb-error', text: T(`Render failed: ${error.message}`) });
      }
      // A newer render started meanwhile: drop this one.
      if (token !== this.previewToken) {
        component.unload();
        return;
      }
      this.previewEl.replaceChildren(...holder.childNodes);
      if (this.previewComponent) this.previewComponent.unload();
      this.previewComponent = component;
    }

    validate() {
      let problem = null;
      PS.walk(this.model.nodes, (node) => {
        if (problem) return;
        if (node.type === 'function' && !String(node.name || '').trim()) problem = { node, message: T('Procedure name is required') };
        if (node.type === 'call' && !String(node.name || '').trim()) problem = { node, message: T('Call needs a procedure name') };
      });
      return problem;
    }

    async save() {
      if (this.saving) return; // a second click while the note is being written
      this.saving = true;
      try {
        await this.trySave();
      } finally {
        this.saving = false;
      }
    }

    async trySave() {
      const problem = this.validate();
      if (problem) {
        new Notice(problem.message);
        this.collapsed.clear();
        this.selected = { id: problem.node.id };
        this.pendingFocus = `${problem.node.id}::name`;
        this.renderTree();
        return;
      }
      if (!this.isDirty()) {
        this.closeNow();
        return;
      }
      try {
        await this.onSave(PS.serializeLatex(this.model));
      } catch (error) {
        new Notice(T(`Save failed: ${error.message}`));
        return;
      }
      this.closeNow();
    }
  }

  /** Which field an input edits: `text`, `cond`, `init` … or `comment`. */
  function fieldKeyOf(input) {
    const focus = (input && input.dataset && input.dataset.focus) || '';
    return focus.startsWith('comment:') ? 'comment' : focus.split(':').pop();
  }

  /** Keyword lines that only mean something once Enter ends them. */
  const BARE_KEYWORD = /^\s*(?:\}\s*)?(?:else(?:\s*if)?|elseif|elif|elsif|repeat|loop|do|default|otherwise|return|break|continue|end(?:\s+\w+)?|endif|endwhile|endfor|endloop|fi|od|done|\}|否则|重复|循环|跳出(?:循环)?|中断|继续|返回|其他情况|结束(?:如果|循环|过程|函数|算法)?)\s*[:：{;]?\s*$/i;

  /** The ROWS layout of a node. */
  function specKey(node) {
    if (node.type === 'for') return node.all ? 'forall' : node.parallel ? 'parfor' : 'for';
    if (node.type === 'case') return node.default ? 'default' : 'case';
    return node.type;
  }

  /** Where a row's label and highlight live (see PS.metaKey). */
  function metaAccess({ node, slot, kind }) {
    if (node.type === 'if' && kind === 'else') return { holder: node, prefix: 'else' };
    if (node.type === 'if' && Number.isInteger(slot) && slot > 0) return { holder: node.branches[slot], prefix: '' };
    if (kind === 'until') return { holder: node, prefix: 'until' };
    return { holder: node, prefix: '' };
  }

  function parseSlot(value) {
    if (value == null || value === '') return undefined;
    return /^\d+$/.test(value) ? Number(value) : value;
  }

  PS.BuilderModal = BuilderModal;
  PS.PromptModal = PromptModal;
  PS.builderHint = hintFor;
  PS.ConfirmModal = ConfirmModal;
})(PS);

/*
 * Pseudocode Suite — plugin entry.
 */

const DEFAULT_SETTINGS = {
  lineNumbers: true,
  indentSize: '1.2em',
  commentDelimiter: '//',
  builderTips: true,
};

const CSS_LENGTH = /^\d*\.?\d+(?:em|rem|px|ch|pt)$/;

/* ---------------- fences ---------------- */

// Quote marks and list marks may stand before the fence: `> - ```pseudo`.
const FENCE_LEAD = /^((?:[ \t]*>)*[ \t]*(?:(?:[-*+]|\d{1,9}[.)])[ \t]+)*)(`{3,}|~{3,})(.*)$/;

/** What the lines below carry when the first one starts with `lead`: spaces stand for a list mark. */
function continuation(lead) {
  const prefix = lead.replace(/(?:[-*+]|\d{1,9}[.)])(?=[ \t])/g, (mark) => ' '.repeat(mark.length));
  return prefix.endsWith('>') ? `${prefix} ` : prefix;
}

// The quote and list marks a line starts with.
const LINE_LEAD = /^(?:[ \t]*>)*[ \t]*(?:(?:[-*+]|\d{1,9}[.)])[ \t]+)*/;

/** The column behind the `>` marks a line starts with, when `ch` is in front of it. */
const behindMarks = (line, ch) => Math.max(ch, (line.match(/^(?:[ \t]*>)+ ?/) || [''])[0].length);

/**
 * A selection as plain code: { from, text }. Inside a callout the `>` marks of its lines are not
 * part of the code, and a selection that starts in front of them starts behind them instead.
 */
function unquoted(firstLine, from, selection) {
  const marks = firstLine.match(/^(?:[ \t]*>)* ?/)[0];
  const depth = (marks.match(/>/g) || []).length;
  if (!depth) return { from, text: selection };
  const skip = Math.max(0, marks.length - from.ch);
  const strip = new RegExp(`^(?:[ \\t]*>){0,${depth}} ?`);
  const lines = selection.slice(skip).split('\n').map((line, index) => (index ? line.replace(strip, '') : line));
  return { from: { line: from.line, ch: from.ch + skip }, text: lines.join('\n') };
}

/**
 * A new ```pseudo block between `before` and `after`, the rest of the lines it goes between:
 * on lines of its own, and inside the callout or list item `before` belongs to.
 */
function blockBetween(before, after, latex) {
  const lead = before.match(LINE_LEAD)[0];
  const prefix = continuation(lead);
  const own = before.length > lead.length; // text in front: start a new line
  const rest = after.trim() ? `\n${prefix}${after.trimStart()}` : '';
  return `${own ? `\n${prefix}` : ''}\`\`\`pseudo\n${prefixed(latex, prefix).join('\n')}\n${prefix}\`\`\`${rest}`;
}

/**
 * Every fenced code block in `lines`: { start, end, lead, prefix, info, source }, with
 * start/end the fence lines. `lead` is what stands before the opening fence; `prefix`
 * is what the lines below carry instead: the same quote marks and indent, with spaces
 * for a list mark.
 */
function codeFences(lines) {
  const fences = [];
  for (let i = 0; i < lines.length; i++) {
    const open = lines[i].match(FENCE_LEAD);
    if (!open || (open[2][0] === '`' && open[3].includes('`'))) continue;
    const lead = open[1];
    const depth = (lead.match(/>/g) || []).length;
    const prefix = continuation(lead);
    const indent = prefix.match(/[ \t]*$/)[0].length;
    const quote = `^(?:[ \\t]*>){${depth}}`;
    const close = new RegExp(`${quote}[ \\t]*${open[2][0]}{${open[2].length},}[ \\t]*$`);
    const inQuote = new RegExp(quote);
    const strip = new RegExp(`${quote}[ \\t]{0,${indent}}`);
    let end = i + 1;
    while (end < lines.length && inQuote.test(lines[end]) && !close.test(lines[end])) end++;
    if (end >= lines.length) break; // unterminated
    if (!inQuote.test(lines[end])) { // the quote ended, and the block with it
      i = end - 1;
      continue;
    }
    fences.push({
      start: i,
      end,
      lead,
      prefix,
      info: open[3].trim(),
      source: lines.slice(i + 1, end).map((line) => line.replace(strip, '')).join('\n'),
    });
    i = end;
  }
  return fences;
}

/**
 * The code blocks of the editor's note. The command palette and the menus ask several times
 * in a row, so the answer is kept until the text changes.
 */
let scanned = { text: '', fences: [] };
function editorFences(editor) {
  const text = editor.getValue();
  if (text !== scanned.text) {
    scanned = { text, fences: /```|~~~/.test(text) ? codeFences(text.split(/\r?\n/)) : [] };
  }
  return scanned.fences;
}

/** The ```pseudo blocks. */
const scanFences = (lines) => codeFences(lines).filter((fence) => fence.info === 'pseudo');

const sameSource = (a, b) => String(a || '').replace(/\s+/g, ' ').trim() === String(b || '').replace(/\s+/g, ' ').trim();

/** The fence holding `source`, preferring the one at (or nearest) `hint`. */
function locateFence(lines, source, hint) {
  const matches = scanFences(lines).filter((fence) => sameSource(fence.source, source));
  if (!matches.length) return null;
  if (!Number.isInteger(hint)) return matches[0];
  return matches.reduce((best, fence) => (Math.abs(fence.start - hint) < Math.abs(best.start - hint) ? fence : best));
}

/** The code block of any language around `line`, with its `language`; null when there is none. */
function codeFenceAt(lines, line, fences = codeFences(lines)) {
  const fence = fences.find((candidate) => candidate.start <= line && line <= candidate.end);
  return fence ? Object.assign({}, fence, { language: fence.info.split(/\s/)[0].toLowerCase() }) : null;
}

/** Replacement lines for a fence's content, re-applying its prefix. */
function prefixed(latex, prefix) {
  return latex.split('\n').map((line) => (line || !prefix.trim() ? prefix + line : prefix.replace(/[ \t]+$/, '')));
}

/* ---------------- settings ---------------- */

class SettingsTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    const { settings } = this.plugin;

    const intro = containerEl.createDiv('ps-settings-intro');
    intro.createEl('p', { text: T('Write pseudocode in a ```pseudo code block, or build one without writing LaTeX:') });
    const steps = intro.createEl('ul');
    [
      T('Run “Insert pseudocode block” from the command palette (or the ribbon) to open the builder.'),
      T('In the builder, type a line such as “if x > 0” or “for i = 1 to n” and it becomes a block; “else” joins the if above. Paste several lines to import existing pseudocode.'),
      T('To change a block later, click its Edit button, or run “Edit pseudocode block under cursor”.'),
    ].forEach((text) => steps.createEl('li', { text }));
    intro.createEl('p', { text: T('The builder lists all typing rules and shortcuts under “Typing tips and shortcuts”.') });

    new Setting(containerEl)
      .setName(T('Show line numbers'))
      .setDesc(T('Number each statement; procedure headers stay unnumbered and every procedure restarts at 1.'))
      .addToggle((toggle) => toggle
        .setValue(settings.lineNumbers)
        .onChange((value) => this.plugin.updateSettings({ lineNumbers: value })));

    new Setting(containerEl)
      .setName(T('Indent width'))
      .setDesc(T('Indent per nesting level, e.g. 1.2em or 16px.'))
      .addText((text) => {
        text.setPlaceholder(DEFAULT_SETTINGS.indentSize).setValue(settings.indentSize);
        text.onChange((value) => {
          const clean = value.trim();
          const valid = !clean || CSS_LENGTH.test(clean);
          text.inputEl.toggleClass('ps-invalid', !valid);
          if (valid) this.plugin.updateSettings({ indentSize: clean || DEFAULT_SETTINGS.indentSize }, true);
        });
      });

    new Setting(containerEl)
      .setName(T('Comment prefix'))
      .setDesc(T('Shown before trailing comments.'))
      .addText((text) => text
        .setPlaceholder(DEFAULT_SETTINGS.commentDelimiter)
        .setValue(settings.commentDelimiter)
        .onChange((value) => this.plugin.updateSettings({ commentDelimiter: value || DEFAULT_SETTINGS.commentDelimiter }, true)));

    new Setting(containerEl)
      .setName(T('Show typing tips in the builder'))
      .setDesc(T('Open the tips panel when the builder starts. Closing the panel in the builder turns this off.'))
      .addToggle((toggle) => toggle
        .setValue(settings.builderTips !== false)
        .onChange((value) => this.plugin.saveSettingsOnly({ builderTips: value })));
  }
}

/* ---------------- plugin ---------------- */

class PseudocodeSuitePlugin extends Plugin {
  async onload() {
    await this.loadSettings();
    this.blocks = new Set();
    // The fonts are embedded in styles.css (see build.py), which Obsidian loads itself.

    try {
      this.registerMarkdownCodeBlockProcessor('pseudo', (source, el, ctx) => this.renderCodeBlock(source, el, ctx));
    } catch (error) {
      // Only one plugin can render a code block language.
      new Notice(T('Pseudocode Suite: another plugin already renders ```pseudo blocks (for example "Pseudocode"). Turn it off and reload to use this one.'), 0);
    }
    this.addSettingTab(new SettingsTab(this.app, this));

    this.addRibbonIcon('square-pen', T('Insert pseudocode block'), () => this.openInsert(null));
    this.addCommand({
      id: 'insert-pseudocode-block',
      name: T('Insert pseudocode block'),
      editorCallback: (editor) => this.openInsert(editor),
    });
    this.addCommand({
      id: 'edit-pseudocode-block',
      name: T('Edit pseudocode block under cursor'),
      editorCheckCallback: (checking, editor, view) => {
        const fence = this.fenceAtCursor(editor);
        if (checking) return !!fence;
        if (fence) this.openEditorFence(editor, fence, view);
        return true;
      },
    });
    this.addCommand({
      id: 'convert-to-pseudocode',
      name: T('Convert selection or code block to pseudocode'),
      editorCheckCallback: (checking, editor, view) => {
        const source = this.convertibleAt(editor);
        if (checking) return !!source;
        if (source) this.openConvert(editor, source, view);
        return true;
      },
    });
    this.addCommand({
      id: 'copy-pseudocode-latex',
      name: T('Copy pseudocode block as LaTeX'),
      editorCheckCallback: (checking, editor) => {
        const fence = this.fenceAtCursor(editor);
        if (checking) return !!fence;
        if (fence) this.copyLatex(fence.source);
        return true;
      },
    });
    this.registerEvent(this.app.workspace.on('editor-menu', (menu, editor, view) => {
      const fence = this.fenceAtCursor(editor);
      if (fence) {
        menu.addItem((item) => item
          .setTitle(T('Edit pseudocode block'))
          .setIcon('square-pen')
          .onClick(() => this.openEditorFence(editor, fence, view)));
        menu.addItem((item) => item
          .setTitle(T('Copy pseudocode as LaTeX'))
          .setIcon('copy')
          .onClick(() => this.copyLatex(fence.source)));
        return;
      }
      const source = this.convertibleAt(editor);
      if (source) {
        menu.addItem((item) => item
          .setTitle(T(source.fence ? 'Convert code block to pseudocode' : 'Convert selection to pseudocode'))
          .setIcon('square-pen')
          .onClick(() => this.openConvert(editor, source, view)));
      }
    }));
  }

  /* ---------------- settings ---------------- */

  async loadSettings() {
    const data = (await this.loadData()) || {};
    const legacy = data.jsSettings || {};
    const defined = (object) => Object.fromEntries(Object.entries(object).filter(([, value]) => value != null && value !== ''));
    this.settings = Object.assign({}, DEFAULT_SETTINGS, defined({
      lineNumbers: data.lineNumbers,
      indentSize: data.indentSize,
      commentDelimiter: data.commentDelimiter,
      builderTips: data.builderTips,
    }), defined({
      lineNumbers: legacy.lineNumber,
      indentSize: legacy.indentSize,
      commentDelimiter: legacy.commentDelimiter,
    }));
    if (!CSS_LENGTH.test(this.settings.indentSize)) this.settings.indentSize = DEFAULT_SETTINGS.indentSize;
    if (data.jsSettings) await this.saveData(this.settings);
  }

  /** Save, then repaint every rendered block (debounced while typing). */
  async updateSettings(patch, debounce = false) {
    Object.assign(this.settings, patch);
    await this.saveData(this.settings);
    window.clearTimeout(this.refreshTimer);
    if (debounce) this.refreshTimer = window.setTimeout(() => this.refreshAll(), 400);
    else this.refreshAll();
  }

  /** Save a setting that does not change how blocks look. */
  async saveSettingsOnly(patch) {
    Object.assign(this.settings, patch);
    await this.saveData(this.settings);
  }

  onunload() {
    window.clearTimeout(this.refreshTimer);
  }

  refreshAll() {
    this.blocks.forEach((entry) => this.paintEntry(entry));
  }

  /* ---------------- rendering ---------------- */

  async renderCodeBlock(source, el, ctx) {
    const entry = { source, el, ctx, child: new MarkdownRenderChild(el), component: null, token: 0 };
    ctx.addChild(entry.child);
    this.blocks.add(entry);
    entry.child.register(() => this.blocks.delete(entry));
    await this.paintEntry(entry);
  }

  async paintEntry(entry) {
    const token = ++entry.token;
    if (entry.component) entry.child.removeChild(entry.component);
    const component = new Component();
    entry.component = component;
    entry.child.addChild(component);

    const holder = createDiv();
    try {
      const model = PS.parseLatex(entry.source);
      const block = await PS.paint(this.app, holder, model, this.settings, entry.ctx.sourcePath, component);
      if (!model.caption && !model.nodes.length) {
        block.createDiv({ cls: 'ps-empty', text: T('Empty pseudocode block. Click Edit to build it, or write algorithmicx LaTeX here.') });
      }
      this.addEditButton(block, entry);
    } catch (error) {
      holder.replaceChildren();
      holder.createDiv({ cls: 'ps-error', text: T(`Pseudocode render failed: ${error && error.message ? error.message : error}`) });
    }
    if (token !== entry.token) return; // a newer paint replaced this one
    entry.el.replaceChildren(...holder.childNodes);
  }

  addEditButton(block, entry) {
    const bar = block.createDiv('ps-actions');
    const copy = bar.createEl('button', {
      cls: 'ps-edit-btn ps-copy-btn',
      attr: { type: 'button', 'aria-label': T('Copy as LaTeX (algorithm + algpseudocode)') },
    });
    setIcon(copy.createSpan('ps-edit-icon'), 'copy');
    copy.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      this.copyLatex(entry.source);
    });
    const button = bar.createEl('button', {
      cls: 'ps-edit-btn',
      attr: { type: 'button', 'aria-label': T('Edit in pseudocode builder') },
    });
    setIcon(button.createSpan('ps-edit-icon'), 'pencil');
    button.createSpan({ text: T('Edit') });
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      // Ask at click time: the note may have changed since rendering.
      const section = entry.ctx.getSectionInfo ? entry.ctx.getSectionInfo(entry.el) : null;
      this.openFileFence(entry.ctx.sourcePath, entry.source, section ? section.lineStart : null);
    });
  }

  copyLatex(source) {
    PS.copyText(PS.exportLatex(PS.parseLatex(source)), T('LaTeX copied (the preamble it needs is in the comment on top)'));
  }

  /* ---------------- opening the builder ---------------- */

  openBuilder(model, sourcePath, onSave, options = {}) {
    new PS.BuilderModal(this.app, Object.assign({
      model, settings: this.settings, sourcePath, onSave, saveSettings: (patch) => this.saveSettingsOnly(patch),
    }, options)).open();
  }

  /** Edit a block of a file on disk (reading view, live preview, embeds). */
  async openFileFence(path, source, hint) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) {
      new Notice(T(`File not found: ${path}`));
      return;
    }
    if (file.extension === 'canvas') {
      await this.openCanvasFence(file, source);
      return;
    }
    const fence = locateFence((await this.app.vault.read(file)).split(/\r?\n/), source, hint);
    if (!fence) {
      new Notice(T('Could not find this pseudocode block in the note. Reopen the note and try again.'));
      return;
    }
    this.openBuilder(PS.parseLatex(fence.source), path, async (latex) => {
      let found = true;
      await this.app.vault.process(file, (content) => {
        const eol = content.includes('\r\n') ? '\r\n' : '\n';
        const lines = content.split(/\r?\n/);
        const current = locateFence(lines, fence.source, fence.start);
        if (!current) {
          found = false;
          return content;
        }
        return lines.slice(0, current.start + 1)
          .concat(prefixed(latex, current.prefix), lines.slice(current.end))
          .join(eol);
      });
      if (!found) throw new Error(T('the block changed in the meantime'));
      new Notice(T('Pseudocode updated'));
    });
  }

  /**
   * A block on a canvas card. Canvas files are JSON: the card's text is found by
   * content and written back with only that string changed. An open canvas is
   * updated through its view when it offers one, so it does not save over the change.
   */
  async openCanvasFence(file, source) {
    const cardWith = (data) => (data.nodes || []).find((node) => node.type === 'text' && typeof node.text === 'string'
      && locateFence(node.text.split(/\r?\n/), source, null));
    let data;
    try {
      data = JSON.parse(await this.app.vault.read(file));
    } catch (error) {
      new Notice(T(`Could not read the canvas: ${error.message}`));
      return;
    }
    const card = cardWith(data);
    if (!card) {
      new Notice(T('Could not find this pseudocode block on the canvas. Reopen it and try again.'));
      return;
    }
    const fence = locateFence(card.text.split(/\r?\n/), source, null);
    this.openBuilder(PS.parseLatex(fence.source), file.path, async (latex) => {
      const rewrite = (text) => {
        const lines = text.split(/\r?\n/);
        const current = locateFence(lines, fence.source, fence.start);
        if (!current) return null;
        return lines.slice(0, current.start + 1).concat(prefixed(latex, current.prefix), lines.slice(current.end)).join('\n');
      };
      // An open canvas keeps its own copy: change the card there.
      const view = this.app.workspace.getLeavesOfType('canvas').map((leaf) => leaf.view)
        .find((candidate) => candidate && candidate.file === file && candidate.canvas && candidate.canvas.nodes);
      const live = view ? Array.from(view.canvas.nodes.values()).find((node) => node.id === card.id) : null;
      if (live && typeof live.setText === 'function' && typeof live.text === 'string') {
        const next = rewrite(live.text);
        if (next == null) throw new Error(T('the block changed in the meantime'));
        live.setText(next);
        if (typeof view.canvas.requestSave === 'function') view.canvas.requestSave();
        new Notice(T('Pseudocode updated'));
        return;
      }
      let found = true;
      await this.app.vault.process(file, (content) => {
        const parsed = JSON.parse(content);
        const node = (parsed.nodes || []).find((candidate) => candidate.id === card.id);
        const next = node && typeof node.text === 'string' ? rewrite(node.text) : null;
        if (next == null) {
          found = false;
          return content;
        }
        // Replace only the card's text, keeping Obsidian's formatting of the file.
        const before = JSON.stringify(node.text);
        if (content.includes(before)) return content.replace(before, () => JSON.stringify(next));
        node.text = next;
        return JSON.stringify(parsed, null, '\t');
      });
      if (!found) throw new Error(T('the block changed in the meantime'));
      new Notice(T('Pseudocode updated'));
    });
  }

  /** What "convert to pseudocode" would read: the selection, else the code block at the cursor. */
  convertibleAt(editor) {
    if (!editor) return null;
    const selection = editor.getSelection();
    if (selection && selection.trim()) {
      const start = editor.getCursor('from');
      const { from, text } = unquoted(editor.getLine(start.line), start, selection);
      const to = editor.getCursor('to');
      if (text.trim()) return { text, from, to, raw: editor.getRange(from, to) };
    }
    const fence = codeFenceAt(null, editor.getCursor().line, editorFences(editor));
    if (!fence || fence.language === 'pseudo' || !fence.source.trim()) return null;
    return { text: fence.source, fence };
  }

  /** Open the builder on pasted-style text; Save replaces it with a ```pseudo block. */
  openConvert(editor, source, view) {
    const parsed = PS.parsePasted(source.text);
    const model = parsed.model || { caption: parsed.caption || '', nodes: parsed.nodes };
    const path = view && view.file ? view.file.path : this.app.workspace.getActiveFile()?.path || '';
    const original = source.text;
    this.openBuilder(model, path, (latex) => {
      if (source.fence) {
        const lines = editor.getValue().split(/\r?\n/);
        const current = codeFenceAt(lines, source.fence.start);
        if (!current || current.source !== original) throw new Error(T('the code block changed in the meantime'));
        const marker = lines[current.start].match(/`{3,}|~{3,}/)[0];
        const block = [`${current.lead}${marker}pseudo`, ...prefixed(latex, current.prefix), `${current.prefix}${marker}`];
        editor.replaceRange(block.join('\n'), { line: current.start, ch: 0 }, { line: current.end, ch: lines[current.end].length });
      } else {
        if (editor.getRange(source.from, source.to) !== source.raw) throw new Error(T('the selection changed in the meantime'));
        const end = { line: source.to.line, ch: editor.getLine(source.to.line).length };
        const before = editor.getLine(source.from.line).slice(0, source.from.ch);
        const after = editor.getLine(end.line).slice(source.to.ch);
        editor.replaceRange(blockBetween(before, after, latex), source.from, end);
      }
      new Notice(T('Converted to pseudocode'));
    }, { dirty: true });
  }

  fenceAtCursor(editor) {
    if (!editor) return null;
    const { line } = editor.getCursor();
    return editorFences(editor).find((fence) => fence.info === 'pseudo' && fence.start <= line && line <= fence.end) || null;
  }

  openEditorFence(editor, fence, view) {
    const path = view && view.file ? view.file.path : this.app.workspace.getActiveFile()?.path || '';
    this.openBuilder(PS.parseLatex(fence.source), path, (latex) => {
      // The note may have been edited while the builder was open.
      const current = locateFence(editor.getValue().split(/\r?\n/), fence.source, fence.start);
      if (!current) throw new Error(T('the block changed in the meantime'));
      editor.replaceRange(
        `${prefixed(latex, current.prefix).join('\n')}\n`,
        { line: current.start + 1, ch: 0 },
        { line: current.end, ch: 0 },
      );
      new Notice(T('Pseudocode updated'));
    });
  }

  openInsert(editor) {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    const target = editor || (view && view.getMode() === 'source' ? view.editor : null);
    const file = view ? view.file : this.app.workspace.getActiveFile();
    this.openBuilder({ caption: '', nodes: [] }, file ? file.path : '', async (latex) => {
      const block = `\`\`\`pseudo\n${latex}\n\`\`\``;
      if (target) {
        // Fences must start and end on their own lines.
        const from = target.getCursor('from');
        const to = target.getCursor('to');
        // In front of a callout's `>` the block would cut the callout in two.
        from.ch = behindMarks(target.getLine(from.line), from.ch);
        if (to.line === from.line) to.ch = Math.max(to.ch, from.ch);
        const end = { line: to.line, ch: target.getLine(to.line).length };
        const before = target.getLine(from.line).slice(0, from.ch);
        const after = target.getLine(to.line).slice(to.ch);
        let text = blockBetween(before, after, latex);
        if (!after.trim() && end.line === target.lineCount() - 1) text += '\n'; // a line to go on writing in
        target.replaceRange(text, from, end);
        // The cursor goes in front of what followed, or to the line below the block.
        const last = from.line + text.split('\n').length - 1;
        if (after.trim()) target.setCursor({ line: last, ch: target.getLine(last).length - after.trimStart().length });
        else {
          const line = Math.min(last + (text.endsWith('\n') ? 0 : 1), target.lineCount() - 1);
          target.setCursor({ line, ch: behindMarks(target.getLine(line), 0) });
        }
        return;
      }
      if (!file) throw new Error(T('open a note before inserting'));
      await this.app.vault.process(file, (content) => `${content.replace(/\s*$/, '')}\n\n${block}\n`);
      new Notice(T('Pseudocode appended to the end of the note'));
    });
  }
}

module.exports = PseudocodeSuitePlugin;

