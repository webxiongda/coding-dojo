# Coding Dojo · 四条主线学习道场

> 把《出活路》里的战略变成**能跑、能自测、能内化**的练习场。每条主线都有真实代码 + 测试用例 + 讲解，按「先自己写 → 跑测试 → 看参考 → 复述」的循环练，把能力练进脑子里。

## 核心学习法：Feynman + TDD 闭环

```text
① 读题（看各仓库 README 里的目标与约束）
      ↓
② 自己写（先别看 src/ 参考答案）
      ↓
③ 跑测试（mvn test / npm test，红→绿）
      ↓
④ 对参考（看 src/ 实现，找差距）
      ↓
⑤ 复述（合上电脑，用自己的话讲一遍 / 白板重写）
```

**每周节奏**：每条主线每周 2–3 次，每次 45 分钟。③ 跑绿不算完，⑤ 复述不出来 = 没学会。

## 四条主线

| 主线 | 独立仓库 | 技术栈 | 练什么 | 验收命令 |
|---|---|---|---|---|
| ① Java + 前端全栈 | [java-fullstack-dojo](https://github.com/webxiongda/java-fullstack-dojo) | Java 21 + Spring Boot + JUnit | 幂等、缓存、事务分层 | `mvn test` |
| ② LeetCode 高频 | [leetcode-hard-dojo](https://github.com/webxiongda/leetcode-hard-dojo) | Java 21 + JUnit 参数化 | Hot 100 核心套路 | `mvn test` |
| ③ 高星开源 CLI | [aisniff-cli](https://github.com/webxiongda/aisniff-cli) | Node 24 内置 test | 做一个真实可用的工具 | `npm test` |
| ④ 端到端 AI 实践 | [e2e-ai-practice](https://github.com/webxiongda/e2e-ai-practice) | Node 24 内置 test | PRD→契约→审计流水线 | `npm test` |

## 快速开始

```bash
# 进入任一独立仓库，跑该主线的全部用例
git clone https://github.com/webxiongda/java-fullstack-dojo.git && cd java-fullstack-dojo && mvn test

# 其余三条同理：leetcode-hard-dojo / aisniff-cli / e2e-ai-practice
# Node 两个仓库用 npm test
```

每个独立仓库的 `README.md` 里有该主线的**练习清单、通过标准和进阶提示**。

## 为什么这样设计

- **可验证**：每条主线都有自动化测试，"学会了"有客观标准，不靠感觉。
- **可内化**：测试用例就是出题人；先写后看，逼你真正思考。
- **不堆玩具**：Java 主线做真实后端场景（幂等/缓存/事务），CLI 主线做能发布的真工具，AI 主线做可量化提效的流水线。
- **持续可查**：GitHub Actions 每次推送自动跑全部用例，进度可见。

详细的 18–24 个月排期见 [`docs/学习路线图.md`](./docs/学习路线图.md)（同时已追加到飞书原文档）。

## License

MIT
