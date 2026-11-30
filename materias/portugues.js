window.CASOS_PORTUGUES = [
  // --- CRASE: OBRIGATÓRIA, PROIBIDA E FACULTATIVA ---
  {
    id: "pt-crase-obrig-1",
    materia: "Língua Portuguesa",
    topico: "8. Emprego do sinal indicativo de crase",
    regraTipo: "Crase Obrigatória (locução adverbial feminina)",
    caso: "Na lavratura de um termo de constatação, o auditor registrou: 'A diligência ocorreu às pressas, após o recebimento de denúncia anônima sobre omissão de receitas.'",
    pergunta: "O emprego do acento grave em 'às pressas' está adequado à norma-padrão?",
    opcoes: [
      "Sim, pois 'às pressas' é locução adverbial feminina formada com substantivo feminino determinado.",
      "Não, pois locuções adverbiais femininas nunca admitem crase.",
      "Não, pois o substantivo 'pressas' está no plural e proíbe crase.",
      "Sim, mas seria facultativo se estivesse no singular."
    ],
    correta: 0,
    gatilho: "Expressão feminina cristalizada de modo ('às pressas'), equivalente a 'rapidamente'.",
    resolucao: "Locuções adverbiais, prepositivas e conjuntivas de base feminina (como 'às pressas', 'às vezes', 'à medida que', 'à noite') levam crase.",
    regra: "Locução feminina com núcleo feminino ('às pressas', 'às escondidas', 'à tarde') = crase obrigatória."
  },
  {
    id: "pt-crase-proib-1",
    materia: "Língua Portuguesa",
    topico: "8. Emprego do sinal indicativo de crase",
    regraTipo: "Crase Proibida (antes de verbo no infinitivo)",
    caso: "Em despacho administrativo, consta: 'A repartição passou a analisar os pedidos de restituição conforme a ordem cronológica.'",
    pergunta: "Por que 'a analisar' não recebe sinal indicativo de crase?",
    opcoes: [
      "Porque não ocorre crase antes de verbo no infinitivo.",
      "Porque 'analisar' é verbo transitivo direto e dispensa preposição.",
      "Porque 'pedidos' é palavra masculina.",
      "Porque a frase está na voz passiva."
    ],
    correta: 0,
    gatilho: "O termo seguinte ao 'a' é um verbo no infinitivo ('analisar'), que não admite artigo definido.",
    resolucao: "Sem artigo feminino, não há fusão de 'a + a'. Portanto, diante de verbo no infinitivo a crase é proibida.",
    regra: "Antes de verbo no infinitivo ('a analisar', 'a pagar', 'a cumprir') = nunca há crase."
  },
  {
    id: "pt-crase-proib-2",
    materia: "Língua Portuguesa",
    topico: "8. Emprego do sinal indicativo de crase",
    regraTipo: "Crase Proibida (palavras repetidas)",
    caso: "Em relatório de fiscalização, escreveu-se: 'As notas fiscais foram conferidas item a item, sem divergência entre os valores declarados.'",
    pergunta: "Em 'item a item', o uso do 'a' sem crase é:",
    opcoes: [
      "Obrigatório, pois em expressões com palavras repetidas não ocorre crase.",
      "Facultativo, podendo-se escrever 'item à item'.",
      "Incorreto, pois deveria haver crase por ser locução adverbial.",
      "Incorreto, pois deveria ser 'itens às itens'."
    ],
    correta: 0,
    gatilho: "Estrutura com palavras repetidas ligadas por 'a' ('gota a gota', 'face a face', 'dia a dia', 'item a item').",
    resolucao: "Em expressões formadas por palavras iguais ou repetidas unidas pela preposição 'a', não há artigo definido, logo não há crase.",
    regra: "Palavras repetidas ('face a face', 'dia a dia', 'lado a lado') = sem crase."
  },
  {
    id: "pt-crase-fac-1",
    materia: "Língua Portuguesa",
    topico: "8. Emprego do sinal indicativo de crase",
    regraTipo: "Crase Facultativa (pronome possessivo feminino)",
    caso: "Em um processo interno, o servidor redigiu: 'O contribuinte apresentou sua defesa diretamente à sua procuradora constituída.'",
    pergunta: "Em 'à sua procuradora', o emprego do acento grave é:",
    opcoes: [
      "Facultativo, pois diante de pronome possessivo feminino singular o artigo pode ou não ser empregado.",
      "Proibido, pois pronomes possessivos repelem artigo.",
      "Obrigatório, pois 'procuradora' é substantivo próprio.",
      "Proibido, pois o verbo 'apresentar' não exige preposição."
    ],
    correta: 0,
    gatilho: "Pronome possessivo feminino no singular ('sua procuradora') regido por termo que exige 'a'.",
    resolucao: "Diante de pronome possessivo feminino singular ('sua', 'minha', 'nossa'), a presença do artigo é facultativa; portanto, o uso da crase também é facultativo ('à sua' ou 'a sua').",
    regra: "Antes de possessivo feminino singular ('minha/sua/nossa') = crase facultativa."
  },
  {
    id: "pt-crase-fac-2",
    materia: "Língua Portuguesa",
    topico: "8. Emprego do sinal indicativo de crase",
    regraTipo: "Crase Facultativa (nome próprio feminino)",
    caso: "Em minuta de ofício, lê-se: 'A coordenação enviou o comunicado formal à Beatriz, chefe da divisão de arrecadação.'",
    pergunta: "Em 'à Beatriz', o uso do acento grave é:",
    opcoes: [
      "Facultativo, pois o uso de artigo antes de prenome feminino é facultativo na norma culta.",
      "Proibido, pois nomes de pessoa não admitem artigo.",
      "Obrigatório, pois o nome vem seguido de aposto explicativo.",
      "Proibido, pois 'Beatriz' não tem plural."
    ],
    correta: 0,
    gatilho: "Prenome feminino ('Beatriz') precedido de preposição 'a' exigida por 'enviou ... a'.",
    resolucao: "Antes de nomes próprios femininos de pessoa, o emprego do artigo é facultativo; logo, pode-se escrever 'à Beatriz' ou 'a Beatriz'.",
    regra: "Antes de prenome feminino ('a/à Mariana', 'a/à Beatriz') = crase facultativa."
  },

  // --- CONECTORES, COESÃO E REFERENCIAÇÃO ---
  {
    id: "pt-coesao-1",
    materia: "Língua Portuguesa",
    topico: "3.1.2 Emprego de conectores e relações de sentido",
    regraTipo: "Conector de finalidade vs. consequência",
    caso: "Em parecer técnico: 'A administração instituiu canal digital de autorregularização a fim de que o contribuinte sanasse inconsistências antes da autuação.'",
    pergunta: "A locução 'a fim de que' estabelece relação de:",
    opcoes: [
      "Finalidade (objetivo pretendido com a medida).",
      "Consequência necessária e inevitável.",
      "Proporção simultânea.",
      "Condição hipotética sem objetivo."
    ],
    correta: 0,
    gatilho: "'A fim de que' (separado, indicando finalidade) liga a ação à meta almejada.",
    resolucao: "A expressão indica o propósito de permitir a autorregularização antes do auto de infração — relação de finalidade.",
    regra: "'A fim de' / 'a fim de que' = finalidade/objetivo; 'afim' (junto) = semelhante/parente."
  },
  {
    id: "pt-coesao-2",
    materia: "Língua Portuguesa",
    topico: "3.1.1 Referenciação, substituição e repetição",
    regraTipo: "Retomada anafórica e coesão referencial",
    caso: "Em texto institucional: 'O sistema eletrônico cruza dados cadastrais e notas fiscais em tempo real. Essa integração permite identificar divergências rapidamente e reduz o tempo das auditorias.'",
    pergunta: "A expressão 'Essa integração' contribui para a coesão textual porque:",
    opcoes: [
      "Retoma e sintetiza o cruzamento de dados em tempo real mencionado na frase anterior.",
      "Antecipa uma informação que só será explicada no último parágrafo.",
      "Corrige uma contradição gramatical da primeira frase.",
      "Indica oposição direta ao cruzamento de dados."
    ],
    correta: 0,
    gatilho: "'Essa integração' condensa o mecanismo descrito antes ('cruza dados cadastrais e notas fiscais em tempo real').",
    resolucao: "Trata-se de coesão referencial anafórica: o termo retoma um fato já exposto e o rotula como 'integração' para dar sequência ao argumento.",
    regra: "Coesão anafórica com nome encapsulador = resume o trecho anterior em um conceito para avançar o texto."
  },

  // --- PONTUAÇÃO E EFEITOS DE SENTIDO ---
  {
    id: "pt-pont-1",
    materia: "Língua Portuguesa",
    topico: "9.1 e 9.2 Pontuação e efeitos de sentido",
    regraTipo: "Vírgula com adjunto adverbial deslocado",
    caso: "Em relatório: 'Durante o exercício financeiro de 2025, a arrecadação superou a projeção inicial.'",
    pergunta: "A vírgula após 'de 2025' é:",
    opcoes: [
      "Adequada para isolar o adjunto adverbial de tempo deslocado para o início do período.",
      "Incorreta, pois separa o sujeito do seu verbo.",
      "Obrigatória em qualquer posição do adjunto adverbial na frase.",
      "Utilizada para marcar enumeração de termos coordenados."
    ],
    correta: 0,
    gatilho: "Adjunto adverbial longo deslocado ('Durante o exercício financeiro de 2025') antes da oração principal.",
    resolucao: "Quando um adjunto adverbial — especialmente se for extenso — é deslocado para o início da frase, o uso da vírgula facilita a leitura e demarca o deslocamento.",
    regra: "Adjunto adverbial longo deslocado no início = vírgula recomendada/clara; nunca separe sujeito e verbo com vírgula."
  },

  // --- SINTAXE: CONCORDÂNCIA E REGÊNCIA ---
  {
    id: "pt-sint-1",
    materia: "Língua Portuguesa",
    topico: "6.4 e 6.5 Concordância e regência",
    regraTipo: "Concordância verbal com sujeito composto posposto",
    caso: "Em ata de reunião: 'Faltaram à sessão plenária o coordenador de fiscalização e dois auditores convidados.'",
    pergunta: "A forma verbal 'Faltaram' está:",
    opcoes: [
      "Correta, concordando no plural com a soma dos núcleos do sujeito composto posposto.",
      "Incorreta, pois verbo posposto a sujeito composto só pode ficar no singular.",
      "Incorreta, pois deveria concordar apenas com 'dois auditores'.",
      "Correta apenas se a frase estivesse na voz passiva."
    ],
    correta: 0,
    gatilho: "Sujeito composto ('o coordenador... e dois auditores...') posicionado depois do verbo ('Faltaram').",
    resolucao: "Com sujeito composto posposto ao verbo, a concordância pode ir para o plural (somando os núcleos) ou concordar com o núcleo mais próximo ('Faltou'). Ambas são aceitas na norma culta.",
    regra: "Sujeito composto pós-posto ao verbo = plural (soma) ou singular (mais próximo)."
  },

  // --- REESCRITA E PRESERVAÇÃO DE SENTIDO ---
  {
    id: "pt-reesc-1",
    materia: "Língua Portuguesa",
    topico: "10. Reescrita de frases e preservação de sentidos",
    regraTipo: "Transformação de voz ativa em passiva",
    caso: "Original: 'A fiscalização revisou os lançamentos contestados.' Reescrita: 'Os lançamentos contestados foram revisados pela fiscalização.'",
    pergunta: "Na passagem da voz ativa para a voz passiva analítica, o que ocorre?",
    opcoes: [
      "O objeto direto vira sujeito paciente e o agente da ação passa a agente da passiva, mantendo o sentido básico.",
      "O verbo perde o tempo verbal original.",
      "O sujeito da ativa torna-se objeto indireto.",
      "Ocorre mudança de sentido por inversão da relação lógica."
    ],
    correta: 0,
    gatilho: "'os lançamentos contestados' (objeto direto) assume o papel de sujeito paciente; 'A fiscalização' vira 'pela fiscalização'.",
    resolucao: "A transposição preserva o tempo/modo verbal (pretérito perfeito do indicativo) e a relação entre quem pratica e quem sofre a revisão.",
    regra: "Voz ativa -> passiva analítica: Objeto Direto vira Sujeito Paciente; Sujeito vira Agente da Passiva (com 'por/pela')."
  }
];
