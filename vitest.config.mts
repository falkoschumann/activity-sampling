// Copyright (c) 2026 Falko Schumann. MIT license.

import { base, defineConfig, mergeConfig } from "@muspellheim/scripts/vitest";

export default mergeConfig(
  base,
  defineConfig({
    test: {
      projects: [
        {
          extends: true,
          test: {
            name: "main",
            environment: "node",
            include: ["test/main/**/*.test.ts"],
          },
        },
        {
          extends: true,
          test: {
            name: "renderer",
            environment: "jsdom",
            include: ["test/renderer/**/*.test.{ts,tsx}"],
            setupFiles: ["src/shared/polyfill.ts"],
          },
        },
      ],
    },
  }),
);
