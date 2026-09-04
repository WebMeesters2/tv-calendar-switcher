# Handover: TV Calendar Switcher Project

## Goal

Create a new Home Assistant custom project that shows TV-related calendar entries and lets the user tap an entry to switch the TV to the matching channel.

This should be a separate project from `tv-planner-card`.

---

## Why A Separate Project

`tv-planner-card` is focused on:

- browsing EPG or calendar sources
- copying entries into planning calendars

The requested feature is different in scope:

- show calendar entries for today
- detect whether an entry maps to a TV channel
- trigger TV/channel switching on tap

That is a different UI and a different workflow, so it should not be added to `tv-planner-card`.

---

## Recommended Approach

Build a small dedicated custom Lovelace card rather than forking `calendar-card-pro`.

### Reasoning

- The desired behavior is highly domain-specific.
- The switching logic depends on local channel naming and local TV control setup.
- A fork of `calendar-card-pro` would likely become a maintenance burden.
- A dedicated card keeps the UI small and the behavior explicit.

---

## Suggested Architecture

### Card responsibilities

- Read one or more Home Assistant calendar entities
- Show relevant entries, probably focused on today
- Render a compact list
- Highlight live entries with an optional card-specific color
- On tap, pass event metadata to a Home Assistant script
- Allow valid current and future entries to trigger a channel switch
- Optionally disable tap if the entry is not recognized as a valid channel item

### Home Assistant script responsibilities

- Receive the event metadata
- Resolve the intended channel
- Perform the actual TV/channel switch
- Optionally show a notification when no valid channel could be resolved

---

## Recommended Separation Of Concerns

Keep channel switching out of the frontend card as much as possible.

Use the card for:

- selection
- display
- lightweight validation

Use a Home Assistant script for:

- channel mapping
- media player selection
- source selection
- zap/switch action
- fallback behavior

This keeps the frontend simple and makes the switching logic easier to adjust later.

---

## Data Sources

Likely source calendars:

- `calendar.televisie`
- `calendar.pre_tv`

Existing example usage from the current dashboard uses `calendar-card-pro` with those calendars.

---

## Channel Detection Options

Use an explicit and predictable strategy.

Preferred options:

1. Use the event `location`
2. Use a strict naming convention in `summary`
