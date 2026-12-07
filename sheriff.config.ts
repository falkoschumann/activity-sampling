// Copyright (c) 2026 Falko Schumann. MIT license.

import { sameTag, type SheriffConfig } from "@sheriff-arch/sheriff-core";

export const config: SheriffConfig = {
  autoTagging: false,
  enableBarrelLess: true,
  barrelFileName: "mod.ts",
  // Vite asset imports like `icon.png?asset`
  ignoreFileExtensions: (defaults) => [...defaults, "png?asset"],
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
  modules: {
    "src/<component>": ["component:<component>", "layer:entry"],
    "src/<component>/application": [
      "component:<component>",
      "layer:application",
    ],
    "src/<component>/domain": ["component:<component>", "layer:domain"],
    "src/<component>/domain/read_models": ["domain:read_model"],
    "src/<component>/domain/value_objects": ["domain:value_object"],
    "src/<component>/domain/services": ["domain:service"],
    "src/<component>/domain/<aggregate>": ["domain:aggregate"],
    "src/<component>/infrastructure": [
      "component:<component>",
      "layer:infrastructure",
    ],
    "src/<component>/ui": ["component:<component>", "layer:ui", "ui:entry"],
    "src/<component>/ui/components": [
      "component:<component>",
      "layer:ui",
      "ui:component",
    ],
    "src/<component>/ui/layouts": [
      "component:<component>",
      "layer:ui",
      "ui:layout",
    ],
    "src/<component>/ui/pages": [
      "component:<component>",
      "layer:ui",
      "ui:page",
    ],
  },
  depRules: {
    "component:*": [sameTag, "component:shared", "domain:*"],
    "layer:entry": ["layer:*"],
    "layer:application": ["layer:infrastructure"],
    "layer:*": [sameTag, "layer:domain", "domain:*"],
    "domain:read_model": ["domain:aggregate", "domain:service"],
    "domain:service": ["domain:aggregate"],
    "domain:*": [sameTag, "domain:value_object"],
    "ui:entry": ["ui:*"],
    "ui:page": ["ui:layout"],
    "ui:*": [sameTag, "ui:component", "layer:domain", "domain:*"],
  },
};
