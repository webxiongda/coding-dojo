const test = require('node:test');
const assert = require('node:assert/strict');
const { parsePrd } = require('../src/prd');

test('extracts user stories from PRD lines starting with 作为', () => {
  const prd = [
    '# 登录功能',
    '作为用户，我希望用手机号登录',
    '作为管理员，我希望重置用户密码',
    '普通描述行不算故事',
  ].join('\n');
  const stories = parsePrd(prd);
  assert.equal(stories.length, 2);
  assert.match(stories[0], /手机号登录/);
});

test('extracts acceptance criteria marked with 验收', () => {
  const prd = '# 需求\n作为用户，我希望登录\n验收：密码错误时提示友好';
  const doc = parsePrd(prd, { withCriteria: true });
  assert.equal(doc.stories.length, 1);
  assert.ok(doc.criteria.some(c => /密码错误/.test(c)));
});

test('empty PRD yields no stories', () => {
  assert.equal(parsePrd('').length, 0);
});
