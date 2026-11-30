window.CASOS_PORTUGUES = [
  {
    id: "port-01",
    materia: "Língua Portuguesa",
    topico: "1. Compreensão e interpretação de textos",
    regraTipo: "Compreensão (dado explícito) vs. Interpretação (inferência válida)",
    caso: "Texto: 'Embora a fiscalização eletrônica tenha ampliado o cruzamento de dados em tempo real, a análise pericial aprofundada continua indispensável nos casos de fraude contábil sofisticada.'",
    pergunta: "Qual conclusão constitui interpretação válida (inferência autorizada pelo texto) sem incorrer em extrapolação?",
    opcoes: [
      "A automação amplia a capacidade de detecção, mas não elimina a necessidade de exame técnico detalhado em fraudes complexas.",
      "A fiscalização eletrônica substituirá totalmente a perícia contábil nos próximos dois anos.",
      "Fraudes contábeis simples não são alcançadas pelo cruzamento eletrônico de dados.",
      "A análise pericial tornou-se dispensável após a implantação de sistemas em tempo real."
    ],
    correta: 0,
    gatilho: "Concessão ('Embora...') + permanência ('continua indispensável'): avanço tecnológico e exame pericial se complementam.",
    resolucao: "Extrapolação ocorre quando se afirma futuro não mencionado ('substituirá') ou nega algo dito ('dispensável'). A primeira opção sintetiza exatamente o que o texto permite deduzir.",
    regra: "Compreensão = o que está dito; Interpretação = o que o texto autoriza inferir; Extrapolação = o que vai além do texto."
  },
  {
    id: "port-02",
    materia: "Língua Portuguesa",
    topico: "1. Compreensão e interpretação de textos",
    regraTipo: "Identificação de Redução/Contrariedade e Armadilhas de Leitura",
    caso: "Texto: 'A transparência fiscal fortalece a confiança institucional, desde que os dados divulgados respeitem o sigilo legal e a proteção de informações pessoais.'",
    pergunta: "Se uma questão afirmar que 'a transparência fiscal exige a divulgação irrestrita de quaisquer dados, independentemente de sigilo', o que ela faz em relação ao texto?",
    opcoes: [
      "Contradiz o texto, pois este condiciona o fortalecimento da confiança ao respeito ao sigilo legal e à proteção de dados pessoais.",
      "Reproduz literalmente a tese central do texto.",
      "Apresenta uma paráfrase fiel e equivalente.",
      "Apenas resume a conclusão sem alterar o sentido."
    ],
    correta: 0,
    gatilho: "Expressões restritivas/condicionais ('desde que...') estabelecem limite obrigatório; trocá-las por 'irrestrita' ou 'independentemente' gera contradição.",
    resolucao: "O texto impõe condição expressa ('desde que...'). Afirmar divulgação irrestrita inverte o sentido original.",
    regra: "Condição do texto ('desde que') não pode ser convertida em liberdade irrestrita ou incondicional."
  },
  {
    id: "port-03",
    materia: "Língua Portuguesa",
    topico: "1. Tipologia e gêneros textuais",
    regraTipo: "Tipologia Textual (Dissertativo-Expositivo vs. Dissertativo-Argumentativo e Injuntivo)",
    caso: "Trecho A: 'O regime aduaneiro especial de drawback suspende ou elimina tributos incidentes na aquisição de insumos empregados na industrialização de produto a ser exportado.' Trecho B: 'Portanto, ampliar esse mecanismo é medida urgente para sustentar a competitividade externa da indústria nacional.'",
    pergunta: "Qual é a tipologia predominante em Trecho A e em Trecho B, respectivamente?",
    opcoes: [
      "Trecho A = dissertativo-expositivo (apresenta conceito/mecanismo informativo); Trecho B = dissertativo-argumentativo (defende posicionamento/tese com juízo de valor/urgência).",
      "Trecho A = narrativo; Trecho B = injuntivo.",
      "Ambos são puramente descritivos.",
      "Trecho A = injuntivo; Trecho B = narrativo."
    ],
    correta: 0,
    gatilho: "Expositivo informa/explica sem defender tese; Argumentativo busca convencer/defender ponto de vista ('é medida urgente', 'portanto').",
    resolucao: "Tipologia refere-se à natureza estrutural do texto (narrar, descrever, dissertar, expor, injungir), enquanto gênero é a materialização social (ofício, parecer, notícia, edital).",
    regra: "Tipologia = estrutura/sequência (expositivo, argumentativo, injuntivo, narrativo, descritivo); Gênero = forma concreta (parecer, edital, reportagem)."
  },
  {
    id: "port-04",
    materia: "Língua Portuguesa",
    topico: "1. Tipologia e gêneros textuais",
    regraTipo: "Gêneros Textuais e Intencionalidade Discursiva",
    caso: "Um órgão público edita portaria estabelecendo: 'Fica instituído grupo de trabalho técnico, com prazo de sessenta dias, para revisar rotinas de conformidade tributária.'",
    pergunta: "Qual é a função sociocomunicativa desse gênero normativo e qual característica o distingue de um texto literário?",
    opcoes: [
      "Tem função reguladora/institucional objetiva e linguagem denotativa/precisa, voltada à produção de efeitos jurídicos e administrativos, ao contrário da função estética/conotativa predominante na literatura.",
      "Tem finalidade meramente recreativa e linguagem figurada subjetiva.",
      "É gênero narrativo ficcional com foco em personagens imaginários.",
      "Dispensa clareza e objetividade por tratar de ato interno."
    ],
    correta: 0,
    gatilho: "Atos administrativos e normativos buscam precisão terminológica, clareza e objetividade (denotação).",
    resolucao: "O gênero textual adapta-se ao propósito comunicativo e ao contexto institucional em que circula.",
    regra: "Texto oficial/normativo = denotativo, claro, objetivo e prescritivo/institucional."
  },
  {
    id: "port-05",
    materia: "Língua Portuguesa",
    topico: "2. Ortografia oficial",
    regraTipo: "Emprego de Letras, Parônimos e Homônimos (Cessão/Sessão/Seção, Tráfico/Tráfego, Infligir/Infringir)",
    caso: "Complete: 'Na ______ ordinária do conselho, aprovou-se a ______ de crédito tributário; já a multa foi aplicada a quem ______ a norma, e não a quem apenas sofreu dano.'",
    pergunta: "Qual sequência preenche corretamente as lacunas com 'sessão/seção/cessão' e 'infringiu/infligiu'?",
    opcoes: [
      "sessão / cessão / infringiu (e 'infligiu' seria aplicar castigo/pena/dano)",
      "seção / sessão / infligiu",
      "cessão / seção / infringiu",
      "sessão / seção / infligiu"
    ],
    correta: 0,
    gatilho: "Sessão = reunião/tempo; Seção = repartição/parte; Cessão = ato de ceder. Infringir = violar lei/regra; Infligir = aplicar pena/sofrimento/dano.",
    resolucao: "Confundir 'infringir' (desrespeitar norma) com 'infligir' (impor penalidade/dano) ou trocar 'cessão' por 'sessão' é erro frequente em redação e revisão.",
    regra: "Sessão (reunião) ≠ Seção (parte) ≠ Cessão (ceder). Infringir (lei) ≠ Infligir (pena/dano)."
  },
  {
    id: "port-06",
    materia: "Língua Portuguesa",
    topico: "2. Ortografia oficial",
    regraTipo: "Emprego dos Quatro Porquês",
    caso: "Analise: (I) 'Perguntamos por que o lançamento foi suspenso.' (II) 'A razão por que ele recorreu é clara.' (III) 'Não compareceu; por que?' (IV) 'Ninguém entendeu o porquê da omissão.'",
    pergunta: "Todas as quatro ocorrências estão grafadas corretamente segundo a norma culta?",
    opcoes: [
      "Sim — (I) 'por qual razão'; (II) 'pelo qual'; (III) 'por quê' antes de ponto final/pausa; (IV) substantivo 'o porquê' precedido de artigo.",
      "Não — em (III) deveria ser 'porque' junto sem acento.",
      "Não — em (II) deveria ser 'porque' junto.",
      "Não — em (IV) deveria ser 'por que' separado."
    ],
    correta: 0,
    gatilho: "Fim de frase ou antes de pontuação forte = 'por quê'; substantivo com artigo/pronome ('o/um/esse') = 'porquê'; 'por qual motivo' ou 'pelo qual' = 'por que'; explicação/causa = 'porque'.",
    resolucao: "Todas as quatro formas atendem rigorosamente à função sintática e à posição na frase.",
    regra: "Por que (motivo/pelo qual) | Por quê (fim/pausa) | Porque (causa/explicação) | Porquê (substantivo)."
  },
  {
    id: "port-07",
    materia: "Língua Portuguesa",
    topico: "2. Acentuação gráfica",
    regraTipo: "Regras de Acentuação: Oxítonas, Paroxítonas, Proparoxítonas e Monossílabos Tônicos",
    caso: "Analise as palavras: 'hífen', 'tórax', 'álbum', 'fácil', 'pólen', 'juízes', 'saída', 'traído'.",
    pergunta: "Por que 'hífen', 'tórax', 'álbum', 'fácil' e 'pólen' são acentuados, e por que 'juízes', 'saída' e 'traído' levam acento no 'i'?",
    opcoes: [
      "As cinco primeiras são paroxítonas terminadas em consoantes/terminações diversas de -a(s), -e(s), -o(s), -em/-ens (n, x, um, l, en); 'juízes', 'saída' e 'traído' têm 'i' tônico em hiato (sozinho ou seguido de 's' na sílaba, não seguido de 'nh' nem formando sílaba com consoante distinta).",
      "Todas são proparoxítonas.",
      "Paroxítonas terminadas em 'n' e 'l' não são acentuadas.",
      "'Saída' recebe acento por ser oxítona."
    ],
    correta: 0,
    gatilho: "Paroxítonas acentuadas: terminações que NÃO são a, e, o, em/ens (ex.: -l, -n, -r, -x, -ps, -ã(s), -ão(s), -um/-uns, -i(s), -us, ditongo oral).",
    resolucao: "Na separação silábica: ju-í-zes, sa-í-da, tra-í-do. Já em 'rainha' (ra-i-nha) o 'i' seguido de 'nh' não leva acento; em 'ruim' (ru-im) o 'i' final sem 's' também não leva acento.",
    regra: "Paroxítonas: acentuam-se as que NÃO terminam em a(s), e(s), o(s), em/ens. Hiato: 'i' ou 'u' tônicos sozinhos ou com 's' (sem 'nh' colado)."
  },
  {
    id: "port-08",
    materia: "Língua Portuguesa",
    topico: "2. Acentuação gráfica",
    regraTipo: "Acordo Ortográfico: Ditongos Abertos, Hiatos 'oo'/'ee' e Acentos Diferenciais",
    caso: "Verifique a grafia atual das formas: 'voo', 'creem', 'perdoo', 'heroico', 'plateia', 'pôde' (pretérito perfeito) vs. 'pode' (presente).",
    pergunta: "Quais alterações/regras do Acordo Ortográfico explicam essas palavras?",
    opcoes: [
      "Perderam o acento circunflexo os hiatos 'oo' (voo, perdoo) e 'ee' (creem, leem, deem, veem) e os ditongos abertos 'ei/oi' em paroxítonas (heroico, plateia); mantém-se o acento diferencial em 'pôde' (passado) vs. 'pode' (presente) e em 'pôr' (verbo) vs. 'por' (preposição).",
      "Mantiveram o acento em 'vôo', 'crêem' e 'platéia'.",
      "Aboliu-se o acento diferencial de 'pôde' e 'pôr'.",
      "'Heroico' continua acentuado por ser paroxítona terminada em ditongo."
    ],
    correta: 0,
    gatilho: "Acentos diferenciais mantidos: PÔDE (passado) / PÔR (verbo) / TÊM / VÊM (e derivados no plural: mantêm, contêm, intervêm).",
    resolucao: "Paroxítonas terminadas em ditongo crescente (ex.: história, série, vácuo) continuam acentuadas; as com ditongo aberto éi/ói (ideia, assembleia, heroico, jiboia) perderam o acento.",
    regra: "Sem acento: hiatos 'oo'/'ee' (voo, creem) e ditongos abertos éi/ói em paroxítonas (heroico, ideia). Mantidos: pôde e pôr."
  },
  {
    id: "port-09",
    materia: "Língua Portuguesa",
    topico: "2. Ortografia oficial (Emprego do Hífen)",
    regraTipo: "Regras do Hífen com Prefixos e Falsos Prefixos",
    caso: "Analise as formas: 'micro-ondas', 'sub-bibliotecário', 'super-homem', 'ante-sala', 'extraordinário', 'coautor'.",
    pergunta: "Quais dessas formas estão corretas segundo as regras atuais do hífen?",
    opcoes: [
      "Estão corretas: 'micro-ondas' (vogais iguais o/o), 'sub-bibliotecário' (prefixo 'sub' diante de palavra iniciada por 'b' ou 'r' leva hífen — ex.: sub-região), 'super-homem' (prefixo terminado em consoante diante de 'h'), 'extraordinário' e 'coautor' (prefixo 'co' junta-se sem hífen mesmo diante de vogal/h/r/s).",
      "'Coautor' exige hífen por ter vogais 'o/a' juntas.",
      "'Extraordinário' exige hífen por juntar 'a/o'.",
      "'Micro-ondas' não tem hífen."
    ],
    correta: 0,
    gatilho: "'Co-' e 're-' em geral aglutinam-se sem hífen (coobrigação, coeditor, reaver); 'sub-' leva hífen antes de 'b' e 'r' (sub-bibliotecário, sub-raça); 'mal-' leva hífen antes de vogal, 'h' ou 'l' (mal-estar, mal-humorado).",
    resolucao: "Com 'mal-' e 'bem-': 'mal-' usa hífen antes de vogal/h/l; 'bem-' em geral usa hífen (bem-aventurado, bem-estar, bem-vindo), exceto em derivados/casos consagrados como 'benfeitor', 'benefício'.",
    regra: "Prefixos: vogais iguais = hífen; 'co-' junta sem hífen; 'sub-' tem hífen antes de 'b' e 'r'."
  },
  {
    id: "port-10",
    materia: "Língua Portuguesa",
    topico: "3. Mecanismos de coesão textual",
    regraTipo: "Coesão Referencial: Pronomes Demonstrativos, Relativos e Elipse",
    caso: "Leia: 'A nova portaria regulamentou o parcelamento e disciplinou a compensação. Esta trouxe prazos mais curtos; aquela, regras de apuração. Ambas visam à segurança jurídica.'",
    pergunta: "Quais termos são retomados por 'Esta', 'aquela' e 'Ambas', respectivamente?",
    opcoes: [
      "'Esta' = 'a compensação' (mais próxima); 'aquela' = 'o parcelamento' (mais distante); 'Ambas' = o parcelamento e a compensação.",
      "'Esta' = 'o parcelamento'; 'aquela' = 'a compensação'.",
      "'Ambas' refere-se apenas à nova portaria.",
      "'Esta' tem valor catafórico apontando para o futuro."
    ],
    correta: 0,
    gatilho: "Na retomada de dois elementos anteriores: 'este/esta/estes/estas' = o último citado; 'aquele/aquela/aqueles/aquelas' = o primeiro citado.",
    resolucao: "O pronome 'este/esta' também pode indicar tempo presente ou o que ainda será mencionado (catáfora).",
    regra: "Coesão anafórica dupla: este(a) = mais próximo; aquele(a) = mais distante."
  },
  {
    id: "port-11",
    materia: "Língua Portuguesa",
    topico: "3. Mecanismos de coesão textual",
    regraTipo: "Coesão Sequencial: Conectivos de Oposição, Concessão, Causa e Conclusão",
    caso: "Compare: (I) 'O contribuinte foi notificado, MAS não apresentou defesa.' (II) 'AINDA QUE o contribuinte tenha sido notificado, não apresentou defesa.'",
    pergunta: "Qual é a diferença semântica e sintática entre 'mas' e 'ainda que'?",
    opcoes: [
      "'Mas' é conjunção coordenativa adversativa (indica oposição/quebra de expectativa de fato ocorrido); 'ainda que' é locução conjuntiva subordinativa adverbial concessiva (indica fato admitido/concedido que não impede o resultado da oração principal, frequentemente com subjuntivo).",
      "Ambos têm exatamente a mesma classificação sintática (coordenativa adversativa).",
      "'Ainda que' é conjunção conclusiva.",
      "'Mas' introduz oração subordinada causal."
    ],
    correta: 0,
    gatilho: "Concessivas ('embora, conquanto, ainda que, mesmo que, apesar de que') admitem obstáculo sem anular a oração principal; adversativas ('mas, porém, todavia, contudo, entretanto, no entanto') opõem ideias.",
    resolucao: "Trocar 'mas' por 'portanto/logo' altera radicalmente a coesão sequencial (de oposição para conclusão).",
    regra: "Mas/porém/todavia = adversativa (coordenação); Embora/ainda que/conquanto = concessiva (subordinação)."
  },
  {
    id: "port-12",
    materia: "Língua Portuguesa",
    topico: "4. Emprego de classes de palavras",
    regraTipo: "Emprego de Pronomes Relativos (Onde vs. Aonde vs. Em que / Cujo)",
    caso: "Analise: (I) 'O órgão onde o processo tramita fica no centro.' (II) 'A repartição aonde o contribuinte se dirigiu encerrou o expediente.' (III) 'O relatório cujo parecer foi rejeitado retornou à equipe.'",
    pergunta: "Qual é a regra de emprego de 'onde/aonde' e de 'cujo' nesses trechos?",
    opcoes: [
      "'Onde' indica lugar fixo/permanência ('em que lugar'); 'aonde' indica movimento/destino ('a que lugar', com verbo que pede 'a'); 'cujo' é pronome relativo possessivo que concorda em gênero e número com o substantivo POSSEÍDO ('parecer' -> 'cujo'), nunca levanto artigo direto ('o cujo') e nunca se refere a pessoa como 'cujo fulano' na norma culta.",
      "'Onde' pode ser usado livremente para tempo ('no momento onde') e ideias abstratas ('na situação onde') em qualquer banca rígida.",
      "'Cujo' concorda com o antecedente ('relatório' -> 'cujo'), ignorando o substantivo seguinte.",
      "'Cujo' admite artigo definido logo após ('cujo o parecer')."
    ],
    correta: 0,
    gatilho: "1) 'Onde' = lugar físico ('em que'); 'aonde' = movimento ('a que'). 2) 'Cujo' fica entre possuidor e possuído e concorda com o POSSUÍDO (cujo parecer, cuja análise, cujos dados, cujas provas). 3) Proibido 'cujo o/a'.",
    resolucao: "Bancas rigorosas cobram que 'onde' se refira a espaço/lugar físico, e que 'cujo' nunca seja seguido de artigo.",
    regra: "Onde = lugar ('em que'); Aonde = destino ('a que'); Cujo = concorda com o possuído, sem artigo após ele."
  },
  {
    id: "port-13",
    materia: "Língua Portuguesa",
    topico: "4. Emprego de classes de palavras",
    regraTipo: "Advérbios, Locuções Adverbiais e Palavras Denotativas (Apenas, Inclusive, Mesmo, Só)",
    caso: "Leia: 'Mesmo os auditores mais experientes revisaram o cálculo antes da assinatura.'",
    pergunta: "Qual é a classificação morfológica de 'Mesmo' nessa frase e a que palavra ele se associa semanticamente?",
    opcoes: [
      "É palavra denotativa de inclusão (equivalente a 'inclusive' / 'até'), associada ao sintagma 'os auditores mais experientes'.",
      "É pronome demonstrativo equivalente a 'próprio' com função adjetiva.",
      "É conjunção subordinativa condicional.",
      "É substantivo núcleo do sujeito."
    ],
    correta: 0,
    gatilho: "Quando 'mesmo' significa 'até/inclusive' reforçando inclusão, atua como palavra denotativa de inclusão; quando significa 'idêntico', é pronome demonstrativo ('o mesmo valor').",
    resolucao: "A gramática tradicional separa do rol das 10 classes tradicionais certas palavras com função específica (palavras denotativas de inclusão, exclusão, realce, retificação, situação).",
    regra: "Mesmo = 'até/inclusive' -> denotativa de inclusão; Mesmo = 'idêntico' -> pronome demonstrativo."
  },
  {
    id: "port-14",
    materia: "Língua Portuguesa",
    topico: "4. Emprego de classes de palavras",
    regraTipo: "Verbos: Formas Rizotônicas, Abundantes (Particípio Regular vs. Irregular) e Imperativo",
    caso: "Complete: 'Os documentos haviam sido ______ (imprimir / entregar / aceitar) pela equipe, mas o despacho foi ______ (imprimir / entregar / aceitar) pelo chefe.'",
    pergunta: "Qual é a regra de emprego dos particípios regulares e irregulares dos verbos abundantes?",
    opcoes: [
      "Em regra na norma culta: particípio REGULAR (-ado/-ido) com auxiliares TER e HAVER ('havia impresso/imprimido' — bancas costumam exigir particípio regular com ter/haver: 'havia imprimido/entregue' -> atenção: entregar tem particípio irregular 'entregue' e regular 'entregado'; aceitar tem 'aceito/aceitado'; imprimir tem 'impresso/imprimido') e particípio IRREGULAR/CURTO com auxiliares SER e ESTAR ('foi impresso', 'foi entregue', 'foi aceito').",
      "Usa-se sempre particípio irregular com 'ter' e 'haver' e regular com 'ser' e 'estar'.",
      "Verbos abundantes não possuem dois particípios.",
      "Com 'ser' e 'estar' usa-se exclusivamente o particípio terminado em -ado."
    ],
    correta: 0,
    gatilho: "Regra tradicional de prova: TER/HAVER -> particípio REGULAR (ex.: tinha imprimido, havia aceitado, tinha pegado); SER/ESTAR -> particípio IRREGULAR/CURTO (ex.: foi impresso, foi aceito, foi pego).",
    resolucao: "Alguns verbos têm apenas particípio irregular (ex.: escrever -> escrito; fazer -> feito; abrir -> aberto; pôr -> posto; ver -> visto; vir -> vindo).",
    regra: "Ter/Haver -> particípio regular (tinha imprimido/aceitado); Ser/Estar -> particípio curto/irregular (foi impresso/aceito)."
  },
  {
    id: "port-15",
    materia: "Língua Portuguesa",
    topico: "4. Emprego de classes de palavras",
    regraTipo: "Colocação Pronominal com Locuções Verbais",
    caso: "Analise as colocações do pronome oblíquo 'se' / 'me': (I) 'Não haviam se comunicado ainda.' (II) 'Os relatórios foram entregues-me ontem.'",
    pergunta: "Qual é a regra de colocação pronominal nas locuções verbais (auxiliar + principal)?",
    opcoes: [
      "Em (I), há palavra atrativa ('Não'), permitindo próclise ao auxiliar ('Não se haviam comunicado') ou ênclise ao auxiliar ('Não haviam-se comunicado') ou próclise ao particípio ('Não haviam se comunicado' — atenção: na norma culta rigorosa, não se inicia frase nem se coloca pronome após particípio: 'haviam comunicado-se' é incorreto!). Em (II), há erro grave porque 'entregues-me' inicia oração com próclise/ênclise indevida ('Entregaram-me os relatórios' ou 'Os relatórios me foram entregues').",
      "É gramaticalmente correto iniciar oração com pronome oblíquo ('Me entregaram os relatórios').",
      "É correto colocar pronome oblíquo após particípio ('Tinham entregue-me').",
      "Palavras atrativas nunca permitem próclise em locuções verbais."
    ],
    correta: 0,
    gatilho: "Duas proibições absolutas da colocação pronominal: (1) NUNCA iniciar frase/oração com pronome oblíquo; (2) NUNCA pospor pronome oblíquo a PARTICÍPIO ('tinha-o feito' ou 'tinha feito-o' são errados; diz-se 'tinha-o feito' / 'havia-o feito' ou 'tinha feito').",
    resolucao: "Com infinitivo ou gerúndio sem atrativo, pode-se usar ênclise ao auxiliar ('Vou informar-lhe') ou ênclise ao principal ('Vou informar-lhe' / 'Vou informando-o').",
    regra: "Proibido: iniciar frase com pronome oblíquo ou pôr pronome depois de PARTICÍPIO."
  },
  {
    id: "port-16",
    materia: "Língua Portuguesa",
    topico: "5. Sintaxe da oração e do período",
    regraTipo: "Termos Essenciais e Integrantes: Sujeito, Objeto Direto, Objeto Indireto e Complemento Nominal",
    caso: "Compare: (I) 'A fiscalização tem necessidade de dados precisos.' (II) 'A fiscalização necessita de dados precisos.'",
    pergunta: "Qual é a função sintática de 'de dados precisos' em (I) e em (II), respectivamente?",
    opcoes: [
      "Em (I), 'de dados precisos' liga-se ao substantivo abstrato 'necessidade' (com sentido passivo/alvo da necessidade) -> Complemento Nominal; em (II), liga-se ao verbo transitivo indireto 'necessita' -> Objeto Indireto.",
      "Em ambas é Objeto Indireto.",
      "Em ambas é Complemento Nominal.",
      "Em (I) é Adjunto Adverbial e em (II) é Sujeito."
    ],
    correta: 0,
    gatilho: "Complemento nominal completa nome (substantivo abstrato, adjetivo ou advérbio) e sempre vem regido de preposição; objeto indireto completa VERBO transitivo indireto.",
    resolucao: "Diferença entre complemento nominal e adjunto adnominal ligados a substantivo abstrato: o complemento nominal tem valor passivo/alvo ('respeito à lei' = a lei é respeitada), enquanto o adjunto adnominal tem valor ativo/agente ('respeito do auditor' = o auditor respeita).",
    regra: "Liga-se a verbo (VTI) = Objeto Indireto; Liga-se a nome (com sentido passivo/alvo) = Complemento Nominal."
  },
  {
    id: "port-17",
    materia: "Língua Portuguesa",
    topico: "5. Sintaxe da oração e do período",
    regraTipo: "Orações Subordinadas Substantivas (Subjetiva, Objetiva Direta/Indireta, Completiva Nominal, Predicativa, Apositiva)",
    caso: "Analise as orações destacadas: (I) 'Convém que todos revisem os prazos.' (II) 'O auditor exigiu que o prazo fosse cumprido.' (III) 'A dúvida era apenas esta: se haveria prorrogação.'",
    pergunta: "Como se classificam as orações subordinadas substantivas em (I), (II) e (III), respectivamente?",
    opcoes: [
      "(I) Subjetiva (exerce função de sujeito de 'Convém' — 'Isso convém'); (II) Objetiva Direta (complemento de 'exigiu' — 'exigiu isso'); (III) Apositiva (funciona como aposto explicativo de 'esta', geralmente após dois-pontos).",
      "(I) Objetiva Direta; (II) Subjetiva; (III) Completiva Nominal.",
      "(I) Predicativa; (II) Apositiva; (III) Subjetiva.",
      "Todas são orações subordinadas adjetivas."
    ],
    correta: 0,
    gatilho: "Verbos como 'convir, importar, cumprir, constar, parecer' na 3ª pessoa sem sujeito explícito costumam introduzir oração substantiva SUBJETIVA.",
    resolucao: "Se a oração substantiva vier após verbo de ligação ('A verdade é que...'), ela é predicativa; se completar nome com preposição ('Tenho certeza de que...'), é completiva nominal.",
    regra: "Subjetiva (sujeito) | Objetiva Direta/Indireta (complemento verbal) | Completiva Nominal (nome + prep.) | Predicativa (após VL) | Apositiva (aposto)."
  },
  {
    id: "port-18",
    materia: "Língua Portuguesa",
    topico: "5. Sintaxe da oração e do período",
    regraTipo: "Orações Subordinadas Adverbiais: Causal, Consecutiva, Concessiva, Condicional, Conformativa, Proporcional e Final",
    caso: "Compare: (I) 'Como o prazo venceu ontem, o recurso não foi conhecido.' (II) 'O atraso foi tamanho que o recurso não foi conhecido.' (III) 'Conforme determina a lei, o processo será arquivado.'",
    pergunta: "Qual é a classificação das orações adverbiais em (I), (II) e (III), respectivamente?",
    opcoes: [
      "(I) Causal ('como' no início de frase indicando causa/motivo); (II) Consecutiva (correlativa 'tamanho/tão/tal... que', indicando consequência); (III) Conformativa ('conforme', 'segundo', 'consoante', indicando conformidade a uma regra/padrão).",
      "(I) Consecutiva; (II) Causal; (III) Proporcional.",
      "(I) Condicional; (II) Final; (III) Concessiva.",
      "(I) Concessiva; (II) Condicional; (III) Causal."
    ],
    correta: 0,
    gatilho: "'Como' anteposto geralmente é CAUSAL ('já que/porque'); 'tamanho/tão/tal... que' é CONSECUTIVA; 'conforme/segundo/consoante' é CONFORMATIVA.",
    resolucao: "Cuidado com 'como' comparativo ('Agiu como um profissional' -> comparação) vs. 'como' causal ('Como chovia, não saímos' -> causa).",
    regra: "Como (início = causa) | Tamanho/tão... que (consequência) | Conforme/segundo (conformidade)."
  },
  {
    id: "port-19",
    materia: "Língua Portuguesa",
    topico: "5. Sintaxe da oração e do período",
    regraTipo: "Orações Coordenadas Sindéticas e Assindéticas",
    caso: "Leia: 'A equipe reuniu os dados, organizou as planilhas, e concluiu a auditoria no prazo.'",
    pergunta: "Qual é a classificação das orações coordenadas presentes no período?",
    opcoes: [
      "As duas primeiras são coordenadas assindéticas (sem conectivo, separadas por vírgula) e a terceira é coordenada sindética aditiva (introduzida por 'e' com valor de soma).",
      "Todas são coordenadas sindéticas explicativas.",
      "A terceira oração é coordenada sindética adversativa.",
      "São orações subordinadas adverbiais temporais."
    ],
    correta: 0,
    gatilho: "Orações coordenadas são independentes sintaticamente entre si: sem conectivo = assindética; com conectivo = sindética (aditiva, adversativa, alternativa, conclusiva, explicativa).",
    resolucao: "A conjunção 'e' é tipicamente aditiva, mas pode assumir valor adversativo ('Estudou muito, e não passou' = mas não passou).",
    regra: "Coordenadas: Assindética (sem conectivo) | Sindética (aditiva, adversativa, alternativa, conclusiva, explicativa)."
  },
  {
    id: "port-20",
    materia: "Língua Portuguesa",
    topico: "5. Sintaxe da oração e do período",
    regraTipo: "Vozes Verbais: Ativa, Passiva Analítica, Passiva Sintética e Reflexiva",
    caso: "Analise: (I) 'Examinaram-se os autos.' (II) 'O auditor feriu-se durante a diligência.'",
    pergunta: "Qual voz verbal ocorre em (I) e em (II), respectivamente?",
    opcoes: [
      "(I) Voz passiva sintética ('os autos' são o sujeito paciente que sofre a ação de serem examinados); (II) Voz reflexiva ('O auditor' pratica e sofre a ação de ferir-se).",
      "(I) Voz ativa com sujeito indeterminado; (II) Voz passiva analítica.",
      "(I) Voz reflexiva; (II) Voz passiva sintética.",
      "Ambas estão na voz passiva analítica."
    ],
    correta: 0,
    gatilho: "Em 'Examinaram-se os autos', o verbo 'examinar' é VTD e há sujeito explícito ('os autos') -> voz passiva sintética (= 'Os autos foram examinados').",
    resolucao: "Quando o sujeito pratica e sofre simultaneamente a ação (ou há reciprocidade entre sujeitos plurais: 'cumprimentaram-se'), caracteriza-se a voz reflexiva (ou recíproca).",
    regra: "VTD + 'se' com sujeito paciente = Passiva sintética; Sujeito agente e paciente ao mesmo tempo = Reflexiva."
  }
];
,{
    id: "port-21",
    materia: "Língua Portuguesa",
    topico: "6. Sinais de pontuação",
    regraTipo: "Vírgula em Orações Coordenadas e na Zeugma (Omissão de Verbo)",
    caso: "Leia: (I) 'O auditor examinou os livros fiscais, e o analista organizou os anexos.' (II) 'A Receita exigiu os recibos; o contribuinte, a prorrogação do prazo.'",
    pergunta: "Qual regra de pontuação justifica a vírgula antes do 'e' em (I) e a vírgula após 'o contribuinte' em (II)?",
    opcoes: [
      "Em (I), a vírgula antes do 'e' é facultativa/recomendada porque as orações coordenadas possuem SUJEITOS DIFERENTES ('O auditor' e 'o analista'); em (II), a vírgula marca a elipse/zeugma do verbo 'exigiu' anteriormente expresso.",
      "Em (I), a vírgula antes do 'e' é proibida em qualquer hipótese.",
      "Em (II), a vírgula separa o sujeito do verbo subentendido por erro gramatical.",
      "Em (I), 'e' tem valor conclusivo."
    ],
    correta: 0,
    gatilho: "1) 'E' com sujeitos diferentes ou valor adversativo ('mas') admite/recomenda vírgula; 2) Vírgula vicária (zeugma) marca a supressão de verbo já citado ('eu estudo tributário; ele, contabilidade').",
    resolucao: "O ponto e vírgula em (II) também serve para separar orações coordenadas em que uma delas já contém vírgula interna.",
    regra: "Vírgula antes de 'e' = sujeitos distintos ou valor de 'mas'; Vírgula vicária = marca verbo oculto (zeugma)."
  },
  {
    id: "port-22",
    materia: "Língua Portuguesa",
    topico: "6. Sinais de pontuação",
    regraTipo: "Dois-Pontos, Ponto e Vírgula e Travessão",
    caso: "Analise: 'Os requisitos da petição são três: tempestividade, legitimidade e fundamentação.' e 'O lançamento tributário — ato administrativo vinculado — exige motivação legal.'",
    pergunta: "Qual é a função sintática do segmento após os dois-pontos e do segmento entre travessões?",
    opcoes: [
      "Após os dois-pontos = aposto enumerativo (explica e enumera o termo 'três'); entre travessões = aposto explicativo intercalado (equivalente ao uso de par de vírgulas ou parênteses).",
      "Após os dois-pontos = objeto direto; entre travessões = sujeito simples.",
      "Os travessões podem ser substituídos por apenas uma vírgula no início.",
      "Ponto e vírgula equivale sempre a ponto final, exigindo letra maiúscula na sequência."
    ],
    correta: 0,
    gatilho: "Dois-pontos introduzem aposto enumerativo/explicativo, citação direta ou esclarecimento; travessões duplos isolam aposto explicativo ou comentário intercalado.",
    resolucao: "Após ponto e vírgula usa-se letra minúscula (salvo nome próprio), pois o período ainda não foi encerrado.",
    regra: "Dois-pontos = anuncia enumeração/explicação/citação; Travessões duplos = isolam intercalação/aposto explicativo."
  },
  {
    id: "port-23",
    materia: "Língua Portuguesa",
    topico: "7. Concordância verbal e nominal",
    regraTipo: "Concordância Verbal: Sujeito Partitivo, Percentual, Fracionário e 'Que' / 'Quem'",
    caso: "Analise: (I) 'A maioria dos contribuintes entregou (ou entregaram) a declaração no prazo.' (II) 'Fui eu que assinei (ou assinou) o termo.' (III) 'Fui eu quem assinou (ou assinei) o termo.'",
    pergunta: "Quais possibilidades de concordância verbal são aceitas pela norma culta nesses três casos?",
    opcoes: [
      "Todas as variantes indicadas são aceitas: expressão partitiva + plural ('a maioria dos...') admite singular (núcleo 'maioria') ou plural (especificador 'contribuintes'); com 'que', o verbo concorda com o antecedente ('eu assinei'); com 'quem', fica na 3ª pessoa do singular ('quem assinou') ou concorda com o antecedente ('quem assinei').",
      "Com 'a maioria dos...', o verbo fica obrigatoriamente no plural.",
      "Com 'quem', o verbo só pode ir para a 1ª pessoa ('quem assinei').",
      "Com percentuais ('25% dos auditores'), o verbo fica sempre no singular."
    ],
    correta: 0,
    gatilho: "Partitivo ('a maioria de', 'grande parte de') + plural = singular ou plural. Percentual: sem determinante, concorda com o número ou com o especificador ('1% aprovou', '25% aprovaram'); com artigo antes do percentual, concorda com o artigo ('Os 25% da equipe aprovaram').",
    resolucao: "Com 'que' (pronome relativo), o verbo concorda com o antecedente ('Fomos nós que fizemos'); com 'quem', prefere-se a 3ª do singular ('Fomos nós quem fez'), aceitando-se também a concordância com o antecedente.",
    regra: "Partitivo + plural = singular ou plural; 'Que' = concorda com antecedente; 'Quem' = 3ª sing. (ou antecedente)."
  },
  {
    id: "port-24",
    materia: "Língua Portuguesa",
    topico: "7. Concordância verbal e nominal",
    regraTipo: "Concordância Verbal com Verbos 'Ser', 'Parecer' e Sujeito Oracional",
    caso: "Analise: (I) 'Hoje são dez de novembro.' (II) 'Falta ainda entregar três relatórios.' (III) 'Os pareceres parecem estar corretos (ou parece estarem corretos).'",
    pergunta: "Por que em (I) o verbo 'ser' está no plural, em (II) 'falta' está no singular e em (III) há dupla possibilidade?",
    opcoes: [
      "Em (I), na indicação de data/hora, o verbo 'ser' concorda com o predicativo numérico ('dez' -> 'são'; se houver a palavra 'dia', concorda com 'dia': 'Hoje é dia dez'); em (II), o sujeito de 'falta' é uma oração ('entregar três relatórios' = sujeito oracional -> verbo obrigatoriamente na 3ª pessoa do singular); em (III), com 'parecer + infinitivo', flexiona-se o auxiliar ('parecem estar') ou o infinitivo ('parece estarem').",
      "Em (II), 'falta' deveria ir para o plural ('faltam entregar três relatórios').",
      "Em (I), o correto seria 'Hoje é dez de novembro' sem a palavra 'dia'.",
      "Em (III), ambos os verbos devem ir para o plural simultaneamente ('parecem estarem')."
    ],
    correta: 0,
    gatilho: "Sujeito oracional (verbo seguido de oração com 'que' ou infinitivo) deixa o verbo principal SEMPRE na 3ª pessoa do singular ('Falta analisar os dados', 'Convém revisar os cálculos').",
    resolucao: "Na expressão 'parecer + infinitivo', nunca se flexionam os dois verbos ao mesmo tempo ('parecem estarem' é erro).",
    regra: "Sujeito oracional = verbo na 3ª sing. sempre; Data: 'Hoje são 10' ou 'Hoje é dia 10'."
  },
  {
    id: "port-25",
    materia: "Língua Portuguesa",
    topico: "7. Concordância verbal e nominal",
    regraTipo: "Concordância Nominal: Adjetivo Anteposto/Posposto, 'Meio', 'Quite', 'Leso' e 'Possível'",
    caso: "Complete: 'Os contribuintes estão ______ com o Fisco; a porta ficou ______ aberta; adotaram-se as medidas o mais eficazes ______; foi crime de ______-pátria.'",
    pergunta: "Qual sequência completa corretamente as quatro lacunas?",
    opcoes: [
      "quites / meio / possíveis / lesa",
      "quite / meia / possível / leso",
      "quites / meia / possíveis / lesa",
      "quite / meio / possível / lesa"
    ],
    correta: 0,
    gatilho: "'Quite' é adjetivo (flexiona com 'Os contribuintes' -> 'quites'); 'Meio' = 'um pouco' é advérbio invariável ('meio aberta'; só flexiona quando é numeral 'meia hora'); 'o mais... possíveis' concorda com o artigo plural ('as medidas o mais eficazes possíveis'); 'leso' concorda com o substantivo ('lesa-pátria', 'leso-patrimônio').",
    resolucao: "Contrastes clássicos: 'O mais eficaz possível' (singular) vs. 'Os mais eficazes possíveis' (plural).",
    regra: "Quite = flexiona; Meio ('um pouco') = invariável; 'O mais... possível' vs. 'Os mais... possíveis'."
  },
  {
    id: "port-26",
    materia: "Língua Portuguesa",
    topico: "8. Regência verbal e nominal",
    regraTipo: "Verbos Transitivos Indiretos e Pronomes Relativos com Preposição",
    caso: "Reescreva unindo as duas orações: 'O parecer técnico é robusto. O auditor referiu-se ao parecer técnico. / A lei foi revogada. O contribuinte obedecia à lei.'",
    pergunta: "Qual é a forma culta correta de unir essas orações usando pronome relativo?",
    opcoes: [
      "'O parecer técnico a que o auditor se referiu é robusto' e 'A lei a que (ou à qual) o contribuinte obedecia foi revogada.'",
      "'O parecer técnico que o auditor se referiu é robusto' e 'A lei que o contribuinte obedecia foi revogada.'",
      "'O parecer técnico onde o auditor se referiu' e 'A lei onde o contribuinte obedecia.'",
      "'O parecer técnico ao qual o auditor referiu-se' (com ênclise após pronome relativo)."
    ],
    correta: 0,
    gatilho: "Quem se refere, refere-se A algo -> 'A que se referiu' / 'AO QUAL se referiu'. Quem obedece/desobedece, obedece A algo (VTI) -> 'A que obedecia' / 'À QUAL obedecia'.",
    resolucao: "Lembre-se de que o pronome relativo ('que', 'qual') puxa a preposição exigida pelo verbo da oração subordinada e impõe próclise ('se referiu').",
    regra: "Obedecer / Desobedecer = VTI ('a'); Referir-se = VTI ('a') -> preposição migra para antes do pronome relativo."
  },
  {
    id: "port-27",
    materia: "Língua Portuguesa",
    topico: "8. Regência verbal e nominal",
    regraTipo: "Regência de 'Aspirar', 'Assistir', 'Pagar/Perdoar', 'Lembrar/Esquecer' e Regência Nominal",
    caso: "Analise: (I) 'O servidor aspira ao cargo de Analista.' (II) 'O contribuinte pagou o imposto e pagou ao fornecedor.' (III) 'O auditor lembrou o prazo / lembrou-se do prazo.'",
    pergunta: "Todas as construções estão corretas na norma culta?",
    opcoes: [
      "Sim — 'aspirar' (almejar/desejar) é VTI com 'a' (não admite 'lhe', exige 'a ele'); 'pagar/perdoar' têm objeto direto para COISA ('pagou o imposto') e objeto indireto para PESSOA ('pagou ao fornecedor'); 'lembrar/esquecer' sem pronome são VTD ('lembrou o prazo') e pronominais são VTI com 'de' ('lembrou-se do prazo').",
      "Não — 'lembrou-se o prazo' e 'lembrou do prazo' são as formas padrão.",
      "Não — 'pagou ao imposto' exige preposição para coisa.",
      "Não — 'aspirar ao cargo' pode ser substituído por 'aspira-lhe'."
    ],
    correta: 0,
    gatilho: "Pagar/Perdoar: coisa = OD; pessoa = OI ('pagar o tributo ao Fisco'). Esquecer/Lembrar: sem pronome = sem preposição ('esqueci o livro'); com pronome = com 'de' ('esqueci-me do livro').",
    resolucao: "Verbos 'aspirar' (almejar), 'visar' (objetivar) e 'assistir' (presenciar) não aceitam o pronome 'lhe' como complemento, exigindo 'a ele(s)/a ela(s)'.",
    regra: "Pagar/Perdoar = coisa (OD) / pessoa (OI); Esquecer/Lembrar = sem pronome (VTD) / com pronome (VTI + 'de')."
  },
  {
    id: "port-28",
    materia: "Língua Portuguesa",
    topico: "8. Regência verbal e nominal",
    regraTipo: "Regência Nominal (Substantivos, Adjetivos e Advérbios)",
    caso: "Verifique a regência nominal em: 'O ato é passível ______ anulação, compatível ______ a lei, acessível ______ todos e residente ______ Brasília.'",
    pergunta: "Qual sequência de preposições atende à norma padrão?",
    opcoes: [
      "de / com / a / em (residente EM Brasília — verbos/nomes de permanência como 'residir, morar, situado, sito, residente' regem preposição EM, não 'a').",
      "a / de / para / a",
      "de / a / com / a",
      "para / com / de / na"
    ],
    correta: 0,
    gatilho: "Passível DE; Compatível COM (ou A); Acessível A; Residente/Domiciliado/Situado EM.",
    resolucao: "Trocar 'residente na Rua X' por 'residente à Rua X' é erro clássico de regência nominal.",
    regra: "Passível DE | Compatível COM | Acessível A | Residente/Situado EM."
  },
  {
    id: "port-29",
    materia: "Língua Portuguesa",
    topico: "9. Emprego do sinal indicativo de crase",
    regraTipo: "Crase diante de 'Casa', 'Terra' e Pronomes Demonstrativos ('Aquele', 'A qual', 'A de')",
    caso: "Analise: (I) 'Voltou a casa cedo / Voltou à casa dos pais.' (II) 'Os marinheiros desceram a terra / Viajaram à terra natal.' (III) 'Esta norma é idêntica à que foi revogada e refere-se àquela portaria.'",
    pergunta: "Por que 'casa' e 'terra' não têm crase no primeiro exemplo de (I) e (II), mas têm no segundo, e por que há crase em (III)?",
    opcoes: [
      "'Casa' (lar próprio) e 'terra' (chão firme, oposto a bordo) sem especificador não admitem artigo (logo, sem crase); quando especificados ('casa dos pais', 'terra natal'), admitem artigo e recebem crase. Em (III), 'à que' = 'àquela que' (preposição 'a' de 'idêntica a' + pronome demonstrativo 'a' = 'aquela') e 'àquela' = preposição 'a' + pronome 'aquela'.",
      "'Casa' e 'terra' nunca levam crase mesmo especificadas.",
      "Não ocorre crase antes de 'aquele/aquela/aquilo'.",
      "Em 'à que foi revogada', 'a' é artigo definido feminino antes de 'que'."
    ],
    correta: 0,
    gatilho: "1) Casa/Terra: sem especificador = sem crase; com especificador = com crase. 2) Aquele(s)/Aquela(s)/Aquilo: troque por 'a este(s)/a esta(s)/a isto' — se couber 'a', há crase ('refiro-me a esta' -> 'refiro-me àquela').",
    resolucao: "Em 'idêntica à que foi revogada', o 'a' antes de 'que' é pronome demonstrativo (= 'aquela'), fundido com a preposição 'a' exigida por 'idêntica'.",
    regra: "Casa/Terra especificada = crase; 'Aquele(a)/Aquilo' com preposição 'a' = 'àquele(a)/àquilo'; 'A + que' (= aquela que) com prep. 'a' = 'à que'."
  },
  {
    id: "port-30",
    materia: "Língua Portuguesa",
    topico: "9. Emprego do sinal indicativo de crase",
    regraTipo: "Crase em Locuções Femininas, Horas Exatas e Paralelismo Sintático",
    caso: "Analise: (I) 'A sessão ocorrerá das 14h às 16h.' (II) 'A sessão ocorrerá de 14h a 16h.' (III) 'O pagamento foi feito à vista, enquanto a entrega ocorreu a prazo.'",
    pergunta: "Por que (I) tem crase, (II) não tem crase e (III) tem crase apenas em 'à vista'?",
    opcoes: [
      "Pelo paralelismo sintático: 'das... às' combina artigo em ambos os polos (de + as -> das / a + as -> às), enquanto 'de... a' omite o artigo nos dois polos; em (III), 'à vista' é locução adverbial feminina (crase obrigatória), enquanto 'a prazo' tem núcleo masculino ('prazo', sem crase).",
      "Em (II), o correto seria 'de 14h às 16h'.",
      "Em (III), 'a prazo' deveria ter crase por analogia a 'à vista'.",
      "Horas exatas nunca levam acento grave."
    ],
    correta: 0,
    gatilho: "Paralelismo: 'de... a' (sem crase) vs. 'da... à' / 'das... às' (com crase). Locuções adverbiais/prepositivas/conjuntivas de núcleo feminino levam crase ('à vista, às vezes, à medida que, à proporção que, à noite, à toa').",
    resolucao: "Atenção às locuções conjuntivas proporcionais: 'à medida que' e 'à proporção que' têm crase; já 'na medida em que' (causal) não tem crase!",
    regra: "Paralelismo: de... a | da... à. Locuções femininas = crase ('à vista, à medida que'); 'a prazo' (masculino) = sem crase."
  },
  {
    id: "port-31",
    materia: "Língua Portuguesa",
    topico: "10. Reescritura de frases e substituição de palavras ou trechos",
    regraTipo: "Manutenção de Correção Gramatical e Sentido Original (Equivalência Semântica)",
    caso: "Frase original: 'Conquanto a arrecadação tenha crescido no trimestre, o déficit primário persistiu.'",
    pergunta: "Qual reescritura preserva integralmente o sentido original e a correção gramatical?",
    opcoes: [
      "Ainda que a arrecadação tenha crescido no trimestre, o déficit primário persistiu (ou: A arrecadação cresceu no trimestre, contudo o déficit primário persistiu).",
      "Porquanto a arrecadação cresceu no trimestre, o déficit primário persistiu.",
      "À medida que a arrecadação cresceu no trimestre, o déficit primário persistiu.",
      "Contanto que a arrecadação cresça no trimestre, o déficit primário persistirá."
    ],
    correta: 0,
    gatilho: "CONQUANTO = concessão ('embora / ainda que'); PORQUANTO = causa ('porque / visto que'); CONTANTO QUE = condição ('desde que').",
    resolucao: "A troca entre 'conquanto' (concessiva), 'porquanto' (causal) e 'contanto que' (condicional) é uma das pegadinhas clássicas de reescritura.",
    regra: "Conquanto = embora (concessão); Porquanto = porque (causa); Contanto que = desde que (condição)."
  },
  {
    id: "port-32",
    materia: "Língua Portuguesa",
    topico: "10. Reescritura de frases e substituição de palavras ou trechos",
    regraTipo: "Variação Linguística e Adequação de Registro (Formal vs. Informal)",
    caso: "Trecho de minuta técnica: 'A gente viu que os contribuintes não mandaram os papéis no prazo certo e aí o sistema bloqueou o CNPJ deles.'",
    pergunta: "Qual reescritura adequa o trecho ao registro formal culto exigido em documentos públicos sem alterar o conteúdo factual?",
    opcoes: [
      "Constatou-se que os contribuintes não apresentaram a documentação no prazo regulamentar, razão pela qual o sistema suspendeu a inscrição no CNPJ.",
      "Vimos que a galera não entregou a papelada a tempo e o sistema travou o CNPJ.",
      "Constatou-se de que os contribuintes não entregaram os documentos, onde o sistema bloqueou o CNPJ.",
      "Foi constatado pelos auditores que houveram atrasos na entrega e o CNPJ foram bloqueados."
    ],
    correta: 0,
    gatilho: "Registro formal evita coloquialismos ('a gente', 'aí', 'papéis'), queísmo/dequeísmo ('constatou-se de que'), uso improprio de 'onde' e erros de concordância ('houveram').",
    resolucao: "A adequação vocabular e sintática mantém impessoalidade, precisão lexical e norma gramatical.",
    regra: "Reescritura formal = impessoalidade + precisão lexical + correção sintática sem perda de sentido."
  },
  {
    id: "port-33",
    materia: "Língua Portuguesa",
    topico: "1. Semântica e Figuras de Linguagem",
    regraTipo: "Polissemia, Denotação vs. Conotação e Principais Figuras de Linguagem",
    caso: "Identifique os recursos expressivos em: (I) 'O Fisco fechou o cerco contra os sonegadores.' (II) 'O contribuinte faltou com a verdade na declaração.' (III) 'Quanto mais clara a norma, menor o litígio.'",
    pergunta: "Quais figuras/recursos aparecem em (I), (II) e (III), respectivamente?",
    opcoes: [
      "(I) Metáfora / sentido conotativo ('fechou o cerco' em sentido figurado de intensificar a fiscalização); (II) Eufemismo (suavização da expressão 'mentiu'); (III) Antítese / paralelismo semântico ('mais' × 'menor').",
      "(I) Hipérbole; (II) Pleonasmo vicioso; (III) Prosopopeia.",
      "(I) Metonímia; (II) Ironia; (III) Catacrese.",
      "Todas as três frases estão em sentido estritamente literal/denotativo."
    ],
    correta: 0,
    gatilho: "Eufemismo = suaviza expressão dura/desagradável ('faltar com a verdade' = mentir); Metáfora = comparação implícita/sentido figurado; Antítese = aproximação de ideias opostas.",
    resolucao: "Metonímia ocorre na substituição por contiguidade (ex.: 'ler Machado de Assis' = obra pelo autor; 'o Planalto decidiu' = lugar pela instituição).",
    regra: "Eufemismo = suaviza; Metáfora = sentido figurado; Metonímia = parte pelo todo/autor pela obra; Antítese = opostos."
  },
  {
    id: "port-34",
    materia: "Língua Portuguesa",
    topico: "11. Redação Oficial (Manual de Redação da Presidência da República)",
    regraTipo: "Atributos da Redação Oficial e Padrão Ofício (Estrutura e Identificação)",
    caso: "De acordo com a 3ª edição do Manual de Redação da Presidência da República (MRPR), unificaram-se o ofício, o aviso e o memorando no chamado 'padrão ofício'.",
    pergunta: "Quais são os atributos essenciais da redação oficial segundo o MRPR e como funciona a numeração/identificação do expediente?",
    opcoes: [
      "Atributos: clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, e uso da norma padrão da língua portuguesa. Na identificação do expediente, indica-se o tipo (OFÍCIO), número, ano e siglas das unidades hierárquicas (do menor para o maior órgão/unidade, separados por barra: ex. OFÍCIO Nº 12/2026/DIVISÃO/DELEGACIA/RFB).",
      "Os expedientes internos continuam chamando-se obrigatoriamente 'Memorando' e os entre Ministros 'Aviso' com formatos distintos.",
      "A redação oficial admite linguagem coloquial e impressões pessoais do signatário.",
      "O campo 'Assunto:' foi extinto do padrão ofício."
    ],
    correta: 0,
    gatilho: "MRPR (3ª ed.): extinguiu a distinção formal entre aviso, ofício e memorando — todos seguem o PADRÃO OFÍCIO (tipo + nº + ano + siglas das unidades, da menor para a maior).",
    resolucao: "Os 7 atributos da redação oficial no MRPR são: clareza e precisão, objetividade, concisão, coesão e coerência, impessoalidade, formalidade e padronização, e norma padrão.",
    regra: "MRPR: Aviso, Ofício e Memorando foram unificados no Padrão Ofício; unidades vão da menor para a maior."
  },
  {
    id: "port-35",
    materia: "Língua Portuguesa",
    topico: "11. Redação Oficial (Manual de Redação da Presidência da República)",
    regraTipo: "Emprego de 'Vossa' vs. 'Sua', 'Doutor' e Grafia de Datas e Horas Oficiais",
    caso: "Em um ofício oficial, o redator menciona o Ministro de Estado em terceira pessoa no texto ('Informamos que ______ comparecerá à solenidade') e registra a data por extenso no cabeçalho de local e data.",
    pergunta: "Qual pronome completa a referência indireta e como se grafa corretamente o local e data no padrão ofício?",
    opcoes: [
      "'Sua Excelência' (usa-se 'Vossa' ao falar COM a autoridade; usa-se 'Sua' ao falar SOBRE a autoridade) e 'Brasília, 1º de março de 2026.' (apenas o primeiro dia do mês leva ordinal '1º'; os demais usam cardinal '2 de março'; meses com inicial minúscula e ponto final após o ano).",
      "'Vossa Excelência' e 'Brasília, 01 de Março de 2026'.",
      "'Sua Senhoria' e 'Brasília, 2º de março de 2026'.",
      "Deve-se colocar ponto final após o fecho ('Respeitosamente.')."
    ],
    correta: 0,
    gatilho: "Falar COM = Vossa; Falar DE/SOBRE = Sua. Dia do mês: '1º de...' (ordinal só no dia 1) e '2 de...' (cardinal nos demais), mês em minúscula, ponto final no ano. Fecho leva VÍRGULA ('Respeitosamente,' / 'Atenciosamente,').",
    resolucao: "O título 'Doutor' não é forma de tratamento, mas título acadêmico — emprega-se apenas em comunicações dirigidas a pessoas que tenham obtido o grau de doutor por defesa de tese.",
    regra: "COM = Vossa / SOBRE = Sua; Data = '1º de maio de 2026.' (minúscula no mês, ponto final); Fecho = vírgula."
  }
,{
    id: "port-36",
    materia: "Língua Portuguesa",
    topico: "1. Compreensão e interpretação de textos",
    regraTipo: "Pressupostos e Subentendidos (Sentido Implícito na Língua)",
    caso: "Frase: 'Mesmo após a alteração da norma, o contribuinte continuou recolhendo o tributo no vencimento original.'",
    pergunta: "Qual informação implícita (pressuposto) é ativada pelo verbo 'continuou' e pela expressão 'Mesmo após'?",
    opcoes: [
      "Pressupõe-se que, antes da alteração da norma, o contribuinte já recolhia o tributo no vencimento original, e que a alteração normativa não o impediu de manter essa conduta.",
      "Pressupõe-se que o contribuinte nunca havia recolhido o tributo antes.",
      "Pressupõe-se que o vencimento original foi extinto pela nova norma.",
      "Não há qualquer sentido implícito na frase."
    ],
    correta: 0,
    gatilho: "Verbos de continuidade ('continuar', 'permanecer', 'manter') pressupõem estado ou prática anterior idêntica; advérbios/locuções como 'ainda', 'já', 'também' e 'mesmo' carregam pressupostos semânticos.",
    resolucao: "Bancas de concurso exploram pressupostos marcados lexicalmente porque o texto sugere algo sem afirmá-lo diretamente como tese principal.",
    regra: "Continuar/manter = pressupõe prática anterior; 'Mesmo após' = pressupõe ocorrência do fato posterior apesar do marco anterior."
  },
  {
    id: "port-37",
    materia: "Língua Portuguesa",
    topico: "4. Emprego de classes de palavras",
    regraTipo: "Emprego de 'Mal' vs. 'Mau', 'A fim' vs. 'Afim' e 'Senão' vs. 'Se não'",
    caso: "Complete: 'O parecer foi ______ redigido, mas o auditor não tinha ______ interesse em protelar o caso; ______ houver prova idônea, o lançamento será revisto, ______ será mantido.'",
    pergunta: "Qual sequência preenche corretamente as quatro lacunas?",
    opcoes: [
      "mal / mau / Se não / senão",
      "mau / mal / senão / Se não",
      "mal / mal / Se não / se não",
      "mau / mau / senão / senão"
    ],
    correta: 0,
    gatilho: "Mal (advérbio/substantivo) opõe-se a BEM; Mau (adjetivo) opõe-se a BOM ('mau interesse' -> 'bom interesse'). 'Se não' = condicional negativa ('caso não'); 'senão' (junto) = 'do contrário / a não ser / mas sim'.",
    resolucao: "Lembre também: 'a fim de' (separado) = finalidade ('para'); 'afim' (junto) = semelhante/parentesco ('assuntos afins').",
    regra: "Mal (oposto de bem) ≠ Mau (oposto de bom). Se não ('caso não') ≠ Senão ('do contrário / mas sim')."
  },
  {
    id: "port-38",
    materia: "Língua Portuguesa",
    topico: "5. Sintaxe da oração e do período",
    regraTipo: "Predicação Verbal e Predicativo do Sujeito vs. Predicativo do Objeto",
    caso: "Analise: (I) 'Os fiscais chegaram exaustos após a operação.' (II) 'A comissão julgou procedente a impugnação.'",
    pergunta: "Como se classificam 'exaustos' em (I) e 'procedente' em (II)?",
    opcoes: [
      "(I) 'Exaustos' é predicativo do sujeito (atribui estado a 'Os fiscais' junto a verbo de movimento/estado — 'chegaram'); (II) 'procedente' é predicativo do objeto direto (atribui estado/qualidade ao objeto 'a impugnação' após 'julgou').",
      "Ambos são adjuntos adverbiais de modo.",
      "(I) é predicativo do objeto; (II) é adjunto adnominal integrado ao núcleo do sujeito.",
      "Em (I), 'chegaram' é verbo de ligação típico."
    ],
    correta: 0,
    gatilho: "Predicativo do sujeito qualifica o sujeito (ex.: 'Os fiscais chegaram exaustos'); predicativo do objeto qualifica o objeto (ex.: 'Consideraram a medida urgente').",
    resolucao: "Verbos normalmente intransitivos ou transitivos podem funcionar como verbos predicativos acompanhados de predicativo quando expressam estado concomitante ao processo verbal.",
    regra: "Predicativo do sujeito = qualifica o sujeito; Predicativo do objeto = qualifica o objeto."
  },
  {
    id: "port-39",
    materia: "Língua Portuguesa",
    topico: "7. Concordância verbal e nominal",
    regraTipo: "Concordância Nominal com 'Só', 'Menos', 'Alerta' e Expressões 'É proibido / É necessário'",
    caso: "Analise: (I) 'Eles ficaram sós na sala.' vs. 'Eles só estudam à noite.' (II) 'É proibida bebida alcoólica no recinto.' vs. 'É proibido entrada de estranhos.'",
    pergunta: "Qual é a diferença gramatical entre 'sós' e 'só' em (I), e entre 'proibida' e 'proibido' em (II)?",
    opcoes: [
      "Em (I), 'sós' = 'sozinhos' (adjetivo, concorda com 'Eles'), enquanto 'só' = 'somente/apenas' (advérbio, invariável). Em (II), 'É proibida bebida...' tem substantivo feminino precedido de determinante implícito/definido (ou regência que admite concordância com o núcleo feminino quando determinado), enquanto 'É proibido entrada...' sem determinante mantém o masculino neutro invariável (regra clássica: sem artigo/pronome/numeral -> masculino invariável 'é proibido/necessário/bom').",
      "Em (I), 'sós' é advérbio e 'só' é adjetivo.",
      "Em (II), 'É proibido' nunca varia em gênero ou número mesmo com artigo definido ('É proibida a entrada').",
      "'Menos' varia para 'menas' diante de substantivos femininos."
    ],
    correta: 0,
    gatilho: "Regra clássica de 'é proibido / é bom / é necessário': SEM determinante diante do substantivo -> fica no masculino singular ('é proibido entrada'); COM determinante ('a/uma/essa') -> concorda ('é proibida a entrada').",
    resolucao: "A palavra 'menos' é sempre advérbio e nunca varia ('menos receitas', 'menos pessoas').",
    regra: "'É bom/proibido/necessário': sem determinante = masculino singular; com determinante = concorda."
  },
  {
    id: "port-40",
    materia: "Língua Portuguesa",
    topico: "10. Reescritura de frases e substituição de palavras ou trechos",
    regraTipo: "Estrutura Argumentativa e Conectivos de Conclusão e Explicação",
    caso: "Trecho: 'O contribuinte recolheu o tributo dentro do prazo legal; portanto, não incidiu multa moratória.'",
    pergunta: "Qual conectivo pode substituir 'portanto' mantendo a relação lógico-semântica de conclusão, e qual conectivo alteraria essa relação?",
    opcoes: [
      "Mantêm a conclusão: 'logo', 'por conseguinte', 'assim', 'destarte', 'por isso'. Alteram a relação: 'porquanto' ou 'pois' (quando anteposto ao verbo, indica explicação/causa, não conclusão) ou 'todavia' (oposição).",
      "'Todavia' e 'contudo' mantêm a conclusão.",
      "'Embora' e 'conquanto' mantêm a conclusão.",
      "Nenhum conectivo pode substituir 'portanto' sem erro sintático."
    ],
    correta: 0,
    gatilho: "Conclusivos: logo, portanto, por conseguinte, assim, destarte, então, pois (quando posposto ao verbo, ex.: 'não incidiu, pois, multa').",
    resolucao: "A posição de 'pois' importa muito em provas: posposto ao verbo é conclusivo; anteposto ao verbo é explicativo/causal.",
    regra: "Conclusivos: logo, portanto, por conseguinte, assim, destarte. 'Pois' posposto = conclusivo; anteposto = explicativo/causal."
  }
