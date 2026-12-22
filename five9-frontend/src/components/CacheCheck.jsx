
import { useEffect, useState } from "react";
import { checkCache } from "../utils/cacheManager";

export default function CacheCheck() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    async function execute() {
      try {
        const data = await checkCache();
        setResult(data);
      } catch (error) {
        setResult({
          status: "error",
          message: error.message
        });
      }
    }

    execute();
  }, []);

  return (
    <pre>
      {JSON.stringify(result, null, 2)}
    </pre>
  );
}


let cacheMonitorInterval = null;

export function startCacheMonitoring() {
  if (cacheMonitorInterval !== null) {
    return;
  }

  checkCache().catch((error) => {
    console.error("Initial cache check failed:", error);
  });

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