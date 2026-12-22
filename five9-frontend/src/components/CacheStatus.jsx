
import { getCacheStatus } from "../utils/cacheManager";

export default function CacheStatus() {
  const result = getCacheStatus();

  return (
    <pre>
      {JSON.stringify(result, null, 2)}
    </pre>
  );
}
