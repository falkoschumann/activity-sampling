// Copyright (c) 2026 Falko Schumann. MIT license.

import { components, type SheriffConfig } from "@muspellheim/scripts/sheriff";

export const config: SheriffConfig = {
  ...components,
  // Vite asset imports like `icon.png?asset`
  ignoreFileExtensions: (defaults) => [...defaults, "png?asset"],
  depRules: {
    ...components.depRules,
    // Entry points mount the pages of the UI.
    "layer:entry": ["layer:*", "ui:*"],
  },
  entryPoints: {
    main: "src/main/index.ts",
    preload: "src/preload/index.ts",
    burn_up_chart: "src/renderer/burn_up_chart.tsx",
    estimate: "src/renderer/estimate.tsx",
    log: "src/renderer/log.tsx",
    reports: "src/renderer/report.tsx",
    settings: "src/renderer/settings.tsx",
    statistics: "src/renderer/statistics.tsx",
    timesheet: "src/renderer/timesheet.tsx",
  },
};
