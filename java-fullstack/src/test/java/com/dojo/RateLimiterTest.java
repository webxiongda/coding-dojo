package com.dojo;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * 接口限流练习：固定时间窗口内超过阈值即拒绝。
 */
class RateLimiterTest {

    @Test
    void 窗口内未超阈值全部放行() {
        RateLimiter limiter = new RateLimiter(3, 60_000);
        assertTrue(limiter.allow("ip-1"));
        assertTrue(limiter.allow("ip-1"));
        assertTrue(limiter.allow("ip-1"));
    }

    @Test
    void 超过阈值拒绝() {
        RateLimiter limiter = new RateLimiter(2, 60_000);
        assertTrue(limiter.allow("ip-1"));
        assertTrue(limiter.allow("ip-1"));
        assertFalse(limiter.allow("ip-1"));
    }

    @Test
    void 不同调用方独立计数() {
        RateLimiter limiter = new RateLimiter(1, 60_000);
        assertTrue(limiter.allow("ip-1"));
        assertTrue(limiter.allow("ip-2"));
    }

    @Test
    void 窗口过期后重置计数() throws Exception {
        RateLimiter limiter = new RateLimiter(1, 30);
        assertTrue(limiter.allow("ip-1"));
        assertFalse(limiter.allow("ip-1"));
        Thread.sleep(80);
        assertTrue(limiter.allow("ip-1"));
    }
}
