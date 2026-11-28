package com.dojo;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.function.Function;

/**
 * 缓存防护：模拟「回源 + 写缓存 + 空值兜底穿透」。
 * <p>
 * 生产环境用 Redis / Caffeine；这里剥出核心语义便于练习。
 * 关键点：函数返回 null 也要占位缓存，否则每次都击穿到 DB。
 */
public class CacheGuard {

    /** 用哨兵对象区分「没有缓存项」与「缓存了空值」。 */
    private static final Object NULL_SENTINEL = new Object();

    private final Map<String, Object> cache = new ConcurrentHashMap<>();

    public void put(String key, String value) {
        cache.put(key, value == null ? NULL_SENTINEL : value);
    }

    /**
     * 读缓存；未命中时调用 loader 回源，并把结果（含 null）写入缓存。
     */
    public String get(String key, Function<String, String> loader) {
        Object cached = cache.computeIfAbsent(key, k -> {
            String loaded = loader.apply(k);
            return loaded == null ? NULL_SENTINEL : loaded;
        });
        return cached == NULL_SENTINEL ? null : (String) cached;
    }
}
