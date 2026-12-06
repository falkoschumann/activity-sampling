// Copyright (c) 2025 Falko Schumann. All rights reserved. MIT license.

import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import headers from "eslint-plugin-headers";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import ts from "typescript-eslint";

export default defineConfig(
  { ignores: [".venv", "coverage", "dist", "out", "tmp"] },
  {
    extends: [js.configs.recommended, ts.configs.recommended],
    files: ["**/*.{cjs,mjs,js,jsx,ts,tsx}"],
    languageOptions: {
      ecmaVersion: 2024,
      globals: {
        ...globals.es2024,
        ...globals.browser,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      headers,
      react,
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...reactRefresh.configs.recommended.rules,
      "headers/header-format": [
        "error",
        {
          source: "string",
          style: "line",
          trailingNewlines: 2,
          content: `Copyright (c) (copyrightYear) Falko Schumann. All rights reserved. MIT license.`,
          patterns: {
            copyrightYear: {
              pattern: "\\d{4}",
              defaultValue: new Date().getUTCFullYear().toString(),
            },
          },
        },
      ],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],
    },
  },
  {
    // eslint-plugin-headers 1.3.5 finds no header in files without code
    files: ["**/env.d.ts"],
    rules: { "headers/header-format": "off" },
  },
);
