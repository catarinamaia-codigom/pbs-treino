/**
 * Código M · PBS — backend em Google Planilha
 * Cole este arquivo num projeto do Apps Script ligado a uma planilha
 * (Extensões → Apps Script), salve e publique como App da Web.
 *
 * Cada usuária vira uma linha na aba "progresso":
 * user | nome | atualizado | visto % | dominado % | acerto % | erros pend. | resumo (json) | dados (json)
 */
const APP_KEY = 'pbs127-codigo-m';   // precisa ser igual a APP_KEY em js/config.js
const ABA = 'progresso';
const CAB = ['user', 'nome', 'atualizado', 'visto %', 'dominado %', 'acerto %', 'erros pend.', 'resumo', 'dados'];

function aba_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(ABA);
  if (!sh) { sh = ss.insertSheet(ABA); sh.appendRow(CAB); sh.setFrozenRows(1); }
  return sh;
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function linha_(sh, user) {
  const ids = sh.getRange(1, 1, Math.max(sh.getLastRow(), 1), 1).getValues();
  for (let i = 1; i < ids.length; i++) if (ids[i][0] === user) return i + 1;
  return -1;
}

function doGet(e) {
  const p = e.parameter || {};
  if (p.key !== APP_KEY) return json_({ ok: false, erro: 'chave' });
  const sh = aba_();
  if (p.action === 'load') {
    const r = linha_(sh, p.user);
    if (r < 0) return json_({ ok: true, data: null });
    const v = sh.getRange(r, 9).getValue();
    return json_({ ok: true, data: v ? JSON.parse(v) : null });
  }
  if (p.action === 'all') {
    const vals = sh.getDataRange().getValues().slice(1);
    return json_({ ok: true, users: vals.filter(r => r[0]).map(r => ({
      user: r[0], nome: r[1], updated: r[2] ? new Date(r[2]).getTime() : null,
      summary: r[7] ? JSON.parse(r[7]) : null })) });
  }
  return json_({ ok: true, ping: new Date() });
}

function doPost(e) {
  let b; try { b = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, erro: 'json' }); }
  if (b.key !== APP_KEY || b.action !== 'save' || !b.user) return json_({ ok: false });
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const sh = aba_(); const s = b.summary || {};
    const row = [b.user, b.nome || b.user, new Date(), s.cov, s.mas, s.acc, s.pend, JSON.stringify(s), JSON.stringify(b.data)];
    const r = linha_(sh, b.user);
    if (r < 0) sh.appendRow(row); else sh.getRange(r, 1, 1, row.length).setValues([row]);
  } finally { lock.releaseLock(); }
  return json_({ ok: true });
}
