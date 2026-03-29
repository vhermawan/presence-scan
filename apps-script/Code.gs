// Google Apps Script Web App for Presence System
// Deploy as: Execute as "Me", Access "Anyone (even anonymous)"

var SHEET_NAME = 'Students';
var ADMIN_KEY = 'your-admin-password'; // CHANGE THIS to match VITE_ADMIN_KEY in .env

function doGet(e) {
  var action = e.parameter.action;

  try {
    if (action === 'getStudents') {
      return handleGetStudents(e);
    } else if (action === 'addStudent') {
      return handleAddStudent(e);
    } else if (action === 'markPresence') {
      return handleMarkPresence(e);
    } else if (action === 'resetPresence') {
      return handleResetPresence(e);
    } else if (action === 'checkNim') {
      return handleCheckNim(e);
    }
    return jsonResponse({ error: 'Unknown action' });
  } catch (err) {
    return jsonResponse({ error: err.toString() });
  }
}

function getSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['name', 'nim', 'presenceAt', 'createdAt', 'updatedAt']);
    // Format header row
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
  }
  return sheet;
}

function handleGetStudents(e) {
  if (e.parameter.adminKey !== ADMIN_KEY) {
    return jsonResponse({ error: 'Unauthorized' });
  }

  var sheet = getSheet();
  var values = sheet.getDataRange().getValues();

  if (values.length <= 1) {
    return jsonResponse({ students: [] });
  }

  var students = [];
  for (var i = 1; i < values.length; i++) {
    students.push({
      name: values[i][0],
      nim: values[i][1],
      presenceAt: values[i][2] ? values[i][2].toString() : '',
      createdAt: values[i][3] ? values[i][3].toString() : '',
      updatedAt: values[i][4] ? values[i][4].toString() : ''
    });
  }

  return jsonResponse({ students: students });
}

function handleAddStudent(e) {
  if (e.parameter.adminKey !== ADMIN_KEY) {
    return jsonResponse({ error: 'Unauthorized' });
  }

  var name = e.parameter.name;
  var nim = e.parameter.nim;

  if (!name || !nim) {
    return jsonResponse({ error: 'Nama dan NIM wajib diisi' });
  }

  var sheet = getSheet();
  var values = sheet.getDataRange().getValues();

  // Check duplicate NIM
  for (var i = 1; i < values.length; i++) {
    if (values[i][1] === nim) {
      return jsonResponse({ error: 'NIM sudah terdaftar' });
    }
  }

  var now = new Date().toISOString();
  sheet.appendRow([name, nim, '', now, now]);

  return jsonResponse({ success: true });
}

function handleMarkPresence(e) {
  var nim = e.parameter.nim;
  var token = e.parameter.token;

  if (!nim || !token) {
    return jsonResponse({ error: 'NIM dan token wajib diisi' });
  }

  // Validate token - check today's date in Asia/Jakarta timezone
  var today = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyyMMdd');
  var expectedToken = 'PRESENCE:' + today;

  if (token !== expectedToken) {
    return jsonResponse({ error: 'QR code tidak valid atau sudah kadaluarsa' });
  }

  var sheet = getSheet();
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (String(values[i][1]) === String(nim)) {
      if (values[i][2]) {
        return jsonResponse({
          error: 'Kamu sudah absen hari ini',
          alreadyPresent: true
        });
      }

      var now = new Date().toISOString();
      sheet.getRange(i + 1, 3).setValue(now); // presenceAt
      sheet.getRange(i + 1, 5).setValue(now); // updatedAt

      return jsonResponse({
        success: true,
        student: { name: values[i][0], nim: String(values[i][1]) }
      });
    }
  }

  return jsonResponse({ error: 'NIM tidak terdaftar dalam sistem' });
}

function handleCheckNim(e) {
  var nim = e.parameter.nim;
  if (!nim) {
    return jsonResponse({ exists: false });
  }

  var sheet = getSheet();
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (String(values[i][1]) === String(nim)) {
      return jsonResponse({ exists: true, name: values[i][0] });
    }
  }

  return jsonResponse({ exists: false });
}

function handleResetPresence(e) {
  if (e.parameter.adminKey !== ADMIN_KEY) {
    return jsonResponse({ error: 'Unauthorized' });
  }

  var nim = e.parameter.nim;
  var sheet = getSheet();
  var values = sheet.getDataRange().getValues();

  for (var i = 1; i < values.length; i++) {
    if (String(values[i][1]) === String(nim)) {
      var now = new Date().toISOString();
      sheet.getRange(i + 1, 3).setValue(''); // clear presenceAt
      sheet.getRange(i + 1, 5).setValue(now); // updatedAt
      return jsonResponse({ success: true });
    }
  }

  return jsonResponse({ error: 'Mahasiswa tidak ditemukan' });
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
