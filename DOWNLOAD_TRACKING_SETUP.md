# Certificate Download Tracking — Setup

The site is a static export (no backend), so the only way for a download to get
logged automatically for every visitor is a free Google Sheet + Apps Script
"web app" that the browser calls. Follow these steps once.

## 1. Create the Google Sheet

1. Go to [sheets.google.com](https://sheets.google.com) and create a new sheet named
   `SLCR Certificate Downloads`.
2. In row 1, add headers: `Timestamp | Name | Institution | Certificate No. | Format`.

## 2. Add the Apps Script

1. In the sheet, go to **Extensions → Apps Script**.
2. Delete any starter code and paste this:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.name || "",
    data.institution || "",
    data.certificateNumber || "",
    data.format || "",
  ]);
  return ContentService.createTextOutput("OK");
}
```

3. Click **Deploy → New deployment**.
4. Click the gear icon next to "Select type" and choose **Web app**.
5. Set:
   - **Execute as:** Me
   - **Who has access:** Anyone
6. Click **Deploy**, authorize when prompted, and copy the **Web app URL**
   (looks like `https://script.google.com/macros/s/XXXXXXXX/exec`).

## 3. Wire it into the site

Open [app/certificate-download.tsx](app/certificate-download.tsx) and paste the URL here:

```ts
const DOWNLOAD_LOG_ENDPOINT = "https://script.google.com/macros/s/XXXXXXXX/exec";
```

Commit and redeploy. From then on, every PDF/PNG download adds a row to the
`SLCR Certificate Downloads` sheet with the participant's name, institution,
certificate number, format, and timestamp.

## 4. Viewing / exporting the data

Open the Google Sheet any time to see the live list, or
**File → Download → Microsoft Excel (.xlsx)** to get an offline copy.

## Notes

- The request uses `mode: "no-cors"`, so the browser can't read the response —
  this is expected and does not affect logging; rows still get appended.
- If the endpoint is left blank (`""`), logging is silently skipped — the
  certificate download itself is never blocked by this.
- This only logs *downloads made through the live website*. It will not
  retroactively include anyone who already has a PDF/PNG from before this was
  wired up.
