const test = require('node:test');
const assert = require('node:assert/strict');
const { auditCode } = require('../src/audit');

test('flags async race: missing await on async call', () => {
  const issues = auditCode('async function f() { save(); return 1; }');
  assert.ok(issues.some(i => i.dimension === 'async-race'));
});

test('flags memory leak: setInterval without clearInterval', () => {
  const issues = auditCode('setInterval(tick, 1000);');
  assert.ok(issues.some(i => i.dimension === 'memory-leak'));
});

test('flags security: innerHTML assignment', () => {
  const issues = auditCode('el.innerHTML = userInput;');
  assert.ok(issues.some(i => i.dimension === 'security'));
});

test('flags boundary: no null check on array access', () => {
  const issues = auditCode('const first = items[0].name;');
  assert.ok(issues.some(i => i.dimension === 'boundary'));
});

test('clean code has no issues', () => {
  const code = [
    'async function f() {',
    '  await save();',
    '  return 1;',
    '}',
  ].join('\n');
  assert.deepEqual(auditCode(code), []);
});
