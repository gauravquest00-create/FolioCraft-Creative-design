Contact Form Setup Guide (Google Sheets + Apps Script)

FolioCraft — Creative Edition uses a zero-backend contact form pipeline powered by Google Sheets and Google Apps Script. Every inquiry submitted on /contact is validated on the client, protected by a hidden spam honeypot, and appended straight to your Google Sheet as a new row.

Step 1: Create Your Google Sheet

Open Google Sheets and create a new blank spreadsheet (for example, FolioCraft Inquiries).

In the top menu bar, click Extensions → Apps Script.

A new Apps Script editor tab will open with a default Code.gs file. Select all starter code inside Code.gs and delete it.

Step 2: Paste the Apps Script Code

Copy the entire script below and paste it into Code.gs (the same code is also saved in scripts/google-sheets-apps-script.js):

/**
 * FolioCraft — Creative Edition | Google Sheets Contact Form Webhook
 * Auto-creates the "Inquiries" tab with bold frozen headers on first submission
 * and appends every valid contact form entry as a new row.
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

    // Server-side guard for required fields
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


Press Ctrl + S (or Cmd + S on macOS) to save the script.

Step 3: Deploy as a Web App

In the Apps Script editor, click Deploy → New deployment (top-right corner).

Click the gear icon next to Select type and choose Web app.

Configure these settings exactly:

Description: FolioCraft Contact Webhook v1

Execute as: Me

Who has access: Anyone

Click Deploy.

Click Authorize access, choose your Google account, and if Google shows "Google hasn't verified this app", click Advanced → Go to [Project Name] (unsafe) → Allow.

Copy the generated Web app URL. It must look like:

https://script.google.com/macros/s/AKfycbxxxxxxxxxxxxxxxxxxxxxxxxxxxx/exec


Important: Do not copy the Google Sheet browser URL (https://docs.google.com/spreadsheets/d/...). You must use the Apps Script Web App URL ending in /exec.

Step 4: Paste the URL in Your Portfolio

Open src/data/portfolio.js in your code editor.

Locate googleSheetWebAppUrl inside the PORTFOLIO object and paste your copied /exec URL:

// src/data/portfolio.js
export const PORTFOLIO = {
  // ...other profile settings...

  googleSheetWebAppUrl: 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec',
};


Save the file. If your site is already deployed on Vercel or Netlify, commit and redeploy so the updated URL goes live.

Step 5: Test Your Live Form

Open /contact in your browser (http://localhost:3000/contact or your live domain).

Confirm the yellow "Contact endpoint not configured yet" warning banner is gone.

Fill in Name, Email, Subject, Project Type, optional Budget, and Message, then click Send Inquiry.

You should see the green Inquiry sent. confirmation banner.

Open your Google Sheet—a new Inquiries tab with bold frozen headers and your test submission row will appear automatically.

Updating the Script Later

If you ever modify Code.gs in Google Apps Script, simply clicking Save does not update the live Web App. You must redeploy:

Click Deploy → Manage deployments.

Click the Edit (pencil) icon on your active deployment.

Under Version, select New version.

Click Deploy.

Troubleshooting

Form shows "Wrong URL format detected": You pasted a docs.google.com/spreadsheets/... link instead of the https://script.google.com/macros/s/.../exec Web App URL. Repeat Step 3 and paste the /exec URL into src/data/portfolio.js.

Form says "Inquiry sent" but no row appears in Google Sheets:

Confirm Who has access was set to Anyone (not Only myself).

Check the Executions tab in Apps Script for any runtime error logs.

Confirm you redeployed a New version after pasting the script.

Form stays in warning mode: Make sure PORTFOLIO.googleSheetWebAppUrl in src/data/portfolio.js is not empty and restart npm run dev if needed.