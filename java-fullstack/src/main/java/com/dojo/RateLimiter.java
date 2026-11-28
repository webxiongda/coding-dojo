package com.dojo;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 固定窗口限流：同一调用方在窗口期内最多 limit 次请求。
 * <p>
 * 生产环境用 Redis + Lua 保证多实例一致性；这里用内存版练核心语义。
 */
public class RateLimiter {

    private final int limit;
    private final long windowMillis;
    private final Map<String, Window> windows = new ConcurrentHashMap<>();

    public RateLimiter(int limit, long windowMillis) {
        this.limit = limit;
        this.windowMillis = windowMillis;
    }

    public boolean allow(String caller) {
        long now = System.currentTimeMillis();
        // compute 把计数自增与窗口重置原子化
        Window w = windows.compute(caller, (k, existing) -> {
            if (existing == null || now - existing.start >= windowMillis) {
                return new Window(now, 1); // 新窗口
            }
            existing.count++;
            return existing;
        });
        return w.count <= limit;
    }

    private static class Window {
        final long start;
        int count;

        Window(long start, int count) {
            this.start = start;
            this.count = count;
        }
    }
}
