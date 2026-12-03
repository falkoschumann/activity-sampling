---
status: accepted
date: 2026-12-03
---

# Use Electron instead of a PWA

## Context and Problem Statement

The system asks the user periodically about their current activity, so it must
send notifications on time and reliably, also when it runs in the background. It
started as a web app with React and an API app with Spring Boot. In the browser,
a timer cannot send notifications regularly and reliably.

## Considered Options

- Web app with React and API app with Spring Boot (PWA)
- Desktop app with Electron
- Native app per platform

## Decision Outcome

Chosen option: "Desktop app with Electron", because the notifications of the
operating system arrive reliably and on time, and one code base serves all
desktop platforms with less effort than porting native apps to each platform.

### Consequences

- Good, because notifications remind the user reliably at the end of each
  interval.
- Good, because there is no server to operate; the data stays on the user's
  machine.
- Good, because one code base runs on macOS, Windows and Linux.
- Bad, because iOS and Android need an additional technology like Capacitor or
  Apache Cordova.
- Bad, because the app has to be packaged, signed and distributed per platform.
- Bad, because an Electron app needs more memory and disk space than a native
  app.
