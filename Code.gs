function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('수영장 설문 추첨')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function registerEntry(browserId, name) {
  if (typeof browserId !== 'string' || !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(browserId)) {
    throw new Error('Invalid browser ID');
  }
  if (typeof name !== 'string') throw new Error('Invalid name');
  name = name.trim();
  if (!name || name.length > 40 || /[\u0000-\u001f\u007f]/.test(name)) throw new Error('Invalid name');

  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!spreadsheetId) throw new Error('Missing SPREADSHEET_ID');
  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('응모');
  if (!sheet) throw new Error('Missing entries sheet');

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const lastRow = sheet.getLastRow();
    if (lastRow < 1) throw new Error('Missing header row');
    const existing = lastRow > 1 && sheet.getRange(2, 2, lastRow - 1, 1)
      .createTextFinder(browserId).matchEntireCell(true).findNext();
    if (existing) return 'duplicate';

    const safeName = /^[=+\-@']/.test(name) ? "'" + name : name;
    sheet.appendRow([new Date(), browserId, safeName]);
    SpreadsheetApp.flush();
    return 'accepted';
  } finally {
    lock.releaseLock();
  }
}

function doPost(event) {
  let result = 'error';
  try {
    const { browserId, name } = JSON.parse(event.postData.contents);
    result = registerEntry(browserId, name);
  } catch (error) {
    console.error(error.message);
  }
  return ContentService.createTextOutput(JSON.stringify({ result }))
    .setMimeType(ContentService.MimeType.JSON);
}

