package com.dojo;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 幂等防护：模拟 Redis SETNX + TTL。
 * <p>
 * 生产环境应替换为 redisTemplate.opsForValue().setIfAbsent(key, value, ttl)。
 * 这里用内存结构把核心语义剥出来，方便练习和验证。
 */
public class IdempotencyGuard {

    private final Map<String, Long> claims = new ConcurrentHashMap<>();

    /**
     * 尝试占用一个请求标识。
     *
     * @param key     幂等键（如 requestId）
     * @param ttlMillis 有效期（毫秒）
     * @return true 表示首次占用成功，false 表示重复请求
     */
    public boolean claim(String key, long ttlMillis) {
        long now = System.currentTimeMillis();
        boolean[] claimed = {false};
        // compute 把「判断 + 写入」原子化，避免 check-then-act 竞态
        claims.compute(key, (k, expireAt) -> {
            if (expireAt != null && expireAt > now) {
                return expireAt; // 未过期：占用失败，保留原过期时间
            }
            claimed[0] = true; // 已过期或首次：占用成功
            return now + ttlMillis;
        });
        return claimed[0];
    }
}
