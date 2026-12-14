import test from 'node:test';
import assert from 'node:assert/strict';
import { removeDuplicateJobs } from '../answers/section-a/remove-duplicate-jobs.js';

test('removes case and whitespace duplicates, keeping the first listing', () => {
  const first = { id: 1, title: 'Frontend Engineer', company: 'Olapply', location: 'Lagos' };
  const duplicate = { id: 2, title: '  FRONTEND   engineer ', company: ' olapply ', location: 'Abuja' };
  const otherCompany = { id: 3, title: 'Frontend Engineer', company: 'Other Co' };

  assert.deepEqual(removeDuplicateJobs([first, duplicate, otherCompany]), [first, otherCompany]);
});

test('returns an empty array for an empty input', () => {
  assert.deepEqual(removeDuplicateJobs([]), []);
});

test('rejects invalid arrays and entries', () => {
  assert.throws(() => removeDuplicateJobs(null), TypeError);
  assert.throws(() => removeDuplicateJobs([null]), TypeError);
  assert.throws(() => removeDuplicateJobs([{ title: 'Engineer' }]), TypeError);
});
