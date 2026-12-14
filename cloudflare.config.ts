import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./dist/_worker.js" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "zfb-example-workers-cache",
    entrypoint,
    compatibilityDate: "2026-05-01",
    compatibilityFlags: ["nodejs_compat"],
    workersDev: true,
    previewUrls: true,
    env: { ASSETS: bindings.assets(), PURGE_TOKEN: bindings.secret() },
    assets: { notFoundHandling: "404-page", runWorkerFirst: false },
    cache: { enabled: true },
    // Cloudflare dashboard owns custom-domain aliases.
  },
});
