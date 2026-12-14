// ===================== CONFIGURAÇÃO =====================
window.CONFIG = {
  // URL do App da Web do Apps Script (termina em /exec)
  API_URL: "https://script.google.com/macros/s/AKfycbwmeXZG6WOYwqcXLgfIcgp7DTv_Hp4UEIykV1RWsX01nXc7Tx8BODxAcXUf85WckrDY/exec",

  // Igual ao APP_KEY do Code.gs
  APP_KEY: "pbs127-codigo-m",

  // Data/hora da prova (Recife)
  PROVA: "2026-12-16T13:00:00-03:00",
  HORAS_REVISAO_FINAL: 4,
  JANELA_INICIO: 8,
  JANELA_FIM: 23,

  // Simulado
  SIMULADO_MIN: 75,
  SIMULADO_POR_MODULO: 10,

  // Um módulo não passa mais que isso (pontos %) à frente do mais atrasado
  TRAVA_EQUILIBRIO: 15,

  // hash = SHA-256 de "pbs127:" + senha
  USERS: [
    { id: "catarina", nome: "Catarina", master: true,
      hash: "20b6207987479f06c7668f9e1cda9ed35cb0571b28a30730e05d86e8899dc521" },  // 332021
    { id: "amiga1", nome: "Amiga 1",
      hash: "908e98947dca37e252e2cc96a75fefa87ed7022ae897c60af94b71995d641d92" },  // 010203
    { id: "amiga2", nome: "Amiga 2",
      hash: "526707e860383e68de2643628737a4a0312b8d22da017afa38101b618bd48549" }   // 040506
  ]
};
