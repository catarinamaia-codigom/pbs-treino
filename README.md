# Código M · PBS — Treino de detalhes

Treino ativo para a prova de **Processos Básicos de Saúde** (UPE): Sinais Vitais, Administração de Medicamentos e Feridas.
São 301 cards (múltipla escolha, V/F e "dado puro"), cada um ligado ao slide da monitoria, com explicação e "pegadinha clássica".

## O que o app faz
- **Login por senha**: três usuárias definidas em `js/config.js`. As senhas não ficam escritas, só o hash delas.
- **Estudo guiado**: a fila escolhe sozinha os cards, nesta ordem:
  1. erros que já venceram;
  2. revisões espaçadas;
  3. cards novos do módulo e do subtema mais atrasados.
- **Trava de equilíbrio**: um módulo não pode passar 15 pontos % à frente do mais atrasado.
- **Repetição espaçada**: o tempo até rever cada card cresce assim: 1 min → 10 min → 1 h → 6 h → 20 h → 48 h. Errou, volta para 1 min.
- **Meta de hoje**: calculada até a data da prova (`PROVA` em `config.js`), reservando as últimas horas só para revisão.
- **Mapa de cobertura**: mostra cada card por subtema e permite treinar um subtema específico, se o módulo não estiver travado.
- **Simulado**: 30 questões (10 por módulo) com cronômetro. Os erros entram na fila de revisão.
- **Zonas de conflito**: pontos em que gabarito antigo e slides discordam.
- **Painel master** (só a senha master): % visto, % dominado, acerto, erros pendentes, último simulado e temas mais errados de cada usuária.

## Publicar no GitHub Pages
1. Crie um repositório público (ex.: `pbs-treino`) e envie **todo o conteúdo desta pasta**, mantendo as pastas `css`, `js`, `data` e `slides`.
2. No repositório, abra **Settings → Pages → Source: Deploy from a branch → main / (root) → Save**.
3. Em 1 a 2 minutos o site fica em `https://SEU-USUARIO.github.io/pbs-treino/`.

## Ligar o progresso compartilhado (Apps Script + Planilha)
Sem esta etapa, o app funciona, mas cada pessoa só tem o progresso no próprio navegador e o painel master não vê as amigas.

1. Crie uma Google Planilha nova (ex.: "PBS — progresso").
2. Abra **Extensões → Apps Script**, apague o conteúdo e cole o arquivo `apps-script/Code.gs`. Salve.
3. Clique em **Implantar → Nova implantação**. Em tipo, escolha **App da Web**:
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
4. Autorize, copie a URL que termina em `/exec` e cole em `js/config.js`, em `API_URL: "..."`. Faça commit.
5. Pronto. A aba `progresso` da planilha mostra uma linha por usuária, e o painel master lê dela.

> Se alterar o `Code.gs` depois, faça **Implantar → Gerenciar implantações → editar → Nova versão** para a URL continuar a mesma.

## Trocar nomes, senhas ou data
- Nomes das amigas: `nome` em `js/config.js`.
- Nova senha: gere o SHA-256 do texto `pbs127:NOVASENHA` (qualquer site de SHA-256) e troque o `hash`.
- Data da prova: `PROVA` em `js/config.js` (hoje está quarta, 16/12, 13h).

## Limitações honestas
- A senha é uma "porta", não um cofre. Quem souber ler o código pode contorná-la. Serve para separar as usuárias.
- Repositório público = slides acessíveis para quem tiver o link.
- Os cards foram escritos a partir dos slides da monitoria e das provas antigas. Onde houve divergência, ela está marcada como "zona de conflito".
