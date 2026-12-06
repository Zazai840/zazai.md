/**
 * Receives waitlist sign-ups from /cafe-agent and writes them to the Google Sheet this script is attached to.
 *
 * Setup (about 10 minutes, once):
 *  1. Make a Google Sheet. In it choose Extensions > Apps Script and paste this file.
 *  2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *  3. Copy the web app URL into ENDPOINT near the top of cafe-agent/index.html.
 *
 * The page sends each lead twice: step 1 (name, cafe, town, email) and, if the visitor answers, step 2
 * (everything again plus answers). Rows are matched on id, so a lead is one row that step 2 fills in.
 */
var HEADERS = ['id', 'received', 'updated', 'name', 'cafe', 'town', 'email', 'q1_last_cover', 'q2_last_price_rise', 'q3_tools_now', 'sites', 'staff', 'till', 'phone'];
var FIELDS = ['name', 'cafe', 'town', 'email', 'q1', 'q2', 'q3', 'sites', 'staff', 'till', 'phone'];

// A cell starting with = + - or @ would run as a formula when someone opens the sheet.
function clean_(v) {
  var s = String(v == null ? '' : v).slice(0, 2000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.website || !d.id || !d.email) return out_('ignored');
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    var now = new Date();
    var ids = sheet.getLastRow() > 1 ? sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues() : [];
    var row = -1;
    for (var i = 0; i < ids.length; i++) if (ids[i][0] === String(d.id)) { row = i + 2; break; }
    if (row === -1) {
      var cells = [String(d.id), now, now].concat(FIELDS.map(function (k) { return clean_(d[k]); }));
      sheet.appendRow(cells);
    } else {
      // Step 2 only overwrites a field when it carries a value.
      FIELDS.forEach(function (k, j) { if (d[k]) sheet.getRange(row, 4 + j).setValue(clean_(d[k])); });
      sheet.getRange(row, 3).setValue(now);
    }
    return out_('ok');
  } finally {
    lock.releaseLock();
  }
}

function out_(s) { return ContentService.createTextOutput(s); }
