# Architecture Communication Canvas for Activity Sampling

- 🟩 Requirements: What should the system do?
- 🟦 Solution: How is it done? How does it work?
- 🟥 What are known problems and risks?

## 🟩 Value Proposition

Periodically ask the user about their current activity and log it for analysis.

## 🟩 Key Stakeholder

- Freelancers
- Software engineers
- Software developers
- Product Owners
- Project managers

## 🟩 Core Functions

- Ask periodically
- Log activity
- Current interval
- Recent activities
- Time report
- Timesheet
- Monitor capacity
- Estimate
- Burn up chart
- Lead time and throughput

Planned:

- Cumulative Flow

## 🟩 Quality Requirements

- Easy to use
- Portable for all major platforms (macOS, Windows, Linux, iOS, Android)
- Fast reporting (< 2 sec)

## 🟩 Business Context

<!-- image source: images/business-context.puml -->

![Business context](images/business-context.png)

## 🟦 Core Decisions - Good or Bad

- Use web first approach to target all platforms (PWA)
- Use predefined components to reduce the effort
- Use a mature component framework
- Reduce the use of third-party frameworks and libraries to a minimum

## 🟦 Components / Modules

<!-- image source: images/components.puml -->

![Components](images/components.png)

## 🟦 Technologies

- Electron
- React
- TypeScript
- Node.js LTS
- Bun
- Vite
- Vitest, ESLint, Prettier
- Build with make
- Use Docker for infrastructure

Planned:

- Cloud
- Capacitor or Apache Cordova

## 🟥 Risks and Missing Information

- Platform features such as notifications do not work as expected in all
  browsers

---

Software Architecture Canvas, © 2023 by Gernot Starke, Patrick Roos and arc42
Contributors is licensed under Attribution-ShareAlike 4.0 International.
<https://canvas.arc42.org>
