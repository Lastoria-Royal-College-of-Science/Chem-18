import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "chem-18",
    compatibilityDate: "2026-12-21",
    workersDev: false,
    previewUrls: false,
    assets: {
      // MyST links to /lesson and exports /lesson/index.html.
      htmlHandling: "drop-trailing-slash",
    },
  },
});
