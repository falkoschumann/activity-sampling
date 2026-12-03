# Architecture Communication Canvas for Activity Sampling

- 🟩 Requirements: What should the system do?
- 🟦 Solution: How is it done? How does it work?
- 🟥 What are known problems and risks?

## 🟩 Value Proposition

Periodically ask the user about their current activity and log it for analysis.

## 🟩 Key Stakeholder

- Software developers, who track their activities
- Product owners, who analyze the effort

## 🟩 Core Functions

- Ask periodically for the current activity: start and stop the timer, show the
  current interval and notify when it has elapsed
- Log activity (client, project, task, optional notes and category)
- Recent activities with time summaries
- Report on clients, projects, tasks and categories
- Statistics: histograms and medians for hours worked and cycle times
- Estimate tasks with cycle times
- Burn-up chart
- Timesheet with capacity, holidays and vacations
- Export timesheet (Harvest format)

Planned:

- Cumulative flow
- Import holidays from an iCalendar file

## 🟩 Quality Requirements

- **Reliability:** The notification reminds the user on time at the end of each
  interval, even when the app runs in the background.
- **Usability:** Logging the current activity takes one click on the
  notification. The user interface follows the UI/UX guidelines of ISO 9241-110.
- **Performance:** Reports, statistics and timesheets open within 2 seconds for
  10 years of logged activities (about 60,000 activities at 8 hours a day in
  20-minute intervals).
- **Portability:** Runs on macOS, Windows and Linux. Planned: iOS and Android.

## 🟩 Business Context

<!-- image source: images/business-context.puml -->

![Business context](images/business-context.png)

## 🟦 Core Decisions - Good or Bad

- [Electron desktop app instead of a PWA](decisions/0001-use-electron-instead-of-a-pwa.md)
- Domain-driven design
- Functional core and imperative shell: A-Frame architecture, logic sandwich,
  infrastructure wrappers and nullables (testing without mocks). Sheriff checks
  the module rules.
- [Event sourcing with the activity log as CSV file](decisions/0002-store-activities-as-events-in-a-csv-file.md)
- Use predefined components of a mature component framework (Bootstrap)
- Reduce third-party frameworks and libraries to a minimum

## 🟦 Components / Modules

<!-- image source: images/components.puml -->

![Components](images/components.png)

## 🟦 Technologies

- TypeScript, Node.js LTS, Bun
- Electron, Electron Builder, electron-vite, Vite
- React, Bootstrap, Bootstrap Icons, Chart.js
- Temporal for dates and times
- Vitest, ESLint, Stylelint, Prettier, Sheriff (module rules)
- ESDM for the domain model, PlantUML (C4) for diagrams
- Build with make, reproducible build in Docker

Planned:

- Capacitor or Apache Cordova for iOS and Android
- Cloud storage to share the data between platforms

## 🟥 Risks and Missing Information

- **Read errors only in the console:** When the activity log or another file
  cannot be read or parsed, the user sees no error and may work with incomplete
  data. Measure: show the error in the GUI (backlog).
- **Notifier after reload:** A reload does not update the last activity of the
  notifier, so the notification may suggest an outdated activity (backlog).
- **Performance with a growing log:** Read models are computed by replaying the
  whole activity log. Whether reports open within 2 seconds for 60,000
  activities is not verified yet. Measure: a performance test with generated
  data.

---

Software Architecture Canvas, © 2023 by Gernot Starke, Patrick Roos and arc42
Contributors is licensed under Attribution-ShareAlike 4.0 International.
<https://canvas.arc42.org>
