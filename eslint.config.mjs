// Copyright (c) 2026 Falko Schumann. MIT license.

import { defineConfig, globalIgnores } from "eslint/config";

import { base, react, sheriff } from "@muspellheim/eslint-config";

const config = defineConfig([
  globalIgnores(["out/", "tmp/", ".venv/"]),
  base(),
  react,
  sheriff,
  {
    // eslint-plugin-headers finds no header in files without code
    files: ["**/env.d.ts"],
    rules: { "headers/header-format": "off" },
  },
]);

export default config;
