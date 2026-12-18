# Hourplanner

A calm, private, single-page life planner that opens **directly on the planner** — no marketing page.

Inspired by the whole-life planning idea behind Softhour Planner and the Google Drive sync approach of **Akash’s Tasks**, rebuilt with original design, copy, illustrations and code.

## Open / deploy

**Live site: https://akashmagare.github.io/hourplanner/**
**Source repo: https://github.com/AkashMagare/hourplanner**

The `hourplanner/` folder is a complete static site ready for GitHub Pages, Netlify, Cloudflare Pages, Vercel or any HTTPS static host:

```
hourplanner/
├─ index.html              ← the whole planner (HTML + CSS + JS inline)
├─ manifest.webmanifest    ← installable PWA manifest
├─ sw.js                   ← offline service worker
├─ _headers                ← caching headers for Netlify-style hosts
├─ favicon.ico
├─ apple-touch-icon.png
├─ icons/
│  ├─ app-icon.svg
│  ├─ icon-32.png
│  ├─ icon-192.png
│  └─ icon-512.png
└─ README.md
```

- **Local use:** double-click `index.html`. Everything works offline; Google Sign-In is disabled on `file://` and will explain that it needs `http://localhost` or `https://`.
- **Deploy (GitHub Pages — already set up):** push to `main` and the site rebuilds automatically at `https://akashmagare.github.io/hourplanner/`.
- **Deploy elsewhere:** drag the `hourplanner` folder into Netlify (or your host). No build command is needed.
- **Local server with Google Sign-In:** run `npx serve hourplanner` (or any static server) and open the localhost URL. Remember to also add `http://localhost:PORT` as an authorised JavaScript origin in the Google OAuth client.

## Google Sign-In + Drive sync

The planner uses the same Google Identity Services token client and Drive `drive.appdata` scope as Akash’s Tasks. It is wired with this OAuth client ID:

```
591961645314-2m5saoavkt97hgkc4iebgmcus0asnrk7.apps.googleusercontent.com
```

**Authorised JavaScript origins currently expected in that OAuth client:**

```
https://akashmagare.github.io
```

(plus whatever origins you already use, e.g. the old Akash’s Tasks domain and any `http://localhost:PORT` you develop on)

- Click **Sign in with Google** in the sidebar, the top bar, or **Settings → Google Drive sync**.
- The planner opens directly; sign-in is never a blocking screen. Once connected, changes save automatically to a private hidden Drive app folder file named **`hourplanner.json`** (debounced ~2 seconds), and a newer Drive copy is pulled when you press **Sync now** or return to the app.
- **First-time migration:** if `hourplanner.json` does not exist yet in Drive, the first connection checks the same app folder for the old **`akash-tasks.json`** file. If found, its tasks and projects are converted and moved into Hourplanner, then uploaded as `hourplanner.json`.
- If `hourplanner.json` exists and this device has fresh local edits, you get a simple choice: download Drive and replace this device, or keep this device and upload it.
- **Settings → Google Drive sync** also gives you **Sync now**, **Upload this device**, **Download from Drive** and **Sign out**.
- **To use a different OAuth client:** replace `GOOGLE_CLIENT_ID` in `index.html`, or define `window.HOURPLANNER_GOOGLE_CLIENT_ID = '…'` in a small script before the main script.
- **OAuth setup:** open the OAuth 2.0 Client ID in Google Cloud Console (APIs & Services → Credentials), and under **Authorised JavaScript origins** make sure this origin is listed:

  - `https://akashmagare.github.io` ← the live GitHub Pages site
  - any `http://localhost:PORT` you develop on

  Direct link to edit the client: `https://console.cloud.google.com/apis/credentials/oauthclient/591961645314-2m5saoavkt97hgkc4iebgmcus0asnrk7.apps.googleusercontent.com`
  Also make sure the **Google Drive API** is enabled in that project. The existing client already has Drive API access; a new deployment domain just needs to be added as an allowed origin.

## Tasks moved from Akash’s Tasks

Your **full live export** from Akash’s Tasks (`akash-tasks-2026-12-18.json`, format v4) is embedded inside Hourplanner — all **59 tasks plus the 2 project boxes that had no tasks of their own = 61 items**:

- **21 open / 40 completed**, with original due dates, completion state, priorities (`High / Medium / Low`), areas (`Job`, `Business`, `Personal`, `Hobby`) and project names preserved.
- Sub-tasks are kept as tasks and their notes show which task they belong to (e.g. `Sub-task of: Give All Pending Documents…`).
- Repeating tasks are labelled with their cadence in the notes (e.g. `Repeats: Every day`, `Repeats: Every month`), with a lighter 15-minute default estimate.
- Project names appear as a chip on each task; **Edit task → Project / list** keeps them editable. The eight projects come across as: Stock Audit (4 tasks), Formaline & Glycerine Order (10), EMI & SIP (11), Kotak Loan (3), Shreetej Enterprises Account (1), Union Bank Loan Transfer (1), plus `Renew MPCB certificate` and `Search for Aluminium Scrap Vendors` as standalone tasks.
- If a newer Google Drive copy of `akash-tasks.json` exists when you sign in with Google, the planner prefers that fresher data over this embedded snapshot.
- The recurring daily task notes its repeat (`Repeats: Every day`), and the original review remarks are kept in task notes.
- If your live Akash’s Tasks data lives in Google Drive, the first Google sign-in replaces the seeded migrated copy with your actual Drive tasks automatically.
- You can also import an old Akash’s Tasks JSON export via **Settings → Import backup** — it recognises that format and replaces the migrated tasks only, leaving the rest of your planner intact.

## Rupee-first money

- Default currency is **₹ (Indian Rupee)** everywhere: Today quick capture, Money, budgets, expense logs, Goals and formatting use `₹` with Indian digit grouping (e.g. `₹1,20,000.00`).
- Sample budget is **₹45,000**, with realistic rupee sample expenses.
- Quick Capture understands `Groceries ₹420`, `Pay electricity bill ₹2,450`, `Buy stationery for 250 rupees`, etc.
- Other currencies ($, €, £, ¥) remain available in **Settings → Little preferences → Currency**, but ₹ is the default and first option.

## Planner features

| Space | What it does |
| --- | --- |
| **Today** | Greeting, daily intention, rhythm ring, next-up event, schedule with "now" marker, tasks, habits, care snapshot, quick capture, 25/50-min focus timer. |
| **Calendar** | Month grid, day view, add/edit/delete events, colour categories, upcoming agenda. |
| **Week plan** | Floating cards dragged (or tapped) onto days, editable daily capacities, free-hour count, "it all fit" celebration. |
| **Tasks** | Today / Upcoming / Someday / All open / Done, priorities, areas, projects, estimates, pinning, notes, "move to tomorrow". |
| **Habits** | Daily or chosen weekdays, 7-day check-in grid, editable history, 30-day consistency, grace days (every 7 check-ins earns one off). |
| **Goals & garden** | Annual goals, progress logging, 12-month blooming garden, "try a year of tiny steps" simulator. |
| **Journal** | Five SVG moods, one-line diary, three good things, autosave, month-of-moods calendar, past pages, journaling streak. |
| **Care** | Tappable water glasses + weekly chart, sleep slider + 7-night average, 4-in/6-out breathing orb with cycle and mindful-minute counts. |
| **Money** | Monthly budget, left-to-spend ring, daily room, categories, spending log, month navigation, ₹ default. |
| **Notes** | Colour swatches, sticky-note board, search, pinning, editing. |
| **Library** | Currently-reading spotlight, page logging, finished shelf, want-to-read pile, cover colours. |
| **Vision board** | Six original SVG scenes or your own uploaded photo, with a checkable next step per card. |
| **Weekly reset** | Four-step ritual (~10 minutes): what went well, what can wait, three priorities, one word; can create pinned tasks for next Monday. |
| **Trophies** | 36 gentle trophies, XP, levels and titles. |
| **Settings** | Name, five themes, custom accent, background photo, currency, water goal, Google Drive sync, backup export/import, reset / clean slate. |

## Keyboard shortcuts

`N` quick capture · `1` Today · `2` Calendar · `3` Tasks · `4` Journal · `5` Money · `H` Habits · `Esc` close modal / menu

## Privacy & storage

- Local data is kept in this browser (`localStorage` key `hourplanner.v2`).
- With Google connected, a copy syncs only to your own Google Drive hidden app folder; no Hourplanner server exists and no analytics/tracking are included.
- Uploaded images are resized locally and stored in your planner data.
- The app shell, icons and manifest are cached by `sw.js` for offline use; Google API and sign-in requests are never cached.
