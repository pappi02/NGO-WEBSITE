// Google Apps Script to serve form data via API
// Admin authentication is now handled via environment variables in the frontend
function doGet(e) {
  return handleRequest(e);
}

function doPost(e) {
  return handleRequest(e);
}

function handleRequest(e) {
  try {
    const action = e.parameter.action;
    
    switch(action) {
      case 'getAllResponses':
        return getAllResponses();
      case 'getFormResponses':
        return getFormResponses(e.parameter.formType);
      case 'markAsContacted':
        return markAsContacted(e.parameter.row, e.parameter.formType);
      case 'addNote':
        return addNote(e.parameter.row, e.parameter.note, e.parameter.formType);
      
      default:
        return createResponse({ error: 'Invalid action' }, 400);
    }
  } catch (error) {
    return createResponse({ error: error.toString() }, 500);
  }
}

// Get all responses from all forms
function getAllResponses() {
  const volunteerData = getSheetData('Volunteer Responses');
  const partnerData = getSheetData('Partner Responses');
  const spreadData = getSheetData('Spread Responses');
  
  return createResponse({
    volunteer: volunteerData,
    partner: partnerData,
    spread: spreadData,
    stats: {
      totalVolunteers: volunteerData.length - 1, // minus header
      totalPartners: partnerData.length - 1,
      totalSpread: spreadData.length - 1,
      total: (volunteerData.length + partnerData.length + spreadData.length - 3)
    }
  });
}

// Get responses for specific form
function getFormResponses(formType) {
  let sheetName;
  switch(formType) {
    case 'volunteer':
      sheetName = 'Volunteer Responses';
      break;
    case 'partner':
      sheetName = 'Partner Responses';
      break;
    case 'spread':
      sheetName = 'Spread Responses';
      break;
    default:
      return createResponse({ error: 'Invalid form type' }, 400);
  }
  
  const data = getSheetData(sheetName);
  return createResponse({
    responses: data,
    count: data.length - 1,
    formType: formType
  });
}

// Mark a submission as contacted
function markAsContacted(row, formType) {
  const sheet = getSheetByName(getFormSheetName(formType));
  if (!sheet) return createResponse({ error: 'Sheet not found' }, 404);
  
  const statusColumn = getStatusColumn(formType);
  sheet.getRange(row, statusColumn).setValue('Contacted');
  sheet.getRange(row, statusColumn + 1).setValue(new Date().toISOString());
  
  return createResponse({ success: true, message: 'Marked as contacted' });
}

// Add note to submission
function addNote(row, note, formType) {
  const sheet = getSheetByName(getFormSheetName(formType));
  if (!sheet) return createResponse({ error: 'Sheet not found' }, 404);
  
  const noteColumn = getNoteColumn(formType);
  sheet.getRange(row, noteColumn).setValue(note);
  
  return createResponse({ success: true, message: 'Note added' });
}

// Helper functions
function getSheetData(sheetName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return [];
  
  return sheet.getDataRange().getValues();
}

function getSheetByName(sheetName) {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
}

function getFormSheetName(formType) {
  const sheets = {
    volunteer: 'Volunteer Responses',
    partner: 'Partner Responses',
    spread: 'Spread Responses'
  };
  return sheets[formType] || '';
}

function getStatusColumn(formType) {
  // Status column index (adjust based on your sheet structure)
  const columns = {
    volunteer: 6, // Column F
    partner: 6,   // Column F
    spread: 5     // Column E
  };
  return columns[formType] || 6;
}

function getNoteColumn(formType) {
  // Note column index (adjust based on your sheet structure)
  const columns = {
    volunteer: 7, // Column G
    partner: 7,   // Column G
    spread: 6     // Column F
  };
  return columns[formType] || 7;
}

function createResponse(data, statusCode = 200) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
