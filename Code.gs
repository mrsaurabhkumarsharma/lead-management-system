/**
 * Lead capture backend (Google Apps Script web app) - DEMO.
 * Receives JSON from the web form, validates it, timestamps it, assigns a
 * salesperson round-robin and appends a row to the "Leads" sheet.
 * Salespeople below are sample names.
 */
var SALES_TEAM = ['Sales Person A', 'Sales Person B', 'Sales Person C'];

function validateLead(lead) {
  var errors = [];
  if (!lead.name || String(lead.name).trim().length < 2) errors.push('name');
  if (!/^[0-9+\- ]{8,15}$/.test(String(lead.phone || ''))) errors.push('phone');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(lead.email || ''))) errors.push('email');
  return errors;
}

function pickOwner(counter) {
  return SALES_TEAM[counter % SALES_TEAM.length];
}

function doPost(e) {
  var lead = JSON.parse(e.postData.contents);
  var errors = validateLead(lead);
  if (errors.length) {
    return json_({ ok: false, invalid: errors });
  }
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
  var owner = pickOwner(sheet.getLastRow() - 1);
  sheet.appendRow([new Date(), lead.name, lead.phone, lead.email,
                   lead.source || '', lead.requirement || '', owner]);
  return json_({ ok: true, owner: owner });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

if (typeof module !== 'undefined') { module.exports = { validateLead: validateLead, pickOwner: pickOwner }; }
