// Copyright (c) 2026 Falko Schumann. MIT license.

import {
  base,
  defineConfig,
  globalIgnores,
  react,
  sheriff,
  web,
} from "@muspellheim/scripts/eslint";

const config = defineConfig([
  globalIgnores(["out/", "tmp/", ".venv/"]),
  base(),
  react,
  sheriff,
  web,
  {
    // eslint-plugin-headers finds no header in files without code
    files: ["**/env.d.ts"],
    rules: { "headers/header-format": "off" },
  },
]);

export default config;
