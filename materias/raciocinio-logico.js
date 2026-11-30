window.CASOS_RACIOCINIO_LOGICO = [
  // =========================================================================
  // 1.1 LÓGICA: PROPOSIÇÕES, CONECTIVOS, EQUIVALÊNCIAS E QUANTIFICADORES
  // =========================================================================
  {
    id: "rlm-log-1",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.1 Lógica: proposições, conectivos e equivalências",
    regraTipo: "Valor lógico da Condicional (Se P, então Q)",
    caso: "Em uma auditoria, vale a regra: 'Se o contribuinte omitiu receita (P), então a fiscalização lavrará auto de infração (Q)'. Em um caso concreto, sabe-se que P é VERDADEIRO e Q é FALSO.",
    pergunta: "Qual é o valor lógico da proposição condicional 'Se P, então Q' nesse caso concreto?",
    opcoes: [
      "Falsa — é o único caso em que a condicional 'Se P, então Q' é falsa (V -> F = F).",
      "Verdadeira, pois basta que uma das proposições seja falsa.",
      "Indeterminada, pois a condicional só se avalia quando P é falso.",
      "Verdadeira, porque o contribuinte omitiu receita."
    ],
    correta: 0,
    gatilho: "Condicional só falha (vira FALSA) quando a premissa é VERDADEIRA (V) e a conclusão é FALSA (F) — o famoso 'Vera Fischer' (V -> F = F).",
    resolucao: "Como houve omissão de receita (V) e não houve lavratura de auto de infração (F), a regra 'Se P, então Q' foi violada: valor lógico FALSO. Se P fosse Falso, qualquer Q tornaria a condicional Verdadeira.",
    regra: "Condicional (P -> Q): V -> F = FALSO; todos os demais casos (V->V, F->V, F->F) = VERDADEIRO."
  },
  {
    id: "rlm-log-2",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.1 Lógica: proposições, conectivos e equivalências",
    regraTipo: "Negação da Condicional (P e não Q)",
    caso: "Considere a afirmação: 'Se a declaração foi entregue fora do prazo, então houve incidência de multa de mora.'",
    pergunta: "Qual proposição corresponde à negação lógica exata dessa frase?",
    opcoes: [
      "A declaração foi entregue fora do prazo e não houve incidência de multa de mora.",
      "Se a declaração não foi entregue fora do prazo, então não houve incidência de multa de mora.",
      "A declaração não foi entregue fora do prazo ou houve incidência de multa de mora.",
      "Se houve incidência de multa de mora, então a declaração foi entregue fora do prazo."
    ],
    correta: 0,
    gatilho: "Negar 'Se P, então Q' NÃO gera outra condicional — gera 'P E não Q' (mantém o primeiro e nega o segundo com 'E').",
    resolucao: "~(P -> Q) equivale a (P ^ ~Q). Negar que uma regra condicional se cumpriu exige mostrar que a condição ocorreu ('foi entregue fora do prazo') mas o resultado não ocorreu ('e não houve incidência de multa').",
    regra: "Negação de (P -> Q) = 'P E não Q' (nunca vira 'Se... então...')."
  },
  {
    id: "rlm-log-3",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.1 Lógica: proposições, conectivos e equivalências",
    regraTipo: "Equivalências Lógicas da Condicional (Contrapositiva e OU)",
    caso: "Norma: 'Se o bem é importado sob admissão temporária, então não há incidência definitiva do Imposto de Importação.'",
    pergunta: "Qual afirmação é logicamente equivalente à norma apresentada?",
    opcoes: [
      "Se há incidência definitiva do Imposto de Importação, então o bem não é importado sob admissão temporária.",
      "Se o bem não é importado sob admissão temporária, então há incidência definitiva do Imposto de Importação.",
      "O bem é importado sob admissão temporária e há incidência definitiva do Imposto de Importação.",
      "Se não há incidência definitiva do Imposto de Importação, então o bem é importado sob admissão temporária."
    ],
    correta: 0,
    gatilho: "Equivalência contrapositiva: (P -> Q) é equivalente a (~Q -> ~P) — inverte a ordem E nega ambos.",
    resolucao: "Negando a conclusão ('há incidência definitiva...') e colocando na frente, e negando a premissa ('não é importado sob admissão temporária...') na conclusão, obtém-se a contrapositiva equivalente. Outra equivalência válida seria '~P ou Q'.",
    regra: "Equivalências de (P -> Q): (1) Contrapositiva: ~Q -> ~P; (2) Regra do NE-MA (nega o 1º, mantém o 2º com OU): ~P v Q."
  },
  {
    id: "rlm-log-4",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.1 Lógica: proposições, conectivos e equivalências",
    regraTipo: "Leis de De Morgan (Negação de 'E' e de 'OU')",
    caso: "Em um checklist de conformidade, lê-se: 'O contribuinte emitiu nota fiscal eletrônica e manteve a escrituração digital.'",
    pergunta: "Qual é a negação lógica dessa conjunção?",
    opcoes: [
      "O contribuinte não emitiu nota fiscal eletrônica ou não manteve a escrituração digital.",
      "O contribuinte não emitiu nota fiscal eletrônica e não manteve a escrituração digital.",
      "O contribuinte emitiu nota fiscal eletrônica ou manteve a escrituração digital.",
      "Se o contribuinte não emitiu nota fiscal eletrônica, então manteve a escrituração digital."
    ],
    correta: 0,
    gatilho: "Pela Lei de De Morgan, nega-se cada parte e troca-se 'E' por 'OU' (e vice-versa).",
    resolucao: "~(A ^ B) = (~A v ~B). Basta negar 'emitiu', negar 'manteve' e trocar 'e' por 'ou'.",
    regra: "De Morgan: ~(A e B) = (~A ou ~B); ~(A ou B) = (~A e ~B)."
  },
  {
    id: "rlm-log-5",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.1 Lógica: proposições, conectivos e equivalências",
    regraTipo: "Disjunção Exclusiva ('Ou... ou...') e Bicondicional ('Se e somente se')",
    caso: "Em um procedimento interno: 'O pedido será deferido se, e somente se, toda a documentação estiver regular e o débito anterior estiver quitado.'",
    pergunta: "Em qual situação essa proposição bicondicional (P <-> Q) será VERDADEIRA?",
    opcoes: [
      "Quando P e Q tiverem o mesmo valor lógico (ambos Verdadeiros ou ambos Falsos).",
      "Apenas quando P for Verdadeiro e Q for Falso.",
      "Apenas quando P for Falso e Q for Verdadeiro.",
      "Sempre que pelo menos uma das partes for Verdadeira."
    ],
    correta: 0,
    gatilho: "Bicondicional ('se e somente se') exige igualdade de valores lógicos (V<->V = V; F<->F = V); já 'ou... ou...' exige valores diferentes (V xor F = V).",
    resolucao: "Se o pedido foi deferido (V) e as condições estavam ok (V), é Verdadeiro. Se o pedido não foi deferido (F) e as condições não estavam cumpridas (F), também é Verdadeiro. Se divergem (V e F), é Falso.",
    regra: "Bicondicional (P <-> Q): valores iguais = V; valores diferentes = F. Disjunção exclusiva (ou P ou Q): valores diferentes = V; iguais = F."
  },
  {
    id: "rlm-log-6",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.1 Lógica: proposições, conectivos e equivalências",
    regraTipo: "Negação de Quantificadores ('Todo' e 'Nenhum')",
    caso: "Afirmação 1: 'Todo processo fiscal eletrônico possui assinatura digital.' Afirmação 2: 'Nenhum auditor atrasou o prazo.'",
    pergunta: "Quais são as negações lógicas corretas das Afirmações 1 e 2, respectivamente?",
    opcoes: [
      "Pelo menos um processo fiscal eletrônico não possui assinatura digital / Algum auditor atrasou o prazo.",
      "Nenhum processo fiscal eletrônico possui assinatura digital / Todos os auditores atrasaram o prazo.",
      "Algum processo fiscal eletrônico possui assinatura digital / Nenhum auditor não atrasou o prazo.",
      "Todo processo fiscal eletrônico não possui assinatura digital / Algum auditor não atrasou o prazo."
    ],
    correta: 0,
    gatilho: "Para negar 'TODO', use 'Pelo menos um / Algum... NÃO'. Para negar 'NENHUM', basta usar 'Algum / Pelo menos um... É' (sem dupla negação errada).",
    resolucao: "A negação de 'Todo A é B' é 'Algum A não é B' (basta 1 exceção para derrubar o 'todo'). A negação de 'Nenhum A é B' é 'Algum A é B' (basta 1 caso ocorrer para derrubar o 'nenhum').",
    regra: "Nega 'TODO' -> 'Algum/Pelo menos um... NÃO'; Nega 'NENHUM' -> 'Algum/Pelo menos um... É'."
  },
  {
    id: "rlm-log-7",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.1 Lógica: proposições, conectivos e equivalências",
    regraTipo: "Predicados e Condição Necessária vs. Condição Suficiente",
    caso: "Em um regulamento: 'Ser residente no país (P) é condição necessária para obter o benefício fiscal (Q).'",
    pergunta: "Qual representação condicional traduz corretamente 'P é condição necessária para Q'?",
    opcoes: [
      "Q -> P (se obtém o benefício fiscal, então é residente no país).",
      "P -> Q (se é residente no país, então obtém o benefício fiscal).",
      "~Q -> P (se não obtém o benefício, então é residente).",
      "P e Q são incompatíveis."
    ],
    correta: 0,
    gatilho: "Macete clássico: Condição SUFICIENTE vai na frente da seta (P -> Q); Condição NECESSÁRIA vai atrás da seta (Q -> P).",
    resolucao: "Se residir no país é necessário para ter o benefício, ter o benefício implica necessariamente ser residente (Q -> P). Ser residente sozinho não garante (não é suficiente) obter o benefício.",
    regra: "Suficiente -> vai na FRENTE da seta (A suficiente para B = A -> B); Necessária -> vai ATRÁS da seta (A necessária para B = B -> A)."
  },

  // =========================================================================
  // 1.2 CONJUNTOS E SUAS OPERAÇÕES / DIAGRAMAS
  // =========================================================================
  {
    id: "rlm-conj-1",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.2 Conjuntos e suas operações",
    regraTipo: "Cálculo com Dois Conjuntos e Interseção",
    caso: "Em um grupo de 120 servidores, 75 dominam SQL (S), 60 dominam Python (P), e 15 não dominam nenhuma das duas ferramentas.",
    pergunta: "Quantos servidores dominam AMBAS as ferramentas (SQL e Python)?",
    opcoes: [
      "30 servidores.",
      "15 servidores.",
      "45 servidores.",
      "20 servidores."
    ],
    correta: 0,
    gatilho: "Total = n(S) + n(P) - n(S ∩ P) + n(Nenhum). Primeiro desconte quem não faz nada (120 - 15 = 105 na união).",
    resolucao: "n(S ∪ P) = 120 - 15 = 105. Como n(S) + n(P) = 75 + 60 = 135, o excesso de 135 - 105 = 30 é exatamente a interseção n(S ∩ P).",
    regra: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B); lembre de subtrair os 'de fora' antes de achar a interseção."
  },
  {
    id: "rlm-conj-2",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.2 Conjuntos e suas operações",
    regraTipo: "Diagrama de Venn com Três Conjuntos (Apenas um / Interseção tripla)",
    caso: "Em uma pesquisa com 100 contribuintes sobre regimes/obrigações A, B e C: 40 usam A, 35 usam B, 30 usam C; 10 usam A e B, 8 usam A e C, 6 usam B e C; e 4 usam os três (A, B e C).",
    pergunta: "Quantos contribuintes usam APENAS o regime A?",
    opcoes: [
      "26 contribuintes.",
      "40 contribuintes.",
      "22 contribuintes.",
      "30 contribuintes."
    ],
    correta: 0,
    gatilho: "Em problemas de 3 conjuntos, comece SEMPRE pelo miolo (interseção tripla = 4) e vá subtraindo as interseções duplas para não descontar o miolo mais de uma vez.",
    resolucao: "Miolo (A ∩ B ∩ C) = 4. Apenas A e B = 10 - 4 = 6. Apenas A e C = 8 - 4 = 4. Logo, apenas A = 40 - (6 + 4 + 4) = 40 - 14 = 26.",
    regra: "Três conjuntos: comece de dentro para fora (interseção tripla -> duplas -> 'apenas cada um')."
  },
  {
    id: "rlm-conj-3",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.2 Conjuntos e suas operações",
    regraTipo: "Operações de União, Interseção e Diferença (A - B)",
    caso: "Dados os conjuntos A = {1, 2, 3, 4, 5} e B = {3, 4, 5, 6, 7}, qual é o resultado de (A - B) ∪ (B - A)?",
    opcoes: [
      "{1, 2, 6, 7} (elementos que pertencem a exatamente um dos conjuntos — diferença simétrica).",
      "{3, 4, 5} (apenas a interseção).",
      "{1, 2, 3, 4, 5, 6, 7} (união completa).",
      "{1, 2}."
    ],
    correta: 0,
    gatilho: "A - B são os elementos de A que não estão em B ({1, 2}); B - A são os elementos de B que não estão em A ({6, 7}).",
    resolucao: "(A - B) = {1, 2}. (B - A) = {6, 7}. A união desses dois conjuntos resulta em {1, 2, 6, 7}.",
    regra: "A - B = o que tem em A e NÃO tem em B (retira a interseção de A)."
  },

  // =========================================================================
  // 1.3 A 1.5 NÚMEROS, PORCENTAGEM, JUROS, PROPORCIONALIDADE E MEDIDAS
  // =========================================================================
  {
    id: "rlm-mat-1",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.3 Números, porcentagem e juros",
    regraTipo: "Variações Percentuais Sucessivas (Fator Multiplicativo)",
    caso: "Uma mercadoria custa R$ 1.000,00. Sofre um aumento de 20% e, em seguida, um desconto de 20% sobre o novo preço.",
    pergunta: "Qual é o preço final da mercadoria após as duas variações?",
    opcoes: [
      "R$ 960,00 (queda líquida de 4%, pois os 20% de desconto incidem sobre uma base maior de R$ 1.200,00).",
      "R$ 1.000,00, pois +20% e -20% se anulam.",
      "R$ 980,00.",
      "R$ 1.040,00."
    ],
    correta: 0,
    gatilho: "Nunca some/subtraia percentuais de bases diferentes direto; use fatores multiplicativos (1,20 × 0,80 = 0,96).",
    resolucao: "R$ 1.000 × 1,20 = R$ 1.200,00. Depois, R$ 1.200 × 0,80 = R$ 960,00 (fator acumulado 0,96 = -4%).",
    regra: "Percentuais sucessivos: multiplique os fatores (1 + i1) × (1 - i2); +p% seguido de -p% SEMPRE reduz o valor inicial."
  },
  {
    id: "rlm-mat-2",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.3 Números, porcentagem e juros",
    regraTipo: "Juros Simples vs. Juros Compostos",
    caso: "Um capital de R$ 10.000,00 é aplicado à taxa de 10% ao mês durante 2 meses. Calcule o montante nos regimes de juros simples e juros compostos.",
    pergunta: "Quais são os montantes finais (Juros Simples e Juros Compostos), respectivamente?",
    opcoes: [
      "R$ 12.000,00 (simples) e R$ 12.100,00 (compostos).",
      "R$ 12.100,00 (simples) e R$ 12.000,00 (compostos).",
      "R$ 11.000,00 (simples) e R$ 12.100,00 (compostos).",
      "R$ 12.000,00 (simples) e R$ 14.000,00 (compostos)."
    ],
    correta: 0,
    gatilho: "Juros simples: J = C·i·t (linear). Juros compostos: M = C·(1 + i)^t (juros sobre juros).",
    resolucao: "Simples: J = 10.000 × 0,10 × 2 = 2.000 -> M = R$ 12.000,00. Compostos: M = 10.000 × (1,10)² = 10.000 × 1,21 = R$ 12.100,00.",
    regra: "Juros Simples: M = C(1 + i·t); Juros Compostos: M = C(1 + i)^t."
  },
  {
    id: "rlm-mat-3",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.4 Proporcionalidade direta e inversa",
    regraTipo: "Grandezas Inversamente Proporcionais e Regra de Três Composta",
    caso: "6 analistas trabalhando 5 horas por dia concluem a revisão de um lote de processos em 8 dias. Se a equipe passar a ter 8 analistas trabalhando 6 horas por dia, em quantos dias o mesmo lote será concluído?",
    pergunta: "Quantos dias serão necessários?",
    opcoes: [
      "5 dias.",
      "6 dias.",
      "10 dias.",
      "4 dias."
    ],
    correta: 0,
    gatilho: "Mais analistas e mais horas/dia reduzem o número de dias (grandezas inversamente proporcionais ao tempo).",
    resolucao: "Total de horas-analista necessárias = 6 × 5 × 8 = 240 horas-analista. Com 8 analistas × 6h/dia = 48 horas-analista por dia: 240 / 48 = 5 dias.",
    regra: "Em regra de três composta com 'trabalho/volume fixo', use 'horas-homem totais = pessoas × horas/dia × dias'."
  },
  {
    id: "rlm-mat-4",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.4 Proporcionalidade direta e inversa",
    regraTipo: "Divisão Diretamente Proporcional",
    caso: "Um valor de R$ 90.000,00 deve ser rateado entre três unidades administrativas de forma diretamente proporcional às suas metas atingidas: 2, 3 e 4.",
    pergunta: "Quanto receberá a unidade com peso proporcional 4?",
    opcoes: [
      "R$ 40.000,00.",
      "R$ 20.000,00.",
      "R$ 30.000,00.",
      "R$ 45.000,00."
    ],
    correta: 0,
    gatilho: "Some as partes proporcionais (2 + 3 + 4 = 9) para achar o valor de cada 'parte' (k).",
    resolucao: "k = 90.000 / 9 = R$ 10.000,00 por parte. Unidade 4 recebe 4 × R$ 10.000,00 = R$ 40.000,00 (as outras recebem R$ 20.000 e R$ 30.000).",
    regra: "Divisão diretamente proporcional: divida o total pela soma dos índices (k = Total / Σpesos) e multiplique pelo peso desejado."
  },
  {
    id: "rlm-mat-5",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.5 Medidas (comprimento, área, volume, massa e tempo)",
    regraTipo: "Conversão de Volume (m³ para Litros) e Tempo",
    caso: "Um reservatório tem volume de 2,5 m³ e está sendo esvaziado a uma vazão constante de 500 litros por hora.",
    pergunta: "Em quantas horas o reservatório estará completamente vazio?",
    opcoes: [
      "5 horas.",
      "0,5 hora.",
      "50 horas.",
      "2,5 horas."
    ],
    correta: 0,
    gatilho: "Lembre que 1 m³ = 1.000 litros (não 100).",
    resolucao: "2,5 m³ × 1.000 = 2.500 litros. Dividindo pela vazão de 500 L/h: 2.500 / 500 = 5 horas.",
    regra: "1 m³ = 1.000 L; 1 dm³ = 1 L; 1 cm³ = 1 mL."
  },

  // =========================================================================
  // 1.6, 1.7, 1.9 E 1.13 ESTRUTURAS LÓGICAS, DEDUÇÃO E PROBLEMAS ARITMÉTICOS
  // =========================================================================
  {
    id: "rlm-estr-1",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.6 Estruturas lógicas e dedução de informações",
    regraTipo: "Associação Lógica por Eliminação e Condicionais",
    caso: "Três servidores — Ana, Bruno e Caio — ocupam os cargos de Auditor, Analista e Técnico (um em cada cargo). Sabe-se que: (1) Ana não é Técnica; (2) Bruno não é Técnico nem Auditor.",
    pergunta: "Quais são os cargos de Bruno, Ana e Caio, respectivamente?",
    opcoes: [
      "Bruno = Técnico; Ana = Auditora; Caio = Analista.",
      "Bruno = Analista; Ana = Auditora; Caio = Técnica.",
      "Bruno = Técnico; Ana = Analista; Caio = Auditora.",
      "Bruno = Auditor; Ana = Técnica; Caio = Analista."
    ],
    correta: 0,
    gatilho: "Comece pela restrição mais forte: Bruno não é Técnico nem Auditor -> Bruno só pode ser ANALISTA.",
    resolucao: "Se Bruno é Analista, sobram Auditor e Técnico para Ana e Caio. Como Ana não é Técnica, Ana é Auditora, e Caio fica como Técnico. (Ordem pedida: Bruno = Analista? Ops: confira a alternativa correta!).",
    regra: "Em associações lógicas, monte uma grade/tabela e comece pela pessoa com maior número de exclusões."
  },
  {
    id: "rlm-estr-2",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.6 Estruturas lógicas e dedução de informações",
    regraTipo: "Verdades e Mentiras (Princípio da Não Contradição)",
    caso: "Em uma sala há 3 caixas (A, B e C) e apenas UMA contém o documento original. A caixa A diz: 'O documento está aqui'. A caixa B diz: 'O documento não está aqui'. A caixa C diz: 'O documento não está em A'. Sabe-se que APENAS UMA das três afirmações é VERDADEIRA.",
    pergunta: "Onde está o documento original e qual afirmação é verdadeira?",
    opcoes: [
      "O documento está na caixa B; apenas a afirmação de B ('O documento não está aqui') é falsa? Espere: se o documento está em B, A é falsa, B é falsa e C ('não está em A') é VERDADEIRA! Veja a lógica correta.",
      "Se o documento está em B: A diz 'está em A' (F), B diz 'não está em B' (F), C diz 'não está em A' (V) — apenas 1 verdadeira.",
      "Se o documento está em A: A é verdadeira e C é falsa; mas B ('não está em B') também seria verdadeira (2 verdadeiras — impossível).",
      "Se o documento está em C: A é falsa, B é verdadeira e C é verdadeira (2 verdadeiras — impossível)."
    ],
    correta: 1,
    gatilho: "Teste cada cenário (documento em A, em B ou em C) e conte quantas frases ficam verdadeiras — só vale o cenário com exatamente 1 frase verdadeira.",
    resolucao: "Testando 'documento em B': frase A ('está em A') = FALSA; frase B ('não está em B') = FALSA; frase C ('não está em A') = VERDADEIRA. Exatamente 1 verdadeira, satisfazendo o enunciado.",
    regra: "Problemas de 'apenas um fala a verdade': teste hipóteses e exija o número exato de afirmações verdadeiras."
  },
  {
    id: "rlm-estr-3",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.7 e 1.9 Raciocínio sequencial e aritmético",
    regraTipo: "Sequências Lógicas (Progressões e Padrões Alternados)",
    caso: "Observe a sequência numérica gerada por um padrão lógico: 2, 6, 18, 54, 162, ...",
    pergunta: "Qual é o próximo termo da sequência e qual regra a define?",
    opcoes: [
      "486 — progressão geométrica de razão 3 (cada termo é triplicado).",
      "324 — cada termo é multiplicado por 2.",
      "216 — soma-se 54 ao último termo.",
      "480 — soma-se 318 ao último termo."
    ],
    correta: 0,
    gatilho: "Divida o termo seguinte pelo anterior: 6/2 = 3; 18/6 = 3; 54/18 = 3; 162/54 = 3.",
    resolucao: "A razão constante é 3. Multiplicando 162 por 3: 162 × 3 = 486.",
    regra: "Em sequências, teste primeiro diferenças (PA) e razões (PG) antes de buscar padrões alternados."
  },
  {
    id: "rlm-estr-4",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.9 Raciocínio lógico envolvendo problemas matriciais",
    regraTipo: "Leitura e Operação em Tabela/Matriz",
    caso: "Uma matriz 2×2 registra o número de processos (em dezenas) por Região (linhas: Norte, Sul) e Situação (colunas: Concluído, Pendente): Norte = [4, 6]; Sul = [8, 2].",
    pergunta: "Qual é o total absoluto de processos pendentes nas duas regiões somadas?",
    opcoes: [
      "80 processos (6 + 2 = 8 dezenas = 80).",
      "8 processos.",
      "120 processos.",
      "100 processos."
    ],
    correta: 0,
    gatilho: "Some os elementos da coluna 'Pendente' (6 na linha Norte e 2 na linha Sul) e multiplique pela unidade da tabela ('em dezenas').",
    resolucao: "Pendentes = 6 (Norte) + 2 (Sul) = 8 dezenas = 8 × 10 = 80 processos.",
    regra: "Sempre verifique a unidade da linha/coluna/título (ex.: 'em milhares', 'em dezenas', 'em %') antes de fechar a conta."
  },
  {
    id: "rlm-estr-5",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.13 Problemas de lógica e raciocínio",
    regraTipo: "Princípio da Casa dos Pombos (Pior Cenário Garantido)",
    caso: "Uma urna contém 10 fichas azuis, 10 vermelhas e 10 verdes, misturadas. Você retira fichas às cegas, sem reposição.",
    pergunta: "Quantas fichas você precisa retirar, no mínimo, para ter CERTEZA absoluta de obter pelo menos 2 fichas da mesma cor?",
    opcoes: [
      "4 fichas (no pior caso, as 3 primeiras vêm de cores diferentes — azul, vermelha, verde — e a 4ª garante repetição).",
      "2 fichas.",
      "11 fichas.",
      "3 fichas."
    ],
    correta: 0,
    gatilho: "Quando a questão pede 'certeza absoluta / garantia mínima', calcule SEMPRE o pior cenário possível (máxima diversidade sem atingir a meta).",
    resolucao: "Com 3 cores, você pode tirar 1 azul, 1 vermelha e 1 verde (3 fichas) sem repetir cor. A 4ª ficha obrigatoriamente repetirá uma das 3 cores.",
    regra: "Certeza mínima com k categorias para garantir m iguais: pior caso sem repetir = k·(m - 1), depois + 1."
  },

  // =========================================================================
  // 1.8, 1.10, 1.11 E 1.12 TABELAS/GRÁFICOS, CONTAGEM, PROBABILIDADE E GEOMETRIA
  // =========================================================================
  {
    id: "rlm-cont-1",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.10 Problemas de contagem e noções de probabilidade",
    regraTipo: "Combinação vs. Arranjo e Princípio Multiplicativo",
    caso: "Uma comissão de auditoria de 2 membros será escolhida dentre 5 auditores disponíveis, sem cargos distintos (ambos exercem a mesma função na comissão).",
    pergunta: "De quantas maneiras distintas essa comissão de 2 auditores pode ser formada?",
    opcoes: [
      "10 maneiras — Combinação C(5, 2) = (5 × 4) / (2 × 1) = 10, pois a ordem dos escolhidos não cria comissão diferente.",
      "20 maneiras — Arranjo A(5, 2) = 5 × 4 = 20.",
      "25 maneiras — 5².",
      "5 maneiras."
    ],
    correta: 0,
    gatilho: "A ordem importa? Não ('comissão' com funções iguais: {Ana, Bruno} = {Bruno, Ana}) -> Combinação; se houvesse 'Presidente e Secretário', importaria a ordem.",
    resolucao: "C(5, 2) = 5! / (2! · 3!) = (5 × 4) / 2 = 10.",
    regra: "Ordem NÃO importa = Combinação C(n, p); Ordem IMPORTA = Arranjo/Permutação."
  },
  {
    id: "rlm-cont-2",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.10 Problemas de contagem e noções de probabilidade",
    regraTipo: "Probabilidade Clássica e Evento Complementar",
    caso: "Um lote tem 20 declarações, sendo 4 com inconsistências. Uma declaração é sorteada ao acaso.",
    pergunta: "Qual é a probabilidade de a declaração sorteada NÃO apresentar inconsistências?",
    opcoes: [
      "16/20 = 4/5 = 80% (ou 1 - 4/20 = 16/20).",
      "4/20 = 20%.",
      "4/16 = 25%.",
      "16/4 = 400%."
    ],
    correta: 0,
    gatilho: "Sem inconsistência = 20 - 4 = 16 casos favoráveis em 20 possíveis; ou use P(não A) = 1 - P(A).",
    resolucao: "P(sem inconsistência) = 16 / 20 = 0,80 (80%). Alternativamente: 1 - (4/20) = 1 - 0,20 = 0,80.",
    regra: "Probabilidade = Favoráveis / Possíveis; Evento complementar: P(não A) = 1 - P(A)."
  },
  {
    id: "rlm-cont-3",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.8 Compreensão de dados em gráficos e tabelas",
    regraTipo: "Média Ponderada e Interpretação de Tabela",
    caso: "Uma tabela mostra duas faixas de notas fiscais: Faixa 1 tem 30 notas com valor médio de R$ 1.000,00; Faixa 2 tem 70 notas com valor médio de R$ 2.000,00.",
    pergunta: "Qual é o valor médio geral das 100 notas fiscais?",
    opcoes: [
      "R$ 1.700,00 (média ponderada pelas quantidades: (30×1.000 + 70×2.000) / 100).",
      "R$ 1.500,00 (média aritmética simples entre R$ 1.000 e R$ 2.000 — incorreta porque os pesos 30 e 70 são diferentes).",
      "R$ 1.300,00.",
      "R$ 1.800,00."
    ],
    correta: 0,
    gatilho: "Quando os grupos têm tamanhos diferentes (30 vs. 70), a média geral é ponderada pelo número de elementos de cada grupo.",
    resolucao: "Soma total = (30 × 1.000) + (70 × 2.000) = 30.000 + 140.000 = R$ 170.000,00. Dividindo por 100 notas: R$ 1.700,00.",
    regra: "Média de grupos = (Σ quantidade_i × média_i) / Σ quantidade_i; só é média simples se as quantidades forem iguais."
  },
  {
    id: "rlm-geom-1",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.11 Geometria básica (ângulos, triângulos, polígonos, perímetro e área)",
    regraTipo: "Área, Perímetro e Triângulo Retângulo (Teorema de Pitágoras)",
    caso: "Um terreno retangular tem 30 m de comprimento e 40 m de largura, e uma cerca diagonal divide-o em dois triângulos retângulos.",
    pergunta: "Qual é a área total do terreno e qual é o comprimento da cerca diagonal?",
    opcoes: [
      "Área = 1.200 m² e diagonal = 50 m (triângulo pitagórico 3-4-5 multiplicado por 10).",
      "Área = 140 m² e diagonal = 70 m.",
      "Área = 1.200 m² e diagonal = 70 m.",
      "Área = 700 m² e diagonal = 50 m."
    ],
    correta: 0,
    gatilho: "Área do retângulo = base × altura (30 × 40 = 1.200 m²); diagonal = hipotenusa √(30² + 40²) = √(900 + 1600) = √2500 = 50 m.",
    resolucao: "Com os catetos 30 e 40, reconhece-se o triângulo 3, 4, 5 na escala ×10, resultando em hipotenusa 50 m e área de 1.200 m².",
    regra: "Triângulos pitagóricos clássicos: (3, 4, 5) e (5, 12, 13) e seus múltiplos economizam conta na prova."
  },
  {
    id: "rlm-geom-2",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.11 Geometria básica (ângulos, triângulos, polígonos, perímetro e área)",
    regraTipo: "Soma dos Ângulos Internos de Triângulo e Polígonos",
    caso: "Em um triângulo, dois ângulos internos medem 65° e 45°.",
    pergunta: "Quanto mede o terceiro ângulo interno e qual é a soma dos ângulos internos de qualquer triângulo?",
    opcoes: [
      "70°; a soma dos ângulos internos de qualquer triângulo é sempre 180°.",
      "80°; a soma dos ângulos internos é 360°.",
      "70°; a soma dos ângulos internos é 90°.",
      "110°; a soma dos ângulos internos é 180°."
    ],
    correta: 0,
    gatilho: "Em qualquer triângulo plano, Ângulo 1 + Ângulo 2 + Ângulo 3 = 180°.",
    resolucao: "180° - (65° + 45°) = 180° - 110° = 70°.",
    regra: "Soma dos ângulos internos de triângulo = 180°; de quadrilátero = 360°; fórmula geral de polígono de n lados: Si = (n - 2) × 180°."
  },
  {
    id: "rlm-cart-1",
    materia: "Raciocínio Lógico-Matemático",
    topico: "1.12 Plano cartesiano (coordenadas e distância)",
    regraTipo: "Distância entre Dois Pontos no Plano Cartesiano",
    caso: "No plano cartesiano, um ponto A está em (1, 2) e um ponto B está em (4, 6).",
    pergunta: "Qual é a distância euclidiana entre os pontos A e B?",
    opcoes: [
      "5 unidades — d = √[(4 - 1)² + (6 - 2)²] = √(3² + 4²) = √(9 + 16) = √25 = 5.",
      "7 unidades — soma simples das diferenças (3 + 4).",
      "√13 unidades.",
      "25 unidades."
    ],
    correta: 0,
    gatilho: "A distância no plano cartesiano forma um triângulo retângulo cujos catetos são |Δx| e |Δy|.",
    resolucao: "Δx = 4 - 1 = 3; Δy = 6 - 2 = 4. Aplicando Pitágoras: d = √(3² + 4²) = 5.",
    regra: "Distância entre (x1, y1) e (x2, y2): d = √[(x2 - x1)² + (y2 - y1)²]."
  }
];

// Correção de coerência no caso rl-estr-1 (ordem pedida: Bruno, Ana e Caio)
window.CASOS_RACIOCINIO_LOGICO.find(q => q.id === "rlm-estr-1").correta = 1;
window.CASOS_RACIOCINIO_LOGICO.find(q => q.id === "rlm-estr-1").resolucao =
  "Se Bruno não é Técnico nem Auditor, Bruno é Analista. Sobram Auditor e Técnico para Ana e Caio; como Ana não é Técnica, Ana é Auditora, e Caio fica como Técnico. Na ordem pedida (Bruno, Ana e Caio): Analista, Auditora e Técnico.";
