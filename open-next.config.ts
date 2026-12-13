import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

// ISR: the home page (revalidate 3600) and /api/stars' GitHub fetch (revalidate 300) are cached in R2;
// stale entries are regenerated through the in-worker queue (WORKER_SELF_REFERENCE).
export default defineCloudflareConfig({
	incrementalCache: r2IncrementalCache,
	queue: memoryQueue,
});
