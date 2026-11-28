const test = require('node:test');
const assert = require('node:assert/strict');
const { computeMetrics, Pipeline } = require('../src/pipeline');

test('computes delivery cycle reduction percentage', () => {
  const m = computeMetrics({ beforeDays: 10, afterDays: 7 });
  assert.equal(m.reductionPct, 30);
});

test('handles zero baseline without division by zero', () => {
  const m = computeMetrics({ beforeDays: 0, afterDays: 0 });
  assert.equal(m.reductionPct, 0);
});

test('handles negative input safely', () => {
  const m = computeMetrics({ beforeDays: -1, afterDays: 5 });
  assert.equal(m.reductionPct, 0);
});

test('full pipeline connects PRD to contract to audit to metrics', () => {
  const prd = '# 登录\n作为用户，我希望用手机号登录\n验收：密码错误提示友好';
  const code = 'async function f() { save(); }';
  const result = new Pipeline()
    .ingest(prd)
    .validate({
      endpoint: '/api/login', method: 'POST',
      request: { phone: 'string' }, response: { token: 'string' },
    })
    .audit(code)
    .measure({ beforeDays: 10, afterDays: 8 });
  assert.equal(result.stories.length, 1);
  assert.deepEqual(result.contractErrors, []);
  assert.ok(result.auditIssues.some(i => i.dimension === 'async-race'));
  assert.equal(result.metrics.reductionPct, 20);
});
