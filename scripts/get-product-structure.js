#!/usr/bin/env node
// CLI: scripts/get-product-structure.js
// Prints a readable tree of the current workspace and a summary of package.json files.
// Usage: node scripts/get-product-structure.js [--json] [--depth N]

const fs = require('fs');
const path = require('path');

const ROOT = process.cwd();

const args = process.argv.slice(2);
const opts = {
  json: args.includes('--json'),
  depth: 3,
};

const depthIdx = args.findIndex(a => a === '--depth');
if (depthIdx !== -1 && args[depthIdx + 1]) {
  const n = parseInt(args[depthIdx + 1], 10);
  if (!Number.isNaN(n) && n >= 0) opts.depth = n;
}

const IGNORE = new Set(['node_modules', '.git', '.next', 'dist', 'build', 'coverage']);

function safeReadDir(p) {
  try { return fs.readdirSync(p); } catch (e) { return []; }
}

function isDirectory(p) {
  try { return fs.statSync(p).isDirectory(); } catch (e) { return false; }
}

function walk(dir, depth, prefix = '') {
  if (depth < 0) return [];
  let entries = safeReadDir(dir)
    .filter(name => !IGNORE.has(name))
    .sort((a,b) => a.localeCompare(b));

  const lines = [];
  entries.forEach((name, i) => {
    const full = path.join(dir, name);
    const isDir = isDirectory(full);
    const isLast = i === entries.length - 1;
    const connector = isLast ? '└─ ' : '├─ ';
    lines.push(prefix + connector + name + (isDir ? '/' : ''));
    if (isDir) {
      const childPrefix = prefix + (isLast ? '   ' : '│  ');
      lines.push(...walk(full, depth - 1, childPrefix));
    }
  });
  return lines;
}

function findPackageJsons(dir, maxDepth = 5, cur = 0, acc = []) {
  if (cur > maxDepth) return acc;
  const files = safeReadDir(dir);
  if (files.includes('package.json')) {
    try {
      const content = fs.readFileSync(path.join(dir, 'package.json'), 'utf8');
      const parsed = JSON.parse(content);
      acc.push({
        path: path.relative(ROOT, dir) || '.',
        name: parsed.name || null,
        version: parsed.version || null,
        private: parsed.private || false
      });
    } catch (e) {
      acc.push({ path: path.relative(ROOT, dir) || '.', name: null, version: null, error: String(e) });
    }
  }
  files.forEach(name => {
    const full = path.join(dir, name);
    if (isDirectory(full) && !IGNORE.has(name)) {
      // avoid descending into node_modules etc.
      findPackageJsons(full, maxDepth, cur + 1, acc);
    }
  });
  return acc;
}

function main() {
  const tree = [];
  tree.push(path.basename(ROOT) + '/');
  tree.push(...walk(ROOT, opts.depth, ''));

  const packages = findPackageJsons(ROOT, 6);

  if (opts.json) {
    const out = { root: ROOT, depth: opts.depth, tree, packages };
    console.log(JSON.stringify(out, null, 2));
    return;
  }

  console.log('\nProject tree (depth=' + opts.depth + '):\n');
  tree.forEach(line => console.log(line));

  console.log('\nDetected package.json files:\n');
  if (packages.length === 0) {
    console.log('  (none found)');
  } else {
    packages.forEach(p => {
      const name = p.name ? p.name : '(no name)';
      const ver = p.version ? p.version : '—';
      console.log(`  - ${p.path} — ${name} ${ver} ${p.private ? '(private)' : ''}`);
    });
  }
  console.log('\nHint: run with --json to get machine-readable output.');
}

if (require.main === module) {
  main();
}
