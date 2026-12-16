import { test } from 'node:test';
import assert from 'node:assert/strict';
import { authFormSchema } from '../lib/auth-schema.ts';

test('sign-in requires a valid email but no name', () => {
  const schema = authFormSchema('sign-in');
  assert.equal(schema.safeParse({ email: 'valid@example.test' }).success, true);
  assert.equal(schema.safeParse({ email: 'invalid' }).success, false);
});
test('sign-up requires a bounded name and valid email', () => {
  const schema = authFormSchema('sign-up');
  const email = 'valid@example.test';
  assert.equal(schema.safeParse({ email, fullName: 'Laksh' }).success, true);
  for (const fullName of [undefined, '', 'A', 'x'.repeat(51)]) {
    assert.equal(schema.safeParse({ email, fullName }).success, false);
  }
});
