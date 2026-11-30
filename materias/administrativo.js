window.CASOS_ADMINISTRATIVO = [
  // =========================================================================
  // 1 E 2. PRINCÍPIOS BÁSICOS E PODERES ADMINISTRATIVOS
  // =========================================================================
  {
    id: "adm-1",
    materia: "Direito Administrativo",
    topico: "1. Administração pública: princípios básicos",
    regraTipo: "Legalidade Administrativa vs. Legalidade Privada e Princípio da Impessoalidade",
    caso: "Um gestor público concede incentivo administrativo não previsto em lei alegando que a lei não o proibiu; em paralelo, publica informativo oficial destacando seu nome e símbolo pessoal nas obras realizadas.",
    pergunta: "Quais princípios administrativos foram violados em cada conduta, respectivamente?",
    opcoes: [
      "Legalidade estrita (na Administração Pública só é lícito fazer o que a lei autoriza) e Impessoalidade (vedação à promoção pessoal de autoridades, art. 37, § 1º).",
      "Eficiência e Continuidade do serviço público.",
      "Autotutela e Razoabilidade.",
      "Hierarquia e Sigilo funcional."
    ],
    correta: 0,
    gatilho: "Particular = pode tudo que a lei não proíbe; Administrador = só pode o que a lei autoriza ou determina. Publicidade oficial com nome/símbolo pessoal = viola Impessoalidade.",
    resolucao: "O art. 37, § 1º da CF/88 proíbe nomes, símbolos ou imagens que caracterizem promoção pessoal em publicidade oficial, concretizando a impessoalidade.",
    regra: "Legalidade pública = agir apenas secundum legem (conforme a lei); Publicidade oficial = caráter educativo/informativo, vedada promoção pessoal (Impessoalidade)."
  },
  {
    id: "adm-2",
    materia: "Direito Administrativo",
    topico: "2. Poderes administrativos (Hierárquico, Disciplinar, Regulamentar, Polícia e Abuso)",
    regraTipo: "Poder Disciplinar vs. Poder de Polícia e Delegação do Poder de Polícia",
    caso: "Analise duas situações: (I) A Receita Federal aplica multa administrativa a um importador particular que descumpriu regra aduaneira; (II) A corregedoria aplica suspensão a um servidor que violou dever funcional.",
    pergunta: "Quais poderes administrativos fundamentam (I) e (II), respectivamente, e o ciclo do poder de polícia pode ser delegado a estatal de direito privado?",
    opcoes: [
      "(I) Poder de Polícia (supremacia geral sobre particulares); (II) Poder Disciplinar (vínculo específico funcional). Segundo o STF, o ciclo de polícia (consentimento, fiscalização e sanção) pode ser delegado a estatais de capital majoritariamente público em regime não concorrencial, vedada apenas a legislação.",
      "(I) Poder Hierárquico; (II) Poder Regulamentar.",
      "(I) Poder Disciplinar; (II) Poder de Polícia.",
      "Nenhum ato de polícia pode ser delegado a pessoa jurídica de direito privado integrante da Administração Indireta."
    ],
    correta: 0,
    gatilho: "Multa a particular sem vínculo específico = Poder de Polícia (atributos: discricionariedade, autoexecutoriedade e coercibilidade — DAC). Punição a servidor ou contratado = Poder Disciplinar.",
    resolucao: "O STF (Tema 532) admitiu a delegação de consentimento, fiscalização e sanção do poder de polícia a empresas públicas/SEM prestadoras de serviço público exclusivo e sem intuito lucrativo, mantendo indelegável a ordem/legislação.",
    regra: "Poder de Polícia = restringe particulares em prol do interesse público (atributos DAC); Poder Disciplinar = apura e pune infrações de quem tem vínculo específico."
  },
  {
    id: "adm-3",
    materia: "Direito Administrativo",
    topico: "2.5 Uso e abuso do poder",
    regraTipo: "Excesso de Poder vs. Desvio de Poder (Finalidade)",
    caso: "Um chefe de repartição remove um servidor de ofício para localidade distante não por necessidade do serviço, mas para puni-lo informalmente por desavença pessoal.",
    pergunta: "Qual espécie de abuso de poder está caracterizada nessa remoção?",
    opcoes: [
      "Desvio de poder (ou desvio de finalidade) — o agente atua dentro de sua competência formal, mas busca finalidade diversa do interesse público previsto na lei (vício insanável).",
      "Excesso de poder — vício exclusivo de incompetência territorial.",
      "Exercício regular do poder hierárquico.",
      "Vício de forma convalidável."
    ],
    correta: 0,
    gatilho: "Excesso de poder = vício de COMPETÊNCIA (vai além do que a lei autoriza); Desvio de poder = vício de FINALIDADE (usa competência válida para fim pessoal/punitivo disfarçado).",
    resolucao: "A remoção não tem caráter punitivo. Usar a remoção para punir configura desvio de finalidade, tornando o ato nulo (insanável).",
    regra: "Excesso de poder = vício na COMPETÊNCIA; Desvio de poder = vício na FINALIDADE (ambos geram nulidade)."
  },

  // =========================================================================
  // 3. ATO ADMINISTRATIVO
  // =========================================================================
  {
    id: "adm-4",
    materia: "Direito Administrativo",
    topico: "3. Ato administrativo (requisitos, atributos, anulação, revogação e convalidação)",
    regraTipo: "Elementos/Requisitos (CO-FI-FO-MO-OB) e Convalidação",
    caso: "Um ato administrativo discricionário foi praticado por agente incompetente (competência não exclusiva) e sem observância de forma não essencial à validade do ato, mas atendeu plenamente ao interesse público.",
    pergunta: "Esse ato administrativo pode ser convalidado pela Administração?",
    opcoes: [
      "Sim — vícios sanáveis de competência (não exclusiva) e de forma (não essencial) admitem convalidação (efeitos ex tunc), desde que não causem lesão ao interesse público nem prejuízo a terceiros (art. 55 da Lei 9.784/99).",
      "Não, pois todo vício no ato administrativo obriga à anulação.",
      "Não, pois finalidade, motivo e objeto são os únicos elementos convalidáveis.",
      "Sim, por meio de revogação com efeitos ex nunc."
    ],
    correta: 0,
    gatilho: "Convalidação (FO-CO): só cabe em vício de FORMA (não essencial) e COMPETÊNCIA (não exclusiva). Vícios de Finalidade, Motivo e Objeto são insanáveis.",
    resolucao: "Competência não exclusiva (ratificação) e forma não essencial podem ser sanadas retroativamente (ex tunc) pela Administração.",
    regra: "Convalidação (FO-CO) = Forma não essencial + Competência não exclusiva (efeito ex tunc); FI-MO-OB = insanáveis."
  },
  {
    id: "adm-5",
    materia: "Direito Administrativo",
    topico: "3.2 Anulação, revogação e cassação",
    regraTipo: "Anulação vs. Revogação vs. Cassação (Efeitos e Competência)",
    caso: "Compare: (I) A Administração retira licença válida de funcionamento por motivo superveniente de conveniência e oportunidade; (II) A Administração invalida ato praticado em violação frontal à lei; (III) A Administração extingue licença porque o particular descumpriu as condições exigidas para sua manutenção.",
    pergunta: "Quais são os institutos de extinção do ato administrativo em I, II e III, respectivamente?",
    opcoes: [
      "(I) Revogação (efeito ex nunc, privativa da Administração); (II) Anulação (efeito ex tunc, pela Administração ou Judiciário); (III) Cassação (descumprimento pelo beneficiário).",
      "(I) Anulação; (II) Revogação; (III) Caducidade.",
      "(I) Cassação; (II) Convalidação; (III) Revogação.",
      "(I) Revogação (efeito ex tunc); (II) Anulação (efeito ex nunc); (III) Contraposição."
    ],
    correta: 0,
    gatilho: "Revogação = mérito (conveniência/oportunidade), só Administração faz, efeito ex nunc; Anulação = ilegalidade, Administração (autotutela) ou Judiciário, efeito ex tunc; Cassação = beneficiário descumpre condição.",
    resolucao: "Atenção: não cabe revogação de atos vinculados, atos consumados, atos que geraram direito adquirido ou atos que integram procedimento já precluso.",
    regra: "Revogação = mérito -> ex nunc (só Administração); Anulação = ilegalidade -> ex tunc (Administração ou Judiciário); Cassação = culpa do beneficiário."
  },

  // =========================================================================
  // 4, 5 E 6. ORGANIZAÇÃO ADMINISTRATIVA, CONSÓRCIOS PÚBLICOS E ÓRGÃOS PÚBLICOS
  // =========================================================================
  {
    id: "adm-6",
    materia: "Direito Administrativo",
    topico: "4. Organização administrativa (Direta, Indireta, Autarquias, Fundações, EP e SEM)",
    regraTipo: "Desconcentração vs. Descentralização e Regime das Estatais (EP e SEM)",
    caso: "A União cria uma Secretaria interna dentro do Ministério da Fazenda (sem personalidade jurídica própria) e, paralelamente, autoriza por lei a criação de uma Empresa Pública com capital 100% público e personalidade jurídica de direito privado.",
    pergunta: "Quais fenômenos administrativos ocorreram, e qual é a competência judicial para julgar ações contra essa Empresa Pública federal?",
    opcoes: [
      "Criação de Secretaria = Desconcentração (criação de órgão por hierarquia); Criação de Empresa Pública = Descentralização por outorga/serviço (criação de entidade com personalidade própria). Ações contra Empresa Pública federal tramitam na Justiça Federal (art. 109, I CF), enquanto Sociedades de Economia Mista federais tramitam na Justiça Estadual (Súmula 556 STF).",
      "Ambos são exemplos de desconcentração; EP e SEM federais são julgadas na Justiça Federal.",
      "EP tem personalidade jurídica de direito público e SEM tem de direito privado.",
      "EP admite capital privado minoritário de até 49%."
    ],
    correta: 0,
    gatilho: "Desconcentração = cria ÓRGÃO (sem personalidade jurídica, com hierarquia); Descentralização = cria ENTIDADE (com personalidade jurídica própria, sem hierarquia — há tutela/controle finalístico).",
    resolucao: "EP tem capital 100% público (qualquer forma societária) e foro na Justiça Federal; SEM tem capital misto (maioria votante pública, obrigatoriamente S.A.) e foro na Justiça Estadual.",
    regra: "Desconcentração = Órgão (com hierarquia); Descentralização = Entidade (controle finalístico/tutela). EP federal = Justiça Federal; SEM federal = Justiça Estadual."
  },
  {
    id: "adm-7",
    materia: "Direito Administrativo",
    topico: "5 e 6. Consórcios públicos (Lei 11.107/2005) e Órgãos públicos",
    regraTipo: "Natureza dos Consórcios Públicos e Classificação dos Órgãos",
    caso: "Três Municípios firmam protocolo de intenções ratificado por lei para constituir um consórcio público com personalidade jurídica de direito público; além disso, discute-se a capacidade processual de órgãos públicos independentes (como Câmaras Municipais).",
    pergunta: "Qual natureza jurídica assume o consórcio público de direito público, e órgãos públicos têm personalidade jurídica?",
    opcoes: [
      "Assume natureza de Associação Pública, integrando a Administração Indireta de todos os entes consorciados (autarquia interfederativa); órgãos públicos NÃO têm personalidade jurídica, embora órgãos independentes/autônomos tenham capacidade judiciária excepcional para defender suas prerrogativas institucionais.",
      "Assume natureza de Sociedade de Economia Mista; órgãos públicos têm personalidade jurídica própria.",
      "Consórcios públicos integram apenas a Administração Direta da União.",
      "Órgãos públicos nunca podem estar em juízo sob nenhuma hipótese."
    ],
    correta: 0,
    gatilho: "Consórcio público de direito público = Associação Pública (espécie de autarquia multifederada, integra a Adm. Indireta de todos os entes). Órgão = sem personalidade jurídica (Teoria do Órgão/Imputação Volitiva de Otto Gierke).",
    resolucao: "Pela Teoria do Órgão, a vontade do agente público é imputada diretamente à pessoa jurídica a que o órgão pertence.",
    regra: "Consórcio de direito público = Associação Pública (Adm. Indireta de todos os entes); Órgão = sem personalidade jurídica (Teoria da Imputação Volitiva)."
  },

  // =========================================================================
  // 7 E 8. SERVIDORES PÚBLICOS E LEI Nº 8.112/1990
  // =========================================================================
  {
    id: "adm-8",
    materia: "Direito Administrativo",
    topico: "7 e 8.1 Lei nº 8.112/1990: Provimento, Vacância, Remoção e Redistribuição",
    regraTipo: "Formas de Provimento Derivado (Readaptação, Reversão, Reintegração, Recondução, Aproveitamento)",
    caso: "Analise: (I) Servidor estável tem sua demissão invalidada por decisão judicial e retorna ao cargo anterior com ressarcimento de todas as vantagens; (II) Servidor aposentado por invalidez tem os motivos da aposentadoria declarados insubsistentes por junta médica oficial e retorna à atividade; (III) Servidor estável inabilitado em estágio probatório de outro cargo retorna ao cargo anteriormente ocupado.",
    pergunta: "Quais são as formas de provimento em I, II e III, respectivamente?",
    opcoes: [
      "(I) Reintegração; (II) Reversão; (III) Recondução.",
      "(I) Recondução; (II) Readaptação; (III) Reversão.",
      "(I) Reversão; (II) Reintegração; (III) Aproveitamento.",
      "(I) Readaptação; (II) Reintegração; (III) Promoção."
    ],
    correta: 0,
    gatilho: "Reintegração = retorno do demitido invalidado; Reversão = retorno do aposentado (invalidez cessada ou interesse da Adm. em até 5 anos); Recondução = retorno do estável ao cargo anterior (por inabilitação em outro estágio ou reintegração do anterior ocupante).",
    resolucao: "Ainda: Readaptação = investidura em cargo compatível por limitação física/mental; Aproveitamento = retorno do servidor em disponibilidade.",
    regra: "Reintegração = volta da demissão; Reversão = volta da aposentadoria; Recondução = volta ao cargo antigo (estável); Readaptação = limitação física/mental."
  },
  {
    id: "adm-9",
    materia: "Direito Administrativo",
    topico: "8.1.3 e 8.1.4 Remoção vs. Redistribuição (Lei 8.112/1990)",
    regraTipo: "Distinção entre Remoção (deslocamento do servidor) e Redistribuição (deslocamento do cargo)",
    caso: "Um Analista-Tributário é deslocado de uma Delegacia da Receita Federal para outra dentro do mesmo quadro, mantendo seu cargo; em outra situação, o próprio cargo efetivo vago é deslocado de um órgão federal para outro órgão do mesmo Poder.",
    pergunta: "Qual instituto corresponde ao deslocamento do servidor e qual corresponde ao deslocamento do cargo?",
    opcoes: [
      "Deslocamento do servidor no âmbito do mesmo quadro = Remoção (de ofício, a pedido ou a pedido independentemente do interesse da Administração); Deslocamento do cargo efetivo (ocupado ou vago) para outro órgão/entidade do mesmo Poder = Redistribuição (sempre no interesse da Administração).",
      "Deslocamento do servidor = Redistribuição; Deslocamento do cargo = Remoção.",
      "Ambos exigem concordância prévia do servidor em qualquer hipótese.",
      "Redistribuição permite transferir cargo do Executivo para o Judiciário."
    ],
    correta: 0,
    gatilho: "Remoção = move o SERVIDOR (mesmo quadro); Redistribuição = move o CARGO (entre órgãos/entidades do MESMO Poder, sempre de ofício).",
    resolucao: "Remoção a pedido independente do interesse da Administração ocorre para acompanhar cônjuge deslocado no interesse da Adm., por motivo de saúde (junta médica) ou por processo seletivo.",
    regra: "Remoção = desloca SERVIDOR; Redistribuição = desloca CARGO (no mesmo Poder, interesse da Administração)."
  },
  {
    id: "adm-10",
    materia: "Direito Administrativo",
    topico: "8.3 e 8.4 Regime disciplinar, Penalidades e PAD (Lei 8.112/1990)",
    regraTipo: "Prescrição Disciplinar, Penalidades e Súmula Vinculante 5 (Defesa Técnica no PAD)",
    caso: "Em Processo Administrativo Disciplinar (PAD) conduzido por comissão de 3 servidores estáveis, apura-se infração punível com demissão. O servidor acusado opta por apresentar sua defesa escrita pessoalmente, sem constituir advogado.",
    pergunta: "Qual é o prazo prescricional da ação disciplinar para demissão, e a ausência de advogado no PAD gera nulidade?",
    opcoes: [
      "Prescrição em 5 anos (suspensão = 2 anos; advertência = 180 dias), contados da data em que o fato se tornou conhecido; e a falta de defesa técnica por advogado no PAD NÃO ofende a Constituição (Súmula Vinculante 5 do STF).",
      "Prescrição em 2 anos; ausência de advogado anula automaticamente o PAD.",
      "Prescrição em 5 anos contados da data da prática do fato, mesmo que desconhecido; advogado é obrigatório.",
      "A sindicância pode aplicar suspensão de até 90 dias."
    ],
    correta: 0,
    gatilho: "Prazos de prescrição na 8.112: Demissão/cassação/destituição = 5 anos; Suspensão = 2 anos; Advertência = 180 dias — contados do CONHECIMENTO do fato pela autoridade competente.",
    resolucao: "A sindicância só pode resultar em arquivamento, advertência ou suspensão de até 30 dias (acima de 30 dias exige PAD). Pela SV 5, advogado no PAD é facultativo.",
    regra: "Prescrição 8.112 (do conhecimento do fato): Advertência = 180d | Suspensão = 2a | Demissão = 5a. Sindicância = suspensão até 30d. SV 5 = advogado facultativo no PAD."
  },

  // =========================================================================
  // 9, 10 E 11. PROCESSO ADMINISTRATIVO (LEI 9.784/99), CONTROLE E RESPONSABILIDADE DO ESTADO
  // =========================================================================
  {
    id: "adm-11",
    materia: "Direito Administrativo",
    topico: "9. Processo administrativo (Lei nº 9.784/1999)",
    regraTipo: "Delegação, Avocação, Prazos Recursais e Decadência Administrativa (Art. 54)",
    caso: "Um órgão administrativo pretende delegar a edição de ato normativo e a decisão de recurso administrativo a subordinado; além disso, questiona-se o prazo decadencial para a Administração anular ato favorável a destinatário de boa-fé.",
    pergunta: "O que estabelece a Lei nº 9.784/1999 sobre essas delegações e sobre o prazo de anulação?",
    opcoes: [
      "É vedada a delegação de edição de atos de caráter normativo, decisão de recursos administrativos e matérias de competência exclusiva (art. 13); e o direito de anular atos favoráveis decai em 5 anos contados da prática do ato (ou da percepção do 1º pagamento, se efeitos patrimoniais contínuos), salvo comprovada má-fé.",
      "É permitida a delegação de decisão de recursos administrativos; o prazo de anulação é de 10 anos.",
      "A avocação é permitida entre órgãos sem subordinação hierárquica.",
      "O recurso administrativo tramita por no máximo 5 instâncias administrativas."
    ],
    correta: 0,
    gatilho: "Indelegáveis (art. 13 — CE-NO-RA): Competência Exclusiva, atos Normativos, decisão de Recursos Administrativos. Decadência art. 54 = 5 anos (salvo má-fé).",
    resolucao: "Na Lei 9.784/99, o recurso administrativo tem prazo de 10 dias (5 dias para reconsideração) e tramita no máximo por 3 instâncias administrativas, salvo disposição legal diversa.",
    regra: "Indelegáveis (CE-NO-RA): Competência Exclusiva, Normativos, Recursos. Decadência para anular ato favorável (boa-fé) = 5 anos."
  },
  {
    id: "adm-12",
    materia: "Direito Administrativo",
    topico: "10 e 11. Controle da Administração e Responsabilidade Extracontratual do Estado",
    regraTipo: "Responsabilidade Objetiva (Risco Administrativo) vs. Omissão Específica/Genérica",
    caso: "Um veículo oficial da Receita Federal, conduzido por servidor em serviço, colide com automóvel particular causando danos materiais; em outro caso, um cidadão sofre furto em via pública por alegada falha genérica de policiamento.",
    pergunta: "Como se configura a responsabilidade civil do Estado em cada situação segundo o art. 37, § 6º da CF/88 e o STF?",
    opcoes: [
      "Na colisão com veículo oficial (ação comissiva), aplica-se a responsabilidade objetiva sob a teoria do risco administrativo (independe de dolo/culpa do agente, admitindo excludentes como culpa exclusiva da vítima, caso fortuito/força maior e fato exclusivo de terceiro); na omissão genérica, exige-se comprovação de culpa administrativa (responsabilidade subjetiva / faute du service).",
      "Aplica-se a teoria do risco integral em ambas as situações, sem excludentes.",
      "A vítima deve processar diretamente o servidor motorista (STF admite ação direta contra o agente).",
      "O Estado responde objetivamente por toda e qualquer omissão genérica."
    ],
    correta: 0,
    gatilho: "Ação estatal (comissiva) = Objetiva (Risco Administrativo — admite excludentes). Omissão genérica = Subjetiva (culpa anônima). Omissão específica (ex.: detento sob custódia) = Objetiva. Ação da vítima = SOMENTE contra a PJ estatal (Tema 940 STF), cabendo ação regressiva contra o agente se houver dolo ou culpa.",
    resolucao: "Risco integral só se aplica em hipóteses excepcionalíssimas (dano nuclear, dano ambiental, atentado terrorista em aeronave).",
    regra: "Art. 37, § 6º: PJ pública e privada prestadora de serviço público = Responsabilidade Objetiva (Risco Administrativo); Ação da vítima = só contra a PJ; Regresso = exige dolo/culpa do agente."
  },

  // =========================================================================
  // 12 E 13. IMPROBIDADE ADMINISTRATIVA (LEI 8.429/92) E LICITAÇÕES (LEI 14.133/21)
  // =========================================================================
  {
    id: "adm-13",
    materia: "Direito Administrativo",
    topico: "12. Improbidade Administrativa (Lei nº 8.429/1992 atualizada)",
    regraTipo: "Exigência de Dolo Específico, Tipicidade e Prescrição (Lei 14.230/2021)",
    caso: "Um agente público comete erro grosseiro meramente culposo na gestão de contrato, sem intenção de obter vantagem indevida nem de violar princípios administrativos com fim ilícito.",
    pergunta: "Após a reforma da Lei nº 14.230/2021 na Lei de Improbidade Administrativa (LIA), essa conduta meramente culposa configura ato de improbidade?",
    opcoes: [
      "Não — a LIA exige dolo específico (vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 ou 11), não havendo mais improbidade culposa; além disso, o rol do art. 11 (violação a princípios) tornou-se taxativo.",
      "Sim, pois atos que causam lesão ao erário continuam puníveis na modalidade culposa.",
      "Sim, desde que o Ministério Público comprove culpa leve.",
      "Não, porque agentes públicos estatutários não respondem por improbidade."
    ],
    correta: 0,
    gatilho: "Reforma da LIA: (1) Acabou a improbidade culposa (exige DOLO específico em todos os tipos); (2) Art. 9º (enriquecimento ilícito) e art. 10 (prejuízo ao erário) = rol exemplificativo; Art. 11 (princípios) = rol TAXATIVO; (3) Prescrição geral = 8 anos a partir da ocorrência do fato (ou término do mandato).",
    resolucao: "Mera voluntariedade do agente não basta: exige-se dolo específico voltado ao resultado ilícito tipificado.",
    regra: "LIA atual: Dolo específico obrigatório (zero culpa); Art. 11 = taxativo; Prescrição = 8 anos do fato (interrompida pelo ajuizamento, reiniciando pela metade = 4 anos)."
  },
  {
    id: "adm-14",
    materia: "Direito Administrativo",
    topico: "13. Lei de Licitações e Contratos (Lei nº 14.133/2021)",
    regraTipo: "Modalidades de Licitação, Contratação Direta (Dispensa vs. Inexigibilidade) e Rito",
    caso: "A Receita Federal precisa contratar: (I) bens e serviços comuns com padrões objetivamente definidos no edital; (II) profissional do setor artístico consagrado pela crítica especializada; (III) obra comum de engenharia de R$ 80.000,00.",
    pergunta: "Qual solução da Lei nº 14.133/2021 aplica-se a I, II e III, respectivamente?",
    opcoes: [
      "(I) Pregão (obrigatório para bens e serviços comuns, vedado para obras); (II) Inexigibilidade de licitação (inviabilidade de competição, art. 74); (III) Dispensa de licitação em razão do baixo valor (art. 75, I).",
      "(I) Concorrência obrigatória; (II) Dispensa de licitação; (III) Tomada de preços.",
      "(I) Diálogo competitivo; (II) Leilão; (III) Convite.",
      "(I) Pregão; (II) Dispensa; (III) Inexigibilidade."
    ],
    correta: 0,
    gatilho: "Lei 14.133/21: 5 modalidades (Pregão, Concorrência, Concurso, Leilão, Diálogo Competitivo — extinguiram-se Tomada de Preços e Convite). Rito ordinário: Preparatória -> Divulgação do edital -> Apresentação de propostas/lances -> Julgamento -> Habilitação -> Recursal -> Homologação.",
    resolucao: "Inexigibilidade (art. 74) = competição inviável (rol exemplificativo: fornecedor exclusivo, artista consagrado, serviço técnico especializado de natureza predominantemente intelectual com notória especialização). Dispensa (art. 75) = competição viável, mas lei autoriza não licitar (rol taxativo).",
    regra: "14.133/21: Bens/serviços comuns = Pregão; Inviabilidade de competição = Inexigibilidade (rol exemplificativo); Baixo valor/emergência = Dispensa (rol taxativo)."
  },

  // =========================================================================
  // 14, 15 E 16. SERVIÇOS PÚBLICOS, BENS PÚBLICOS E INTERVENÇÃO NA PROPRIEDADE
  // =========================================================================
  {
    id: "adm-15",
    materia: "Direito Administrativo",
    topico: "14. Serviços públicos e Delegação (Concessão, Permissão e Autorização)",
    regraTipo: "Concessão vs. Permissão vs. Autorização (Lei nº 8.987/1995 e CF art. 175)",
    caso: "A União pretende delegar serviço público precedido de obra pública a pessoa jurídica ou consórcio de empresas mediante licitação na modalidade concorrência ou diálogo competitivo.",
    pergunta: "Qual instrumento de delegação corresponde a esse modelo e como ele difere da permissão de serviço público?",
    opcoes: [
      "Concessão de serviço público (contrato bilateral, prazo determinado, somente PJ ou consórcio, licitação por concorrência ou diálogo competitivo); já a Permissão é contrato de adesão com precariedade, admite pessoa física ou jurídica e aceita qualquer modalidade licitatória.",
      "Autorização de serviço público, que dispensa licitação e gera direito adquirido perpétuo.",
      "Concessão admite pessoa física isolada sem licitação.",
      "Permissão é ato unilateral sem natureza contratual na Lei 8.987/95."
    ],
    correta: 0,
    gatilho: "Concessão = contrato bilateral + só PJ/consórcio + Concorrência ou Diálogo Competitivo. Permissão (Lei 8.987/95) = contrato de adesão precário + PF ou PJ + qualquer modalidade de licitação.",
    resolucao: "Extinção da concessão: advento do termo contratual, encampação (interesse público, exige lei autorizativa específica e indenização prévia), caducidade (inexecução pelo concessionário), rescisão (iniciativa do concessionário via judicial), anulação (ilegalidade) e falência.",
    regra: "Encampação = retomada por interesse público (lei específica + indenização prévia); Caducidade = descumprimento pela concessionária."
  },
  {
    id: "adm-16",
    materia: "Direito Administrativo",
    topico: "15. Bens públicos (Classificação, Regime Jurídico e Uso por Terceiros)",
    regraTipo: "Classificação dos Bens Públicos, Alienação e Uso Privativo (Autorização, Permissão, Concessão)",
    caso: "Um prédio onde funciona uma repartição da Receita Federal é desativado definitivamente e desafetado por lei para posterior venda; em outro ponto, um particular solicita uso privativo de espaço público por prazo certo e com maior estabilidade para instalar quiosque estruturado.",
    pergunta: "Como se classificava o prédio antes e depois da desafetação, quais são os atributos dos bens públicos, e qual instrumento confere maior estabilidade ao uso privativo?",
    opcoes: [
      "Antes = Bem de uso especial; Após desafetação = Bem dominical (único alienável, observados requisitos legais); Atributos: inalienabilidade condicionada, impenhorabilidade, imprescritibilidade (não sofrem usucapião) e não onerabilidade. Maior estabilidade de uso = Concessão de uso (contrato administrativo).",
      "Antes = Bem de uso comum do povo; Após desafetação = Bem de uso especial; Bens dominicais podem ser adquiridos por usucapião.",
      "Todos os bens públicos podem ser penhorados em execução fiscal.",
      "Autorização de uso é contrato bilateral com indenização obrigatória na revogação."
    ],
    correta: 0,
    gatilho: "Uso comum (ruas, praças, mares) e Uso especial (prédios públicos, viaturas) = afetados (inalienáveis). Dominicais (terras devolutas, prédios desativados) = desafetados (alienáveis na forma da lei). Nenhum bem público sofre usucapião.",
    resolucao: "Uso privativo por terceiros (ordem crescente de estabilidade): Autorização de uso (interesse predominante do particular, ato unilateral precário) -> Permissão de uso (interesse público/coletivo, ato unilateral precário) -> Concessão de uso (contrato bilateral com prazo).",
    regra: "Bens públicos = Imprescritíveis (sem usucapião), Impenhoráveis e Não oneráveis; Dominicais = desafetados (alienáveis)."
  },
  {
    id: "adm-17",
    materia: "Direito Administrativo",
    topico: "16. Intervenção do Estado na propriedade",
    regraTipo: "Desapropriação, Servidão, Tombamento, Requisição, Ocupação e Limitação Administrativa",
    caso: "Analise três intervenções estatais: (I) O Estado impõe restrição geral, abstrata e gratuita a todos os proprietários urbanos proibindo construções acima de determinado gabarito; (II) A União instala torres de transmissão de energia atravessando faixa de imóvel rural particular; (III) Em situação de enchente iminente, a autoridade ocupa temporariamente imóvel particular para abrigar desabrigados.",
    pergunta: "Quais são as modalidades de intervenção em I, II e III, respectivamente, e quando cabe indenização?",
    opcoes: [
      "(I) Limitação administrativa (caráter geral, sem indenização); (II) Servidão administrativa (ônus real sobre bem específico, indenização apenas se houver prejuízo); (III) Requisição administrativa (perigo público iminente, indenização ulterior se houver dano, art. 5º, XXV CF).",
      "(I) Servidão administrativa; (II) Tombamento; (III) Desapropriação.",
      "Todas exigem indenização prévia e em dinheiro antes da intervenção.",
      "(I) Ocupação temporária; (II) Limitação administrativa; (III) Tombamento."
    ],
    correta: 0,
    gatilho: "Restrição geral e gratuita = Limitação administrativa; Ônus real perpétuo para serviço público (ex.: passagem de fios/dutos) = Servidão; Perigo público iminente = Requisição (indenização ulterior se houver dano); Apoio a obra pública = Ocupação temporária; Patrimônio histórico/cultural = Tombamento.",
    resolucao: "A desapropriação (supressão da propriedade) exige, em regra, indenização prévia, justa e em dinheiro (salvo desapropriação-sanção urbana/rural em títulos, e expropriação confiscatória por trabalho escravo/cultivo psicotrópico sem indenização, art. 243 CF).",
    regra: "Limitação = geral e gratuita; Servidão = ônus real específico; Requisição = perigo iminente (indeniza depois se houver dano); Desapropriação = perda da propriedade (indeniza antes em dinheiro, regra)."
  },

  // =========================================================================
  // 17, 18 E 19. TERCEIRO SETOR, LGPD (LEI 13.709/18) E LAI (LEI 12.527/11)
  // =========================================================================
  {
    id: "adm-18",
    materia: "Direito Administrativo",
    topico: "17. Terceiro Setor e Entes Paraestatais",
    regraTipo: "Serviços Sociais Autônomos (Sistema S), OS, OSCIP e OSC (MROSC)",
    caso: "Uma entidade privada sem fins lucrativos celebra Contrato de Gestão com o Poder Público para absorver atividade não exclusiva do Estado na área de pesquisa científica; outra entidade privada celebra Termo de Parceria para fomento de projetos sociais.",
    pergunta: "Qual qualificação corresponde ao Contrato de Gestão e qual corresponde ao Termo de Parceria?",
    opcoes: [
      "Contrato de Gestão = Organização Social (OS, Lei 9.637/98); Termo de Parceria = Organização da Sociedade Civil de Interesse Público (OSCIP, Lei 9.790/99). Ambas não integram a Administração Pública.",
      "Contrato de Gestão = OSCIP; Termo de Parceria = OS.",
      "Ambas integram a Administração Indireta como autarquias especiais.",
      "Serviços Sociais Autônomos (SESI, SENAI, SEBRAE) integram a Administração Direta e são mantidos exclusivamente por impostos."
    ],
    correta: 0,
    gatilho: "OS = Contrato de Gestão (absorve atividade/equipamento público); OSCIP = Termo de Parceria; OSC (Lei 13.019/14) = Termo de Colaboração, Termo de Fomento ou Acordo de Cooperação; Sistema S = contribuições parafiscais.",
    resolucao: "Entes do Terceiro Setor são pessoas jurídicas de direito privado sem fins lucrativos fora da estrutura estatal, submetidas ao controle do Tribunal de Contas quando gerem recursos públicos.",
    regra: "OS -> Contrato de Gestão; OSCIP -> Termo de Parceria; OSC (13.019/14) -> Termo de Colaboração/Fomento/Acordo."
  },
  {
    id: "adm-19",
    materia: "Direito Administrativo",
    topico: "18 e 19. LGPD (Lei nº 13.709/2018) e Lei de Acesso à Informação (Lei nº 12.527/2011)",
    regraTipo: "Prazos de Sigilo na LAI e Tratamento de Dados Pessoais pelo Poder Público na LGPD",
    caso: "Um cidadão solicita acesso a informação pública não sigilosa pela LAI, mas o órgão não consegue entregá-la imediatamente; paralelamente, outro cidadão solicita acesso a documento classificado como 'secreto' e a informações pessoais relativas à intimidade de terceiro.",
    pergunta: "Quais são os prazos máximos da LAI para resposta ao pedido de acesso, para sigilo de informação 'secreta' e para restrição de informação pessoal (intimidade/honra)?",
    opcoes: [
      "Resposta ao pedido = 20 dias, prorrogável por mais 10 dias mediante justificativa (art. 11); Sigilo 'secreto' = 15 anos (ultrassecreto = 25 anos; reservado = 5 anos); Informação pessoal = até 100 anos a contar da data de sua produção (art. 31).",
      "Resposta = 30 dias improrrogáveis; Secreto = 25 anos; Informação pessoal = 5 anos.",
      "Resposta = 10 dias; Secreto = 5 anos; Informação pessoal = 15 anos.",
      "A LGPD proíbe o Poder Público de tratar dados pessoais sem consentimento expresso do titular mesmo para execução de políticas públicas previstas em lei."
    ],
    correta: 0,
    gatilho: "LAI: Resposta = 20 + 10 dias; Classificação (U-S-R): Ultrassecreto = 25a, Secreto = 15a, Reservado = 5a; Informação Pessoal = até 100 anos. LGPD (art. 7º, III e art. 23): Poder Público dispensa consentimento para execução de políticas públicas previstas em leis/regulamentos.",
    resolucao: "Na LAI, a regra é a publicidade e o sigilo é a exceção; informações pessoais relativas à intimidade, vida privada, honra e imagem têm acesso restrito independentemente de classificação de sigilo pelo prazo máximo de 100 anos.",
    regra: "LAI: Resposta 20d (+10d); U-S-R = 25 / 15 / 5 anos; Dado pessoal (intimidade) = até 100 anos. LGPD: execução de política pública por lei dispensa consentimento."
  }
];
