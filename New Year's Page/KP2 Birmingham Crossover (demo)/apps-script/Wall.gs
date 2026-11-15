/* ==========================================================================
   The 2027 wall: server side (Google Apps Script)

   Paste this into the Apps Script project as a new file called "Wall.gs".
   The page finds getWall / postWall / amenWall automatically and turns the wall on.
   Without this file, the wall section is simply hidden on the live site.

   Notes are stored in a "Wall" tab (created automatically) with these columns:
     ID | Time | Name | Text | Amens | Status
   To remove a note, type "hide" in its Status cell. It disappears for everyone on
   their next refresh, within about 45 seconds.
   ========================================================================== */

// Leave '' if this script is bound to the bookings spreadsheet (Extensions → Apps Script).
// Otherwise paste the spreadsheet ID from its URL: docs.google.com/spreadsheets/d/<ID>/edit
var WALL_SPREADSHEET_ID = '';
var WALL_TAB = 'Wall';

// true: new notes wait as "pending" until you clear the Status cell (or type "ok").
// false: notes appear straight away, and you hide any bad ones afterwards.
var WALL_REQUIRE_APPROVAL = false;

var WALL_MAX = 60;   // how many of the newest notes to send to the page
// Very basic filter. Add words separated by |
var WALL_BLOCK = /\b(fuck|shit|cunt|bitch|nigg|porn|https?:\/\/|www\.)/i;

function wallSheet_() {
  var ss = WALL_SPREADSHEET_ID ? SpreadsheetApp.openById(WALL_SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(WALL_TAB);
  if (!sh) {
    sh = ss.insertSheet(WALL_TAB);
    sh.appendRow(['ID', 'Time', 'Name', 'Text', 'Amens', 'Status']);
    sh.setFrozenRows(1);
  }
  return sh;
}

// Stops a note such as "=IMPORTXML(...)" being run as a spreadsheet formula
function cellSafe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }

function visible_(status) { var s = String(status).trim().toLowerCase(); return s === '' || s === 'ok'; }

/** Returns the newest visible notes: [{id, ts, name, text, amens}] */
function getWall() {
  var sh = wallSheet_(), last = sh.getLastRow();
  if (last < 2) return [];
  var start = Math.max(2, last - 299);
  return sh.getRange(start, 1, last - start + 1, 6).getValues()
    .filter(function (r) { return r[0] && visible_(r[5]); })
    .reverse()
    .slice(0, WALL_MAX)
    .map(function (r) {
      return { id: String(r[0]), ts: new Date(r[1]).getTime(), name: String(r[2]), text: String(r[3]), amens: Number(r[4]) || 0 };
    });
}

/** Adds a note. p = {text, name, website}. "website" is the spam honeypot and should be empty. */
function postWall(p) {
  p = p || {};
  if (p.website) return { id: 'x', ts: Date.now(), name: '', text: '', amens: 0, pending: true };   // bot: pretend it worked
  var text = String(p.text || '').replace(/\s+/g, ' ').trim().slice(0, 140);
  var name = String(p.name || '').replace(/\s+/g, ' ').trim().slice(0, 30);
  if (text.length < 3) throw new Error('Write a few words first.');
  if (WALL_BLOCK.test(text + ' ' + name)) throw new Error('Please keep it kind, and no links. Try rewording that.');

  // Rough flood protection: at most 30 notes a minute across the whole site
  var cache = CacheService.getScriptCache(), n = Number(cache.get('wall-rate') || 0);
  if (n >= 30) throw new Error('Lots of people are posting right now. Please try again in a minute.');
  cache.put('wall-rate', String(n + 1), 60);

  var id = Utilities.getUuid().slice(0, 8), now = new Date();
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    wallSheet_().appendRow([id, now, cellSafe_(name), cellSafe_(text), 0, WALL_REQUIRE_APPROVAL ? 'pending' : '']);
  } finally {
    lock.releaseLock();
  }
  return { id: id, ts: now.getTime(), name: name, text: text, amens: 0, pending: WALL_REQUIRE_APPROVAL };
}

/** Adds one "Amen" to a note and returns the new total. */
function amenWall(id) {
  id = String(id || '').slice(0, 20);
  if (!id) return null;
  var sh = wallSheet_();
  var cell = sh.getRange('A:A').createTextFinder(id).matchEntireCell(true).findNext();
  if (!cell || cell.getRow() < 2) return null;
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var amens = sh.getRange(cell.getRow(), 5);
    var total = (Number(amens.getValue()) || 0) + 1;
    amens.setValue(total);
    return total;
  } finally {
    lock.releaseLock();
  }
}
