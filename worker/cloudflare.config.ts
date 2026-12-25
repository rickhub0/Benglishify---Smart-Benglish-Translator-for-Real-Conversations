import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./translation.mjs" with { type: "cf-worker" };
export default defineConfig({
  worker: {
    name: "benglishify-free-ai",
    entrypoint,
    compatibilityDate: "2026-12-25",
    workersDev: true,
    previewUrls: false,
    env: {
      AI: bindings.ai(),
      RATE_LIMITER: bindings.rateLimit({namespace:"25122026",simple:{limit:30,period:60}}),
    },
    observability:{enabled:false},
  },
});