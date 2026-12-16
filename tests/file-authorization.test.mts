import { test } from 'node:test';
import assert from 'node:assert/strict';
import { requireFileOwner, requireUploadIdentity } from '../lib/file-authorization.ts';

test('owners can mutate their own file with either relationship representation', () => {
  assert.doesNotThrow(() => requireFileOwner('owner', 'owner'));
  assert.doesNotThrow(() => requireFileOwner('owner', { $id: 'owner' }));
});
test('non-owners and anonymous callers cannot mutate files', () => {
  for (const owner of ['other', { $id: 'other' }, {}, null, undefined]) {
    assert.throws(() => requireFileOwner('owner', owner), /access denied/);
  }
  assert.throws(() => requireFileOwner(undefined, 'owner'), /access denied/);
});
test('upload identity must match both session identifiers', () => {
  const user = { $id: 'owner', accountId: 'account' };
  assert.doesNotThrow(() => requireUploadIdentity(user, 'owner', 'account'));
  assert.throws(() => requireUploadIdentity(user, 'other', 'account'), /access denied/);
  assert.throws(() => requireUploadIdentity(user, 'owner', 'other'), /access denied/);
  assert.throws(() => requireUploadIdentity(null, 'owner', 'account'), /access denied/);
});
