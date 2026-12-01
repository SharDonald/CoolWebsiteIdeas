/**
 * DVD Check — "add a DVD" receiver.
 * Paste into your Google Sheet: Extensions → Apps Script. Then Deploy → New deployment →
 * type "Web app", Execute as: Me, Who has access: Anyone. Copy the Web app URL into index.html.
 */
const TOKEN = "change-me";            // must match SCRIPT_TOKEN in index.html
const SHEET_NAME = "Sheet1";          // the tab that holds your DVDs

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.token !== TOKEN) return out("bad token");
    const sh = SpreadsheetApp.getActive().getSheetByName(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(["Title", "Year", "Format", "Notes", "Count", "Added"]);
    sh.appendRow([String(d.title || "").slice(0, 200), d.year || "", d.format || "", d.notes || "", d.count || 1, new Date()]);
    return out("ok");
  } catch (err) { return out("error: " + err); }
}
function out(msg) { return ContentService.createTextOutput(msg); }
