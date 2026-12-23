const fs = require('fs');
const path = require('path');

const l10nDir = path.join(__dirname, '../frontend/lib/l10n');
const files = {
  en: 'app_en.arb',
  ta: 'app_ta.arb',
  hi: 'app_hi.arb',
};

function loadArb(name) {
  const raw = fs.readFileSync(path.join(l10nDir, name), 'utf8');
  const obj = JSON.parse(raw);
  const keys = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('@')) continue;
    keys[k] = v;
  }
  return keys;
}

const base = loadArb(files.en);
let missing = 0;
let total = 0;

for (const [lang, file] of Object.entries(files)) {
  if (lang === 'en') continue;
  const target = loadArb(file);
  for (const key of Object.keys(base)) {
    total++;
    if (!(key in target) || target[key] === '') {
      console.log(`MISSING [${lang}]: ${key}`);
      missing++;
    }
  }
}

// Check for keys in target not in base (orphans)
for (const [lang, file] of Object.entries(files)) {
  if (lang === 'en') continue;
  const target = loadArb(file);
  for (const key of Object.keys(target)) {
    if (!(key in base)) {
      console.log(`ORPHAN [${lang}]: ${key} (not in English source)`);
      missing++;
    }
  }
}

console.log(`\nChecked ${total} base-key x locale comparisons. Missing: ${missing}`);
process.exit(missing > 0 ? 1 : 0);
