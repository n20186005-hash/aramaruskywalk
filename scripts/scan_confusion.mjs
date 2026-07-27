import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const i18n = join(__dirname, '..', 'src', 'i18n');

const HAN = /[一-鿿]/; // CJK 统一表意文字（中文/汉字）
const HANGUL = /[가-힯]/;
const KANA = /[぀-ヿ]/;

// path -> value 收集所有字符串叶子
function leaves(obj, prefix = '') {
  const out = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'string') out.push({ path, v });
    else if (v && typeof v === 'object') out.push(...leaves(v, path));
  }
  return out;
}

function scan(file, label, predicate) {
  const data = JSON.parse(readFileSync(join(i18n, file), 'utf-8'));
  const hits = leaves(data).filter(({ v }) => predicate(v));
  console.log(`\n=== ${label} (${file}): ${hits.length} 处疑似语言混淆 ===`);
  for (const { path, v } of hits.slice(0, 40)) {
    console.log(`  [${path}] ${v.slice(0, 60)}`);
  }
  if (hits.length > 40) console.log(`  ...외 ${hits.length - 40}건`);
}

// en: 영어 페이지에 한자(중국어)가 들어있으면 미번역 의심
scan('en.json', 'English', (v) => HAN.test(v) && !HANGUL.test(v));
// ja: 가나가 전혀 없는 순한자 문자열은 미번역 중국어 의심
scan('ja.json', 'Japanese', (v) => HAN.test(v) && !KANA.test(v) && !HANGUL.test(v));
// ko: 한글이 전혀 없는 순한자 문자열은 미번역 중국어 의심
scan('ko.json', 'Korean', (v) => HAN.test(v) && !HANGUL.test(v));
// zh 기준: 다른 언어값이 zh 에 그대로 있는지 단순 확인은 불가하므로 ko/en/ja 내 중국어 잔존만 점검
