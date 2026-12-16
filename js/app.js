/* Código M · PBS — treino de detalhes
   Estudo guiado com repetição espaçada, equilíbrio entre módulos, meta até a prova,
   simulado, revisão de erros e painel da senha master. */
(function () {
"use strict";
const CFG = window.CONFIG, MODS = window.MODULOS, CARDS = window.CARDS;
const BYID = Object.fromEntries(CARDS.map(c => [c.id, c]));
const CAIO = window.CAIO || {}, CAIO_NOTA = window.CAIO_NOTA || {};
const isCaioSlide = (m, n) => (CAIO[m] || []).includes(n);
const isFoco = c => c.s.some(n => isCaioSlide(c.m, n));
const MODKEYS = Object.keys(MODS);
const MIN = 60e3, HOUR = 3600e3;
const INTERVAL = [1 * MIN, 10 * MIN, 1 * HOUR, 6 * HOUR, 20 * HOUR, 48 * HOUR]; // por "caixa"
const DOMINIO = 3; // caixa a partir da qual o card conta como dominado
const $app = document.getElementById("app");
const esc = s => String(s ?? "").replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

// ------------------------------------------------------------------ estado
let USER = null;   // {id,nome,master}
let P = null;      // progresso {v,user,updated,cards:{},sims:[]}
let session = null;// sessão de estudo atual
let syncTimer = null, syncState = "local";

function blank(uid) { return { v: 1, user: uid, updated: 0, cards: {}, sims: [] }; }
function lsKey(uid) { return "pbs127-progress-" + uid; }
function saveLocal() { P.updated = Date.now(); try { localStorage.setItem(lsKey(USER.id), JSON.stringify(P)); } catch (e) {} }
function loadLocal(uid) { try { const s = localStorage.getItem(lsKey(uid)); return s ? JSON.parse(s) : null; } catch (e) { return null; } }

function merge(a, b) { // une dois progressos, card a card, ficando com o mais recente
  if (!a) return b; if (!b) return a;
  const out = blank(a.user || b.user);
  const ids = new Set([...Object.keys(a.cards || {}), ...Object.keys(b.cards || {})]);
  ids.forEach(id => {
    const x = (a.cards || {})[id], y = (b.cards || {})[id];
    out.cards[id] = !x ? y : !y ? x : ((x.last || 0) >= (y.last || 0) ? x : y);
  });
  const sims = {}; [...(a.sims || []), ...(b.sims || [])].forEach(s => sims[s.date] = s);
  out.sims = Object.values(sims).sort((p, q) => p.date - q.date);
  out.updated = Math.max(a.updated || 0, b.updated || 0);
  return out;
}

// ------------------------------------------------------------------ servidor (Apps Script)
async function api(params) {
  const url = CFG.API_URL + "?" + new URLSearchParams(Object.assign({ key: CFG.APP_KEY }, params));
  const r = await fetch(url); return r.json();
}
async function pullRemote() {
  if (!CFG.API_URL) return null;
  try { const r = await api({ action: "load", user: USER.id }); syncState = "ok"; return r && r.data ? r.data : null; }
  catch (e) { syncState = "erro"; return null; }
}
function pushRemote(beacon) {
  if (!CFG.API_URL) return;
  const body = JSON.stringify({ action: "save", key: CFG.APP_KEY, user: USER.id, nome: USER.nome, data: P, summary: summary() });
  if (beacon && navigator.sendBeacon) { navigator.sendBeacon(CFG.API_URL, new Blob([body], { type: "text/plain" })); return; }
  fetch(CFG.API_URL, { method: "POST", body }).then(() => { syncState = "ok"; paintSync(); }).catch(() => { syncState = "erro"; paintSync(); });
}
function scheduleSync() { saveLocal(); clearTimeout(syncTimer); syncState = CFG.API_URL ? "pendente" : "local"; paintSync(); syncTimer = setTimeout(() => pushRemote(false), 3000); }
function paintSync() {
  const el = document.getElementById("sync"); if (!el) return;
  const t = { local: "salvo neste aparelho", pendente: "sincronizando…", ok: "sincronizado", erro: "sem conexão — salvo localmente" }[syncState];
  el.textContent = t; el.className = "sync " + syncState;
}
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && USER) { saveLocal(); pushRemote(true); } });

// ------------------------------------------------------------------ métricas
function st(id) { return P.cards[id]; }
function stats(filter) {
  const list = CARDS.filter(filter || (() => true));
  let seen = 0, dom = 0, pend = 0;
  list.forEach(c => { const s = st(c.id); if (s) { seen++; if (s.box >= DOMINIO) dom++; if (s.w > 0 && s.box < 2) pend++; } });
  const n = list.length || 1;
  return { total: list.length, seen, dom, pend, cov: seen / n * 100, mas: dom / n * 100 };
}
function modStats() { const o = {}; MODKEYS.forEach(m => o[m] = stats(c => c.m === m)); return o; }
function subtemas(m) { return [...new Set(CARDS.filter(c => c.m === m).map(c => c.t))]; }
function summary() {
  const g = stats(), ms = modStats();
  let ans = 0, cor = 0; Object.values(P.cards).forEach(s => { ans += s.n; cor += s.c; });
  const errSub = {};
  CARDS.forEach(c => { const s = st(c.id); if (s && s.w) errSub[MODS[c.m].curto + " · " + c.t] = (errSub[MODS[c.m].curto + " · " + c.t] || 0) + s.w; });
  const top = Object.entries(errSub).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => k + " (" + v + ")");
  const lastSim = P.sims.length ? P.sims[P.sims.length - 1] : null;
  return {
    cov: Math.round(g.cov), mas: Math.round(g.mas), pend: g.pend, answered: ans, acc: ans ? Math.round(cor / ans * 100) : 0,
    mods: Object.fromEntries(MODKEYS.map(m => [m, { cov: Math.round(ms[m].cov), mas: Math.round(ms[m].mas), pend: ms[m].pend }])),
    topErr: top, sim: lastSim ? Math.round(lastSim.score / lastSim.total * 100) : null, sims: P.sims.length, updated: Date.now()
  };
}

// meta: distribui os cards novos pelo tempo de estudo que sobra até (prova - revisão final)
function studyHours(from, to) {
  if (to <= from) return 0; let h = 0; const step = 15 * MIN;
  for (let t = from; t < to; t += step) { const d = new Date(t), hr = d.getHours() + d.getMinutes() / 60; if (hr >= CFG.JANELA_INICIO && hr < CFG.JANELA_FIM) h += 0.25; }
  return h;
}
function plan() {
  const now = Date.now(), prova = new Date(CFG.PROVA).getTime(), limite = prova - CFG.HORAS_REVISAO_FINAL * HOUR;
  const endToday = new Date(); endToday.setHours(CFG.JANELA_FIM, 0, 0, 0);
  const hTotal = studyHours(now, limite), hToday = studyHours(now, Math.min(endToday.getTime(), limite));
  const g = stats(); const novos = g.total - g.seen;
  const ms = modStats();
  let meta = hTotal > 0 ? Math.ceil(novos * hToday / hTotal) : novos;
  const porMod = {}; MODKEYS.forEach(m => porMod[m] = novos ? Math.round(meta * (ms[m].total - ms[m].seen) / novos) : 0);
  const feitosHoje = Object.values(P.cards).filter(s => s.first && new Date(s.first).toDateString() === new Date().toDateString()).length;
  return { now, prova, limite, hTotal, hToday, novos, meta, porMod, feitosHoje, ritmo: hTotal ? novos / hTotal : 0 };
}
function countdown(ms) {
  if (ms <= 0) return "é hoje!";
  const d = Math.floor(ms / 86400e3), h = Math.floor(ms % 86400e3 / HOUR), m = Math.floor(ms % HOUR / MIN);
  return (d ? d + "d " : "") + h + "h " + String(m).padStart(2, "0") + "min";
}

// ------------------------------------------------------------------ escolha do próximo card
function lockedMods() { // módulos que passaram da trava de equilíbrio (só bloqueia cards NOVOS)
  const ms = modStats(), min = Math.min(...MODKEYS.map(m => ms[m].cov));
  return MODKEYS.filter(m => ms[m].cov - min > CFG.TRAVA_EQUILIBRIO && ms[m].seen < ms[m].total);
}
function pickNext(opts) {
  const now = Date.now(), last = session && session.lastId ? BYID[session.lastId] : null;
  const pool = CARDS.filter(c => (!opts.mod || c.m === opts.mod) && (!opts.sub || c.t === opts.sub) && (!opts.foco || isFoco(c)) && c.id !== (session && session.lastId));
  const avoidSameSub = arr => { if (!last || arr.length < 2) return arr; const f = arr.filter(c => c.t !== last.t); return f.length ? f : arr; };
  // 1) erros vencidos  2) revisões vencidas
  const due = pool.filter(c => { const s = st(c.id); return s && s.due <= now; });
  if (opts.mode === "erros") {
    const errs = pool.filter(c => { const s = st(c.id); return s && s.w > 0 && s.box < DOMINIO; }).sort((a, b) => st(a.id).box - st(b.id).box || st(a.id).due - st(b.id).due);
    return errs[0] || null;
  }
  const dueErr = avoidSameSub(due.filter(c => st(c.id).box === 0)).sort((a, b) => st(a.id).due - st(b.id).due);
  if (dueErr.length) return { card: dueErr[0], why: "Você errou este — revisão programada" };
  // intercala: a cada 3 novos, se houver revisão vencida, ela entra
  const dueRev = avoidSameSub(due).sort((a, b) => st(a.id).box - st(b.id).box || st(a.id).due - st(b.id).due);
  if (dueRev.length && (session.sinceReview >= 3 || !hasNew(pool))) return { card: dueRev[0], why: "Revisão espaçada" };
  // 3) novos — módulo mais atrasado, depois subtema mais atrasado
  const nova = pickNew(pool, opts, avoidSameSub);
  if (nova) return { card: nova, why: "Novo" };
  if (dueRev.length) return { card: dueRev[0], why: "Revisão espaçada" };
  // 4) nada vencido: adianta os mais fracos
  const ahead = pool.filter(c => st(c.id)).sort((a, b) => st(a.id).box - st(b.id).box || st(a.id).due - st(b.id).due);
  return ahead.length ? { card: avoidSameSub(ahead.slice(0, 6))[0], why: "Adiantando revisão (tudo em dia!)" } : null;
}
function hasNew(pool) { return pool.some(c => !st(c.id)); }
function pickNew(pool, opts, avoid) {
  const fresh = pool.filter(c => !st(c.id)); if (!fresh.length) return null;
  let mods = [...new Set(fresh.map(c => c.m))];
  if (!opts.mod && !opts.foco) { const lock = lockedMods(); const ok = mods.filter(m => !lock.includes(m)); if (ok.length) mods = ok; }
  const ms = modStats(); mods.sort((a, b) => ms[a].cov - ms[b].cov);
  const m = mods[0];
  const subs = [...new Set(fresh.filter(c => c.m === m).map(c => c.t))];
  const subCov = t => stats(c => c.m === m && c.t === t).cov;
  subs.sort((a, b) => subCov(a) - subCov(b));
  const cands = avoid(fresh.filter(c => c.m === m && subs.slice(0, 2).includes(c.t))).sort((a, b) => a.ord - b.ord);
  return cands[0] || fresh[0];
}
function record(card, ok, chute) {
  const now = Date.now(); const s = P.cards[card.id] || { n: 0, c: 0, w: 0, box: 0, due: 0, first: now };
  s.n++; s.last = now;
  if (ok && !chute) { s.c++; s.box = Math.min(s.box + 1, INTERVAL.length - 1); }
  else if (ok && chute) { s.c++; s.box = 1; s.ch = (s.ch || 0) + 1; }
  else { s.w++; s.box = 0; }
  s.due = now + INTERVAL[s.box] * (0.85 + Math.random() * 0.3);
  P.cards[card.id] = s; scheduleSync();
}

// ------------------------------------------------------------------ UI helpers
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function bar(p, cls) { return `<div class="bar ${cls || ""}"><span style="width:${Math.max(0, Math.min(100, p)).toFixed(1)}%"></span></div>`; }
function ring(p, label, sub) {
  const r = 34, c = 2 * Math.PI * r, off = c * (1 - p / 100);
  return `<div class="ring"><svg viewBox="0 0 84 84"><circle cx="42" cy="42" r="${r}" class="ring-bg"/><circle cx="42" cy="42" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${off}"/></svg><div class="ring-txt"><b>${Math.round(p)}%</b><small>${label}</small></div>${sub ? `<p>${sub}</p>` : ""}</div>`;
}
function slideUrl(m, n, caio) { return (caio && isCaioSlide(m, n) ? "slides_caio/" + m + "/" : MODS[m].slides) + "s-" + String(n).padStart(2, "0") + ".jpg"; }
window.openSlide = function (m, n, caio) {
  const lb = document.getElementById("lightbox"); lb.querySelector("img").src = slideUrl(m, n, caio);
  lb.querySelector("p").textContent = MODS[m].nome + " — slide " + n + " (toque para fechar)"; lb.classList.remove("hidden");
};
function header(extra) {
  return `<header class="top"><div class="brand" onclick="go('home')"><span class="logo">M</span><span>Código M <em>· PBS</em></span></div>
  <div class="top-r">${extra || ""}<span id="sync" class="sync"></span><button class="ghost sm" onclick="logout()">Sair</button></div></header>`;
}
window.go = function (view, arg) { session = null; render(view, arg); window.scrollTo(0, 0); };
function render(view, arg) {
  ({ login: vLogin, home: vHome, estudo: vEstudo, mapa: vMapa, conflitos: vConflitos, simulado: vSimulado, master: vMaster, erros: vEstudo }[view] || vHome)(arg, view);
  paintSync();
}

// ------------------------------------------------------------------ login
async function sha(t) { const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join(""); }
function vLogin() {
  $app.innerHTML = `<div class="login"><div class="login-card">
    <div class="logo big">M</div><h1>Treino de detalhes<br><em>Processos Básicos de Saúde</em></h1>
    <p class="muted">Sinais vitais · Administração de medicamentos · Feridas</p>
    <form id="lf"><input id="pw" type="password" inputmode="numeric" autocomplete="current-password" placeholder="Sua senha" autofocus>
    <button class="primary">Entrar</button><p id="lerr" class="err"></p></form></div></div>`;
  document.getElementById("lf").onsubmit = async e => {
    e.preventDefault(); const h = await sha("pbs127:" + document.getElementById("pw").value.trim());
    const u = CFG.USERS.find(x => x.hash === h);
    if (!u) { document.getElementById("lerr").textContent = "Senha não reconhecida."; return; }
    await enter(u);
  };
}
async function enter(u) {
  USER = u; try { localStorage.setItem("pbs127-user", u.id); } catch (e) {}
  $app.innerHTML = `<div class="login"><div class="login-card"><div class="logo big">M</div><p>Carregando seu progresso…</p></div></div>`;
  const remote = await pullRemote();
  P = merge(loadLocal(u.id) || blank(u.id), remote) || blank(u.id); P.user = u.id; saveLocal();
  if (remote && CFG.API_URL) pushRemote(false);
  go("home");
}
window.logout = function () { if (USER) { saveLocal(); pushRemote(true); } try { localStorage.removeItem("pbs127-user"); } catch (e) {} USER = null; P = null; go("login"); };

// ------------------------------------------------------------------ home
function vHome() {
  const g = stats(), ms = modStats(), pl = plan(), lock = lockedMods(), fc = stats(isFoco);
  const errN = CARDS.filter(c => { const s = st(c.id); return s && s.w > 0 && s.box < DOMINIO; }).length;
  const dueN = CARDS.filter(c => { const s = st(c.id); return s && s.due <= Date.now(); }).length;
  const restante = Math.max(0, pl.meta - pl.feitosHoje);
  $app.innerHTML = header() + `<main class="wrap">
  <section class="hero">
    <div><p class="kicker">Olá, ${esc(USER.nome)}</p><h1>Prova em <span class="red">${countdown(pl.prova - pl.now)}</span></h1>
    <p class="muted">${g.total} cards ligados aos slides da monitoria. A fila mistura os três módulos sozinha — erros voltam até você dominar.</p></div>
    <div class="rings">${ring(g.cov, "visto", g.seen + "/" + g.total)}${ring(g.mas, "dominado", g.dom + " cards")}</div>
  </section>
  <section class="grid2">
    <div class="card meta">
      <h3>Meta de hoje</h3>
      ${pl.novos === 0 ? `<p class="big-n">✓</p><p>Todos os cards já foram vistos. Agora é revisão e simulado.</p>` :
      `<p class="big-n">${restante}<small> cards novos restantes hoje</small></p>
      ${bar(pl.meta ? pl.feitosHoje / pl.meta * 100 : 100)}
      <p class="muted sm">${pl.feitosHoje} feitos hoje · meta ${pl.meta} · faltam ${pl.novos} no total · ritmo ≈ ${Math.ceil(pl.ritmo)} novos/hora de estudo</p>
      <p class="muted sm">${MODKEYS.map(m => `${MODS[m].curto}: ${pl.porMod[m]}`).join(" · ")}</p>`}
      <p class="muted sm">Meta calculada até a prova (${new Date(pl.limite).toLocaleString("pt-BR", { weekday: "short", hour: "2-digit", minute: "2-digit" })}). Cards novos liberados o tempo todo.</p>
    </div>
    <div class="card actions">
      <button class="primary xl" onclick="go('estudo')">▶ Estudo guiado <small>${dueN ? dueN + " revisões vencidas + " : ""}novos balanceados</small></button>
      <button class="secondary" onclick="go('erros')" ${errN ? "" : "disabled"}>↺ Só meus erros <small>${errN} pendentes</small></button>
      <button class="secondary" onclick="go('simulado')">⏱ Simulado ${CFG.SIMULADO_POR_MODULO * MODKEYS.length} questões <small>${P.sims.length ? "último: " + Math.round(P.sims[P.sims.length - 1].score / P.sims[P.sims.length - 1].total * 100) + "%" : "estilo prova"}</small></button>
      <div class="row"><button class="ghost" onclick="go('mapa')">🗺 Mapa de cobertura</button><button class="ghost" onclick="go('conflitos')">⚠ Zonas de conflito</button></div>
      ${USER.master ? `<button class="ghost master" onclick="go('master')">★ Painel master</button>` : ""}
    </div>
  </section>
  <section class="card foco-card">
    <div class="foco-top"><div><h3>🎯 Estudo dirigido — o que caiu</h3>
      <p class="muted sm">${fc.total} cards ligados aos ${Object.values(CAIO).reduce((a, b) => a + b.length, 0)} slides que o Caio marcou como “caiu”. O que você faz aqui conta no total, mas não muda a fila do estudo guiado.</p></div>
      <div class="foco-btns"><button class="primary" onclick="go('estudo',{foco:true})">▶ Estudar o que caiu</button><button class="secondary" onclick="go('simulado',{foco:true})">⏱ Simulado do que caiu</button></div></div>
    <div class="foco-bars">${MODKEYS.map(m => { const x = stats(c => c.m === m && isFoco(c)); return `<div><label>${MODS[m].curto} · visto ${Math.round(x.cov)}% · dominado ${Math.round(x.mas)}%</label>${bar(x.cov, "cov")}${bar(x.mas, "mas")}</div>`; }).join("")}</div>
  </section>
  <section class="card">
    <h3>Equilíbrio entre módulos</h3>
    ${MODKEYS.map(m => `<div class="modrow"><div class="modname"><b>${MODS[m].nome}</b>${lock.includes(m) ? `<span class="tag lock">travado: avance os outros</span>` : ""}</div>
      <div class="modbars"><label>visto ${Math.round(ms[m].cov)}%</label>${bar(ms[m].cov, "cov")}<label>dominado ${Math.round(ms[m].mas)}%</label>${bar(ms[m].mas, "mas")}</div>
      <div class="modn">${ms[m].pend ? `<span class="tag err">${ms[m].pend} erros</span>` : ""}</div></div>`).join("")}
    <p class="muted sm">“Visto” = já respondeu ao menos uma vez. “Dominado” = acertou ${DOMINIO}× seguidas com intervalos crescentes. A trava impede um módulo de passar ${CFG.TRAVA_EQUILIBRIO} pontos à frente do mais atrasado.</p>
  </section></main>`;
}

// ------------------------------------------------------------------ estudo (guiado / erros / focado)
function vEstudo(arg, view) {
  session = { mode: view === "erros" ? "erros" : "guiado", mod: arg && arg.mod, sub: arg && arg.sub, foco: !!(arg && arg.foco), caioView: !!(arg && arg.foco), count: 0, ok: 0, sinceReview: 0, lastId: null };
  nextCard();
}
function nextCard() {
  const r = pickNext(session);
  const res = session.mode === "erros" ? (r ? { card: r, why: "Revisando erro" } : null) : r;
  if (!res) {
    $app.innerHTML = header() + `<main class="wrap narrow"><div class="card center"><h2>${session.mode === "erros" ? "Nenhum erro pendente 🎉" : "Tudo em dia!"}</h2>
    <p>${session.count ? `Nesta sessão: ${session.ok}/${session.count} acertos.` : ""}</p><button class="primary" onclick="go('home')">Voltar ao início</button></div></main>`; return;
  }
  showCard(res.card, res.why);
}
function showCard(c, why) {
  session.current = c; session.answered = false; session.chute = false; session.revealed = false;
  const s = st(c.id), M = MODS[c.m];
  const meta = `<div class="cmeta"><span class="chip" style="--c:${M.cor}">${M.curto}</span><span class="chip ghost">${esc(c.t)}</span>
    ${isFoco(c) ? `<span class="chip caiu">🎯 caiu</span>` : ""}${c.src ? `<span class="chip src">${esc(c.src)}</span>` : ""}${c.conf ? `<span class="chip conf">zona de conflito</span>` : ""}<span class="why">${esc(why)}${s ? ` · ${s.c}✓ ${s.w}✗` : ""}</span></div>`;
  let body = "";
  if (c.f === "mc") {
    session.opts = shuffle(c.o.map((t, i) => ({ t, ok: i === 0 })));
    body = `<div class="opts">${session.opts.map((o, i) => `<button class="opt" data-i="${i}" onclick="answer(${i})"><kbd>${"ABCDE"[i]}</kbd><span>${esc(o.t)}</span></button>`).join("")}</div>`;
  } else if (c.f === "vf") {
    body = `<div class="opts vf"><button class="opt" data-i="1" onclick="answer(1)"><kbd>V</kbd><span>Verdadeiro</span></button><button class="opt" data-i="0" onclick="answer(0)"><kbd>F</kbd><span>Falso</span></button></div>`;
  } else {
    body = `<div class="flash-hint muted">Responda de cabeça (ou em voz alta) e depois confira.</div><button class="primary" id="reveal" onclick="reveal()">Mostrar resposta <kbd>espaço</kbd></button>`;
  }
  const tag = c.f === "mc" ? "Múltipla escolha" : c.f === "vf" ? "Verdadeiro ou falso?" : "Dado puro — responda de memória";
  $app.innerHTML = header(`${session.foco ? `<span class="tag focotag">🎯 Estudo dirigido: o que caiu</span>` : ""}<span class="sess">${session.count} feitos · ${session.ok} ✓</span>`) + `<main class="wrap study"><div class="qcol">
    <div class="card qcard">${meta}<p class="qtype">${tag}</p><h2 class="q">${esc(c.q)}</h2>${body}
    ${c.f !== "fl" ? `<label class="chute"><input type="checkbox" id="chute" onchange="session_chute(this.checked)"> estou chutando</label>` : ""}
    <div id="fb"></div></div>
    <div class="foot"><button class="ghost sm" onclick="go('home')">← Início</button></div></div>
    <aside class="scol" id="scol"><div class="slide-wait"><span>📑</span><p>O slide correspondente aparece aqui<br>assim que você responder.</p></div></aside></main>`;
}
function paintSlide(c, k) {
  session.slideIdx = k; const n = c.s[k], tot = c.s.length, temCaio = isCaioSlide(c.m, n), ver = temCaio && session.caioView;
  const nota = CAIO_NOTA[c.m + "-" + n];
  document.getElementById("scol").innerHTML = `<div class="slide-panel">
    <div class="slide-head"><b>${esc(MODS[c.m].nome)}</b><span>slide ${n}${tot > 1 ? ` · ${k + 1} de ${tot}` : ""}</span></div>
    ${temCaio ? `<div class="caio-bar"><span>🎯 Este slide caiu na prova</span><div class="seg"><button class="${ver ? "" : "on"}" onclick="caioView(false)">Original</button><button class="${ver ? "on" : ""}" onclick="caioView(true)">Marcado pelo Caio</button></div></div>${nota ? `<p class="caio-nota">${esc(nota)}</p>` : ""}` : ""}
    <img src="${slideUrl(c.m, n, ver)}" alt="slide ${n}" onclick="openSlide('${c.m}',${n},${ver})" title="Clique para ampliar">
    <div class="slide-nav">${tot > 1 ? `<button class="ghost sm" onclick="slideStep(-1)" ${k ? "" : "disabled"}>← anterior</button>` : "<span></span>"}
    <button class="ghost sm" onclick="openSlide('${c.m}',${n},${ver})">⤢ tela cheia</button>
    ${tot > 1 ? `<button class="ghost sm" onclick="slideStep(1)" ${k < tot - 1 ? "" : "disabled"}>próximo →</button>` : "<span></span>"}</div></div>`;
}
window.caioView = v => { session.caioView = v; paintSlide(session.current, session.slideIdx); };
window.slideStep = d => { const c = session.current; const k = Math.max(0, Math.min(c.s.length - 1, session.slideIdx + d)); paintSlide(c, k); };
window.session_chute = v => { if (session) session.chute = v; };
window.answer = function (i) {
  if (!session || session.answered) return; const c = session.current; session.answered = true;
  let ok;
  if (c.f === "mc") { ok = session.opts[i].ok; document.querySelectorAll(".opt").forEach((b, k) => { b.disabled = true; if (session.opts[k].ok) b.classList.add("right"); else if (k === i) b.classList.add("wrong"); }); }
  else { ok = (i === 1) === c.a; document.querySelectorAll(".opt").forEach(b => { b.disabled = true; const v = +b.dataset.i; if ((v === 1) === c.a) b.classList.add("right"); else if (v === i) b.classList.add("wrong"); }); }
  finish(ok, session.chute);
};
window.reveal = function () {
  const c = session.current; if (session.revealed) return; session.revealed = true;
  document.getElementById("reveal").outerHTML = `<div class="answer">${esc(c.a)}</div>
   <div class="self"><button class="bad" onclick="selfGrade(0)">Errei <kbd>1</kbd></button><button class="meh" onclick="selfGrade(1)">Quase / chutei <kbd>2</kbd></button><button class="good" onclick="selfGrade(2)">Acertei <kbd>3</kbd></button></div>`;
};
window.selfGrade = function (g) {
  if (!session || session.answered) return; session.answered = true;
  document.querySelectorAll(".self button").forEach(b => b.disabled = true);
  finish(g > 0, g === 1, true);
};
function finish(ok, chute, isFlash) {
  const c = session.current; record(c, ok, chute);
  session.count++; if (ok) session.ok++;
  const s = st(c.id); session.sinceReview = (s.n > 1) ? 0 : session.sinceReview + 1; session.lastId = c.id;
  const verdict = isFlash ? (ok ? (chute ? "Quase — volta logo" : "Boa!") : "Vai voltar em 1 minuto") :
    (ok ? (chute ? "Acertou no chute — vai voltar logo" : "Certo!") : "Errou — vai voltar em 1 minuto");
  let correct = "";
  if (!isFlash && !ok) correct = c.f === "mc" ? `<p class="ans">Resposta: <b>${esc(c.o[0])}</b></p>` : `<p class="ans">Resposta: <b>${c.a ? "Verdadeiro" : "Falso"}</b></p>`;
  document.getElementById("fb").innerHTML = `<div class="fb ${ok && !chute ? "ok" : ok ? "meh" : "no"}">
    <p class="verdict">${verdict}</p>${correct}
    ${c.e ? `<div class="exp"><h4>Entenda</h4><p>${esc(c.e)}</p></div>` : ""}
    ${c.p ? `<div class="trap"><h4>Pegadinha clássica</h4><p>${esc(c.p)}</p></div>` : ""}
    <button class="primary" id="nextb" onclick="nextCard_()">Próximo <kbd>Enter</kbd></button></div>`;
  paintSlide(c, 0);
  document.querySelector(".chute") && (document.querySelector(".chute").style.display = "none");
  document.getElementById("nextb").focus({ preventScroll: true });
  document.getElementById("fb").scrollIntoView({ behavior: "smooth", block: "nearest" });
  document.querySelector(".sess") && (document.querySelector(".sess").textContent = `${session.count} feitos · ${session.ok} ✓`);
}
window.nextCard_ = () => { if (session && session.sim) return; nextCard(); window.scrollTo(0, 0); };
document.addEventListener("keydown", e => {
  if (!session || session.sim || e.target.tagName === "INPUT") return;
  const c = session.current; if (!c) return; const k = e.key.toLowerCase();
  if (session.answered) { if (k === "enter") { e.preventDefault(); nextCard_(); } else if (k === "arrowright") slideStep(1); else if (k === "arrowleft") slideStep(-1); return; }
  if (c.f === "mc") { const i = "abcde".indexOf(k) >= 0 ? "abcde".indexOf(k) : "12345".indexOf(k); if (i >= 0 && i < session.opts.length) answer(i); }
  else if (c.f === "vf") { if (k === "v") answer(1); if (k === "f") answer(0); }
  else { if (k === " " && !session.revealed) { e.preventDefault(); reveal(); } else if (session.revealed && "123".includes(k)) selfGrade(+k - 1); }
});

// ------------------------------------------------------------------ mapa
function vMapa() {
  const lock = lockedMods();
  $app.innerHTML = header() + `<main class="wrap"><h1 class="pg">Mapa de cobertura</h1>
  <p class="muted">Cada quadradinho é um card. <span class="sq s0"></span> não visto <span class="sq s1"></span> errado/fraco <span class="sq s2"></span> em revisão <span class="sq s3"></span> dominado <span class="sq s0 f"></span> caiu na prova (Caio). Toque num subtema para treinar só ele (se o módulo não estiver travado).</p>
  ${MODKEYS.map(m => `<section class="card"><h3>${MODS[m].nome} ${lock.includes(m) ? `<span class="tag lock">travado</span>` : ""}</h3>
    ${subtemas(m).map(t => { const cs = CARDS.filter(c => c.m === m && c.t === t), sx = stats(c => c.m === m && c.t === t);
      return `<div class="subrow ${lock.includes(m) ? "locked" : ""}" onclick="${lock.includes(m) ? "alert('Equilíbrio: este módulo está à frente. Avance os outros primeiro.')" : `go('estudo',{mod:'${m}',sub:${esc(JSON.stringify(t)).replace(/"/g, "&quot;")}})`}">
        <div class="subname">${esc(t)} <small>${sx.seen}/${sx.total}</small></div>
        <div class="squares">${cs.map(c => { const s = st(c.id); const cl = !s ? "s0" : s.box >= DOMINIO ? "s3" : (s.w > 0 && s.box < 2) ? "s1" : "s2"; return `<span class="sq ${cl}${isFoco(c) ? " f" : ""}" title="${esc(c.q)}"></span>`; }).join("")}</div></div>`; }).join("")}
  </section>`).join("")}</main>`;
}

// ------------------------------------------------------------------ conflitos
function vConflitos() {
  $app.innerHTML = header() + `<main class="wrap narrow"><h1 class="pg">Zonas de conflito</h1>
  <p class="muted">Pontos em que gabarito antigo, slides da monitoria e literatura não batem. Leia antes do simulado.</p>
  ${window.CONFLITOS.map(k => `<div class="card conf-card"><h3>${esc(k.tema)} <span class="chip" style="--c:${MODS[k.m].cor}">${MODS[k.m].curto}</span></h3>
    <p><b>Gabarito/prova antiga:</b> ${esc(k.gabarito)}</p><p><b>Slides:</b> ${esc(k.slide)}</p><p class="regra"><b>Na prova:</b> ${esc(k.regra)}</p>
    <div class="thumbs">${k.s.map(n => `<figure onclick="openSlide('${k.m}',${n})"><img loading="lazy" src="${slideUrl(k.m, n)}"><figcaption>slide ${n}</figcaption></figure>`).join("")}</div></div>`).join("")}</main>`;
}

// ------------------------------------------------------------------ simulado
function vSimulado(arg) {
  const foco = !!(arg && arg.foco);
  const qs = [];
  MODKEYS.forEach(m => {
    const pool = shuffle(CARDS.filter(c => c.m === m && c.f !== "fl" && (!foco || isFoco(c))));
    // prioriza questões menos dominadas, mas garante variedade de subtemas
    pool.sort((a, b) => ((st(a.id) || { box: -1 }).box) - ((st(b.id) || { box: -1 }).box));
    const picked = [], usedSub = {};
    for (const c of pool) { if (picked.length >= CFG.SIMULADO_POR_MODULO) break; if ((usedSub[c.t] || 0) >= 2) continue; usedSub[c.t] = (usedSub[c.t] || 0) + 1; picked.push(c); }
    for (const c of pool) { if (picked.length >= CFG.SIMULADO_POR_MODULO) break; if (!picked.includes(c)) picked.push(c); }
    qs.push(...picked);
  });
  const list = shuffle(qs).map(c => ({ c, opts: c.f === "mc" ? shuffle(c.o.map((t, i) => ({ t, ok: i === 0 }))) : [{ t: "Verdadeiro", ok: c.a === true }, { t: "Falso", ok: c.a === false }], pick: null }));
  session = { sim: true, foco, list, i: 0, end: Date.now() + CFG.SIMULADO_MIN * MIN };
  $app.innerHTML = header(`<span class="timer" id="timer"></span>`) + `<main class="wrap narrow" id="simwrap"></main>`;
  tickSim(); session.timer = setInterval(tickSim, 1000); paintSim();
}
function tickSim() {
  if (!session || !session.sim) return; const left = session.end - Date.now(); const el = document.getElementById("timer");
  if (el) el.textContent = "⏱ " + Math.max(0, Math.floor(left / MIN)) + ":" + String(Math.max(0, Math.floor(left % MIN / 1000))).padStart(2, "0");
  if (left <= 0) endSim();
}
function paintSim() {
  const S = session, it = S.list[S.i], c = it.c;
  document.getElementById("simwrap").innerHTML = `<div class="card qcard"><div class="cmeta"><span class="chip ghost">Questão ${S.i + 1} de ${S.list.length}</span><span class="why">${S.list.filter(x => x.pick !== null).length} respondidas</span></div>
   <h2 class="q">${esc(c.f === "vf" ? "Julgue: " + c.q : c.q)}</h2>
   <div class="opts">${it.opts.map((o, k) => `<button class="opt ${it.pick === k ? "sel" : ""}" onclick="simPick(${k})"><kbd>${"ABCDE"[k]}</kbd><span>${esc(o.t)}</span></button>`).join("")}</div>
   <div class="simnav"><button class="ghost" onclick="simGo(-1)" ${S.i ? "" : "disabled"}>← Anterior</button>
   <div class="dots">${S.list.map((x, k) => `<span class="${x.pick !== null ? "done" : ""} ${k === S.i ? "cur" : ""}" onclick="simJump(${k})"></span>`).join("")}</div>
   ${S.i < S.list.length - 1 ? `<button class="primary" onclick="simGo(1)">Próxima →</button>` : `<button class="primary" onclick="endSim()">Entregar</button>`}</div></div>
   <div class="foot"><button class="ghost sm" onclick="if(confirm('Entregar o simulado agora?'))endSim()">Entregar agora</button></div>`;
}
window.simPick = k => { session.list[session.i].pick = k; paintSim(); };
window.simGo = d => { session.i = Math.max(0, Math.min(session.list.length - 1, session.i + d)); paintSim(); };
window.simJump = k => { session.i = k; paintSim(); };
window.endSim = function () {
  const S = session; if (!S || !S.sim || S.done) return; S.done = true; clearInterval(S.timer);
  let score = 0; const byMod = {};
  S.list.forEach(x => { const ok = x.pick !== null && x.opts[x.pick].ok; x.ok = ok; if (ok) score++; byMod[x.c.m] = byMod[x.c.m] || [0, 0]; byMod[x.c.m][1]++; if (ok) byMod[x.c.m][0]++; record(x.c, ok, false); });
  P.sims.push({ date: Date.now(), score, total: S.list.length, byMod }); scheduleSync();
  const pct = Math.round(score / S.list.length * 100);
  document.getElementById("timer") && (document.getElementById("timer").textContent = "");
  document.getElementById("simwrap").innerHTML = `<div class="card center"><p class="kicker">Resultado</p><h1 class="red">${score}/${S.list.length} · ${pct}%</h1>
    <p>${MODKEYS.map(m => byMod[m] ? `${MODS[m].curto}: ${byMod[m][0]}/${byMod[m][1]}` : "").join(" · ")}</p>
    <p class="muted sm">Os erros já entraram na sua fila de revisão.</p><button class="primary" onclick="go('home')">Voltar ao início</button></div>
    <h3 class="pg">Correção</h3>${S.list.map((x, k) => `<div class="card review ${x.ok ? "ok" : "no"}"><p class="muted sm">${k + 1}. ${MODS[x.c.m].curto} · ${esc(x.c.t)}</p><p class="q2">${esc(x.c.q)}</p>
      <p>Sua resposta: <b>${x.pick === null ? "em branco" : esc(x.opts[x.pick].t)}</b> ${x.ok ? "✓" : "✗"}</p>${x.ok ? "" : `<p>Correta: <b>${esc(x.opts.find(o => o.ok).t)}</b></p>`}
      ${x.ok ? "" : `<p class="muted sm">${esc(x.c.e)}</p>${x.c.p ? `<p class="trap-inline">${esc(x.c.p)}</p>` : ""}<div class="thumbs">${x.c.s.map(n => `<figure onclick="openSlide('${x.c.m}',${n})"><img loading="lazy" src="${slideUrl(x.c.m, n)}"><figcaption>slide ${n}</figcaption></figure>`).join("")}</div>`}</div>`).join("")}`;
  window.scrollTo(0, 0);
};

// ------------------------------------------------------------------ painel master
async function vMaster() {
  if (!USER.master) return go("home");
  $app.innerHTML = header() + `<main class="wrap"><h1 class="pg">Painel master</h1><div id="mp" class="card">Carregando…</div></main>`;
  let rows = [];
  if (CFG.API_URL) { try { const r = await api({ action: "all" }); rows = r.users || []; } catch (e) { rows = []; } }
  // inclui o que existir neste aparelho (útil antes de configurar o Apps Script)
  CFG.USERS.forEach(u => { if (!rows.find(r => r.user === u.id)) { const lp = loadLocal(u.id); if (lp) { const keep = P; P = lp; rows.push({ user: u.id, nome: u.nome, updated: lp.updated, summary: summary(), local: true }); P = keep; } } });
  const html = CFG.USERS.map(u => {
    const r = rows.find(x => x.user === u.id); const s = r && r.summary;
    if (!s) return `<div class="mrow"><div class="mname"><b>${esc(u.nome)}</b><small>ainda não estudou${CFG.API_URL ? "" : " (ou está em outro aparelho)"}</small></div></div>`;
    return `<div class="mrow"><div class="mname"><b>${esc(u.nome)}</b><small>última atividade: ${r.updated ? new Date(r.updated).toLocaleString("pt-BR") : "—"}${r.local ? " · dados deste aparelho" : ""}</small></div>
      <div class="mstats"><div><b>${s.cov}%</b><small>visto</small></div><div><b>${s.mas}%</b><small>dominado</small></div><div><b>${s.acc}%</b><small>acerto</small></div><div><b>${s.pend}</b><small>erros pend.</small></div><div><b>${s.sim === null ? "—" : s.sim + "%"}</b><small>últ. simulado</small></div></div>
      <div class="mmods">${MODKEYS.map(m => `<div><label>${MODS[m].curto} · ${s.mods[m].cov}% / ${s.mods[m].mas}%</label>${bar(s.mods[m].cov, "cov")}${bar(s.mods[m].mas, "mas")}</div>`).join("")}</div>
      ${s.topErr && s.topErr.length ? `<p class="muted sm">Mais erra: ${s.topErr.map(esc).join(" · ")}</p>` : ""}</div>`;
  }).join("");
  document.getElementById("mp").innerHTML = (CFG.API_URL ? "" : `<p class="warn">O Apps Script ainda não está configurado (API_URL vazia em js/config.js). Por enquanto este painel só mostra o progresso salvo neste aparelho.</p>`) + html +
    `<button class="ghost" onclick="go('master')">↻ Atualizar</button>`;
}

// ------------------------------------------------------------------ início
(function boot() {
  const uid = (() => { try { return localStorage.getItem("pbs127-user"); } catch (e) { return null; } })();
  const u = uid && CFG.USERS.find(x => x.id === uid);
  if (u) enter(u); else go("login");
})();
})();
