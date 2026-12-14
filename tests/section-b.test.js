import test from 'node:test';
import assert from 'node:assert/strict';
import { reserveDailyApplicationSlot } from '../answers/section-b/daily-limit.js';

function fakeDb(row) {
  return {
    calls: [],
    async query(sql, values) {
      this.calls.push({ sql, values });
      return { rows: row ? [row] : [] };
    },
  };
}

test('reserves a slot and calculates the remaining daily allowance', async () => {
  const db = fakeDb({ application_count: 12 });
  const result = await reserveDailyApplicationSlot(db, 'user-1', new Date('2026-12-14T23:30:00Z'));

  assert.deepEqual(result, { allowed: true, count: 12, remaining: 38, usageDate: '2026-12-14' });
  assert.deepEqual(db.calls[0].values, ['user-1', '2026-12-14']);
  assert.match(db.calls[0].sql, /ON CONFLICT/);
  assert.match(db.calls[0].sql, /application_count < 50/);
});

test('returns a clear limit error when the database does not reserve a slot', async () => {
  const result = await reserveDailyApplicationSlot(fakeDb(null), 'user-1', new Date('2026-12-14T00:00:00Z'));

  assert.deepEqual(result, {
    allowed: false,
    remaining: 0,
    usageDate: '2026-12-14',
    error: 'Daily application limit of 50 reached.',
  });
});

test('rejects invalid user IDs, dates, and database clients', async () => {
  await assert.rejects(reserveDailyApplicationSlot(fakeDb(null), '  ', new Date()), TypeError);
  await assert.rejects(reserveDailyApplicationSlot(fakeDb(null), 'user-1', new Date('invalid')), TypeError);
  await assert.rejects(reserveDailyApplicationSlot({}, 'user-1', new Date()), TypeError);
});
