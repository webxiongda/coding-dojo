package com.dojo;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

/**
 * 缓存防护练习：缓存穿透用空值兜底，避免请求击穿到数据库。
 */
class CacheGuardTest {

    @Test
    void 命中缓存直接返回缓存值() {
        CacheGuard guard = new CacheGuard();
        guard.put("user:1", "Alice");
        assertEquals("Alice", guard.get("user:1", k -> "DB-" + k));
    }

    @Test
    void 未命中时回源并写入缓存() {
        CacheGuard guard = new CacheGuard();
        int[] loadCount = {0};
        String v1 = guard.get("user:2", k -> { loadCount[0]++; return "DB-" + k; });
        String v2 = guard.get("user:2", k -> { loadCount[0]++; return "DB-" + k; });
        assertEquals("DB-user:2", v1);
        assertEquals("DB-user:2", v2);
        assertEquals(1, loadCount[0], "回源只应发生一次");
    }

    @Test
    void 空结果也应缓存防止穿透() {
        CacheGuard guard = new CacheGuard();
        int[] loadCount = {0};
        guard.get("user:missing", k -> { loadCount[0]++; return null; });
        String v2 = guard.get("user:missing", k -> { loadCount[0]++; return "late-value"; });
        assertNull(v2, "第二次仍应拿到空值缓存");
        assertEquals(1, loadCount[0], "穿透防护：空值不应重复回源");
    }
}
