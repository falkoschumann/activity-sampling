// Copyright (c) 2026 Falko Schumann. MIT license.

import { base } from "@muspellheim/scripts/stylelint";

/** @type {import("stylelint").Config} */
const config = {
  ...base,
  ignoreFiles: [...(base.ignoreFiles || []), "out/**", "tmp/**"],
};

export default config;
