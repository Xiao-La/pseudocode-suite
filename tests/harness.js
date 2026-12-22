/*
 * Shared test harness: loads src/ files without Obsidian, finds real
 * ```pseudo blocks to test against, and counts assertions.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, 'src', file), 'utf8');

const fakeDocument = {
  createElement: () => ({ setCssProps() {}, addClass() {}, removeClass() {}, classList: { add() {} }, dataset: {}, appendChild() {}, append() {} }),
  createTextNode: (text) => ({ text }),
};

/** core.js + render.js in one scope, returning PS. */
function loadPS() {
  const scope = { exports: {} };
  new Function('module', 'document', 'MarkdownRenderer', `${read('core.js')}\n${read('render.js')}\nmodule.exports = PS;`)(
    scope, fakeDocument, { render: async () => {} },
  );
  return scope.exports;
}

/** core.js + render.js + builder.js with Obsidian's Modal / Menu stubbed out, returning PS. */
function loadBuilder() {
  const scope = { exports: {} };
  class Modal { constructor(app) { this.app = app; } }
  class Scope { register() {} }
  class Menu {}
  new Function('module', 'document', 'MarkdownRenderer', 'Modal', 'Scope', 'Menu', 'setIcon', 'window',
    `${read('i18n.js')}\n${read('zh.js')}\n${read('core.js')}\n${read('render.js')}\n${read('builder.js')}\nmodule.exports = PS;`)(
    scope, fakeDocument, { render: async () => {} }, Modal, Scope, Menu, () => {}, { setTimeout: () => 0 },
  );
  return scope.exports;
}

/** main.js helpers (fence scanning) with Obsidian classes stubbed out. */
function loadMain() {
  const scope = { exports: {} };
  class Stub {}
  new Function(
    'module', 'Plugin', 'PluginSettingTab', 'Setting', 'Notice', 'TFile', 'MarkdownView', 'MarkdownRenderChild', 'Component', 'setIcon', 'PS',
    `${read('i18n.js')}\n${read('zh.js')}\n${read('main.js')}\nmodule.exports = { scanFences, locateFence, prefixed, CSS_LENGTH, codeFenceAt, blockBetween, unquoted, Main: PseudocodeSuitePlugin };`,
  )(scope, Stub, Stub, Stub, Stub, Stub, Stub, Stub, Stub, () => {}, {});
  return scope.exports;
}

/**
 * Vaults to scan: the vault this plugin sits in (when it is installed in place),
 * every vault Obsidian knows on this machine, and any extra paths in PS_VAULTS
 * (path-separated). On a CI machine there are none, and only the built-in cases run.
 */
function vaults() {
  const found = new Set();
  const pluginsDir = path.dirname(root);
  if (path.basename(pluginsDir) === 'plugins' && path.basename(path.dirname(pluginsDir)) === '.obsidian') {
    found.add(path.resolve(pluginsDir, '..', '..'));
  }
  const configs = [
    path.join(os.homedir(), 'Library', 'Application Support', 'obsidian', 'obsidian.json'),
    path.join(os.homedir(), '.config', 'obsidian', 'obsidian.json'),
    path.join(process.env.APPDATA || '', 'obsidian', 'obsidian.json'),
  ];
  for (const config of configs) {
    try {
      Object.values(JSON.parse(fs.readFileSync(config, 'utf8')).vaults || {}).forEach((vault) => found.add(vault.path));
    } catch (error) { /* no config here */ }
  }
  (process.env.PS_VAULTS || '').split(path.delimiter).filter(Boolean).forEach((vault) => found.add(path.resolve(vault)));
  return [...found].filter((vault) => fs.existsSync(vault));
}

function collectBlocks() {
  const out = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) {
        const text = fs.readFileSync(full, 'utf8');
        for (const match of text.matchAll(/^```pseudo\s*$\n([\s\S]*?)^```\s*$/gm)) out.push({ file: full, source: match[1] });
      }
    }
  };
  vaults().forEach(walk);
  return out;
}

function suite() {
  let passed = 0;
  let failed = 0;
  const ok = (cond, name, extra) => {
    if (cond) passed++;
    else {
      failed++;
      console.log('FAIL:', name, extra === undefined ? '' : typeof extra === 'string' ? extra : JSON.stringify(extra));
    }
  };
  const eq = (a, b, name) => ok(JSON.stringify(a) === JSON.stringify(b), name, `${JSON.stringify(a)} != ${JSON.stringify(b)}`);
  const done = () => {
    console.log(`\n${passed} passed, ${failed} failed`);
    process.exit(failed ? 1 : 0);
  };
  return { ok, eq, done };
}

module.exports = { loadPS, loadBuilder, loadMain, collectBlocks, suite };
