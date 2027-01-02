type CacheEntry<T> = {
    data: T;
    ts: number;
};

const responseCache = new Map<string, CacheEntry<any>>();
const inflightRequests = new Map<string, Promise<any>>();

/**
 * Deduplicates concurrent GET calls and caches responses for ttlMs.
 * Pass `force = true` to bypass cache and fetch fresh data immediately.
 */
export async function cachedGet<T>(
    key: string,
    fetcher: () => Promise<T>,
    ttlMs = 60_000,
    force = false
): Promise<T> {
    if (!force) {
        const hit = responseCache.get(key);
        if (hit && Date.now() - hit.ts < ttlMs) {
            return hit.data as T;
        }
    }

    const pending = inflightRequests.get(key);
    if (pending && !force) {
        return pending as Promise<T>;
    }

    const promise = fetcher()
        .then((data) => {
            responseCache.set(key, { data, ts: Date.now() });
            return data;
        })
        .finally(() => {
            inflightRequests.delete(key);
        });

    inflightRequests.set(key, promise);
    return promise;
}

export function invalidateCache(prefix?: string) {
    if (!prefix) {
        responseCache.clear();
        return;
    }
    Array.from(responseCache.keys()).forEach((key) => {
        if (key.startsWith(prefix)) {
            responseCache.delete(key);
        }
    });
}
