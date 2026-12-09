// Copyright (c) 2026 Falko Schumann. MIT license.

import { resolve } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig } from "electron-vite";

export default defineConfig({
  main: {
    server: {
      watch: {
        ignored: ["data", "testdata"],
      },
    },
  },
  preload: {
    build: {
      rolldownOptions: {
        // Sandboxed preload scripts do not support ES modules.
        output: { format: "cjs" },
      },
    },
  },
  renderer: {
    build: {
      rolldownOptions: {
        input: {
          burn_up_chart: resolve(
            import.meta.dirname,
            "src/renderer/burn-up-chart.html",
          ),
          estimate: resolve(import.meta.dirname, "src/renderer/estimate.html"),
          log: resolve(import.meta.dirname, "src/renderer/log.html"),
          report: resolve(import.meta.dirname, "src/renderer/report.html"),
          settings: resolve(import.meta.dirname, "src/renderer/settings.html"),
          statistics: resolve(
            import.meta.dirname,
            "src/renderer/statistics.html",
          ),
          timesheet: resolve(
            import.meta.dirname,
            "src/renderer/timesheet.html",
          ),
        },
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          // WORKAROUND: Silence deprecation warnings in Bootstrap 5.3
          // See https://github.com/twbs/bootstrap/pull/41512
          silenceDeprecations: [
            "import",
            "color-functions",
            "global-builtin",
            "if-function",
          ],
        },
      },
    },
    plugins: [react()],
  },
});
