import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getFileType, convertFileSize, formatDateTime } from '../lib/utils.ts';

test('extensionless names and dotfiles are not extensions', () => {
  for (const name of ['pdf', '.png', 'file.']) assert.deepEqual(getFileType(name), {type: 'other', extension: ''});
});
test('mixed-case extensions are recognized', () => {
  assert.deepEqual(getFileType('report.PDF'), {type: 'document', extension: 'pdf'});
});
test('zero decimal precision is respected', () => {
  assert.equal(convertFileSize(1024, 0), '1 KB');
});
test('invalid dates use the empty-date placeholder', () => {
  assert.equal(formatDateTime('invalid'), '—');
});
