/**
 * FolioCraft — Creative Edition | Google Sheets Contact Form Webhook
 * ------------------------------------------------------------------
 * SETUP INSTRUCTIONS:
 * 1. Create a new Google Sheet (e.g., "FolioCraft Inquiries").
 * 2. Open Extensions -> Apps Script.
 * 3. Delete any default code and paste this entire script into Code.gs.
 * 4. Click Save (Ctrl/Cmd + S).
 * 5. Click Deploy -> New deployment -> Select type: Web app.
 * 6. Set "Execute as" to: Me
 * 7. Set "Who has access" to: Anyone
 * 8. Click Deploy, authorize permissions, and copy the Web App URL.
 * 9. Paste that URL into `PORTFOLIO.googleSheetWebAppUrl` inside `src/data/portfolio.js`.
 */

var SHEET_NAME = 'Inquiries';
var HEADERS = [
  'Timestamp',
  'Name',
  'Email',
  'Subject',
  'Project Type',
  'Budget',
  'Message',
];

function getOrCreateSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function doPost(e) {
  try {
    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    // Basic server-side guard for required fields
    if (!data.name || !data.email || !data.message) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Missing required fields' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var sheet = getOrCreateSheet();
    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      String(data.name).trim(),
      String(data.email).trim(),
      String(data.subject || '').trim(),
      String(data.projectType || '').trim(),
      String(data.budget || 'Not specified').trim(),
      String(data.message).trim(),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
