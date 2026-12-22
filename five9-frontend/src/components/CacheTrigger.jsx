
import { useEffect, useState } from "react";
import { generateCache } from "../utils/cacheManager";

export default function CacheTrigger() {
  const [status, setStatus] = useState("Generating cache...");
  const [cacheSize, setCacheSize] = useState(0);

  useEffect(() => {
    async function execute() {
      try {
        const result = await generateCache();

        setCacheSize(result.cacheSizeMB);
        setStatus("Cache generation completed");
      } catch (error) {
        console.error(error);
        setStatus("Cache generation failed");
      }
    }

    execute();
  }, []);

  return (
    <div>
      <h2>Five9 Cache Generator</h2>
      <p>{status}</p>
      <p>Cache Size: {cacheSize} MB</p>
    </div>
  );
}
