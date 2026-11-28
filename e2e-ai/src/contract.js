'use strict';

const SUPPORTED_TYPES = new Set(['string', 'number', 'boolean']);
const METHODS = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);

/**
 * 前后端接口契约校验：让 AI 生成的接口定义有客观门禁。
 * @param {{endpoint: string, method: string, request: object, response: object}} contract
 * @param {string[]} [stories] PRD 里的用户故事（用于覆盖率检查）
 * @returns {string[]} 错误信息列表，空数组表示通过
 */
function validateContract(contract, stories = []) {
  const errors = [];
  if (!contract || !contract.endpoint || !contract.endpoint.startsWith('/')) {
    errors.push('endpoint must be a path starting with "/"');
  }
  if (!contract || !METHODS.has(contract.method)) {
    errors.push('method must be a valid HTTP verb');
  }
  for (const section of ['request', 'response']) {
    const fields = contract?.[section] ?? {};
    for (const [name, type] of Object.entries(fields)) {
      if (!SUPPORTED_TYPES.has(type)) {
        errors.push(`${section}.${name} has unsupported type "${type}"`);
      }
    }
  }
  // 覆盖率：只要 PRD 有故事，契约就必须声明至少一个接口
  if (stories.length > 0 && (!contract || !contract.endpoint)) {
    errors.push('stories exist but no endpoint covers them');
  }
  return errors;
}

module.exports = { validateContract };
