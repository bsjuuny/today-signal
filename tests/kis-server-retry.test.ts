import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fetchJson } from '../lib/kis-api';

const busy = () => new Response('{"rt_cd":"1","msg_cd":"EGW00316","msg1":"조회 처리 중 오류 발생하였습니다."}', { status: 500 });

test('EGW00316 은 다시 조회한다', async (t) => {
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async () => (++calls === 1 ? busy() : new Response('{"rt_cd":"0"}')));
  assert.equal((await fetchJson('https://kis.invalid', {})).rt_cd, '0');
  assert.equal(calls, 2);
});

test('그 밖의 500 은 재시도 없이 실패한다', async (t) => {
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async () => { calls++; return new Response('boom', { status: 500 }); });
  await assert.rejects(fetchJson('https://kis.invalid', {}), /KIS API 오류 500/);
  assert.equal(calls, 1);
});
