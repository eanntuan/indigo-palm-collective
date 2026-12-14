// Newsletter signup webhook v3. Same sheet and tab as v2, plus attribution columns.
// Columns: Timestamp | Email | Status | Form | Page | Landing page | Source | Medium | Campaign | Country
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const sheet = SpreadsheetApp.openById('1WQLrcUaEz5O_OBLzTXet5Qn0WAmhS99xlxu-VPkcImM').getSheetByName('Newsletter');
    sheet.appendRow([new Date().toISOString(), d.email, 'Active', d.form || '', d.page || '', d.landingPage || '',
      d.source || '', d.medium || '', d.campaign || '', d.country || '']);
    return ContentService.createTextOutput(JSON.stringify({ success: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}
