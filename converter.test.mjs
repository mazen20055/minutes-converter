import { test } from 'node:test';
import assert from 'node:assert/strict';
import { minutesToSeconds } from './converter.mjs';

test('2 minutes equals 120 seconds', () => {
  assert.equal(minutesToSeconds(2), 120);
});
