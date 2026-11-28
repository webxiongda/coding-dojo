# 主线一：Java + 前端全栈

**目标**：掌握大厂后端面试最高 ROI 的三个场景——接口幂等、缓存穿透防护、接口限流。

## 怎么练

1. 先读 `src/test/java/com/dojo/` 下的测试用例，理解期望行为。
2. **合上 `src/main/`，自己写**三个类，让测试变绿。
3. 跑 `mvn test`，全绿后看 `src/main/` 的参考答案，对比思路。
4. 复述：不使用 `ConcurrentHashMap.compute` 会有什么并发问题？

## 三个练习

| 类 | 考点 | 真实场景对应 |
|---|---|---|
| `IdempotencyGuard` | SETNX + TTL、compute 原子化 | Redis 幂等键 |
| `CacheGuard` | 空值哨兵防穿透、computeIfAbsent | Redis 空值缓存 |
| `RateLimiter` | 固定窗口计数、窗口重置 | Redis + Lua 限流 |

## 验收

```bash
mvn test
# Tests run: 11, Failures: 0, Errors: 0, Skipped: 0
```

## 生产差异（面试要能讲清）

内存版只能单机用。生产环境：
- 幂等：`redisTemplate.opsForValue().setIfAbsent(key, v, ttl)`
- 缓存：Caffeine / Redis + 布隆过滤器
- 限流：Redis + Lua 保证多实例原子性
