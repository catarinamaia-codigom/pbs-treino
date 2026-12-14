// ===================== CONFIGURAÇÃO =====================
// Edite este arquivo para trocar nomes, data da prova e o endereço do Apps Script.
window.CONFIG = {
  // Cole aqui a URL do App da Web do Apps Script (termina em /exec).
  // Enquanto estiver vazia, o progresso fica salvo só no navegador de cada uma.
  API_URL: "",

  // Chave simples que o Apps Script confere (precisa ser igual à do Code.gs).
  APP_KEY: "pbs127-codigo-m",

  // Data/hora da prova (horário de Recife). A meta diária é calculada até aqui.
  PROVA: "2026-12-16T13:00:00-03:00",
  // Cards NOVOS devem acabar algumas horas antes, para sobrar a revisão final.
  HORAS_REVISAO_FINAL: 4,
  // Janela de estudo considerada no cálculo da meta (horas do dia).
  JANELA_INICIO: 8,
  JANELA_FIM: 23,

  // Duração do simulado (minutos) e quantidade de questões por módulo.
  SIMULADO_MIN: 75,
  SIMULADO_POR_MODULO: 10,

  // Equilíbrio: um módulo não pode passar mais que isso (pontos %) à frente do mais atrasado.
  TRAVA_EQUILIBRIO: 15,

  // Usuárias. hash = SHA-256 de "pbs127:" + senha (as senhas não ficam escritas aqui).
  // Para trocar uma senha, gere o hash em qualquer site de SHA-256 com o texto pbs127:SUASENHA.
  USERS: [
    { id: "catarina", nome: "Catarina", master: true,
      hash: "20b6207987479f06c7668f9e1cda9ed35cb0571b28a30730e05d86e8899dc521" },
    { id: "amiga1", nome: "Amiga 1",
      hash: "908e98947dca37e252e2cc96a75fefa87ed7022ae897c60af94b71995d641d92" },
    { id: "amiga2", nome: "Amiga 2",
      hash: "526707e860383e68de2643628737a4a0312b8d22da017afa38101b618bd48549" }
  ]
};
