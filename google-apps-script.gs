/**
 * Enalytix lead-capture endpoint.
 *
 * SETUP:
 * 1. Create a new Google Sheet (or open an existing one) where you
 *    want leads to land. Add a header row: Timestamp | Name | Phone
 * 2. In the Sheet, go to Extensions > Apps Script.
 * 3. Delete any starter code, paste this whole file in, and save.
 * 4. Click Deploy > New deployment.
 *    - Select type: "Web app"
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 *    - Click Deploy, then authorize it with your Google account.
 * 5. Copy the "Web app URL" it gives you.
 * 6. Paste that URL into index.html, replacing
 *    PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE
 *
 * Any time you edit this script after the first deploy, you must
 * create a new deployment version (Deploy > Manage deployments >
 * edit > New version) for the changes to go live at the same URL.
 */

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Lets you sanity-check the deployment by opening the Web app URL
// directly in a browser tab.
function doGet(e) {
  return ContentService.createTextOutput("Enalytix lead-capture endpoint is live.");
}
