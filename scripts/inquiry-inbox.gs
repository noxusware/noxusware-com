/**
 * Noxusware inbox: receives the website's form and files it in this Google Sheet.
 *
 * Set up: in the sheet open Extensions > Apps Script, paste this file, save, choose `setUp` and press Run.
 * Then Deploy > New deployment (later: Manage deployments > edit > New version, which keeps the link) > Web app, "Execute as: Me", "Who has access: Anyone".
 */

/** More people to email, separated by commas. The owner of the sheet is always emailed. */
const ALSO_EMAIL = "";

const TABS = { job: "Job applications", enquiry: "Enquiries", spam: "Spam" };
const COLUMNS = ["Date", "Status", "Topic", "Name", "Email", "Phone", "Company", "Message"];
const STATUSES = ["New", "Contacted", "Done"];
const JOB_TOPICS = ["Job: website developer", "Job: sales"];

/** Rows show the first lines of a message; the whole text is in the cell and in the email. */
const ROW_HEIGHT = 66;
const DATE_FORMAT = "d mmm yyyy, h:mm am/pm";

/** Run by hand once, and again after changing the layout: makes the tabs and asks for permission to send email. */
function setUp() {
  Object.values(TABS).forEach((name) => {
    const tab = getTab(name);
    arrange(tab);
    if (tab.getLastRow() > 1) tab.setRowHeightsForced(2, tab.getLastRow() - 1, ROW_HEIGHT);
  });
  MailApp.getRemainingDailyQuota();
}

function doPost(e) {
  let entry;
  try {
    entry = readEntry(JSON.parse(e.postData.contents));
  } catch (error) {
    return reply({ ok: false });
  }
  if (!entry) return reply({ ok: false });

  // One at a time, so two people sending together never share a row.
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    // The form sends an entry again when our answer got lost. Say yes, but keep one row.
    const seen = CacheService.getScriptCache();
    if (entry.id && seen.get(entry.id)) return reply({ ok: true });
    const row = [new Date(), "New", entry.topic, entry.name, entry.email, entry.phone, entry.company, entry.message];
    const tab = getTab(TABS[entry.kind]);
    tab.appendRow(row.map((value, i) => (i > 2 ? asText(value) : value)));
    tab.setRowHeightsForced(tab.getLastRow(), 1, ROW_HEIGHT);
    tab.getRange(tab.getLastRow(), 1).setNumberFormat(DATE_FORMAT);
    if (entry.id) seen.put(entry.id, "1", 21600);
    SpreadsheetApp.flush();
  } catch (error) {
    console.error(error);
    return reply({ ok: false });
  } finally {
    lock.releaseLock();
  }

  if (entry.kind === "spam") return reply({ ok: true });

  // It is saved by now, so a failed email must not tell the visitor that it was lost.
  try {
    sendNotice(entry);
  } catch (error) {
    console.error(error);
  }
  return reply({ ok: true });
}

/** Tidies what the form sent. Returns null when something required is missing. */
function readEntry(data) {
  const clean = (value, limit) => String(value == null ? "" : value).trim().slice(0, limit);
  let message = clean(data.message, 10000);
  let topic = "";
  // The form puts the topic on the first line of the message.
  const found = message.match(/^Topic: (.+)\n\n([\s\S]+)$/);
  if (found) {
    topic = found[1].trim();
    message = found[2].trim();
  }
  const entry = {
    kind: JOB_TOPICS.includes(topic) ? "job" : "enquiry",
    topic,
    id: clean(data.id, 100),
    name: clean(data.name, 200),
    email: clean(data.email, 200),
    phone: clean(data.phone, 50),
    company: clean(data.company, 200),
    message,
  };
  // The bots that find this form send a bare number as the message. Kept in its own tab, without an email.
  if (!/\p{L}/u.test(message)) entry.kind = "spam";
  return entry.name && message && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email) ? entry : null;
}

/** Keeps text as typed: no formulas run, and phone numbers keep their + or leading 0. */
function asText(value) {
  return value ? "'" + value : "";
}

function getTab(name) {
  const file = SpreadsheetApp.getActiveSpreadsheet();
  const existing = file.getSheetByName(name);
  if (existing) return existing;
  const tab = file.insertSheet(name);
  tab.getRange(1, 1, 1, COLUMNS.length).setValues([COLUMNS]).setFontWeight("bold");
  arrange(tab);
  return tab;
}

function arrange(tab) {
  tab.setFrozenRows(1);
  // Only ever wider, so widths you set by hand stay.
  [150, 110, 170, 180, 230, 150, 160, 480].forEach((width, i) => {
    if (tab.getColumnWidth(i + 1) < width) tab.setColumnWidth(i + 1, width);
  });
  tab.getRange("A2:H").setVerticalAlignment("top");
  tab.getRange("A2:A").setNumberFormat(DATE_FORMAT);
  tab.getRange("H2:H").setWrap(true);
  tab
    .getRange("B2:B")
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
}

function sendNotice(entry) {
  const what = entry.kind === "job" ? "Job application" : "Enquiry";
  const oneLine = (value) => value.replace(/\s+/g, " ");
  MailApp.sendEmail({
    to: [Session.getEffectiveUser().getEmail(), ALSO_EMAIL].filter(Boolean).join(","),
    replyTo: entry.email,
    name: "Noxusware website",
    subject: oneLine(`${what}: ${entry.name}${entry.topic ? ` (${entry.topic})` : ""}`),
    body: [
      `Name: ${entry.name}`,
      `Email: ${entry.email}`,
      `Phone: ${entry.phone || "-"}`,
      `Company: ${entry.company || "-"}`,
      `Topic: ${entry.topic || "-"}`,
      "",
      entry.message,
      "",
      `All entries: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`,
    ].join("\n"),
  });
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}
