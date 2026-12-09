// Copyright (c) 2026 Falko Schumann. MIT license.

import { base } from "@muspellheim/scripts/stylelint";

const config = {
  ...base,
  ignoreFiles: [...(base.ignoreFiles || []), "out/**", "tmp/**"],
};

export default config;
