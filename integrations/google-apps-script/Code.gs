/**
 * NJS Infra Projects — website lead webhook (Google Apps Script)
 *
 * Receives POST requests from https://www.njsinfo.com/api/lead, appends a row
 * to the "Leads" tab of the bound Google Sheet, and emails an alert to
 * njsinfraprojects9@gmail.com.
 *
 * Setup steps are in docs/lead-pipeline-setup.md.
 */

const SHEET_NAME = 'Leads';
const ALERT_EMAIL = 'njsinfraprojects9@gmail.com';

// Change this to a long random string (32+ characters) and put the SAME value
// into the Vercel environment variable LEAD_WEBHOOK_SECRET.
const SHARED_SECRET = 'REPLACE_WITH_A_LONG_RANDOM_SECRET';

const HEADERS = [
  'Received At (IST)',
  'Name',
  'Phone',
  'Email',
  'Source',
  'Project',
  'Category',
  'Region',
  'Space Type',
  'Scope',
  'Notes',
  'Page',
  'Referrer',
  'UTM Source',
  'UTM Medium',
  'UTM Campaign',
  'Consent',
];

const SOURCE_LABELS = {
  contact_form: 'Site visit form',
  project_lightbox: 'Project photo callback',
};

function doGet() {
  return jsonResponse({ok: true, service: 'njs-lead-webhook'});
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ok: false, error: 'empty_body'});
    }

    let payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseError) {
      return jsonResponse({ok: false, error: 'invalid_json'});
    }

    if (!payload || payload.secret !== SHARED_SECRET) {
      return jsonResponse({ok: false, error: 'unauthorized'});
    }

    const lead = payload.lead || {};
    const phone = String(lead.phone || '').trim();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      return jsonResponse({ok: false, error: 'invalid_phone'});
    }

    const receivedAt = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'dd MMM yyyy, hh:mm a');
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getOrCreateSheet();
      sheet.appendRow([
        receivedAt,
        safeText(lead.name, 80),
        phone,
        safeText(lead.email, 120),
        sourceLabel(lead.source),
        safeText(lead.project, 160),
        safeText(lead.category, 80),
        safeText(lead.region, 80),
        safeText(lead.spaceType, 40),
        safeText(lead.scope, 80),
        safeText(lead.notes, 1000),
        safeText(lead.page, 200),
        safeText(lead.referrer, 300),
        safeText(lead.utmSource, 80),
        safeText(lead.utmMedium, 80),
        safeText(lead.utmCampaign, 100),
        safeText(lead.consent, 40),
      ]);
    } finally {
      lock.releaseLock();
    }

    MailApp.sendEmail({
      to: ALERT_EMAIL,
      subject: buildSubject(lead),
      body: buildEmailBody(lead, receivedAt),
    });

    return jsonResponse({ok: true});
  } catch (error) {
    console.error('Lead webhook error', error);
    return jsonResponse({ok: false, error: 'server_error'});
  }
}

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) {
    throw new Error('Script must be bound to the lead spreadsheet (Extensions > Apps Script).');
  }

  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#F3F4F6');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 170);
    sheet.setColumnWidth(2, 160);
    sheet.setColumnWidth(3, 115);
    sheet.setColumnWidth(4, 200);
    sheet.setColumnWidth(5, 170);
    sheet.setColumnWidth(11, 340);
  }

  return sheet;
}

/** Prevents values starting with = + - @ from being interpreted as spreadsheet formulas. */
function safeText(value, maxLength) {
  let text = String(value == null ? '' : value).trim().slice(0, maxLength);
  if (/^[=+\-@]/.test(text)) text = "'" + text;
  return text;
}

function sourceLabel(source) {
  return SOURCE_LABELS[source] || safeText(source, 40) || 'Website';
}

function buildSubject(lead) {
  const who = lead.name ? `${lead.name} (${lead.phone})` : lead.phone;
  return `New website lead — ${who} — ${sourceLabel(lead.source)}`;
}

function buildEmailBody(lead, receivedAt) {
  const lines = [
    'New lead from www.njsinfo.com',
    '',
    `Source: ${sourceLabel(lead.source)}`,
    `Name: ${lead.name || '—'}`,
    `Phone / WhatsApp: +91 ${lead.phone}`,
  ];

  if (lead.email) lines.push(`Email: ${lead.email}`);

  if (lead.source === 'project_lightbox') {
    lines.push(`Project: ${lead.project || '—'}`);
    if (lead.category) lines.push(`Category: ${lead.category}`);
  }

  if (lead.region) lines.push(`Region: ${lead.region}`);
  if (lead.spaceType) lines.push(`Space Type: ${lead.spaceType}`);
  if (lead.scope) lines.push(`Scope: ${lead.scope}`);
  if (lead.notes) {
    lines.push('', 'Project brief:', lead.notes);
  }

  lines.push(
    '',
    `Page: ${lead.page || '/'}`,
    `Referrer: ${lead.referrer || '—'}`,
    `Campaign: ${[lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(' / ') || '—'}`,
    `Received: ${receivedAt} IST`,
    '',
    'Call back within the working hours (Mon–Sat, 9:30 AM–7:00 PM).'
  );

  return lines.join('\n');
}

function jsonResponse(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
