
const CACHE_NAME = "dummy-five9-cache";
const CACHE_THRESHOLD_MB = 300;
const DUMMY_CACHE_SIZE_MB = 500;
const CHUNK_SIZE_MB = 5;

const MB = 1024 * 1024;
const STATUS_KEY = "five9.cache.status";

export async function checkCache() {
  const cache = await caches.open(CACHE_NAME);
  const requests = await cache.keys();

  let totalBytes = 0;

  for (const request of requests) {
    const response = await cache.match(request);

    if (response) {
      const buffer = await response.clone().arrayBuffer();
      totalBytes += buffer.byteLength;
    }
  }

  const cacheSizeMB = totalBytes / MB;

  const result = {
    status:
      cacheSizeMB > CACHE_THRESHOLD_MB
        ? "high cache"
        : "low cache",
    cacheSizeMB: Number(cacheSizeMB.toFixed(2)),
    thresholdMB: CACHE_THRESHOLD_MB,
    checkedAt: new Date().toISOString(),
  };

  localStorage.setItem(STATUS_KEY, JSON.stringify(result));

  return result;
}

export async function generateCache() {
  if (!("caches" in window)) {
    throw new Error("Cache Storage is not supported.");
  }

  const cache = await caches.open(CACHE_NAME);
  const chunkCount = DUMMY_CACHE_SIZE_MB / CHUNK_SIZE_MB;

  for (let index = 0; index < chunkCount; index++) {
    const data = new Uint8Array(CHUNK_SIZE_MB * MB);

    const request = new Request(
      `${window.location.origin}/__dummy_cache__/chunk-${index}`
    );

    const response = new Response(data, {
      headers: {
        "Content-Type": "application/octet-stream",
      },
    });

    await cache.put(request, response);
  }

  return await checkCache();
}

export async function clearDummyCache() {
  await caches.delete(CACHE_NAME);

  return await checkCache();
}

export function getCacheStatus() {
  const storedStatus = localStorage.getItem(STATUS_KEY);

  if (!storedStatus) {
    return {
      status: "unknown",
      cacheSizeMB: 0,
      checkedAt: null,
    };
  }

  return JSON.parse(storedStatus);
}

// cache check trigger
let cacheMonitorInterval = null;

export function startCacheMonitoring() {
  if (cacheMonitorInterval !== null) {
    return;
  }

  checkCache();

  cacheMonitorInterval = setInterval(() => {
    checkCache().catch((error) => {
      console.error("Cache monitoring failed:", error);
    });
  }, 2000);
}

export function stopCacheMonitoring() {
  if (cacheMonitorInterval !== null) {
    clearInterval(cacheMonitorInterval);
    cacheMonitorInterval = null;
  }
}