# TV Calendar Switcher

`tv-calendar-switcher` is a small Home Assistant custom Lovelace card that shows TV-related calendar items and lets the user trigger an existing Home Assistant script to switch the TV to the matching channel.

## Current Scope

This first version is intentionally small:

- reads events from one or more Home Assistant calendar entities
- shows a compact grouped list for today or the configured day window
- keeps entries in chronological order
- scrolls the view toward the current point in the schedule
- dims programs that have already finished
- highlights currently live item titles and outlines their entries
- shows the source calendar for each entry
- shows the event location only when `input_boolean.debugflag` is on
- shows the event description in a tooltip when hovering over an entry
- optionally shows station logos from inline mappings or a JSON file
- can limit the visible list height and scroll inside the card
- supports English and Dutch UI strings
- calls an existing Home Assistant script on tap, including for programs that
  have not started yet

The card currently integrates with the existing script contract in `HA-scripts/TV-zap-from-calendar-event.yaml`.

## Installation

### HACS

1. In HACS, add this repository as a custom repository.
2. Category/type: `Dashboard`.
3. Install `TV Calendar Switcher`.
4. Add the Lovelace resource if HACS does not register it automatically:

```yaml
url: /hacsfiles/tv-calendar-switcher/tv-calendar-switcher.js
type: module
```

Custom repository URL:

```text
https://github.com/WebMeesters2/tv-calendar-switcher
```

My Home Assistant shortcut:

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?repository_id=WebMeesters2/tv-calendar-switcher&category=plugin)

### Manual

1. Build the project.
2. Copy `dist/tv-calendar-switcher.js` to your Home Assistant `www` directory.
3. Optionally copy `channel-icons.json` to the same `www` directory.
4. Add the Lovelace resource:

```yaml
url: /local/tv-calendar-switcher.js
type: module
```

## Card Configuration

Example:

```yaml
type: custom:tv-calendar-switcher
title: TV vandaag
calendars:
  - calendar.televisie
  - calendar.pre_tv
script: tv_zap_from_calendar_event
days: 1
highlight_live: true
live_color: "#ff9800"
show_calendar_name: true
channel_icons_url: /local/channel-icons.json
max_height: 28rem
language: nl
```

## Configuration Notes

- entries are displayed in chronological order
- if the same event exists in both a live calendar and a `pre` calendar, only the live-calendar entry is shown
- `show_calendar_name` defaults to `true`
- `live_color` sets the live title, outline, glow, and subtle background tint;
  when omitted, the card uses the active Home Assistant `--accent-color`
- event locations remain available for channel detection and switching, but are displayed only while `input_boolean.debugflag` is `on`
- any valid current or future entry can be used to switch to its channel; for a
  future entry, the selected future program title is not compared with the
  program currently airing on that channel
- `channel_icons_url` can point to a JSON file such as `/local/channel-icons.json`
- `channel_icons` can be used for inline channel-to-logo mappings
- `max_height` can be any Home Assistant/CSS length such as `28rem`, `420px`, or `50vh`; when set, the event list scrolls inside the card
- `language` currently supports `en` and `nl`

Example inline icons:

```yaml
channel_icons:
  SBS9: https://images.open-epg.com/8692.png
  BBC NL: https://images.open-epg.com/8548.png
```

## Required Home Assistant Script

The configured script should accept at least these fields:

- `summary`
- `start`
- `end`
- optionally `location`

This matches the current repository script:

- [HA-scripts/TV-zap-from-calendar-event.yaml](HA-scripts/TV-zap-from-calendar-event.yaml)

## Development

Build commands:

```bash
npm install
npm run build
```

Type-check only:

```bash
npm run typecheck
```

## Local Environment

A commit-safe template is included in [`.env.example`](.env.example).

Create a local `.env` file when you want to override deploy settings, for example:

```bash
cp .env.example .env
```

Current supported variable:

- `HA_WWW_DIR`: target Home Assistant `www` directory mounted in WSL via Samba, for example `/mnt/ha-config/www`

## Deploy

A WSL-first deploy helper is included at [`scripts/deploy.sh`](scripts/deploy.sh).

Typical flow:

```bash
cp .env.example .env
# edit .env if needed
./scripts/deploy.sh
```

The script:

- runs `npm run build`
- copies `dist/tv-calendar-switcher.js` to `$HA_WWW_DIR`
- also copies the sourcemap when present
- copies `channel-icons.json` when present

## Notes

- The card intentionally keeps channel resolution out of the frontend.
- The actual channel lookup and zapping remain in Home Assistant scripts.
- A later version can add richer filtering and better event classification.
- Build and deploy still require Node.js and npm to be installed inside WSL.
- For HACS, the repository should also have a GitHub description, topics, and tagged releases for the best experience.

## Blueprints

This repository also includes reusable Home Assistant blueprints for the example
scripts and automation:

- `blueprints/script/webmeesters2/tv-zap-from-calendar-event.yaml`
- `blueprints/script/webmeesters2/tv-zap-naar-kanaal.yaml`
- `blueprints/script/webmeesters2/tv-aan.yaml`
- `blueprints/script/webmeesters2/tv-uit.yaml`
- `blueprints/automation/webmeesters2/schakel-tv-kanaal-obv-agenda.yaml`

The existing files in `HA-scripts/` and `HA-automations/` remain as concrete
examples from the current setup. The blueprints expose the environment-specific
entities and scripts as inputs so they can be reused in another Home Assistant
installation.


Important portability note:

- These blueprints were designed around an Android/Google TV style media setup, in this case a Google TV Streamer.
- The higher-level flow is reusable, but low-level actions such as remote commands, app launching, source selection, and some media-player attributes may need to be adapted for another TV platform or integration.
