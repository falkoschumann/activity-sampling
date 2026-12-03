---
status: accepted
date: 2026-12-03
---

# Store activities as events in a CSV file

## Context and Problem Statement

Logged activities are facts that do not change afterwards. Reports, statistics,
estimates and timesheets analyze the whole history, and future analyses will ask
questions that are not known today. The system knows only one kind of event, the
logged activity, and its storage format should be simple. How do we store the
activities?

## Considered Options

- Event sourcing with the activity log as CSV file
- Event sourcing with JSON files (CloudEvents)
- Event sourcing with SQLite
- State-based database

## Decision Outcome

Chosen option: "Event sourcing with the activity log as CSV file", because the
complete history of events also answers new, today unknown questions, which a
state-based database cannot, since it keeps only the current state. CSV is the
simplest format for a single kind of event, and every spreadsheet can read it.

### Consequences

- Good, because new read models can be built from the existing history at any
  time.
- Good, because users can read, correct and analyze the activity log
  independently with any spreadsheet, and correct it with a text editor.
- Good, because no database has to be installed or operated.
- Bad, because read models are computed by replaying the log on each query, so
  performance depends on the length of the log.
- Bad, because only one process may write to the file at a time.
- Bad, because a second kind of event or a change of the event schema requires a
  migration of the file.
