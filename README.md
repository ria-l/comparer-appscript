# Apartment Comparison App

A simple web app built on top of our shared Google Sheet so we can compare up to 3 apartments side by side without scrolling horizontally through tons of columns. Everything lives in one file (`Code.gs`), and edits made in the app save straight back to the sheet.

## Links

- **Web App:** https://script.google.com/macros/s/AKfycbzRhTB3fdnfwv9x9IxYGkoKa-4erDkQL_6coQskrxlzPx99XRIKkOh1TgvZ9_kGDXhO/exec
- **Google Sheet:** https://docs.google.com/spreadsheets/d/1vFLHtMi_ZEcssnlv0ccK63clQEw1Ave3Q6cvweShEfg/edit?gid=0#gid=0
- **Apps Script Project:** https://script.google.com/u/0/home/projects/1I-gWaJNWYk76_YEIVZxBlyOmUPm_t48DIt7fng_nQ2BWqYXVhP1NlDVo/edit
- **GitHub Repo:** https://github.com/ria-l/comparer-appscript

## What It Does

- **Compare 1–3 places side by side** using the dropdowns at the top.
- **Filter which rows show up** with the **Features** dropdown (search, check the ones you want like _Cost_, _City_, or _Pool_, or use **Select all** / **Clear all**).
- **Differences only toggle** to hide rows where all selected places match and highlight the ones that don't.
- **Click any value to edit it**—changes save right back to Google Sheets.
  - Press **Enter** (or click away) to save.
  - Press **Shift + Enter** for a new line.
  - Press **Esc** to cancel.
- **Won't break formulas:** Formula cells can't be overwritten from the app; edit those directly in the sheet.
- **Clickable links & badges:** URLs display as clickable links (with a separate **Edit** button beside them), and `Yes`/`No` values show as colored badges.

## Sheet Layout

Only one tab (`Sheet1`) is needed:

- **Row 1:** Column headers (the feature names).
- **Column A:** Apartment name (shows up in the dropdowns and headers).
- **Other columns:** Prices, amenities, links, notes, etc. Blank rows are skipped automatically.

## Setup

1. Open the Google Sheet → **Extensions → Apps Script**.
2. Replace everything in `Code.gs` with [`Code.gs`](./Code.gs).
3. _(Optional)_ Leave `SHEET_NAME = '';` blank to automatically use the first tab, or put `'Sheet1'` in quotes if more tabs are added later.
4. Click **Save** (`Ctrl+S` / `Cmd+S`). Don't click Run.
5. Click **Deploy → New deployment**.
6. Click the gear icon next to **Select type** → **Web app**.
7. Set:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone with Google account`
8. Click **Deploy**, authorize it when prompted (**Advanced → Go to [Project name] (unsafe) → Allow**), and bookmark the `/exec` URL.

## Sharing with Family

- **Google Sheet:** Click **Share** and add everyone's email as **Editor**.
- **Web App:** Send them the `/exec` link above. Since it runs as **Me**, everyone can open and edit right away without clicking through Google's permission warnings. Keep the link within the family—anyone with it can edit the sheet through the app.

## Updating Later

- **Updating apartment info:** Just refresh the page—edits in the sheet show up immediately.
- **Updating `Code.gs`:** After saving new code, go to **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**, then refresh the `/exec` link.

## Quick Fixes

- **Wrong tab shows up:** Put the exact tab name in `SHEET_NAME` on line 3, save, and deploy a **New version**.
- **"Cell contains a formula—edit it in Sheets."** That cell is calculated by a formula—update it directly in the spreadsheet.
- **Code changes don't appear:** Make sure to pick **Version: New version** under **Manage deployments**.
