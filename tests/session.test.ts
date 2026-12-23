import test from 'node:test';
import assert from 'node:assert/strict';
import { isBeforeOpen, openMinutes } from '../lib/session';

test('평소에는 09:00 개장', () => {
  assert.equal(isBeforeOpen(new Date('2027-01-05T08:59:00+09:00')), true);
  assert.equal(isBeforeOpen(new Date('2027-01-05T09:00:00+09:00')), false);
});

test('2027-01-04 는 10:00 개장', () => {
  const day = (time: string) => new Date(`2027-01-04T${time}+09:00`);
  assert.equal(openMinutes(day('08:00:00')), 600);
  assert.equal(isBeforeOpen(day('09:35:00')), true);
  assert.equal(isBeforeOpen(day('10:00:00')), false);
});
