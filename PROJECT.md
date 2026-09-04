# Project Notes

## Purpose

`tv-calendar-switcher` is a Home Assistant Lovelace custom card for browsing TV-related calendar events and triggering an existing Home Assistant script that performs the actual channel switch.

The frontend is intentionally lightweight. Business rules for channel resolution and device control remain in Home Assistant scripts and automations.

## Architecture

- Main source folder: `src/`.
- Main entry point: `src/tv-calendar-switcher.ts`.
- Localized UI strings: `src/localize.ts`.
- Built artifact: `dist/tv-calendar-switcher.js`, committed for Home Assistant/HACS consumption.
- Important data/config files: `package.json`, `vite.config.js`, `channel-icons.json`, `hacs.json`, `.env.example`, `README.md`, `HANDOVER.md`, and `PROJECT.md`.
- Home Assistant examples and blueprints: `HA-scripts/`, `HA-automations/`, and `blueprints/`.
- Deployment helper: `scripts/deploy.sh`.

## Design Decisions

- The card reads calendar data from Home Assistant, not external APIs.
- The card does not own channel-matching logic beyond lightweight hint extraction for display and logos.
- The card calls an existing Home Assistant script instead of embedding switching logic in the frontend.
- The switching script accepts current and future calendar entries. It only forwards the selected program title for EPG verification when that entry is live.
- Live highlighting can use a card-specific `live_color`; otherwise it follows the active Home Assistant accent color.
- The built `dist/tv-calendar-switcher.js` file is committed so HACS and manual installs can consume the repository directly.

## Development Workflow

- Preferred shell/tools: Bash and WSL/Linux tooling.
- Main setup command: `npm install`.
- Main build command: `npm run build`.
- Main deployment command: `./scripts/deploy.sh`.
- Deliverables are defined by: `README.md`, `dist/tv-calendar-switcher.js`, `HA-scripts/`, `HA-automations/`, `blueprints/`, and user instructions.
- Keep README examples aligned with the implemented configuration options.

## Documentation

- Primary user documentation: `README.md`.
- Technical/project documentation: `PROJECT.md`, `AGENTS.md`, `HANDOVER.md`, `HACS-PUBLISHING.md`, and `CODEX-WSL-NOTES.md`.
- Examples/templates: `HA-scripts/`, `HA-automations/`, `blueprints/`, `.env.example`, and `channel-icons.json`.
- Protected examples/templates that must not be changed: none documented.

## Validation

- Syntax/compile check: `npm run build`.
- Type-check only: `npm run typecheck`.
- Test command: none documented.
- Lint/typecheck command: use package scripts when relevant.
- Other project-specific checks: verify committed `dist/` output is current after TypeScript changes.

## HACS Notes

- This repository is intended to be published as a HACS `Dashboard` repository.
- The HACS-consumed asset is `dist/tv-calendar-switcher.js`.
- Prefer creating GitHub releases for stable versions, but keep the committed `dist` asset current on the default branch as well.

## Release Process

- Version source: `package.json`.
- Release notes template: `.github/RELEASE_NOTES_TEMPLATE.md`.
- Published release notes: `release-notes/vX.Y.Z.md`.
- Tagging/deployment steps: keep `dist/tv-calendar-switcher.js`, `hacs.json`, release notes, and Git tags synchronized for HACS releases.

## Local Rules

- Keep channel resolution and switching behavior in Home Assistant scripts where possible.
- Prefer strict channel detection from event `location` or documented summary conventions.
- Preserve the separation from `tv-planner-card` unless explicitly asked to merge scope.

## Open Questions

- Whether `dashboard-components/` needs a child AGENTS.md once its purpose stabilizes.
