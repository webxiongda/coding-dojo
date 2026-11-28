'use strict';

/**
 * PRD 解析：把需求文档拆成用户故事与验收标准。
 * AI 时代这一步通常由 LLM 草拟，但要有人为歧义点兜底——这里用确定性规则演示结构。
 */
const STORY_RE = /作为.+?，?我(?:希望|想要|可以)/;
const CRITERIA_RE = /验收[：:]\s*(.+)/;

/**
 * @param {string} prd 需求文档文本
 * @param {{withCriteria?: boolean}} [options]
 * @returns {string[]|{stories: string[], criteria: string[]}}
 */
function parsePrd(prd, options = {}) {
  const lines = prd.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const stories = lines.filter(l => STORY_RE.test(l));
  if (!options.withCriteria) return stories;
  const criteria = lines
    .map(l => CRITERIA_RE.exec(l))
    .filter(m => m)
    .map(m => m[1].trim())
    .filter(Boolean);
  return { stories, criteria };
}

module.exports = { parsePrd };
