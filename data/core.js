// Núcleo do banco de cards: módulos, slides e funções de cadastro.
window.MODULOS = {
  ssvv: { nome: "Sinais Vitais", curto: "SSVV", slides: "slides/ssvv/", total: 66, cor: "#B3122E" },
  med:  { nome: "Administração de Medicamentos", curto: "Medicamentos", slides: "slides/med/", total: 73, cor: "#7A1F3D" },
  fer:  { nome: "Feridas, Cicatrização e Coberturas", curto: "Feridas", slides: "slides/fer/", total: 74, cor: "#D9534F" }
};
window.CARDS = [];
(function () {
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
  function add(o) {
    o.id = o.m + "-" + hash(o.m + "|" + o.q);
    o.ord = window.CARDS.length;
    window.CARDS.push(o);
  }
  window.mc = function (m, t, q, opts, e, p, s, x) { add(Object.assign({ m, t, f: "mc", q, o: opts, e, p, s }, x || {})); };
  window.vf = function (m, t, q, ans, e, p, s, x) { add(Object.assign({ m, t, f: "vf", q, a: ans, e, p, s }, x || {})); };
  window.fl = function (m, t, q, ans, e, p, s, x) { add(Object.assign({ m, t, f: "fl", q, a: ans, e, p, s }, x || {})); };
})();
