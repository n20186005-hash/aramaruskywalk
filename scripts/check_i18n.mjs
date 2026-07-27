import zh from '../src/i18n/zh.json' with { type: 'json' };
import en from '../src/i18n/en.json' with { type: 'json' };
import ja from '../src/i18n/ja.json' with { type: 'json' };
import ko from '../src/i18n/ko.json' with { type: 'json' };

const langs = { en, ja, ko };

function keys(obj, prefix = '') {
  let out = new Set();
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    out.add(path);
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      for (const p of keys(v, path)) out.add(p);
    }
  }
  return out;
}

const zhKeys = keys(zh);
console.log('=== zh key count:', zhKeys.size, '===');
for (const [name, obj] of Object.entries(langs)) {
  const lk = keys(obj);
  const missing = [...zhKeys].filter((k) => !lk.has(k)).sort();
  const extra = [...lk].filter((k) => !zhKeys.has(k)).sort();
  console.log(`\n=== ${name}: missing ${missing.length}, extra ${extra.length} ===`);
  if (missing.length) console.log('MISSING:\n' + missing.join('\n'));
  if (extra.length) console.log('EXTRA:\n' + extra.join('\n'));
}
