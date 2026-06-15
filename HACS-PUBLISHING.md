# HACS-PUBLISHING.md

## Purpose

This document describes how to take a Home Assistant frontend component such as a custom Lovelace card, make it HACS-ready, and then add it to HACS as a custom repository.

The steps are written with `tv-calendar-switcher` in mind, but the same process applies to similar custom-card projects.

---

## Part 1: Make The Repository HACS-Ready

### Step 1: Make sure the project builds cleanly

For a TypeScript/Lit card, verify that these commands succeed:

```bash
npm install
npm run build
```

For this repository, always run them from WSL using the Linux Node.js installation.

The build should produce the distributable JavaScript file that Home Assistant will load.

For this project, that file is:

```text
dist/tv-calendar-switcher.js
```

---

### Step 2: Commit the built frontend artifact

HACS expects the installable frontend file to be available in the repository.

For this project, keep this file committed:

```text
dist/tv-calendar-switcher.js
```

If source maps are useful, they may also be committed, but the main requirement is that the installable `.js` file exists.

---

### Step 3: Add `hacs.json`

A HACS frontend repository needs a `hacs.json` file in the repository root.

Example for this project:

```json
{
  "name": "TV Calendar Switcher",
  "render_readme": true,
  "filename": "tv-calendar-switcher.js",
  "homeassistant": "2026.6.0"
}
```

Notes:

- `name`: display name in HACS
- `render_readme`: tells HACS to render `README.md`
- `filename`: the frontend file HACS should expose
- `homeassistant`: minimum supported Home Assistant version

For a dashboard/custom-card repository, `filename` must match the built file name.

---

### Step 4: Make sure the repository structure is simple and predictable

For a custom Lovelace card, the important files are usually:

```text
hacs.json
README.md
dist/tv-calendar-switcher.js
package.json
src/...
```

Keep the install path obvious. Avoid requiring users to build the project themselves when using HACS.

---

### Step 5: Write installation instructions in `README.md`

Document both installation methods:

- HACS installation
- manual installation

For HACS, include:

- the custom repository URL
- the repository type: `Dashboard`
- the expected resource URL, if Home Assistant does not add it automatically

For this project, the HACS resource URL is:

```yaml
url: /hacsfiles/tv-calendar-switcher/tv-calendar-switcher.js
type: module
```

For manual installation, document the `/local/...` path.

---

### Step 6: Add validation automation

It is strongly recommended to validate the project automatically in GitHub Actions.

Minimum useful workflow:

- checkout repository
- install Node.js
- run `npm ci`
- run `npm run build`

This helps catch broken releases before users install them through HACS.

---

### Step 7: Create a release workflow

A release workflow is not strictly required, but it is helpful.

Typical release workflow:

- trigger on published GitHub release
- install dependencies
- build the project
- attach `dist/tv-calendar-switcher.js` to the release

This gives HACS users a cleaner and more traceable release history.

---

### Step 8: Clean up the GitHub repository metadata

In GitHub, set:

- repository description
- topics such as `home-assistant`, `hacs`, `lovelace`, `custom-card`, `dashboard`
- license, if not already present

This is not a technical HACS requirement, but it improves discoverability and trust.

---

## Part 2: Publish The Repository On GitHub

### Step 9: Push the repository

Use SSH from WSL.

Example:

```bash
git remote set-url origin git@github.com:WebMeesters2/tv-calendar-switcher.git
git push -u origin master
```

If the default branch later becomes `main`, adjust accordingly.

---

### Step 10: Create a version tag or GitHub release

HACS works best when the repository has proper releases.

Example:

```bash
git tag v0.1.0
git push origin v0.1.0
```

Or create the release directly in GitHub using the web interface.

Recommended release naming:

```text
v0.1.0
v0.1.1
v0.2.0
```

---

## Part 3: Add The Repository To HACS

### Step 11: Open HACS custom repositories

In Home Assistant:

1. Open HACS.
2. Open the menu.
3. Choose `Custom repositories`.

---

### Step 12: Add the repository

Fill in:

- Repository URL:

```text
https://github.com/WebMeesters2/tv-calendar-switcher
```

- Category:

```text
Dashboard
```

Save it.

---

### Step 13: Install the card from HACS

After adding the repository:

1. Search for `TV Calendar Switcher` in HACS.
2. Open the repository page.
3. Click `Download` or `Install`.

HACS should place the frontend file under:

```text
/hacsfiles/tv-calendar-switcher/tv-calendar-switcher.js
```

---

### Step 14: Register the Lovelace resource if needed

In many cases HACS registers the resource automatically.

If not, add it manually in Home Assistant:

```yaml
url: /hacsfiles/tv-calendar-switcher/tv-calendar-switcher.js
type: module
```

---

### Step 15: Add the card to a dashboard

Example Lovelace configuration:

```yaml
type: custom:tv-calendar-switcher
title: TV vandaag
calendars:
  - calendar.televisie
  - calendar.pre_tv
script: tv_zap_from_calendar_event
days: 1
highlight_live: true
show_calendar_name: true
channel_icons_url: /local/channel-icons.json
max_height: 28rem
language: nl
```

If you want to use logos, also make sure the icon mapping file is available in `/local/` when you reference it there.

---

## Part 4: Checklist

Use this as a quick final checklist.

### Repository checklist

- [ ] `npm run build` succeeds
- [ ] distributable JS file exists in `dist/`
- [ ] distributable JS file is committed
- [ ] `hacs.json` exists and is correct
- [ ] `README.md` contains HACS instructions
- [ ] validation workflow exists
- [ ] release workflow exists
- [ ] GitHub repo has description and topics
- [ ] at least one GitHub release or tag exists

### HACS checklist

- [ ] repository added as `Dashboard`
- [ ] component installs successfully through HACS
- [ ] Lovelace resource is registered
- [ ] card appears in the dashboard picker
- [ ] card loads without browser console errors

---

## Part 5: Notes For This Repository

For `tv-calendar-switcher`, most of the required HACS work is already done.

Current HACS-relevant pieces already present:

- `hacs.json`
- committed built asset in `dist/`
- HACS instructions in `README.md`
- GitHub Actions validation workflow
- GitHub Actions release workflow

The remaining manual steps are mainly:

- set GitHub repo metadata
- create a release tag such as `v0.1.0`
- add the repository to HACS as a custom `Dashboard` repository
- test install/update flow from Home Assistant

---

## References

- [HACS publish documentation](https://www.hacs.xyz/docs/publish/start/)
- [HACS dashboard/plugin requirements](https://www.hacs.xyz/docs/publish/plugin/)
- [HACS repository types](https://www.hacs.xyz/docs/use/repositories/type/)
