// ============ MÓDULO 1 — SINAIS VITAIS (SSVV) ============
// mc(modulo, subtema, pergunta, [CORRETA, errada, errada...], explicação, pegadinha, [slides], extra)
// vf(modulo, subtema, afirmação, true/false, explicação, pegadinha, [slides], extra)
// fl(modulo, subtema, pergunta, resposta, explicação, pegadinha, [slides], extra)
(function(){
const M='ssvv';

// ---------- Conceitos gerais ----------
mc(M,'Conceitos e quando avaliar','Os sinais vitais são indicadores que demonstram a eficiência de quais funções do corpo?',
 ['Circulatória, respiratória, neural e endócrina','Circulatória, digestiva, renal e respiratória','Respiratória, imunológica, neural e muscular','Cardíaca, hepática, renal e endócrina'],
 'Definição de Perry & Potter usada na monitoria: SSVV mostram a eficiência das funções circulatória, respiratória, neural e endócrina.','Troca de uma das quatro por “renal” ou “digestiva”.',[3]);
fl(M,'Conceitos e quando avaliar','Quais são os 5 sinais vitais trabalhados na monitoria?',
 'Respiração, temperatura, dor, pulso e pressão arterial.','A dor é chamada de “5º sinal vital”. Os SSVV dão os dados basais, monitoram a condição do paciente, identificam problemas e avaliam resposta a intervenções.','Oximetria aparece no slide de respiração, mas não está na lista dos 5.',[5]);
vf(M,'Conceitos e quando avaliar','Os SSVV devem ser avaliados antes e depois de qualquer procedimento invasivo ou cirúrgico.',true,
 'Momentos: admissão; antes e depois de procedimento invasivo/cirúrgico; antes e depois de medicamentos que interferem nas funções cardíaca, respiratória, neural ou endócrina; piora clínica inesperada ou desconforto inexplicável.','',[7]);
mc(M,'Conceitos e quando avaliar','Qual destas situações NÃO está entre as indicações de aferir SSVV listadas na monitoria?',
 ['Apenas quando o paciente solicitar','Na admissão em qualquer serviço de saúde','Antes e depois de medicamentos que alteram a função cardíaca ou respiratória','Quando o paciente relata desconforto inexplicável'],
 'As quatro indicações são: admissão, antes/depois de procedimento invasivo, antes/depois de medicamento que interfere nas funções, piora inesperada/desconforto inexplicável.','',[7]);

// ---------- Dor ----------
fl(M,'Dor','Defina dor segundo a monitoria.',
 'Experiência desagradável, pessoal, subjetiva e multidimensional, com componentes sensitivos e afetivos (emocionais), relacionada a dano tecidual real ou potencial.','Função: defesa corporal diante de ambiente hostil, proteger o organismo e sinalizar (alarme).','A prova costuma dizer “sensitiva e emocional desagradável associada a dano real ou potencial” — é a mesma definição.',[8]);
mc(M,'Dor','Qual é a função biológica da dor?',
 ['Defesa corporal e sinal de alarme, protegendo o organismo de danos','Nenhuma: é apenas um efeito colateral da inflamação','Aumentar a produção de calor pelo hipotálamo','Reduzir o tônus simpático durante a lesão'],
 'A dor é componente da defesa corporal diante de um ambiente hostil, protegendo e sinalizando.','',[8]);
vf(M,'Dor','O limiar e a tolerância à dor podem ser padronizados e mensurados igualmente em todos os pacientes.',false,
 'A dor é pessoal e subjetiva — limiar e tolerância variam entre pessoas. Por isso o autorrelato é a principal forma de avaliação.','Questão de prova antiga (alternativa falsa).',[8],{src:'Prova antiga'});
mc(M,'Dor','A partir de quanto tempo a dor é considerada CRÔNICA (monitoria)?',
 ['Mais de 3 meses','Mais de 6 meses','No mínimo 12 meses','Mais de 1 mês'],
 'Aguda < 3 meses; crônica > 3 meses.','Provas antigas trouxeram “mínimo de 12 meses” e “aguda até 6 meses” — ambas falsas pela monitoria.',[11]);
mc(M,'Dor','Qual característica pertence à dor AGUDA?',
 ['Sinaliza lesão tecidual e desaparece com a cura','É resistente ao tratamento','Perpetua-se após a cura','Não tem começo ou fim definidos'],
 'Aguda: <3 meses, função protetora, desaparece com a cura, sinaliza lesão, normalmente bem localizada, sem efeito central, fácil controle. As outras opções são da crônica.','',[11]);
vf(M,'Dor','A dor crônica tem função protetora e normalmente é bem localizada.',false,
 'Quem tem função protetora e é bem localizada é a AGUDA. A crônica não protege, perpetua-se após a cura, resiste ao tratamento e varia em intensidade.','Troca aguda ↔ crônica.',[11]);
mc(M,'Dor','Sobre dor somática × visceral, assinale a correta:',
 ['A visceral é profunda/difusa e pode ser referida; a somática é bem localizada','A visceral é bem localizada; a somática é difusa e de difícil localização','A somática provém das vísceras e é causada por distensão','A visceral provém de pele, músculos e periósteo'],
 'Somática: pele, músculos, periósteo, articulações; superficial ou profunda; bem localizada; irradiação local. Visceral: vísceras; quase só por distensão/estiramento; profunda; pode ser referida.','A prova inverte as duas (gabarito antigo: “visceral difusa, somática bem localizada” = correta).',[12]);
fl(M,'Dor','Qual é a causa quase exclusiva da dor visceral?',
 'Distensão ou estiramento dos órgãos.','Por isso é descrita como profunda e pode ser referida à distância.','',[12]);
mc(M,'Dor','“A dor se estende por todo o trajeto do nervo, por compressão de uma estrutura nervosa.” Isso descreve a dor:',
 ['Irradiada','Referida','Fantasma','Visceral'],
 'Irradiada: compressão de estrutura nervosa → irradia para todo o território da inervação. Referida: sentida longe do local de origem porque as partes dividem a mesma inervação (ex.: dor visceral sentida na superfície).','Irradiada × referida é par clássico de confusão.',[13]);
mc(M,'Dor','“A dor é sentida longe do local de onde provém, pois as estruturas dividem a mesma inervação.” Trata-se de dor:',
 ['Referida','Irradiada','Somática superficial','Crônica'],
 'Exemplo da monitoria: dor em órgãos viscerais geralmente é referida a uma área da superfície do corpo.','',[13]);
vf(M,'Dor','A dor fantasma não é uma dor real, pois as sensações são produto da imaginação.',false,
 'É dor real: ocorre em mais de 70% dos amputados, no local amputado; pode ser em formigamento, pontada, latejante, queimação, beliscão ou aperto.','Alternativa falsa clássica das provas antigas.',[14]);
mc(M,'Dor','A dor fantasma ocorre em aproximadamente que proporção dos amputados?',
 ['Mais de 70%','Cerca de 10%','Menos de 30%','100% dos casos'],'Dado do slide: “ocorre em mais de 70% dos indivíduos que amputaram alguma parte do corpo”.','',[14]);
fl(M,'Dor','O que significa o mnemônico LICATES na avaliação semiológica da dor?',
 'L – Localização · I – Irradiação · C – Caráter/qualidade · A – Atenuantes (fatores de melhora) · T – Tempo e evolução (cronologia) · E – Exacerbantes/agravantes (fatores de piora) · S – Sintomas associados. (+ Intensidade, avaliada por escalas)','Localização: pedir para apontar e registrar pela nomenclatura da região corporal. Caráter: aperto, pontada, queimação, cólica. Tempo: instalação súbita ou insidiosa.','',[15,16,17,18]);
mc(M,'Dor','Medicações, mudança de decúbito, repouso e condutas antálgicas entram em qual item da semiologia da dor?',
 ['Atenuantes / fatores de melhora','Agravantes / desencadeantes','Sintomas associados','Irradiação'],'Atenuantes promovem alívio. Agravantes (estresse, luz, exercício, ruído, alimentação) desencadeiam ou pioram.','',[16]);
mc(M,'Dor','Náuseas, vômitos e tontura que acompanham a dor são registrados como:',
 ['Sintomas associados','Caráter da dor','Fatores atenuantes','Cronologia'],'Questiona-se se, atrelado à dor, o paciente sentiu algo associado.','',[17]);
mc(M,'Dor','A escala PAINAD-Br é utilizada para:',
 ['Avaliar dor em pacientes com demência avançada, pela observação de comportamentos','Autorrelato numérico de 0 a 10 em adultos lúcidos','Avaliar risco de lesão por pressão','Classificar a dor de recém-nascidos pelo choro'],
 'Observa-se 5 minutos: respiração, vocalização negativa, expressão facial, linguagem corporal e consolabilidade (0–2 cada; total 0–10). 1–3 leve, 4–6 moderada, 7–10 severa.','Não confundir com Braden (risco de LPP).',[19]);
fl(M,'Dor','Quais são os 5 itens observados na PAINAD-Br e como se interpreta o total?',
 'Respiração, vocalização negativa, expressão facial, linguagem corporal e consolabilidade. Total 0–10: 1–3 dor leve; 4–6 moderada; 7–10 severa.','Cada item vale 0, 1 ou 2.','',[19]);

// ---------- Respiração ----------
fl(M,'Respiração','Conceito de respiração e suas 3 etapas. O que se avalia?',
 'Troca de gases entre atmosfera e sangue e entre sangue e células. Etapas: ventilação, difusão e perfusão. Avalia-se frequência, profundidade e ritmo.','','',[20]);
mc(M,'Respiração','Frequência respiratória normal do ADULTO (Potter, 2018):',
 ['12–20 irpm','20–30 irpm','8–12 irpm','30–60 irpm'],'Slide também destaca 16–20 irpm como referência.','20–30 é criança; 30–60 é recém-nascido.',[21]);
fl(M,'Respiração','Faixas de FR por idade (Potter, 2018).',
 'RN 30–60 · Lactente (6 m) 30–50 · Toddler (6 m–2 a) 25–32 · Criança 20–30 · Adolescente 16–20 · Adulto 12–20 irpm.','Regra: quanto mais nova a pessoa, maior a FR.','',[21]);
vf(M,'Respiração','Quanto mais nova a pessoa, em geral, maior a frequência respiratória.',true,'RN 30–60 → adulto 12–20.','',[21]);
mc(M,'Respiração','Aumento da frequência E da profundidade respiratória chama-se:',
 ['Hiperpneia','Taquipneia','Dispneia','Hipopneia'],'Taquipneia = só ↑ frequência. Hiperpneia = ↑ frequência + ↑ profundidade. Hipopneia = ↓ frequência + ↓ profundidade. Bradipneia = ↓ frequência.','',[22]);
mc(M,'Respiração','Taquipneia é:',['Aumento da frequência respiratória','Aumento da profundidade apenas','Respiração difícil','Parada respiratória'],'Eupneia normal; taquipneia ↑FR; bradipneia ↓FR; apneia parada; dispneia respiração dificultosa.','',[22]);
mc(M,'Respiração','Ortopneia é a dispneia que ocorre em:',
 ['Decúbito dorsal (deitado)','Posição ereta','Decúbito lateral','Posição sentada'],'Ortopneia = decúbito dorsal; Platipneia = posição ereta; Trepopneia = decúbito lateral.','Prova antiga: “Ortopneia é a dificuldade de respirar na posição sentada” — INCORRETA.',[22]);
mc(M,'Respiração','Dispneia que surge na posição ereta chama-se:',['Platipneia','Ortopneia','Trepopneia','Bradipneia'],'Platipneia = em pé/ereta.','',[22]);
mc(M,'Respiração','Dispneia em decúbito lateral chama-se:',['Trepopneia','Platipneia','Ortopneia','Hipopneia'],'Trepopneia = deitado de lado.','',[22]);
vf(M,'Respiração','Na mulher a respiração é predominantemente abdominal e, no homem, mais torácica.',false,
 'É o contrário: feminino = costal superior; masculino = toracoabdominal.','Prova 118 trouxe exatamente essa inversão.',[23]);
vf(M,'Respiração','Usualmente, os homens têm respiração toracoabdominal.',true,'Feminino costal superior; masculino toracoabdominal. Mulher com respiração abdominal pode sugerir processo inflamatório torácico (prova antiga).','',[23]);
fl(M,'Respiração','O que é ritmo respiratório normal?','Sucessão regular de movimentos respiratórios de profundidade igual.','Conhecer o normal para reconhecer a anormalidade.','',[24]);
mc(M,'Respiração','Incursões cada vez mais profundas até uma amplitude máxima, depois diminuem até APNEIA, de modo cíclico. Ex.: insuficiência cardíaca, AVC, TCE.',
 ['Cheyne-Stokes','Kussmaul','Biot','Cantani'],'Cheyne-Stokes: crescendo–decrescendo–apneia, cíclico; relacionado a patologias cardíacas e neurológicas.','',[25]);
mc(M,'Respiração','Ritmo respiratório totalmente irregular em amplitude e frequência, com períodos de apneia (“biruta”):',
 ['Biot','Cheyne-Stokes','Cantani','Suspirosa'],'Biot = irregular, sem padrão, com apneias.','',[25]);
mc(M,'Respiração','Ritmo ligado à acidose metabólica (ex.: cetoacidose diabética), com inspirações amplas intercaladas por pausas:',
 ['Kussmaul','Biot','Cheyne-Stokes','Suspirosa'],'Kussmaul: inspiração profunda – pausa – expiração – pausa; associado à acidose metabólica.','',[25]);
mc(M,'Respiração','Ritmo caracterizado pelo aumento da AMPLITUDE (profundidade anormal) dos movimentos, de forma regular:',
 ['Cantani','Biot','Cheyne-Stokes','Eupneia'],'Cantani = amplitude aumentada (slide: “profundidade anormal”).','',[25]);
mc(M,'Respiração','Movimentos respiratórios normais interrompidos periodicamente por suspiros:',
 ['Respiração suspirosa','Respiração de Biot','Respiração de Kussmaul','Cheyne-Stokes'],'Respiração suspirosa — anotação da monitoria: associada a ansiedade/“apaixonado”.','',[26]);
mc(M,'Respiração','Relacione: I – crescendo/decrescendo com apneia; II – irregular com apneias; III – ritmo normal interrompido por suspiros. A – suspirosa; B – Cheyne-Stokes; D – Biot.',
 ['I-B, II-D, III-A','I-D, II-B, III-A','I-A, II-D, III-B','I-B, II-A, III-D'],'Questão clássica de prova antiga (traçados I, II e III).','A letra correta muda entre versões da prova — decore a RELAÇÃO, não a letra.',[25,26],{src:'Prova antiga'});
mc(M,'Respiração','Qual destes DIMINUI a frequência respiratória?',
 ['Opioides e sedativos','Exercício','Emoções/ansiedade','Aumento de CO₂ no sangue'],'Diminuem: drogas depressoras (opioides, anestésicos gerais, sedativos), lesão neurológica, dor torácica ou abdominal. Aumentam: estimulantes, exercício, emoções, tabagismo, ↑CO₂.','',[27]);
vf(M,'Respiração','Dor torácica ou abdominal tende a diminuir a frequência respiratória.',true,'Está na coluna “diminui com” do slide (o paciente evita respirar fundo).','',[27]);
mc(M,'Respiração','Valores normais da oximetria de pulso (SatO₂):',['95–100%','90–95%','85–100%','98–100% apenas'],'Oxímetro de pulso mede a saturação de O₂, expressa em %.','',[28]);
vf(M,'Respiração','Na técnica de contagem da respiração, o paciente deve ser avisado de que seus movimentos respiratórios estão sendo contados.',false,
 'Orienta-se sobre a aferição dos SSVV, mas NÃO deixar perceber que a respiração está sendo contada (ele alteraria o padrão). Contar por pelo menos 1 minuto.','',[65]);

// ---------- Temperatura ----------
fl(M,'Temperatura','Conceito de temperatura corporal e fatores que a afetam.',
 'Balanço entre o calor gerado e o perdido pelo corpo. Fatores: idade, nível hormonal, exercícios, estresse (febre psicogênica), ritmo circadiano e ambiente.','','',[29]);
vf(M,'Temperatura','A variação de temperatura por fator hormonal é mais comum em homens.',false,'É mais comum em mulheres (ciclo menstrual, menopausa).','Prova 115: item falso que fecha o gabarito FVFF.',[29],{src:'Prova antiga'});
mc(M,'Temperatura','Transferência de calor SEM contato direto:',['Radiação','Condução','Convecção','Evaporação'],
 'Radiação: sem contato. Condução: com contato direto. Convecção: movimento do ar leva o calor. Evaporação: líquido → gás.','Prova antiga definiu condução como “sem contato” — falso.',[30]);
mc(M,'Temperatura','A sudorese é um exemplo de perda de calor por:',['Evaporação','Irradiação','Condução','Convecção'],'Suor (líquido) evapora levando energia.','Prova antiga: “sudorese é exemplo de irradiação” — falso.',[30]);
mc(M,'Temperatura','O calor levado pelo vento de um ventilador é perda por:',['Convecção','Radiação','Condução','Evaporação'],'Convecção = movimento do ar.','',[30]);
mc(M,'Temperatura','Compressa fria encostada na pele perde/retira calor por:',['Condução','Radiação','Convecção','Evaporação'],'Condução = contato direto.','',[30]);
mc(M,'Temperatura','Sobre a termorregulação pelo hipotálamo, é correto:',
 ['Anterior → perda de calor (vasodilatação, sudorese); posterior → conservação/produção (vasoconstrição, tremor)','Anterior → tremor e vasoconstrição; posterior → sudorese','Ambos só atuam por mecanismos comportamentais','Posterior controla a perda de calor por sudorese'],
 'Quando o hipotálamo anterior se aquece além do ideal, envia impulsos para reduzir a temperatura.','Inverter anterior/posterior é a pegadinha.',[31]);
vf(M,'Temperatura','O tremor é um mecanismo do hipotálamo anterior para perder calor.',false,'Tremor = produção compensatória de calor, controlado pelo hipotálamo POSTERIOR.','',[31]);
fl(M,'Temperatura','Locais de verificação da temperatura: superficiais × centrais.',
 'Superficiais: pele, axilas e boca. Centrais: reto, membrana timpânica, artéria temporal, esôfago, artéria pulmonar e bexiga urinária.','','Membrana timpânica e artéria temporal são CENTRAIS.',[32]);
fl(M,'Temperatura','Faixas de temperatura no adulto (monitoria).',
 'Hipotermia < 36 °C · Apirexia 36–37,4 °C · Estado febril 37,5–39 °C · Pirexia 39,1–40 °C · Hiperpirexia > 40 °C.','','',[33]);
mc(M,'Temperatura','Adulto com 38,5 °C está em:',['Estado febril','Pirexia','Hiperpirexia','Apirexia'],'Estado febril 37,5–39 °C.','',[33]);
mc(M,'Temperatura','Adulto com 39,6 °C está em:',['Pirexia','Estado febril','Hiperpirexia','Hipertermia maligna'],'Pirexia 39,1–40 °C.','',[33]);
mc(M,'Temperatura','Adulto com 40,5 °C está em:',['Hiperpirexia','Pirexia','Estado febril','Apirexia'],'Hiperpirexia > 40 °C.','',[33]);
mc(M,'Temperatura','Adulto com 35,6 °C está em:',['Hipotermia','Apirexia','Normotermia limítrofe','Estado febril'],'Hipotermia < 36 °C.','',[33]);
mc(M,'Temperatura','Diferença entre febre e hipertermia:',
 ['Febre: alteração do ponto de ajuste hipotalâmico; hipertermia: incapacidade de perder calor ou reduzir produção','São sinônimos','Hipertermia: alteração do ponto de ajuste; febre: incapacidade de perder calor','Febre só ocorre acima de 40 °C'],'','Inverter as definições.',[34]);
fl(M,'Temperatura','Quais dados semiológicos se avaliam na febre?','Início, intensidade, duração, término e modo de evolução.','','',[35]);
mc(M,'Temperatura','Febre com variações de até 1 °C e NENHUM período sem febre (ex.: febre tifoide, pneumonias):',['Contínua','Remitente','Intermitente','Recorrente'],'Contínua: ≤1 °C de oscilação, sempre febril.','',[36]);
mc(M,'Temperatura','Febre com variações MAIORES que 1 °C e nenhum período sem febre (ex.: abscessos):',['Remitente','Contínua','Intermitente','Irregular'],'Remitente: oscila >1 °C mas nunca normaliza.','',[36]);
mc(M,'Temperatura','Febre com algum período sem febre em pelo menos 24 h, podendo ser terçã ou quartã (ex.: malária):',['Intermitente','Remitente','Recorrente','Contínua'],'Terçã: 1 dia com febre e 1 sem. Quartã: 1 dia com febre e 2 sem.','',[38]);
mc(M,'Temperatura','Febre com picos altos, momentos sem febre e TOTALMENTE imprevisível (ex.: sepse):',['Irregular ou séptica','Intermitente','Contínua','Ondulante'],'','',[37]);
mc(M,'Temperatura','Períodos de temperatura normal que duram dias ou semanas, alternando com períodos de febre de dias/semanas (ex.: linfomas, tumores):',['Recorrente ou ondulante','Intermitente terçã','Remitente','Séptica'],'','',[38]);
fl(M,'Temperatura','Febre terçã × quartã.','Terçã: um dia com febre e outro sem. Quartã: um dia com febre e dois sem (volta no 4º dia).','Ambas são formas de febre intermitente (malária).','',[38]);
vf(M,'Temperatura','Na febre contínua registram-se picos muito altos intercalados por temperaturas baixas ou apirexia.',false,'Contínua nunca tem apirexia e varia até 1 °C. Picos altos com momentos sem febre = irregular/séptica (ou intermitente).','Item falso da Prova 115.',[36,37],{src:'Prova antiga'});
mc(M,'Temperatura','Qual conduta é indicada na FEBRE (e não na hipotermia)?',
 ['Mínimo de cobertores, compressas frias e local ventilado','Bebidas quentes','Mantas térmicas','Proteger principalmente as extremidades'],
 'Febre: tratar causa base, mínimo de cobertores, compressas frias e banho em temperatura ambiente, hidratação intensa, antitérmicos/antibióticos se prescritos, local ventilado. Hipotermia: extremidades, roupas secas, mantas, bebidas quentes.','',[40]);
vf(M,'Temperatura','Na aferição axilar, o termômetro é retirado após 3 a 5 minutos, com o braço bem encostado ao tórax.',true,'Técnica: lavar mãos, orientar, limpar termômetro com álcool, axila com braço encostado, retirar após 3–5 min, ler, limpar, lavar mãos, anotar.','',[66]);
vf(M,'Temperatura','A via retal está indicada em pacientes com lesões anais, hemorroidas ou cirurgia retal recente.',false,'Essas condições CONTRAINDICAM a via retal.','Item da Prova 115.',[32],{src:'Prova antiga'});

// ---------- Pulso ----------
fl(M,'Pulso','Conceito de pulso.','Elevação palpável do fluxo sanguíneo percebida em vários pontos do corpo — onda mecânica gerada pela ejeção do VENTRÍCULO ESQUERDO, que se inicia na aorta ascendente e se transmite pela parede das artérias.','Objetivos: avaliar condições hemodinâmicas, efeitos de medicações sobre a FC, ritmo, frequência, tensão e enchimento.','',[41,43]);
mc(M,'Pulso','Local de pulso usado durante choque ou parada cardíaca, quando outros não são palpáveis:',['Carotídeo (e femoral)','Radial','Pedioso','Temporal'],'Carótida e femoral são pulsos centrais, circulados no slide.','',[45]);
vf(M,'Pulso','O pulso carotídeo é considerado um pulso central.',true,'Carotídeo e femoral = centrais.','',[45]);
mc(M,'Pulso','O pulso apical localiza-se:',['No 4º–5º espaço intercostal, linha hemiclavicular esquerda — auscultado','Na fossa antecubital','Atrás do maléolo medial','Na região temporal, acima e lateral ao olho'],'Apical é usado para auscultar o pulso apical.','',[45]);
mc(M,'Pulso','Pulso também usado para realizar o teste de Allen:',['Ulnar','Radial','Braquial','Poplíteo'],'Ulnar avalia circulação até a mão e o teste de Allen.','',[45]);
mc(M,'Pulso','Pulso usado para auscultar a pressão arterial:',['Braquial','Radial','Carotídeo','Femoral'],'Braquial: sulco entre bíceps e tríceps na fossa antecubital.','',[45]);
mc(M,'Pulso','Pulsos usados para avaliar a circulação do PÉ:',['Tibial posterior e pedioso','Poplíteo e femoral','Femoral e carotídeo','Temporal e ulnar'],'Tibial posterior (atrás do maléolo medial) e dorsal do pé/pedioso.','',[45]);
mc(M,'Pulso','Pulso mais usado em crianças, de fácil acesso sobre o osso temporal:',['Temporal','Apical','Ulnar','Femoral'],'','',[45]);
fl(M,'Pulso','Frequência cardíaca por idade (tabela da monitoria).','Lactente 120–160 · Toddler 90–140 · Pré-escolar 80–110 · Escolar 75–100 · Adolescente 60–90 · Adulto 60–100 (OBS: estudos atuais → 50–100 bpm).','','',[47]);
mc(M,'Pulso','Pelos termos técnicos da monitoria, normosfigmia no adulto corresponde a:',['50–100 bpm','60–80 bpm','70–120 bpm','40–90 bpm'],'Slide 49: normosfigmia 50–100; bradisfigmia < 50; taquisfigmia > 100.','Conflito: o mapa mental (slide 46) usa 60–100 e bradicardia < 60. Na dúvida, siga o que a questão referir; a monitoria destaca 50–100.',[47,49],{conf:true});
mc(M,'Pulso','Diferença entre taquicardia e taquisfigmia:',
 ['Taquicardia refere-se à frequência do coração; taquisfigmia ao pulso arterial palpado','São sinônimos exatos','Taquisfigmia é a frequência no coração; taquicardia no pulso radial','Taquisfigmia só ocorre em crianças'],'Mesma lógica: bradicardia × bradisfigmia.','',[49]);
mc(M,'Pulso','Assinale a INCORRETA sobre aferição do pulso:',
 ['Uma causa comum de bradisfigmia é a febre','A tensão caracteriza o pulso como mole ou duro','Deve-se contar a frequência por 60 segundos','Pulso filiforme ocorre, por exemplo, na hipovolemia'],'Febre AUMENTA o pulso (taquisfigmia).','Gabarito das provas antigas.',[46,48],{src:'Prova antiga'});
mc(M,'Pulso','Pulso que indica redução da força ou do volume periférico (ex.: hipovolemia):',['Filiforme','Cheio','Duro','Amplo'],'','',[49]);
mc(M,'Pulso','Pulso em que, exercendo pressão moderada, há certa dificuldade de obliterar a artéria:',['Cheio','Filiforme','Mole','Arrítmico'],'','',[49]);
mc(M,'Pulso','Intervalos entre as pulsações ora mais longos, ora mais curtos indicam pulso:',['Irregular/arrítmico','Filiforme','Cheio','Regular'],'Ritmo: regular = intervalos iguais; irregular = intervalos variáveis (ex.: arritmia).','Questão da Prova 118.',[46,49]);
mc(M,'Pulso','Sobre a TENSÃO do pulso:',['Pulso mole → hipotensão; pulso duro → hipertensão','Pulso mole → hipertensão; duro → hipotensão','Tensão avalia o intervalo entre batimentos','Tensão avalia o estado da parede arterial'],'Tensão = compressão progressiva da artéria: mole, mediana ou dura.','',[46]);
mc(M,'Pulso','Pulso AMPLO é exemplo típico de:',['Insuficiência aórtica','Hipotensão arterial','Hipovolemia','Arritmia'],'Amplitude: amplo (insuf. aórtica), mediano, pequeno (hipotensão).','',[46]);
mc(M,'Pulso','Parede arterial endurecida, irregular e tortuosa à palpação sugere:',['Arteriosclerose','Parede normal','Pulso filiforme','Hipotensão'],'Normal: parede lisa, sem tortuosidades, facilmente deprimível.','',[46]);
mc(M,'Pulso','No mapa mental da monitoria, exemplo de bradicardia FISIOLÓGICA e PATOLÓGICA:',['Atletas / icterícia','Gravidez / hipertireoidismo','Exercício / febre','Hemorragia / sepse'],'Taquicardia: fisiológica = gravidez, exercício; patológica = hipertireoidismo e estados febris.','',[46]);
mc(M,'Pulso','Qual fator AUMENTA a frequência do pulso?',['Hemorragia','Digitálicos','Hipotermia','Deitar-se'],'Aumentam: exercício curto, febre/calor, dor aguda e ansiedade, epinefrina, hemorragia, ficar em pé/sentar, doenças pulmonares (asma, DPOC). Diminuem: coração condicionado, hipotermia, dor severa (parassimpático), digitálicos, betabloqueadores, bloqueadores de canal de cálcio, deitar-se.','',[48]);
mc(M,'Pulso','Medicamentos cronotrópicos NEGATIVOS que diminuem o pulso:',['Digitálicos, betabloqueadores e bloqueadores de canais de cálcio','Epinefrina e atropina','Corticoides e anticoncepcionais','Antiácidos'],'','',[48]);
vf(M,'Pulso','Dor severa não aliviada pode DIMINUIR a frequência do pulso por estimulação parassimpática.',true,'Dor aguda/ansiedade → simpático ↑; dor severa não aliviada → parassimpático ↓.','',[48]);
vf(M,'Pulso','Na técnica, palpa-se a artéria com os dedos médio e indicador e conta-se durante 1 minuto; a mão direita examina o pulso esquerdo.',true,'Passos: higienizar mãos, explicar, posicionar, aquecer as mãos, palpar com médio + indicador, contar 1 min, higienizar, registrar e comunicar.','',[63]);
vf(M,'Pulso','Uma diferença entre o pulso radial direito e o esquerdo em geral se dá por patologia sistêmica, como hipovolemia.',false,'Hipovolemia afetaria os dois lados. Diferença entre lados sugere problema LOCAL (obstrução/compressão arterial).','Item da Prova 115.',[45],{src:'Prova antiga'});
vf(M,'Pulso','O pulso alternante é a percepção sucessiva de uma onda ampla e outra mais fraca.',true,'Item verdadeiro da Prova 115.','',[46],{src:'Prova antiga'});

// ---------- Pressão arterial ----------
fl(M,'Pressão arterial','Conceito de PA e quais são as pressões.','Força exercida contra a parede dos vasos arteriais. Pressão sistólica, diastólica e de pulso.','','',[50]);
mc(M,'Pressão arterial','Pressão de pulso é:',['A diferença entre a pressão sistólica e a diastólica','A pressão no relaxamento do ventrículo','A pressão no momento da ejeção','A frequência do pulso radial'],'Relaxamento ventricular = pressão DIASTÓLICA.','Prova antiga: “pressão no relaxamento do ventrículo é a pressão de pulso” — falso.',[50]);
mc(M,'Pressão arterial','Equação da pressão arterial:',['PA = DC × RVP, sendo DC = FC × VS','PA = FC × RVP','PA = VS ÷ RVP','PA = DC + FC'],'DC = volume bombeado por minuto; RVP = resistência ao fluxo, sobretudo das arteríolas.','',[51,52]);
mc(M,'Pressão arterial','O débito cardíaco influencia de modo apreciável principalmente a pressão ___; a RVP, a pressão ___.',['sistólica; diastólica','diastólica; sistólica','de pulso; sistólica','diastólica; de pulso'],'DC depende da contratilidade e do retorno venoso → sistólica. RVP (músculo das arteríolas, esfíncteres pré-capilares) → diastólica.','',[52]);
vf(M,'Pressão arterial','O aumento da volemia, da resistência vascular periférica e da elasticidade arterial aumentam a PA.',false,'Volemia ↑ e RVP ↑ aumentam a PA, mas MAIOR elasticidade amortece a pressão. É a PERDA de elasticidade (idoso) que eleva a sistólica.','Alternativa falsa da prova antiga.',[53],{src:'Prova antiga'});
vf(M,'Pressão arterial','No idoso, a perda da elasticidade arterial aumenta principalmente a pressão sistólica, aumentando a pressão de pulso.',true,'Elasticidade (distensibilidade) relaciona-se à sistólica.','Prova 115 trouxe a versão errada: “aumento da elasticidade no idoso diminui a sistólica”.',[53]);
mc(M,'Pressão arterial','Hipovolemia (ex.: desidratação) e hipervolemia (ex.: glomerulonefrite aguda) afetam a PA:',['Hipovolemia reduz; hipervolemia aumenta sistólica e diastólica','Ambas reduzem a PA','Ambas só alteram a diastólica','Hipovolemia aumenta a PA'],'Volemia afeta sistólica e diastólica.','',[53]);
vf(M,'Pressão arterial','O hematócrito (percentual de hemácias) determina a viscosidade sanguínea, que influencia a PA.',true,'Viscosidade ↑ → PA ↑ (sistólica e diastólica).','',[53]);
mc(M,'Pressão arterial','Qual é um fator INTRÍNSECO que influencia a PA?',['Viscosidade sanguínea','Tabagismo','Estresse','Idade'],'Intrínsecos: DC, RVP, volume, viscosidade, elasticidade. Extrínsecos: idade, estresse, sexo, raça, estilo de vida, tabagismo.','',[54]);
mc(M,'Pressão arterial','Antes de aferir a PA, o paciente não deve ter praticado exercício físico nos últimos:',['60 minutos','30 minutos','15 minutos','2 horas'],'Café, álcool, alimentos pesados ou fumo: 30 min antes. Exercício: 60 min. Também: pernas descruzadas, bexiga vazia, manguito adequado.','30 × 60 min: troca típica.',[56]);
vf(M,'Pressão arterial','Na primeira consulta, mede-se a PA nos dois braços e usa-se como referência o braço de MAIOR valor.',true,'E informa-se o valor ao paciente, anotando o valor exato (sem arredondar) e o braço.','',[56]);
vf(M,'Pressão arterial','É permitido arredondar o valor da PA, e não é necessário anotar o braço utilizado.',false,'Anotar valor exato, sem arredondamento, e o braço da medição.','',[56]);
mc(M,'Pressão arterial','A pressão SISTÓLICA corresponde a qual fase de Korotkoff?',['Fase 1 — surgimento dos sons (pancada)','Fase 4 — abafamento','Fase 5 — desaparecimento','Fase 3 — sons acentuados'],'','',[57,58]);
mc(M,'Pressão arterial','A pressão DIASTÓLICA corresponde a:',['Fase 5 — desaparecimento dos sons','Fase 4 — abafamento','Fase 2 — sopro','Fase 1'],'Na fase 5 a artéria reestabelece calibre normal.','Fase 4 (abafamento) não é a diastólica no adulto pela monitoria.',[58]);
fl(M,'Pressão arterial','As 5 fases de Korotkoff.','1 – surgimento (som claro como pancada) = PAS · 2 – batimentos com sopro · 3 – desaparecimento do sopro, batimentos acentuados · 4 – abafamento · 5 – desaparecimento = PAD.','','',[58]);
mc(M,'Pressão arterial','Na técnica de aferição da PA, o método palpatório é feito palpando qual artéria?',['Radial','Carótida','Braquial com estetoscópio','Femoral'],'Insufla-se até desaparecer o pulso RADIAL; depois estetoscópio na braquial e insufla-se 20–30 mmHg acima da PAS estimada; desinsufla 2–3 mmHg/s.','Prova antiga: “palpando a artéria carótida” — falso.',[64]);
mc(M,'Pressão arterial','Posicionamento correto do manguito:',['2 cm acima da fossa cubital, artéria braquial ao nível do coração','5 cm acima do cotovelo, braço pendente','Sobre a fossa cubital','No antebraço, palma para baixo'],'Braço levemente fletido, apoiado, palma para cima.','',[64]);
mc(M,'Pressão arterial','Após o método palpatório, insufla-se o manguito quantos mmHg acima da PAS estimada?',['20 a 30 mmHg','5 a 10 mmHg','50 a 60 mmHg','100 mmHg'],'Desinsuflar em 2–3 mmHg/s.','',[64]);
mc(M,'Pressão arterial','Adulto com PA isolada de 150 × 90 mmHg (Diretriz 2020/2025) classifica-se como:',['HA estágio 1','HA estágio 2','HA estágio 3','Pré-hipertensão'],'Estágio 1: 140–159 e/ou 90–99. Estágio 2: 160–179 e/ou 100–109. Estágio 3: ≥180 e/ou ≥110.','Provas antigas: “estágio 2” (falso) e “hipertenso moderado” — ver Zonas de conflito.',[59],{conf:true});
mc(M,'Pressão arterial','PA de 166 × 92 mmHg classifica-se como:',['HA estágio 2','HA estágio 1','HA estágio 3','PA normal'],'Classifica-se pelo valor MAIS elevado (sistólica ou diastólica).','',[59]);
mc(M,'Pressão arterial','PA de 150 × 112 mmHg classifica-se como:',['HA estágio 3','HA estágio 1','HA estágio 2','Pré-hipertensão'],'PAD ≥ 110 → estágio 3, mesmo com PAS de estágio 1.','',[59]);
mc(M,'Pressão arterial','Na classificação 2025, PA de 130 × 85 mmHg é:',['Pré-hipertensão','PA normal','HA estágio 1','PA ótima'],'2025: normal <120/<80; pré-hipertensão 120–139/80–89. (2020: ótima <120/<80; normal 120–129/80–84; pré-hipertensão 130–139/85–89.)','',[59]);
vf(M,'Pressão arterial','Recomenda-se aferição anual da PA em adultos com PA < 120/80 e acompanhamento mais próximo (MAPA ou MRPA) entre 120–139/80–89.',true,'','',[59]);
vf(M,'Pressão arterial','A prevenção da HA envolve parar de fumar, controlar/prevenir diabetes, reduzir sódio e prevenir obesidade.',true,'Alternativa CORRETA da prova antiga.','',[59],{src:'Prova antiga'});
vf(M,'Pressão arterial','Pressão convergente ocorre quando a sistólica e a diastólica se distanciam.',false,'Convergente = valores se APROXIMAM (pressão de pulso pequena). Divergente = se afastam.','Prova 118.',[50],{src:'Prova antiga'});
})();
