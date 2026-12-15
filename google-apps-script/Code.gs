const SPREADSHEET_ID = '1T5jFq_jAi0O1eUWjbqSm-GeU_yYD2skXQSLsirHfdcg';
const SHEET_NAME = 'RSVP';

function doPost(event) {
  Logger.log('RSVP request received');
  const lock = LockService.getScriptLock();

  try {
    const contents = event && event.postData && event.postData.contents;
    const data = JSON.parse(contents || '{}');
    const name = requiredText(data.guestName, 100);
    const attendees = Number(data.attendees);
    const attendance = String(data.attendance || '').trim();
    const wishes = optionalText(data.wishes, 500);

    if (!Number.isInteger(attendees) || attendees < 1) {
      throw new Error('Invalid attendee count.');
    }
    if (attendance !== 'yes' && attendance !== 'no') {
      throw new Error('Invalid attendance response.');
    }

    Logger.log('Guest: ' + name);
    Logger.log('Attendees: ' + attendees);
    Logger.log('Response: ' + attendance);

    lock.waitLock(10000);
    try {
      const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
      Logger.log('Spreadsheet opened successfully: ' + spreadsheet.getId());

      const sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) {
        throw new Error('RSVP sheet not found.');
      }
      Logger.log('Sheet found: ' + sheet.getName());

      const id = Utilities.getUuid();
      sheet.appendRow([
        id,
        safeCellText(name),
        attendees,
        attendance === 'yes' ? 'Joyfully accepts' : 'Regretfully declines',
        safeCellText(wishes),
        new Date(),
      ]);
      SpreadsheetApp.flush();
      Logger.log('RSVP row appended successfully. ID: ' + id);
    } finally {
      lock.releaseLock();
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'RSVP saved successfully',
      }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    Logger.log('RSVP ERROR: ' + error.message);
    throw error;
  }
}

function doGet() {
  return ContentService.createTextOutput('Wedding RSVP service is running!');
}

function requiredText(value, maxLength) {
  const text = optionalText(value, maxLength);
  if (!text) {
    throw new Error('Guest name is required.');
  }
  return text;
}

function optionalText(value, maxLength) {
  if (typeof value !== 'string') {
    return '';
  }
  const text = value.trim();
  if (text.length > maxLength) {
    throw new Error('A text field exceeds its maximum length.');
  }
  return text;
}

function safeCellText(value) {
  return /^[=+\-@]/.test(value) ? `'${value}` : value;
}
