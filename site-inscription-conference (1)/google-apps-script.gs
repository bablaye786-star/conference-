/**
 * Reçoit les inscriptions du site et les ajoute à la feuille Google Sheets.
 * À coller dans : Extensions > Apps Script (depuis la feuille d'inscriptions).
 * Voir LISEZ-MOI.md pour les étapes.
 */

const SHEET_NAME = "Inscriptions";
const COLUMNS = ["Date", "Nom et prénom", "Téléphone", "E-mail", "Université", "Filière", "Niveau", "Question pour le panel", "Source"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getSheet_();
    const p = (e && e.parameter) || {};
    const clean = (v, max) => String(v || "").replace(/^[=+\-@]/, "'$&").slice(0, max || 200);

    if (!clean(p.nom) || !clean(p.telephone)) {
      return json_({ ok: false, error: "missing" });
    }

    sheet.appendRow([
      new Date(),
      clean(p.nom, 120),
      clean(p.telephone, 30),
      clean(p.email, 120),
      clean(p.universite, 120),
      clean(p.filiere, 120),
      clean(p.niveau, 60),
      clean(p.question, 1000),
      clean(p.source, 100),
    ]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS);
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight("bold").setBackground("#D3EBE6");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
