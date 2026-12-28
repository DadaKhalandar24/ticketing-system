import test from 'node:test';
import assert from 'node:assert/strict';

import { buildSeedAdminConfig } from './seedConfig.js';

const validEnv = {
  SEED_ADMIN_NAME: 'Admin User',
  SEED_ADMIN_EMAIL: 'ADMIN@example.com',
  SEED_ADMIN_PASSWORD: 'strong-test-password-123'
};

test('creates normalized administrator configuration', () => {
  const result = buildSeedAdminConfig(validEnv);

  assert.equal(result.email, 'admin@example.com');
  assert.equal(result.role, 'admin');
  assert.equal(result.name, 'Admin User');
});

test('rejects missing credentials', () => {
  assert.throws(
    () => buildSeedAdminConfig({}),
    /required/
  );
});

test('rejects invalid email', () => {
  assert.throws(
    () => buildSeedAdminConfig({
      ...validEnv,
      SEED_ADMIN_EMAIL: 'invalid-email'
    }),
    /valid/
  );
});

test('rejects weak passwords', () => {
  assert.throws(
    () => buildSeedAdminConfig({
      ...validEnv,
      SEED_ADMIN_PASSWORD: 'weak'
    }),
    /12 characters/
  );
});

test('does not change the supplied password', () => {
  const result = buildSeedAdminConfig(validEnv);

  assert.equal(
    result.password,
    validEnv.SEED_ADMIN_PASSWORD
  );
});
