# COFI dashboard setup

This version adds filters for:

- Date range
- Community
- Activity type
- Metric used to color the map

It also adds four summary cards, filtered map popups, a dynamic legend, and a
community detail table.

## 1. Update Google Apps Script

1. Open the Google Sheet connected to the outreach form.
2. Open **Extensions → Apps Script**.
3. Replace the existing script with `Code.gs`.
4. Select **Deploy → Manage deployments**.
5. Edit the current web app deployment.
6. Choose **New version**, then deploy it.
7. Confirm that the deployment runs as you and is accessible to **Anyone**.

Editing the existing deployment normally keeps the same `/exec` URL already
used in `index.html`.

The script now returns one safe, limited record per form response. This is
necessary for date and activity filters. It does not return respondent names,
addresses, phone numbers, emails, or notes.

## 2. Update the GitHub Pages repository

Place these files together in the folder published by GitHub Pages:

```text
index.html
community_mapping.json
neighborhoods.geojson
```

Replace the old `index.html` with this version. Keep your existing
`community_mapping.json` and `neighborhoods.geojson`.

If the Apps Script deployment URL changes, replace the value of `DATA_URL` near
the beginning of the JavaScript in `index.html`.

Commit and push the changes, then refresh the GitHub Pages site. A hard refresh
may be necessary if the browser cached the old page.

## Important privacy note

The long Apps Script `/exec` URL is a deployment URL, not a private API key.
GitHub Pages sends all HTML and JavaScript to the visitor's browser, so it
cannot safely hide a true secret.

Because this dashboard is public, anyone who finds the endpoint URL can request
the limited JSON returned by `Code.gs`. Keep the endpoint limited to
non-sensitive outreach totals and categories. Do not add personally identifying
information to its output. A truly private dashboard would require
authentication and a backend rather than GitHub Pages alone.

## If something does not load

- **“The Apps Script deployment is still returning grouped totals”**: create a
  new Apps Script deployment version, then reload the page.
- **Community mapping error**: verify that `community_mapping.json` is in the
  same folder as `index.html`, including exact capitalization.
- **Neighborhood boundary error**: verify that `neighborhoods.geojson` is in
  the same folder and that each feature has `properties.pri_neigh`.
- **A community has no color**: add the GeoJSON-to-Sheet name pair to
  `community_mapping.json`.
