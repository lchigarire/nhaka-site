# Nhaka Scholars – going live on nhakascholars.org

## What's in the folder
- `index.html`, `app.js`: the site.
- `data/content.js`: founders, built-in opportunities, the whole ladder, costs, guides, glossary, the For School Officials text and the month notes.
- `data/careers.js`: the 56 career cards. To add a career, copy one block and edit it.
- `data/academy.js`: the Passport, the top 15 universities, trending topics, stock exchanges and Academy links.
- `data/companies.json`: the biggest-companies board. The daily script updates it.
- `sw.js`, `manifest.webmanifest`, `icon.svg`: offline mode and "Add to home screen".
- `scripts/` and `.github/workflows/`: the daily companies update.
- `templates/`: CSV files to import into Google Sheets.

All settings are at the top of `app.js`, in `CONFIG`.

## 1. Put the site on GitHub, then Netlify (both free)
The daily companies update commits to GitHub, and Netlify republishes the site on every commit.
1. Create a GitHub account and a new repository, for example `nhaka-site`. Upload everything in this folder, including the `.github` folder.
2. On app.netlify.com, choose "Add new site", then "Import from Git", and pick the repository. Leave the build settings empty, then Deploy.
3. In Netlify, open Domain management, choose "Add domain", and enter `nhakascholars.org`. At your domain registrar, replace the DNS records that point to WordPress with the ones Netlify shows you.
   - If you use email at nhakascholars.org (info@), **keep the MX records**, or the email will stop working.
4. Keep the WordPress hosting until the new site loads on nhakascholars.org. Then cancel it.

Offline mode works automatically once the site is on https://nhakascholars.org. A student opens the site once, and it then works without data.

## 2. Connect the Google Sheets (lists update instantly)
For each file in `templates/`:
1. In Google Sheets, choose File > Import, upload the CSV, then "Replace spreadsheet".
2. Format the date columns as plain text, and type dates as YYYY-MM-DD.
3. Choose File > Share > Publish to web > "Comma-separated values (.csv)" > Publish, and copy the link.
4. Paste the link into `CONFIG` in `app.js`: `OPPORTUNITIES_CSV`, `MATERIALS_CSV` or `TRENDING_CSV`.

Column notes:
- **status:** Verified, Expected or Checking.
- **stages:** Form 3-4; Lower Six; Upper Six & leavers. Separate several with `;`.
- **tags:** for example `Girls`.
- **show:** `no` hides a row without deleting it.
- **Materials:** `type` is Checklist, Worksheet, Session notes, Guide or Template. `audience` is Students or School officials; "School officials" rows also appear on that page. `size` is something like "1.2 MB".
- **Trending:** put the month in the `asof` column of the first row.

## 3. Files in OneDrive (Materials downloads)
Use a personal or dedicated Nhaka Microsoft account, not a work or school account. For each file, choose Share > "Anyone with the link can view", copy the link, and paste it into the `link` column of the Materials sheet.

## 4. Daily biggest-companies board
1. Get a free API key at finnhub.io. Read their terms first to confirm you may display the data on a public website.
2. In GitHub, go to the repository's Settings > Secrets and variables > Actions > New secret. Name it `FINNHUB_API_KEY` and paste the key.
3. Go to the Actions tab, choose "Update biggest companies", then "Run workflow", to test it. After that it runs every weekday evening.

Companies Finnhub can't price, such as Saudi Aramco and Samsung on non-US exchanges, keep their last value. Check the board after the first run. Edit `data/companies.json` to change which companies are listed.

## 5. Visitor counts (optional, privacy-friendly)
Create a free GoatCounter account, for example `nhakascholars` (it gives you nhakascholars.goatcounter.com). Put that code in `CONFIG.GOATCOUNTER_CODE`. GoatCounter uses no cookies and doesn't track individuals.

## 6. Keeping it fresh
- **Each term:** refresh the Trending sheet, re-check "Checking" opportunities, and update `data/companies.json` if you change the list.
- **When you change site files:** in `sw.js`, change `nhaka-v1` to `nhaka-v2` (and so on), so phones fetch the new version.
- **Every year:** check the university rankings in `data/academy.js` when the new QS list comes out (usually June).
