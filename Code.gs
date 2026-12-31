// Leave blank ('') to automatically use your FIRST tab.
// Or put the exact tab name in quotes, e.g. 'Apartments'
const SHEET_NAME = '';

function doGet() {
  const html = [
    '<!DOCTYPE html>',
    '<html>',
    '<head>',
    '  <base target="_top">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    '  <style>',
    '    * { box-sizing: border-box; }',
    '    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f6f7f9; color: #1a1d21; line-height: 1.5; }',
    '    header { position: sticky; top: 0; background: #fff; border-bottom: 1px solid #e3e6ea; padding: 12px 16px; z-index: 10; }',
    '    .bar { max-width: 720px; margin: 0 auto; display: flex; gap: 8px; align-items: center; }',
    '    select { flex: 1; padding: 10px; font-size: 16px; border: 1px solid #d0d7de; border-radius: 8px; background: #fff; }',
    '    button { padding: 10px 14px; font-size: 14px; border: 1px solid #d0d7de; border-radius: 8px; background: #fff; cursor: pointer; }',
    '    button:disabled { opacity: 0.4; cursor: default; }',
    '    main { max-width: 720px; margin: 20px auto 48px; padding: 0 16px; }',
    '    h1 { font-size: 24px; margin: 0 0 14px; }',
    '    .card { background: #fff; border: 1px solid #e3e6ea; border-radius: 12px; overflow: hidden; }',
    '    .row { padding: 14px 16px; border-bottom: 1px solid #e3e6ea; }',
    '    .row:last-child { border-bottom: none; }',
    '    .label { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #656d76; margin-bottom: 4px; }',
    '    .value { font-size: 16px; white-space: pre-wrap; word-break: break-word; }',
    '    .value a { color: #1a73e8; text-decoration: none; }',
    '    .msg { text-align: center; color: #656d76; padding: 40px 16px; }',
    '  </style>',
    '</head>',
    '<body>',
    '  <header><div class="bar">',
    '    <select id="picker"></select>',
    '    <button id="prevBtn" type="button">&larr;</button>',
    '    <button id="nextBtn" type="button">&rarr;</button>',
    '  </div></header>',
    '  <main id="content"><div class="msg">Loading...</div></main>',
    '  <script>',
    '    var headers = [], rows = [], idx = 0;',
    '    var picker = document.getElementById("picker");',
    '    var prevBtn = document.getElementById("prevBtn");',
    '    var nextBtn = document.getElementById("nextBtn");',
    '    var content = document.getElementById("content");',
    '',
    '    function esc(s) {',
    '      return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");',
    '    }',
    '',
    '    function fmt(v) {',
    '      v = (v || "").trim();',
    '      if (!v) return "<span style=\\"color:#9aa0a6\\">&mdash;</span>";',
    '      if (/^https?:\\/\\//i.test(v)) return "<a href=\\"" + esc(v) + "\\" target=\\"_blank\\" rel=\\"noopener\\">Open link &nearr;</a>";',
    '      return esc(v);',
    '    }',
    '',
    '    function show(i) {',
    '      idx = i; picker.value = i;',
    '      prevBtn.disabled = i <= 0;',
    '      nextBtn.disabled = i >= rows.length - 1;',
    '      var apt = rows[i];',
    '      var html = "<h1>" + esc(apt[0] || ("Apartment " + (i + 1))) + "</h1><div class=\\"card\\">";',
    '      for (var c = 1; c < headers.length; c++) {',
    '        if (!headers[c]) continue;',
    '        html += "<div class=\\"row\\"><div class=\\"label\\">" + esc(headers[c]) + "</div><div class=\\"value\\">" + fmt(apt[c]) + "</div></div>";',
    '      }',
    '      html += "</div>";',
    '      content.innerHTML = html;',
    '      window.scrollTo(0, 0);',
    '    }',
    '',
    '    picker.onchange = function() { show(Number(picker.value)); };',
    '    prevBtn.onclick = function() { show(idx - 1); };',
    '    nextBtn.onclick = function() { show(idx + 1); };',
    '',
    '    google.script.run',
    '      .withSuccessHandler(function(data) {',
    '        headers = data.headers || [];',
    '        rows = data.rows || [];',
    '        if (!rows.length) {',
    '          content.innerHTML = "<div class=\\"msg\\">No rows found in tab: " + esc(data.tabName) + "</div>";',
    '          return;',
    '        }',
    '        var opts = "";',
    '        for (var i = 0; i < rows.length; i++) {',
    '          opts += "<option value=\\"" + i + "\\">" + esc(rows[i][0] || ("Apartment " + (i + 1))) + "</option>";',
    '        }',
    '        picker.innerHTML = opts;',
    '        show(0);',
    '      })',
    '      .withFailureHandler(function(err) {',
    '        content.innerHTML = "<div class=\\"msg\\">Error: " + esc(err.message) + "</div>";',
    '      })',
    '      .getData();',
    '  </script>',
    '</body>',
    '</html>'
  ].join('\n');

  return HtmlService.createHtmlOutput(html)
    .setTitle('Apartment Viewer')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function getData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
  if (!sheet) throw new Error('Tab "' + SHEET_NAME + '" not found.');

  const values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) return { tabName: sheet.getName(), headers: [], rows: [] };

  const headers = values[0];
  const rows = values.slice(1).filter(function(r) {
    return r.some(function(cell) { return cell.trim() !== ''; });
  });

  return { tabName: sheet.getName(), headers: headers, rows: rows };
}