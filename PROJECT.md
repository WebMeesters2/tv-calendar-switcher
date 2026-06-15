# PROJECT.md

## Overview

`tv-calendar-switcher` is a Home Assistant Lovelace custom card for browsing TV-related calendar events and triggering an existing Home Assistant script that performs the actual channel switch.

The frontend is intentionally lightweight. Business rules for channel resolution and device control remain in Home Assistant scripts and automations.

## Architecture

- `src/tv-calendar-switcher.ts`: main Lit-based custom card implementation
- `src/localize.ts`: localized UI strings
- `dist/tv-calendar-switcher.js`: built artifact committed for Home Assistant / HACS consumption
- `channel-icons.json`: optional channel-to-logo mapping example
- `HA-scripts/`: example script contracts used by the card
- `HA-automations/`: example automations that can work with the card
- `scripts/deploy.sh`: WSL-first helper to copy build output into a Home Assistant `www` directory

## Design Decisions

- The card reads calendar data from Home Assistant, not external APIs.
- The card does not own channel-matching logic beyond lightweight hint extraction for display and logos.
- The card calls an existing Home Assistant script instead of embedding switching logic in the frontend.
- The built `dist/tv-calendar-switcher.js` file is committed so HACS and manual installs can consume the repository directly.

## Development Workflow

1. Install dependencies with `npm install`.
2. Build with `npm run build`.
3. If needed, deploy locally with `./scripts/deploy.sh`.
4. Keep README examples aligned with the implemented configuration options.

## HACS Notes

- This repository is intended to be published as a HACS `Dashboard` repository.
- The HACS-consumed asset is `dist/tv-calendar-switcher.js`.
- Prefer creating GitHub releases for stable versions, but keep the committed `dist` asset current on the default branch as well.
