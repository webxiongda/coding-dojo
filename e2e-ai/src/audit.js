'use strict';

/**
 * AI 代码审计五维中的四维（渲染性能维度留给扩展练习）。
 * 每条规则对应一个真实线上故障模式，不是泛泛的 lint。
 */
const RULES = [
  {
    dimension: 'async-race',
    re: /(?<!await\s)\b(save|load|fetch|update)\s*\(/,
    message: 'Async call without await may cause race condition',
  },
  {
    dimension: 'memory-leak',
    re: /\bsetInterval\s*\(/,
    message: 'setInterval without clearInterval leaks memory',
  },
  {
    dimension: 'security',
    re: /\.innerHTML\s*=/,
    message: 'innerHTML assignment risks XSS',
  },
  {
    dimension: 'boundary',
    re: /\[\s*0\s*\]\s*\./,
    message: 'Array[0] access without null check',
  },
];

/**
 * @param {string} code
 * @returns {{dimension: string, message: string}[]}
 */
function auditCode(code) {
  return RULES.filter(r => r.re.test(code)).map(r => ({
    dimension: r.dimension,
    message: r.message,
  }));
}

module.exports = { auditCode, RULES };
