# AGENTS.md

## Purpose

This repository contains a dedicated Home Assistant project for showing TV-related calendar entries and letting the user trigger TV channel switching from those entries.

The project is intentionally separate from `tv-planner-card`.

Before making significant changes, read `HANDOVER.md`.

When `PROJECT.md` is added, read that too before changing architecture or workflows.

---

## Current Project Status

This repository is in an early skeleton stage.

At the moment, `HANDOVER.md` is the primary source of project intent and scope.

Until implementation files exist, prefer small foundational changes and avoid speculative architecture.

---

## Scope

The expected scope for this project is:

- a small dedicated Lovelace card
- focused display of relevant TV calendar entries
- tap handling that passes event metadata to Home Assistant
- channel switching logic handled mainly by Home Assistant scripts

Out of scope unless explicitly requested:

- merging this work into `tv-planner-card`
- forking large third-party cards as a starting point
- moving TV control logic into the frontend unless there is a strong reason

---

## Development Guidance

- Prefer a small, explicit implementation over a flexible abstraction.
- Keep the frontend card focused on display, selection, and lightweight validation.
- Keep channel resolution and switching behavior in Home Assistant scripts where possible.
- Preserve predictable behavior over clever matching heuristics.
- Prefer strict channel detection rules over fuzzy guesses.

---

## Data Assumptions

Known likely calendar entities from the handover:

- `calendar.televisie`
- `calendar.pre_tv`

Preferred channel detection inputs:

1. Event `location`
2. A strict naming convention in event `summary`

If detection rules change, document the exact precedence and fallback behavior.

---

## Change Policy

When editing this project:

1. Make the smallest change that solves the problem.
2. Do not perform unrelated refactors.
3. Do not rename entities, files, or configuration keys unless necessary.
4. Do not expand scope beyond the handover brief without documenting why.
5. Update `HANDOVER.md`, `PROJECT.md`, or `README.md` when user-visible behavior or architecture changes.

---

## Validation

Target Home Assistant `2026.6` or newer unless explicitly stated otherwise.

Before considering work complete:

- run the project-specific validation steps once they exist
- for Python code, run `python -m compileall .`
- for TypeScript-based card code, run `npm install` and `npm run build`

If the repository does not yet contain the relevant toolchain files, note that in the handoff instead of inventing extra setup.

---

## Documentation TODO

Add more detail here once the repository has structure:

- folder layout
- build commands
- deployment workflow
- naming conventions
- script/card configuration examples
- testing expectations

---

## AI Agent Notes

- If implementation details are unclear, prefer preserving the separation described in `HANDOVER.md`.
- Prefer Linux/WSL tools over Windows or PowerShell tools when working in this repository.
- Always use the WSL/Linux version of `git` when working in this WSL repository.
- Do not use Windows `git.exe` against this repo unless explicitly instructed, because it is known to cause path and execution issues here.
- If a needed Linux tool is missing, stop and tell the user which tool is needed so it can be installed instead of switching to a Windows equivalent by default.
- Ask before introducing fuzzy channel matching, extra dependencies, or a different architecture.
- Favor maintainability and explicit configuration over hidden automation.