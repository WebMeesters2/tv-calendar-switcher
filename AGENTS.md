# AGENTS.md

## Purpose

This repository contains a dedicated Home Assistant project for showing TV-related calendar entries and letting the user trigger TV channel switching from those entries.

The project is intentionally separate from `tv-planner-card`.

Before making changes, read this file, `PROJECT.md`, and `HANDOVER.md`.

## Core Contract

- AGENTS.md files are binding work contracts for their subtrees.
- Work products, source materials, instructions, records, assets, and durable docs must stay understandable from this file and any closer AGENTS.md that may be added later.

## Read Before Editing

1. Read this root AGENTS.md.
2. Read `PROJECT.md`.
3. Read `HANDOVER.md` before changing architecture, workflows, or scope.
4. Identify every file or folder you expect to touch.
5. Read any closer AGENTS.md files along those paths if they are added later.

## Update After Editing

Every meaningful change requires a DOX pass before the task is done.

Update `PROJECT.md`, `HANDOVER.md`, or `README.md` when user-visible behavior, architecture, workflow, validation, release process, or open questions change.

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

## Work Guidance

- Prefer a small, explicit implementation over a flexible abstraction.
- Keep the frontend card focused on display, selection, and lightweight validation.
- Keep channel resolution and switching behavior in Home Assistant scripts where possible.
- Preserve predictable behavior over clever matching heuristics.
- Prefer strict channel detection rules over fuzzy guesses.
- Ask before introducing fuzzy channel matching, extra dependencies, or a different architecture.
- Favor maintainability and explicit configuration over hidden automation.
- Prefer Linux/WSL tools over Windows or PowerShell tools when working in this repository.
- Always use the WSL/Linux version of `git` when working in this WSL repository.
- If a needed Linux tool is missing, stop and tell the user which tool is needed instead of switching to a Windows equivalent by default.

## Data Assumptions

Known likely calendar entities from the handover:

- `calendar.televisie`
- `calendar.pre_tv`

Preferred channel detection inputs:

1. Event `location`
2. A strict naming convention in event `summary`

If detection rules change, document the exact precedence and fallback behavior.

## Coding Standards

- TypeScript: prefer strict typing, avoid `any` unless unavoidable, and keep component logic readable.
- YAML: prefer modern Home Assistant syntax, use native `note:` fields where supported, and keep automations readable.
- Keep frontend channel handling lightweight; channel resolution remains primarily in Home Assistant scripts.

## Verification

Target Home Assistant `2026.6` or newer unless explicitly stated otherwise.

Before considering work complete:

- run the project-specific validation steps once they exist
- for Python code, run `python -m compileall .`
- for TypeScript-based card code, run `npm install` and `npm run build`

If the repository does not yet contain the relevant toolchain files, note that in the handoff instead of inventing extra setup.

## Releases

- Every meaningful released change should have release notes and a version number.
- Use `.github/RELEASE_NOTES_TEMPLATE.md` as the release-notes template when the project has no more specific release process.
- Tag releases when the project release workflow calls for tags.

## Child DOX Index

- `src/`: Lit/TypeScript custom card source. No child AGENTS.md exists yet; root rules apply.
- `dist/`: committed build artifact for Home Assistant/HACS consumption. No child AGENTS.md exists yet; root rules apply.
- `scripts/`: deployment helpers. No child AGENTS.md exists yet; root rules apply.
- `HA-scripts/`, `HA-automations/`, and `blueprints/`: Home Assistant examples and reusable blueprints. No child AGENTS.md exists yet; root rules apply.
- `dashboard-components/`: dashboard-related components/materials. No child AGENTS.md exists yet; root rules apply.
