# COFI Community Outreach Dashboard

**Live dashboard:** https://gmedranotorres.github.io/cofi-dashboard/

An interactive map and set of indicators that show where community outreach is happening across Chicago neighborhoods. I built it during my internship with [Community Organizing and Family Issues (COFI)](https://cofionline.org/), so staff could see field activity at a glance instead of scrolling through form responses.

![Community Outreach Dashboard showing summary cards and a map of Chicago neighborhoods colored by people spoken to](screenshot.png)

## What it shows

- **Five summary cards:** people spoken to, doors knocked, flyers distributed, children found (ages 0–5), and referrals (children ages 0–4 interested in enrolling)
- **A choropleth map of Chicago neighborhoods**, colored by whichever metric you choose, with a popup for each community
- **A community detail table** with every metric side by side
- **Filters** for date range, community and activity type. The cards, map and table all update together.

## How it works

```text
Google Form  →  Google Sheet  →  Apps Script web app (JSON)  →  index.html (Leaflet map)  →  GitHub Pages
```

1. Outreach staff report each activity through a Google Form, which saves responses to a Google Sheet.
2. A Google Apps Script web app ([`Code.gs`](Code.gs)) reads the sheet and returns one record per response, as JSON, with only the fields the dashboard needs.
3. [`index.html`](index.html) loads that JSON each time the page opens, matches community names to neighborhood boundaries, and draws the cards, map and table.
4. GitHub Pages hosts the page, so new form responses show up without anyone updating the site.

## Data cleaning

Field staff and the city's boundary file don't always use the same neighborhood names (for example "Back of The Yards" in the form and "New City" in the boundaries). Two small scripts helped find the mismatches:

- [`extract_names.py`](extract_names.py) lists every neighborhood name in the boundary file.
- [`compare_names.py`](compare_names.py) compares the form's community names against those and suggests close matches.

The confirmed pairs live in [`community_mapping.json`](community_mapping.json), which the dashboard reads to join the two sources.

## Privacy

The dashboard is public, so the data it shows is too. The Apps Script returns only dates, community names, activity types and counts: no names, addresses, phone numbers, emails or notes from the form. The script's web address in `index.html` is a deployment URL, not a secret key, and it gives access to nothing beyond those counts.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The dashboard: layout, filters, map and table (HTML, CSS and JavaScript) |
| `Code.gs` | Google Apps Script that turns the sheet into JSON |
| `neighborhoods.geojson` | Chicago neighborhood boundaries |
| `community_mapping.json` | Form names matched to boundary names |
| `extract_names.py`, `compare_names.py` | Helpers for matching neighborhood names |
| `SETUP.md` | How to deploy or update the Apps Script and the page |

## Tools

JavaScript, Leaflet, GeoJSON, Google Sheets, Google Apps Script, Python, GitHub Pages

## Setup

See [SETUP.md](SETUP.md) to connect a new sheet, redeploy the script, or update the page.
