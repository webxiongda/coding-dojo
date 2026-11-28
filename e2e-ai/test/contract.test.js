const test = require('node:test');
const assert = require('node:assert/strict');
const { validateContract } = require('../src/contract');

const contract = {
  endpoint: '/api/login',
  method: 'POST',
  request: { phone: 'string', password: 'string' },
  response: { token: 'string' },
};

test('valid contract passes', () => {
  const errors = validateContract(contract);
  assert.deepEqual(errors, []);
});

test('missing endpoint is reported', () => {
  const errors = validateContract({ ...contract, endpoint: '' });
  assert.ok(errors.some(e => /endpoint/.test(e)));
});

test('invalid HTTP method is reported', () => {
  const errors = validateContract({ ...contract, method: 'FETCH' });
  assert.ok(errors.some(e => /method/.test(e)));
});

test('request fields must map to supported types', () => {
  const errors = validateContract({
    ...contract,
    request: { phone: 'object-without-schema' },
  });
  assert.ok(errors.some(e => /request\.phone/.test(e)));
});

test('every story from PRD should have an endpoint', () => {
  const errors = validateContract(contract, ['作为用户，我希望用手机号登录']);
  assert.deepEqual(errors, []);
});
