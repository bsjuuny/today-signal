import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const dir = join(process.cwd(), 'app', 'components');
const sources = readdirSync(dir).map((name) => readFileSync(join(dir, name), 'utf8'));

test('화면 문구에 종목 "추천" 표현이 없다', () => {
  for (const source of sources) assert.doesNotMatch(source, /추천/);
});

test('면책 안내에 처리방침 링크가 있다', () => {
  assert.match(readFileSync(join(dir, 'Disclaimer.tsx'), 'utf8'), /href="\/privacy\.html"/);
});
