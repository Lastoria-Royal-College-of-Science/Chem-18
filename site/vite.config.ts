import { globSync } from "node:fs";
import { dirname } from "node:path";
import { defineConfig } from "vite-plus";

export default defineConfig({
  appType: "mpa",
  plugins: [
    {
      name: "myst-preview",
      configurePreviewServer(server) {
        // MyST links to /lesson but writes /lesson/index.html.
        const pages = new Set(
          globSync("*/index.html", { cwd: server.config.build.outDir }).map(
            (file) => "/" + dirname(file),
          ),
        );
        server.middlewares.use((req, _res, next) => {
          const url = req.url ?? "";
          const path = url.split("?")[0];
          if (pages.has(path))
            req.url = url.replace(path, path + "/index.html");
          next();
        });
      },
    },
  ],
});
