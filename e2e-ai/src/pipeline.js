'use strict';

const { parsePrd } = require('./prd');
const { validateContract } = require('./contract');
const { auditCode } = require('./audit');

/**
 * 交付周期缩短百分比。无效基线（<=0）返回 0，避免除零或负增益误导。
 */
function computeMetrics({ beforeDays, afterDays }) {
  if (!(beforeDays > 0) || !(afterDays >= 0)) return { reductionPct: 0 };
  return { reductionPct: Math.round(((beforeDays - afterDays) / beforeDays) * 100) };
}

/** 端到端流水线：PRD → 契约 → 代码审计 → 度量。 */
class Pipeline {
  ingest(prd) {
    const parsed = parsePrd(prd, { withCriteria: true });
    this.stories = parsed.stories;
    this.criteria = parsed.criteria;
    return this;
  }

  validate(contract) {
    this.contractErrors = validateContract(contract, this.stories ?? []);
    return this;
  }

  audit(code) {
    this.auditIssues = auditCode(code);
    return this;
  }

  measure(days) {
    this.metrics = computeMetrics(days);
    return this;
  }

  result() {
    return {
      stories: this.stories ?? [],
      criteria: this.criteria ?? [],
      contractErrors: this.contractErrors ?? [],
      auditIssues: this.auditIssues ?? [],
      metrics: this.metrics ?? { reductionPct: 0 },
    };
  }
}

module.exports = { computeMetrics, Pipeline };
