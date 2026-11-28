package com.dojo;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * 幂等防护练习：同一 key 在有效期内只允许处理一次。
 * 模拟 Redis SETNX + TTL 的核心语义。
 */
class IdempotencyGuardTest {

    @Test
    void 首次请求应放行() {
        IdempotencyGuard guard = new IdempotencyGuard();
        assertTrue(guard.claim("req-1", 60_000));
    }

    @Test
    void 同一请求重复提交应被拒绝() {
        IdempotencyGuard guard = new IdempotencyGuard();
        assertTrue(guard.claim("req-1", 60_000));
        assertFalse(guard.claim("req-1", 60_000));
    }

    @Test
    void 不同请求互不干扰() {
        IdempotencyGuard guard = new IdempotencyGuard();
        assertTrue(guard.claim("req-1", 60_000));
        assertTrue(guard.claim("req-2", 60_000));
    }

    @Test
    void 过期后同一请求可再次放行() throws Exception {
        IdempotencyGuard guard = new IdempotencyGuard();
        assertTrue(guard.claim("req-1", 30));
        Thread.sleep(80);
        assertTrue(guard.claim("req-1", 60_000));
    }
}
