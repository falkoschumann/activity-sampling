# Agent Instructions

## Project Overview

Periodically ask the user about their current activity and log it for analysis.

## Build and Test Commands

All necessary commands can be run via `make`.

- `make` runs a full build with all tests and checks. Must be run successfully
  before commit.
- `make check` runs only unit tests and checks. This is triggered as a Claude
  stop hook.
- `make fix` fixes common linting issues and format the code. Should be run
  before `make check`.

## Project Language

Use English for all project files. Chat with the user in their preferred
language.

## Architecture

The repository contains one Electron desktop app:

- `src/main` contains the main process with application, infrastructure and the
  menu.
- `src/preload` exposes the IPC channels to the renderer.
- `src/renderer` contains the user interface with one window per page.
- `src/shared` contains the domain and the IPC channels shared by all processes.
- The domain model (ESDM) lives in `domain.esdm.yaml`, `activity-sampling/` and
  `integration/`.

## Architecture Documentation

Read the [Architecture Communication Canvas](docs/README.md) before making
structural changes, and update it when the architecture changes.

## Commits

Use the scope `model` for the ESDM model. Changes to the app need no scope.
