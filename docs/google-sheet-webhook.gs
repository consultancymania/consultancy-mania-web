/**
 * Google Apps Script: saves website leads into a Google Sheet.
 *
 * Setup (5 minutes):
 * 1. Create a Google Sheet called "Consultancy Mania Leads".
 * 2. Extensions → Apps Script. Paste this file and save.
 * 3. Deploy → New deployment → type "Web app".
 *    Execute as: Me.  Who has access: Anyone.
 * 4. Copy the Web app URL into LEADS_SHEET_WEBHOOK_URL (Vercel → Settings → Environment Variables).
 */
const COLUMNS = [
  "submittedAt", "name", "whatsapp", "email", "city", "interest", "level", "degree", "university",
  "cgpa", "passingYear", "gap", "english", "englishScore", "germanLevel", "intake", "message", "source", "page",
];

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(COLUMNS);
  const lead = JSON.parse(e.postData.contents);
  sheet.appendRow(COLUMNS.map((c) => lead[c] || ""));
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}
