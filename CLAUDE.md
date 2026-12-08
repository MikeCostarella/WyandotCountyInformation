# WyandotCountyInformation: agent instructions

Read this before changing anything in this repo. It applies to every coding agent and every
machine (lvp-01, lvp-02).

## What this is

A searchable directory of government, education, health, business, community and news links for
Wyandot County, Ohio, with a strip of the other fleet apps for the county. The links are kept by hand
in this repo; the app list comes from the OhioCounties hub.

- Live: https://mikecostarella.github.io/WyandotCountyInformation/
- Category (Statehouse manifest): county-information
- One of 88 `<County>CountyInformation` apps that share their code. Plain JavaScript (no TypeScript).

## Fleet standards

This app is held to `C:\projects\FleetStandards\STANDARDS.md`. Before handing work back, run:

```powershell
cd C:\projects\FleetStandards; python tools\fleet_check.py WyandotCountyInformation
cd C:\projects\WyandotCountyInformation\react-app; npm run build
```

Both run in **PowerShell**. There is no type check here: the app has no tsconfig. A required check
that fails is a blocker, not a note.

## How Mike works (do these by default)

- Every command gets its `cd` and says whether it runs in **PowerShell** or **cmd**. He uses
  Windows PowerShell 5, so chain commands with `;`, never `&&`.
- Put changes straight into `C:\projects\WyandotCountyInformation`. No zip deliveries.
- Hand back commit instructions **per repo**: which repo to select in Statehouse UI, the files changed
  and why, then a summary and a description, each in its own fenced code block.
- Leave Statehouse UI clean: 0 dirty, 0 flagged. Resolve stray changes and drop a Discard's stash.

## Fleet rules learned the hard way

From `C:\projects\Statehouse\design\how-this-fleet-goes-wrong.md`:

- **Values copied from another repo** (county name, base path, og:url) compile and deploy green
  while describing the wrong place. After any copy, grep for the source county's name.
- **Report before apply.** Sweeps print what they would change and only write when told to.
- **Suspect the counter before believing the count.** Add the columns up and spot-check one repo per bucket.
- Scripts are pure ASCII. Write files UTF-8 without a BOM.
- Use `git --no-optional-locks status` from the device bridge.

## This repo's specifics

**Only two things here are this county's own. Edit these freely:**

- `react-app/src/data/links.js` - the curated links, their categories and the auditor's data vendor.
- The search hint and vendor label, which live in `react-app/src/config/county.js` and survive a sweep.

**Everything else is generated or swept. Do not hand-edit it in this repo; a sweep overwrites it.**
Make the change in the reference repo, `C:\projects\TrumbullCountyInformation`, check it there, then sweep:

| Files | Owned by |
|---|---|
| `src/App.jsx`, `src/index.css`, `src/data/countyApps.js`, `src/components/*.jsx`, `src/config/county.js` (names and the fallback app list) | `Statehouse\scripts\sweep-county-information.py` |
| `index.html` link-preview tags, `vite.config.js`, `src/main.jsx`, `package.json`, `package-lock.json`, `public/favicon.png`, `public/icons/` | `Statehouse\scripts\sweep-county-information-pwa.py` |
| `public/og-image.png` | `Statehouse\scripts\make-voters-og-images.py --kind Information` |
| this file | `Statehouse\scripts\write-county-information-claude-md.py` |

- The county-apps strip is read live from the hub's `county-apps.json`; the list in `county.js` is only
  the fallback for when the hub cannot be reached. To add or rename an app, change the hub
  (`OhioCounties\react-app\src\data\counties.ts`), not this repo.
- `og:url` and `og:image` in `index.html` must be this app's own Pages address.
- `public/og-image.png` is for link previews only and is kept out of the offline cache on purpose.
