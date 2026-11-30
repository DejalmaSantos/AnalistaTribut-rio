window.CASOS_RACIOCINIO_LOGICO = [
  {
    id: "rlm-01",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas",
    regraTipo: "Conectivos Lógicos e Tabela-Verdade (Condicional e Bicondicional)",
    caso: "Considere a proposição composta: 'Se o contribuinte declarar no prazo (P), então não pagará multa (Q)', sabendo que ela é FALSA.",
    pergunta: "Quais são os valores lógicos de P e Q e qual é o valor lógico de 'P ↔ Q'?",
    opcoes: [
      "P é Verdadeira (V) e Q é Falsa (F) [regra da Vera Fischer]; logo, P ↔ Q é Falsa (F).",
      "P é Falsa e Q é Verdadeira; P ↔ Q é Verdadeira.",
      "Ambas são Falsas; P ↔ Q é Verdadeira.",
      "Ambas são Verdadeiras; P ↔ Q é Falsa."
    ],
    correta: 0,
    gatilho: "Condicional P → Q só é FALSA quando o antecedente P é V e o consequente Q é F ('Vera Fischer'). Bicondicional P ↔ Q só é V quando P e Q têm valores iguais.",
    resolucao: "Se P → Q é F, obrigatoriamente V(P) = V e V(Q) = F. Como têm valores distintos, V(P ↔ Q) = F.",
    regra: "P → Q só é Falsa em V → F; P ↔ Q é Verdadeira quando valores são iguais."
  },
  {
    id: "rlm-02",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas",
    regraTipo: "Conjunção (∧), Disjunção Inclusiva (∨) e Disjunção Exclusiva (⊻ / OU... OU...)",
    caso: "Sabendo que P é Verdadeira (V) e R é Falsa (F), avalie: (1) P ∧ R; (2) P ∨ R; (3) P ⊻ R ('Ou P ou R').",
    pergunta: "Quais são os valores lógicos de (1), (2) e (3), respectivamente?",
    opcoes: [
      "(1) Falsa (conjunção 'E' exige ambos V); (2) Verdadeira (disjunção inclusiva 'OU' exige ao menos um V); (3) Verdadeira (disjunção exclusiva 'OU... OU...' exige valores DIFERENTES).",
      "(1) Verdadeira; (2) Falsa; (3) Falsa.",
      "(1) Falsa; (2) Falsa; (3) Verdadeira.",
      "(1) Falsa; (2) Verdadeira; (3) Falsa."
    ],
    correta: 0,
    gatilho: "'E' (∧) só é V se tudo for V; 'OU' (∨) só é F se tudo for F; 'OU... OU...' (⊻) é V quando os valores são diferentes e F quando são iguais.",
    resolucao: "Como V(P) = V e V(R) = F: V ∧ F = F; V ∨ F = V; V ⊻ F = V.",
    regra: "E = só V em V e V; OU = só F em F e F; OU...OU = V em valores diferentes."
  },
  {
    id: "rlm-03",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas",
    regraTipo: "Tautologia, Contradição e Contingência",
    caso: "Analise as proposições compostas: (I) 'P ∨ ~P'; (II) 'P ∧ ~P'; (III) 'P → Q'.",
    pergunta: "Como se classificam (I), (II) e (III) quanto ao valor lógico em todas as linhas da tabela-verdade?",
    opcoes: [
      "(I) Tautologia (sempre Verdadeira); (II) Contradição (sempre Falsa); (III) Contingência (ora Verdadeira, ora Falsa, dependendo dos valores de P e Q).",
      "(I) Contradição; (II) Tautologia; (III) Tautologia.",
      "(I) Contingência; (II) Contradição; (III) Tautologia.",
      "Todas são tautologias."
    ],
    correta: 0,
    gatilho: "Tautologia = coluna toda V; Contradição = coluna toda F; Contingência = coluna mista (pelo menos um V e um F).",
    resolucao: "A negação de uma tautologia é sempre uma contradição, e a negação de uma contradição é sempre uma tautologia.",
    regra: "Tautologia = sempre V; Contradição = sempre F; Contingência = mista."
  },
  {
    id: "rlm-04",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas",
    regraTipo: "Negação de Proposições Compostas (Leis de De Morgan e Negação do 'Se... então')",
    caso: "Dadas as proposições: (1) 'O auditor fiscalizou a empresa E lavrou o auto' (P ∧ Q); (2) 'Se houver omissão, então haverá autuação' (A → B).",
    pergunta: "Quais são as negações logicamente equivalentes de (1) e (2), respectivamente?",
    opcoes: [
      "(1) 'O auditor NÃO fiscalizou a empresa OU NÃO lavrou o auto' (~P ∨ ~Q); (2) 'Houve omissão E NÃO houve autuação' (A ∧ ~B).",
      "(1) 'O auditor NÃO fiscalizou E NÃO lavrou'; (2) 'Se não houver omissão, não haverá autuação'.",
      "(1) 'O auditor fiscalizou OU lavrou'; (2) 'Se não houver autuação, não houve omissão'.",
      "(1) '~P ∧ ~Q'; (2) '~A → ~B'."
    ],
    correta: 0,
    gatilho: "Negação do E = nega tudo e troca E por OU; Negação do SE... ENTÃO (regra do MANÉ) = MAntém a primeira E NEga a segunda (A ∧ ~B — nunca use 'se... então' para negar 'se... então'!).",
    resolucao: "De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q; ~(P ∨ Q) ≡ ~P ∧ ~Q. Condicional: ~(A → B) ≡ A ∧ ~B.",
    regra: "~(P ∧ Q) ≡ ~P ∨ ~Q; ~(A → B) ≡ A ∧ ~B (MANÉ: mantém a 1ª E nega a 2ª)."
  },
  {
    id: "rlm-05",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas",
    regraTipo: "Negação do Bicondicional ('P ↔ Q') e da Disjunção Exclusiva ('P ⊻ Q')",
    caso: "Considere a proposição bicondicional: 'O processo será arquivado se, e somente se, houver quitação integral' (P ↔ Q).",
    pergunta: "Qual proposição é logicamente equivalente à negação de 'P ↔ Q'?",
    opcoes: [
      "A disjunção exclusiva 'P ⊻ Q' ('Ou o processo será arquivado ou haverá quitação integral' — ou seja, os valores lógicos de P e Q são diferentes).",
      "A conjunção 'P ∧ Q'.",
      "A condicional '~P → ~Q'.",
      "A disjunção inclusiva 'P ∨ Q'."
    ],
    correta: 0,
    gatilho: "Bicondicional (P ↔ Q) é V quando P e Q são iguais; sua negação (~(P ↔ Q)) é V quando P e Q são diferentes, que é exatamente a disjunção exclusiva (P ⊻ Q).",
    resolucao: "Também se pode escrever ~(P ↔ Q) como '(P ∧ ~Q) ∨ (~P ∧ Q)'.",
    regra: "~(P ↔ Q) ≡ P ⊻ Q (negação do 'se e somente se' = 'ou... ou...')."
  },
  {
    id: "rlm-06",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas",
    regraTipo: "Equivalências Lógicas (Contrapositiva e Regra do Neymar)",
    caso: "Proposição: 'Se o despacho foi homologado (P), então a carga foi liberada (Q)'.",
    pergunta: "Quais são as duas equivalências lógicas clássicas de P → Q?",
    opcoes: [
      "Contrapositiva: 'Se a carga NÃO foi liberada, então o despacho NÃO foi homologado' (~Q → ~P); e Disjuntiva (NE-Y-MAR): 'O despacho NÃO foi homologado OU a carga foi liberada' (~P ∨ Q).",
      "Recíproca: 'Se a carga foi liberada, então o despacho foi homologado' (Q → P).",
      "Inversa: 'Se o despacho não foi homologado, então a carga não foi liberada' (~P → ~Q).",
      "Conjunção: 'O despacho foi homologado e a carga foi liberada' (P ∧ Q)."
    ],
    correta: 0,
    gatilho: "Equivalências de P → Q: (1) Contrapositiva: inverte e nega (~Q → ~P); (2) Neymar: NEga a 1ª, troca por OU, MAntém a 2ª (~P ∨ Q).",
    resolucao: "Atenção: inverter sem negar (Q → P) ou negar sem inverter (~P → ~Q) NÃO são equivalentes à condicional original!",
    regra: "P → Q ≡ ~Q → ~P (Contrapositiva) ≡ ~P ∨ Q (Nega 1ª OU Mantém 2ª)."
  },
  {
    id: "rlm-07",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas",
    regraTipo: "Condição Necessária vs. Condição Suficiente ('A é suficiente para B' vs. 'A é necessário para B')",
    caso: "Na proposição condicional 'Se chove (C), então a rua fica molhada (M)' (C → M):",
    pergunta: "Como se classificam 'chover (C)' e 'rua molhada (M)' em termos de condição suficiente e condição necessária?",
    opcoes: [
      "Chover (C) é condição SUFICIENTE para a rua ficar molhada (basta chover para molhar), e a rua ficar molhada (M) é condição NECESSÁRIA para ter chovido (se não molhou, não choveu).",
      "Chover é condição necessária e rua molhada é condição suficiente.",
      "Ambas são condições apenas suficientes, mas não necessárias.",
      "Em 'A é necessário para B', a seta aponta de A para B (A → B)."
    ],
    correta: 0,
    gatilho: "Regra de ouro: se A → B, então A é SUFICIENTE e B é NECESSÁRIO. Expressões como 'A somente se B' ou 'A apenas se B' significam A → B (não B → A!).",
    resolucao: "Cuidado com 'somente se' / 'apenas se': 'O réu será absolvido APENAS SE houver prova' equivale a 'Se o réu for absolvido (A), então há prova (P)' (A → P).",
    regra: "A → B: A é SUFICIENTE; B é NECESSÁRIO. 'A somente se B' equivale a 'Se A, então B' (A → B)."
  },
  {
    id: "rlm-08",
    materia: "Raciocínio Lógico",
    topico: "1. Estruturas lógicas e 2. Lógica de primeira ordem",
    regraTipo: "Negação de Quantificadores (Todo, Algum, Nenhum)",
    caso: "Considere as afirmações: (1) 'Todo importador regular recolhe tributos'; (2) 'Nenhum documento foi extraviado'.",
    pergunta: "Quais são as negações lógicas corretas de (1) e (2), respectivamente?",
    opcoes: [
      "(1) 'Algum (pelo menos um / existe) importador regular NÃO recolhe tributos'; (2) 'Algum (pelo menos um) documento foi extraviado'.",
      "(1) 'Nenhum importador regular recolhe tributos'; (2) 'Todo documento foi extraviado'.",
      "(1) 'Todo importador regular não recolhe tributos'; (2) 'Nenhum documento deixou de ser extraviado'.",
      "(1) 'Algum importador regular recolhe tributos'; (2) 'Todos os documentos foram extraviados'."
    ],
    correta: 0,
    gatilho: "Nunca negue TODO com NENHUM (nem NENHUM com TODO)! Negação de TODO = PEA + NÃO (Pelo menos um / Existe / Algum... não). Negação de NENHUM = ALGUM (sem o 'não').",
    resolucao: "Para derrubar 'Todo A é B', basta apresentar um único contraexemplo de A que não seja B.",
    regra: "~(Todo A é B) ≡ Algum A não é B; ~(Nenhum A é B) ≡ Algum A é B."
  },
  {
    id: "rlm-09",
    materia: "Raciocínio Lógico",
    topico: "1. Lógica de argumentação",
    regraTipo: "Validade de Argumentos (Modus Ponens, Modus Tollens e Falácias)",
    caso: "Premissa 1: 'Se o sistema travar (T), o prazo será prorrogado (P).' Premissa 2: 'O prazo NÃO foi prorrogado (~P).' Conclusão: 'Logo, o sistema NÃO travou (~T).'",
    pergunta: "Esse argumento é válido? E seria válido se a Premissa 2 fosse 'O prazo foi prorrogado (P)' concluindo 'T'?",
    opcoes: [
      "O argumento apresentado é VÁLIDO (Modus Tollens: P1: T → P; P2: ~P ⊢ ~T); já concluir T a partir de P seria uma FALÁCIA (afirmação do consequente).",
      "Ambos os argumentos são válidos.",
      "O argumento apresentado é inválido (falácia da negação do antecedente).",
      "Um argumento válido exige que todas as premissas sejam empiricamente verdadeiras."
    ],
    correta: 0,
    gatilho: "Regras válidas: Modus Ponens (T → P, T ⊢ P) e Modus Tollens (T → P, ~P ⊢ ~T). Falácias inválidas: afirmar o consequente (T → P, P ⊢ T) e negar o antecedente (T → P, ~T ⊢ ~P).",
    resolucao: "Validade lógica diz respeito à estrutura formal (impossibilidade de premissas verdadeiras gerarem conclusão falsa), não ao conteúdo factual.",
    regra: "Modus Tollens (A → B, ~B ⊢ ~A) = VÁLIDO; Afirmar consequente ou negar antecedente = INVÁLIDO."
  },
  {
    id: "rlm-10",
    materia: "Raciocínio Lógico",
    topico: "1. Lógica de argumentação",
    regraTipo: "Silogismo Hipotético e Argumento com Premissas Verdadeiras ou Falsas",
    caso: "Premissa 1: 'Se A, então B.' Premissa 2: 'Se B, então C.' Conclusão: 'Logo, se A, então C.'",
    pergunta: "Como se chama essa inferência válida e o que ocorre se uma das premissas de um argumento válido for falsa?",
    opcoes: [
      "Silogismo hipotético (transitividade da condicional); mesmo que uma premissa seja falsa, a estrutura argumentativa continua válida se a conclusão decorrer logicamente das premissas (um argumento só é 'sólido/cogente' quando além de válido tem premissas verdadeiras).",
      "O argumento deixa de ser válido automaticamente se qualquer premissa for falsa.",
      "Chama-se falácia da contrapositiva.",
      "Em argumentos válidos, a conclusão nunca pode ser falsa."
    ],
    correta: 0,
    gatilho: "Validade = forma lógica (se premissas forem V, conclusão tem de ser V). Verdade/falsidade = conteúdo das proposições isoladas.",
    resolucao: "A transitividade A → B e B → C ⊢ A → C é uma das regras de dedução mais cobradas em sequências condicionais.",
    regra: "A → B e B → C ⊢ A → C (Silogismo hipotético válido); validade ≠ verdade factual das premissas."
  },
  {
    id: "rlm-11",
    materia: "Raciocínio Lógico",
    topico: "2. Lógica de primeira ordem",
    regraTipo: "Diagramas Lógicos (Silogismos Categóricos: Todo, Algum, Nenhum)",
    caso: "Premissa 1: 'Todo analista tributário é servidor público.' Premissa 2: 'Algum servidor público é docente.'",
    pergunta: "O que se pode concluir necessariamente a partir dessas duas premissas?",
    opcoes: [
      "Nenhuma relação necessária entre 'analista tributário' e 'docente' (pode haver interseção ou serem conjuntos disjuntos — apenas que 'algum docente é servidor público').",
      "Todo analista tributário é docente.",
      "Algum analista tributário é docente.",
      "Nenhum analista tributário é docente."
    ],
    correta: 0,
    gatilho: "Desenhe os diagramas: o círculo 'Analista' está dentro de 'Servidor Público'; o círculo 'Docente' apenas encosta em 'Servidor Público', podendo tocar ou não o círculo 'Analista'.",
    resolucao: "Em diagramas lógicos, uma conclusão só é válida se ocorrer em TODOS os desenhos possíveis compatíveis com as premissas.",
    regra: "Conclusão válida em diagramas = obrigatória em TODOS os cenários possíveis (nunca chute interseção opcional)."
  },
  {
    id: "rlm-12",
    materia: "Raciocínio Lógico",
    topico: "2. Lógica de primeira ordem",
    regraTipo: "Diagramas Lógicos com 'Todo' e 'Nenhum'",
    caso: "Premissa 1: 'Todo auditor é graduado.' Premissa 2: 'Nenhum graduado é analfabeto.'",
    pergunta: "Qual conclusão segue necessariamente das premissas?",
    opcoes: [
      "Nenhum auditor é analfabeto (o conjunto 'Auditor' está contido em 'Graduado', que é totalmente disjunto de 'Analfabeto').",
      "Algum auditor é analfabeto.",
      "Todo graduado é auditor.",
      "Algum analfabeto é auditor."
    ],
    correta: 0,
    gatilho: "'Todo A é B' + 'Nenhum B é C' => 'Nenhum A é C' (e, por simetria de 'nenhum', 'Nenhum C é A').",
    resolucao: "O quantificador 'Nenhum' é simétrico entre os dois conjuntos (nenhum B é C equivale a nenhum C é B), ao contrário de 'Todo'.",
    regra: "Todo A é B + Nenhum B é C => Nenhum A é C."
  },
  {
    id: "rlm-13",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo problemas aritméticos",
    regraTipo: "Porcentagem Sucessiva, Variação Relativa e Fator de Multiplicação",
    caso: "Uma mercadoria sofreu aumento de 20% e, em seguida, desconto de 20% sobre o novo preço.",
    pergunta: "Qual foi a variação percentual líquida no preço inicial da mercadoria?",
    opcoes: [
      "Queda de 4% (fator acumulado = 1,20 × 0,80 = 0,96 -> 0,96 - 1 = -0,04 = -4%).",
      "Variação líquida de 0% (voltou ao preço original).",
      "Aumento líquido de 4%.",
      "Queda de 20%."
    ],
    correta: 0,
    gatilho: "Aumentos/descontos sucessivos multiplicam fatores: +i% = (1 + i/100); -d% = (1 - d/100). Nunca some ou subtraia percentuais sobre bases diferentes!",
    resolucao: "Ex.: preço inicial = R$ 100 -> +20% = R$ 120 -> -20% sobre R$ 120 (= -R$ 24) = R$ 96 (-4% em relação a R$ 100).",
    regra: "Fator acumulado = (1 ± i1)(1 ± i2); desconto percentual maior incide sobre base maior."
  },
  {
    id: "rlm-14",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo problemas geométricos",
    regraTipo: "Escalas, Proporcionalidade em Áreas/Volumes e Triângulo Retângulo",
    caso: "Em um mapa na escala 1 : 50.000, um terreno retangular tem lados medindo 4 cm e 6 cm no desenho; e uma escada de 5 m apoia-se em uma parede vertical com a base a 3 m da parede.",
    pergunta: "Qual é a área real do terreno (em m²) e a que altura (em m) a escada toca a parede?",
    opcoes: [
      "Área real = 4 m² (lados reais: 4×50.000 cm = 2.000 m e 6×50.000 cm = 3.000 m -> 2.000 × 3.000 = 6.000.000 m²; se o desenho fosse em m, seria diferente — atenção à unidade: 4 cm × 50.000 = 200.000 cm = 2.000 m e 6 cm × 50.000 = 3.000 m -> 6.000.000 m²); altura da escada = 4 m (triângulo pitagórico 3-4-5).",
      "Área real = 24 m²; altura = 4 m.",
      "Área real = 6.000.000 m²; altura = 4 m.",
      "Área real = 1.200 m²; altura = 2 m."
    ],
    correta: 0,
    gatilho: "Escala linear: 1 cm no mapa = 50.000 cm = 500 m reais. Lados reais: 4 × 500 m = 2.000 m e 6 × 500 m = 3.000 m -> Área = 2.000 × 3.000 = 6.000.000 m² (6 km²). Pitágoras: 3² + h² = 5² -> h = 4 m.",
    resolucao: "Lembre que na escala linear 1:k, a área escala por k² (aqui, 500² = 250.000 m² por cm² do desenho: 24 cm² × 250.000 m² = 6.000.000 m²).",
    regra: "Escala linear = k; Escala de área = k²; Escala de volume = k³. Triângulo 3-4-5 é pitagórico."
  },
  {
    id: "rlm-15",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo problemas matriciais",
    regraTipo: "Sequências, Padrões Matriciais e Operações em Tabelas/Matrizes",
    caso: "Em uma matriz 3×3 numerada linha a linha de 1 a 9 (1ª linha: 1, 2, 3; 2ª linha: 4, 5, 6; 3ª linha: 7, 8, 9):",
    pergunta: "Qual é a soma dos elementos da diagonal principal (a11 + a22 + a33) e qual é o padrão de cada linha?",
    opcoes: [
      "Soma da diagonal principal = 1 + 5 + 9 = 15; em cada linha os números crescem de 1 em 1 (PA de razão 1), e em cada coluna crescem de 3 em 3 (PA de razão 3).",
      "Soma da diagonal principal = 12; cada coluna cresce de 1 em 1.",
      "Soma da diagonal principal = 18; cada linha cresce de 3 em 3.",
      "Soma da diagonal principal = 15; cada linha é uma PG de razão 2."
    ],
    correta: 0,
    gatilho: "Diagonal principal em matriz 3×3 reúne a11 (1), a22 (5) e a33 (9): 1 + 5 + 9 = 15 (que também é a soma de qualquer linha ou coluna central num quadrado/grade 1 a 9).",
    resolucao: "Problemas matriciais em provas costumam pedir padrão por linha, por coluna, por diagonal ou regra de formação a_ij (ex.: 2i + j).",
    regra: "Em grade 1..9 disposta em 3×3: diagonal principal = 1 + 5 + 9 = 15."
  }
  ,{
    id: "rlm-16",
    materia: "Raciocínio Lógico",
    topico: "3. Princípios de contagem e Probabilidade",
    regraTipo: "Princípio Fundamental da Contagem (PFC) com Restrições",
    caso: "Um sistema exige senha de 4 dígitos distintos escolhidos entre {0, 1, 2, 3, 4, 5}, sendo obrigatório que o número formado seja PAR.",
    pergunta: "Quantas senhas distintas podem ser formadas com essas restrições?",
    opcoes: [
      "180 senhas (se o último dígito for 0 -> 1 × 5 × 4 × 3 = 60; se o último dígito for 2 ou 4 -> 2 × 5 × 4 × 3 = 120; soma = 60 + 120 = 180 — pois 0 pode ocupar a primeira posição em uma senha).",
      "120 senhas.",
      "216 senhas.",
      "360 senhas."
    ],
    correta: 0,
    gatilho: "Comece sempre pela posição mais restrita (último dígito par: 0, 2 ou 4 = 3 opções). Como 0 pode iniciar senha (não é número inteiro com restrição de zero à esquerda), temos 3 × 5 × 4 × 3 = 180.",
    resolucao: "Se fosse um 'número inteiro de 4 algarismos distintos' (onde o primeiro algarismo não pode ser zero), seria obrigatório separar o caso em que termina em 0 (5×4×3×1 = 60) do caso em que termina em 2 ou 4 (4×4×3×2 = 96 -> total = 156). Em senhas, 0 à esquerda é permitido!",
    regra: "PFC: comece pela restrição; se houver duas restrições acopladas (par + não começar com 0), divida em casos disjuntos."
  },
  {
    id: "rlm-17",
    materia: "Raciocínio Lógico",
    topico: "3. Princípios de contagem e Probabilidade",
    regraTipo: "Análise Combinatória: Arranjo vs. Combinação",
    caso: "De uma equipe de 8 auditores, deseja-se: (I) escolher 3 para formar uma comissão sem hierarquia de cargos; (II) escolher 3 para ocupar os cargos distintos de Presidente, Relator e Revisor.",
    pergunta: "Quantas escolhas distintas são possíveis em (I) e (II), respectivamente?",
    opcoes: [
      "(I) Combinação C(8,3) = (8×7×6)/(3×2×1) = 56 comissões (a ordem NÃO importa); (II) Arranjo A(8,3) = 8×7×6 = 336 formações (a ordem IMPORTA).",
      "(I) 336 comissões; (II) 56 formações.",
      "Ambas resultam em 8! = 40.320.",
      "(I) 24 comissões; (II) 512 formações."
    ],
    correta: 0,
    gatilho: "Troque a ordem dos escolhidos: se mudar o resultado (Presidente ≠ Relator) = Arranjo/PFC; se não mudar (comissão/equipe/subconjunto) = Combinação (divide por k!).",
    resolucao: "Combinação elimina as k! permutações internas de cada grupo escolhido.",
    regra: "Ordem NÃO importa = Combinação C(n,k) = n! / [k!(n-k)!]; Ordem IMPORTA = Arranjo / PFC."
  },
  {
    id: "rlm-18",
    materia: "Raciocínio Lógico",
    topico: "3. Princípios de contagem e Probabilidade",
    regraTipo: "Permutação Simples, Permutação com Repetição e Elementos Juntos",
    caso: "Considere a palavra 'FISCO' (5 letras distintas) e a palavra 'TRIBUTO' (7 letras, com 'T' repetido 2 vezes).",
    pergunta: "Quantos anagramas de 'FISCO' mantêm as vogais 'I' e 'O' sempre juntas, e quantos anagramas distintos possui a palavra 'TRIBUTO'?",
    opcoes: [
      "Em 'FISCO': 4! × 2! = 24 × 2 = 48 anagramas (amarra-se [IO] como um único bloco -> 4 elementos permutando entre si × 2! trocas internas entre I e O); em 'TRIBUTO': 7! / 2! = 5.040 / 2 = 2.520 anagramas.",
      "Em 'FISCO': 24 anagramas; em 'TRIBUTO': 5.040 anagramas.",
      "Em 'FISCO': 120 anagramas; em 'TRIBUTO': 1.260 anagramas.",
      "Em 'FISCO': 60 anagramas; em 'TRIBUTO': 720 anagramas."
    ],
    correta: 0,
    gatilho: "Elementos juntos = 'amarre' o bloco (conta como 1 elemento) e multiplique pela permutação interna do bloco! Permutação com repetição = n! / (a!·b!...).",
    resolucao: "Se a questão pedisse anagramas em que 'I' e 'O' ficam SEPARADAS, bastaria subtrair do total: 5! - 48 = 120 - 48 = 72.",
    regra: "Juntos = permuta blocos × permuta interna; Repetição = n! / (rep1! · rep2!)."
  },
  {
    id: "rlm-19",
    materia: "Raciocínio Lógico",
    topico: "3. Princípios de contagem e Probabilidade",
    regraTipo: "Combinação com Restrição ('Pelo menos um' / Grupos Mistos)",
    caso: "De 5 auditores e 4 analistas, precisa-se formar uma comissão de 4 pessoas contendo PELO MENOS 2 auditores.",
    pergunta: "De quantas maneiras distintas essa comissão pode ser formada?",
    opcoes: [
      "105 comissões: [C(5,2)×C(4,2)] + [C(5,3)×C(4,1)] + [C(5,4)×C(4,0)] = (10×6) + (10×4) + (5×1) = 60 + 40 + 5 = 105 (ou total C(9,4) - casos proibidos = 126 - [C(5,1)×C(4,3) + C(5,0)×C(4,4)] = 126 - 21 = 105).",
      "60 comissões.",
      "126 comissões.",
      "80 comissões."
    ],
    correta: 0,
    gatilho: "'Pelo menos 2 auditores' em comissão de 4 = (2 aud + 2 ana) OU (3 aud + 1 ana) OU (4 aud + 0 ana). Pelo complementar: Total C(9,4) menos (0 aud ou 1 aud).",
    resolucao: "Sempre que houver poucos casos excluídos, o método do complementar (Total - Proibidos) economiza tempo e evita erro de conta.",
    regra: "Comissão com 'pelo menos k': some os casos válidos disjuntos ou faça Total - Casos Proibidos."
  },
  {
    id: "rlm-20",
    materia: "Raciocínio Lógico",
    topico: "3. Princípios de contagem e Probabilidade",
    regraTipo: "Probabilidade da União, Complementar e Sem Reposição",
    caso: "Em uma urna há 4 processos de importação e 6 de exportação (total = 10). Retiram-se 2 processos sucessivamente SEM reposição.",
    pergunta: "Qual é a probabilidade de ambos serem de importação, e qual é a probabilidade de PELO MENOS UM ser de importação?",
    opcoes: [
      "Ambos de importação: (4/10) × (3/9) = 12/90 = 2/15; Pelo menos um de importação: 1 - P(nenhum de importação) = 1 - [(6/10)×(5/9)] = 1 - 1/3 = 2/3.",
      "Ambos de importação: (4/10) × (4/10) = 16/100; Pelo menos um: 4/10.",
      "Ambos de importação: 2/15; Pelo menos um: 1/3.",
      "Ambos de importação: 4/9; Pelo menos um: 8/10."
    ],
    correta: 0,
    gatilho: "Sem reposição reduz numerador e denominador na 2ª retirada. 'Pelo menos um' = 1 - P(nenhum) (regra do complementar).",
    resolucao: "P(nenhum de importação) = P(ambos de exportação) = (6/10) × (5/9) = 30/90 = 1/3. Logo, P(pelo menos 1 importação) = 1 - 1/3 = 2/3.",
    regra: "P(pelo menos 1) = 1 - P(nenhum); Sem reposição = reduz 1 do total e do grupo retirado."
  },
  {
    id: "rlm-21",
    materia: "Raciocínio Lógico",
    topico: "3. Princípios de contagem e Probabilidade",
    regraTipo: "Probabilidade da União P(A ∪ B) e Eventos Independentes",
    caso: "A probabilidade de o auditor A detectar uma inconsistência é 0,60, e a de o auditor B detectar é 0,50, atuando de forma independente.",
    pergunta: "Qual é a probabilidade de a inconsistência ser detectada (por A, por B ou por ambos)?",
    opcoes: [
      "0,80 (80%) — P(A ∪ B) = P(A) + P(B) - P(A ∩ B) = 0,60 + 0,50 - (0,60 × 0,50) = 1,10 - 0,30 = 0,80 (ou pelo complementar: 1 - (0,40 × 0,50) = 1 - 0,20 = 0,80).",
      "1,10 (110%).",
      "0,30 (30%).",
      "0,55 (55%)."
    ],
    correta: 0,
    gatilho: "Probabilidade nunca ultrapassa 1 (100%)! Em eventos independentes: P(A ∩ B) = P(A) × P(B), e P(A ∪ B) = P(A) + P(B) - P(A)·P(B).",
    resolucao: "Pelo complementar, a única forma de não ser detectada é ambos falharem simultaneamente: 0,40 × 0,50 = 0,20 -> 1 - 0,20 = 0,80.",
    regra: "Eventos independentes: P(A ∩ B) = P(A)·P(B); P(A ∪ B) = P(A) + P(B) - P(A ∩ B)."
  },
  {
    id: "rlm-22",
    materia: "Raciocínio Lógico",
    topico: "4. Operações com conjuntos",
    regraTipo: "Princípio da Inclusão-Exclusão (2 Conjuntos)",
    caso: "Em um grupo de 100 auditores, 65 dominam SQL, 50 dominam Python e 10 não dominam nenhuma das duas linguagens.",
    pergunta: "Quantos auditores dominam AMBAS as linguagens (SQL e Python) e quantos dominam APENAS Python?",
    opcoes: [
      "Ambas (SQL ∩ Python) = 25 auditores; Apenas Python = 25 auditores (50 - 25).",
      "Ambas = 15 auditores; Apenas Python = 35 auditores.",
      "Ambas = 25 auditores; Apenas Python = 50 auditores.",
      "Ambas = 10 auditores; Apenas Python = 40 auditores."
    ],
    correta: 0,
    gatilho: "Total na união = 100 - 10 (nenhuma) = 90. Como 65 + 50 = 115, a interseção é 115 - 90 = 25.",
    resolucao: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B) -> 90 = 65 + 50 - x -> x = 25. Apenas Python = 50 - 25 = 25; Apenas SQL = 65 - 25 = 40 (40 + 25 + 25 + 10 = 100).",
    regra: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B); sempre comece preenchendo o diagrama pela interseção."
  },
  {
    id: "rlm-23",
    materia: "Raciocínio Lógico",
    topico: "4. Operações com conjuntos",
    regraTipo: "Princípio da Inclusão-Exclusão (3 Conjuntos) e Subconjuntos (Conjunto das Partes)",
    caso: "Um conjunto A possui 5 elementos distintos: A = {1, 2, 3, 4, 5}.",
    pergunta: "Quantos subconjuntos possui o conjunto A (cardinalidade do conjunto das partes P(A)), e quantos são subconjuntos PRÓPRIOS?",
    opcoes: [
      "2⁵ = 32 subconjuntos no total (incluindo o conjunto vazio ∅ e o próprio A); e 32 - 1 = 31 subconjuntos próprios (excluindo apenas o próprio A).",
      "5! = 120 subconjuntos.",
      "25 subconjuntos.",
      "10 subconjuntos."
    ],
    correta: 0,
    gatilho: "Número de subconjuntos de um conjunto com n elementos = 2ⁿ (cada elemento tem 2 escolhas: entrar ou não entrar no subconjunto).",
    resolucao: "Subconjunto próprio é todo subconjunto B ⊂ A com B ≠ A (logo, 2ⁿ - 1).",
    regra: "Total de subconjuntos de n elementos = 2ⁿ; Subconjuntos próprios = 2ⁿ - 1."
  },
  {
    id: "rlm-24",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo problemas aritméticos",
    regraTipo: "Regra de Três Composta (Grandezas Diretas e Inversamente Proporcionais)",
    caso: "4 auditores, trabalhando 6 horas por dia, analisam 120 processos em 5 dias.",
    pergunta: "Quantos dias serão necessários para que 6 auditores, trabalhando 8 horas por dia, analisem 360 processos no mesmo ritmo?",
    opcoes: [
      "7,5 dias — montando a razão do produto: Processos / (Auditores × Horas/dia × Dias) = constante -> 120 / (4 × 6 × 5) = 360 / (6 × 8 × D) -> 120 / 120 = 360 / (48D) -> 1 = 360 / 48D -> D = 360 / 48 = 7,5 dias.",
      "15 dias.",
      "5 dias.",
      "10 dias."
    ],
    correta: 0,
    gatilho: "Método 'Processo / Produto': o resultado produzido (120 processos) fica no numerador; todos os recursos que trabalham para produzi-lo (auditores × horas × dias) ficam multiplicados no denominador!",
    resolucao: "120 / 120 = 1 processo por auditor-hora-dia. Para 360 processos com 6 × 8 = 48 auditor-horas por dia: 360 / 48 = 7,5 dias.",
    regra: "Regra de 3 composta: Produção / (Trabalhadores × Tempo × Eficiência) = constante."
  },
  {
    id: "rlm-25",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo problemas aritméticos",
    regraTipo: "Divisão Diretamente e Inversamente Proporcional",
    caso: "Uma gratificação de R$ 26.000,00 será dividida entre três servidores de forma INVERSAMENTE proporcional ao número de faltas de cada um no ano: 2, 3 e 4 faltas.",
    pergunta: "Quanto receberá o servidor que teve apenas 2 faltas?",
    opcoes: [
      "R$ 12.000,00 — partes proporcionais a 1/2, 1/3 e 1/4 -> reduzindo ao mesmo denominador (MMC = 12): 6/12, 4/12 e 3/12 -> soma das partes = 6 + 4 + 3 = 13 -> constante k = 26.000 / 13 = 2.000 -> quem teve 2 faltas recebe 6 × 2.000 = R$ 12.000,00.",
      "R$ 4.000,00.",
      "R$ 8.000,00.",
      "R$ 6.000,00."
    ],
    correta: 0,
    gatilho: "Divisão inversamente proporcional a (a, b, c) = divisão diretamente proporcional aos inversos (1/a, 1/b, 1/c). Tire o MMC para trabalhar só com inteiros!",
    resolucao: "Conferência: 2 faltas = R$ 12.000; 3 faltas = 4 × 2.000 = R$ 8.000; 4 faltas = 3 × 2.000 = R$ 6.000. Soma = 12.000 + 8.000 + 6.000 = R$ 26.000.",
    regra: "Inversamente proporcional a (a, b, c) = diretamente proporcional aos numeradores após igualar denominadores de (1/a, 1/b, 1/c)."
  },
  {
    id: "rlm-26",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo problemas aritméticos",
    regraTipo: "Progressão Aritmética (PA) e Progressão Geométrica (PG)",
    caso: "Em uma meta de fiscalização em PA, no 1º mês foram auditadas 20 empresas e a cada mês aumentam-se 5 empresas durante 12 meses.",
    pergunta: "Quantas empresas serão auditadas no 12º mês (a12) e qual será o total acumulado nos 12 meses (S12)?",
    opcoes: [
      "a12 = 20 + (12 - 1)×5 = 75 empresas; S12 = [(20 + 75) × 12] / 2 = 95 × 6 = 570 empresas.",
      "a12 = 80 empresas; S12 = 600 empresas.",
      "a12 = 75 empresas; S12 = 1.140 empresas.",
      "a12 = 60 empresas; S12 = 480 empresas."
    ],
    correta: 0,
    gatilho: "PA: termo geral an = a1 + (n - 1)·r; soma Sn = [(a1 + an)·n] / 2.",
    resolucao: "Na PG: termo geral an = a1·q^(n-1); soma finita Sn = a1·(q^n - 1)/(q - 1); soma infinita (|q| < 1): S∞ = a1 / (1 - q).",
    regra: "PA: an = a1 + (n-1)r | Sn = (a1 + an)·n / 2. PG infinita (|q|<1): S∞ = a1 / (1 - q)."
  },
  {
    id: "rlm-27",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo problemas aritméticos (MMC e MDC)",
    regraTipo: "Problemas de Ciclos Simultâneos (MMC) e Divisão em Partes Iguais Máximas (MDC)",
    caso: "Três rotinas automáticas de backup rodam a cada 6 horas, 8 horas e 12 horas. Se todas rodaram juntas às 08h00 de segunda-feira:",
    pergunta: "Após quantas horas elas voltarão a rodar simultaneamente e em que dia/horário?",
    opcoes: [
      "Após MMC(6, 8, 12) = 24 horas — ou seja, às 08h00 de terça-feira.",
      "Após MDC(6, 8, 12) = 2 horas — às 10h00 de segunda-feira.",
      "Após 48 horas — às 08h00 de quarta-feira.",
      "Após 26 horas — às 10h00 de terça-feira."
    ],
    correta: 0,
    gatilho: "Encontro futuro / ciclos periódicos simultâneos = MMC; repartir quantidades diferentes em lotes/pedaços iguais de maior tamanho possível = MDC.",
    resolucao: "Fatorando: 6 = 2×3; 8 = 2³; 12 = 2²×3 -> MMC = 2³ × 3 = 24 horas.",
    regra: "Ciclos simultâneos / próximo encontro = MMC; Maior divisor comum / lotes iguais máximos = MDC."
  },
  {
    id: "rlm-28",
    materia: "Raciocínio Lógico",
    topico: "5. Problemas lógicos: Verdades e Mentiras",
    regraTipo: "Dedução por Contradição entre Declarações",
    caso: "Três suspeitos (Ana, Beto e Caio) prestam depoimento, sabendo-se que APENAS UM deles diz a verdade: Ana diz 'Foi Beto'; Beto diz 'Não fui eu'; Caio diz 'Não fui eu'.",
    pergunta: "Quem cometeu o ato e quem disse a verdade?",
    opcoes: [
      "Caio cometeu o ato e Beto disse a verdade (Ana e Beto se contradizem diretamente: um deles diz a verdade e o outro mente; como só há 1 verdadeiro no grupo inteiro, Caio obrigatoriamente mente ao dizer 'Não fui eu' -> logo, foi Caio).",
      "Beto cometeu o ato e Ana disse a verdade.",
      "Ana cometeu o ato e Caio disse a verdade.",
      "Beto cometeu o ato e Caio disse a verdade."
    ],
    correta: 0,
    gatilho: "Procure o par de declarações contraditórias ('Foi Beto' × 'Não fui eu'): uma é V e a outra é F! Se o enunciado diz que há apenas 1 V no total, todos os demais depoimentos são falsos.",
    resolucao: "Conferindo com Caio culpado: Ana ('Foi Beto') = F; Beto ('Não fui eu') = V; Caio ('Não fui eu') = F. Exatamente 1 verdade!",
    regra: "Verdades e mentiras: localize primeiro as afirmações contraditórias (P e ~P) para isolar onde está a verdade."
  },
  {
    id: "rlm-29",
    materia: "Raciocínio Lógico",
    topico: "5. Problemas lógicos: Princípio da Casa dos Pombos (Dirichlet)",
    regraTipo: "Garantia de Certeza no Pior Cenário Possível",
    caso: "Em uma gaveta há 10 pastas azuis, 8 pastas verdes e 6 pastas amarelas, todas indistinguíveis ao tato.",
    pergunta: "Qual é o número MÍNIMO de pastas que devem ser retiradas no escuro para ter CERTEZA ABSOLUTA de obter pelo menos 3 pastas da mesma cor?",
    opcoes: [
      "7 pastas (no pior cenário possível, retiram-se 2 azuis + 2 verdes + 2 amarelas = 6 pastas sem completar 3 de nenhuma cor; a 7ª pasta obrigatoriamente completa 3 de uma das cores).",
      "3 pastas.",
      "19 pastas.",
      "9 pastas."
    ],
    correta: 0,
    gatilho: "Princípio da Casa dos Pombos = simule sempre o PIOR CENÁRIO ('azar máximo') antes do sucesso, e some +1 no final!",
    resolucao: "Se a pergunta pedisse 'pelo menos 3 pastas AZUIS', o pior cenário seria tirar todas as 8 verdes + todas as 6 amarelas + 3 azuis = 17 pastas.",
    regra: "Casa dos Pombos: para garantir k itens da mesma categoria entre c categorias = c·(k - 1) + 1."
  },
  {
    id: "rlm-30",
    materia: "Raciocínio Lógico",
    topico: "5. Raciocínio lógico envolvendo orientação temporal e associação lógica",
    regraTipo: "Calendários (Resto da Divisão por 7) e Tabelas de Associação Lógica",
    caso: "Se o dia 10 de março de determinado ano caiu em uma quarta-feira:",
    pergunta: "Em que dia da semana cairá o dia 25 de maio do mesmo ano (considerando março com 31 dias e abril com 30 dias)?",
    opcoes: [
      "Terça-feira — dias decorridos: (31 - 10) em março + 30 em abril + 25 em maio = 21 + 30 + 25 = 76 dias -> 76 ÷ 7 = 10 semanas completas e resto 6 -> quarta-feira + 6 dias = terça-feira (ou -1 dia da semana).",
      "Quarta-feira.",
      "Quinta-feira.",
      "Segunda-feira."
    ],
    correta: 0,
    gatilho: "A cada 7 dias o dia da semana se repete: calcule o total de dias decorridos, divida por 7 e avance apenas o RESTO da divisão (resto 6 = avançar 6 dias = recuar 1 dia).",
    resolucao: "Confira: 21 (múltiplo de 7 -> 31/03 também é quarta) + 30 (resto 2 -> 30/04 é sexta) + 25 (resto 4 -> sexta + 4 = terça-feira).",
    regra: "Calendário: avança-se exatamente o RESTO da divisão dos dias decorridos por 7."
  }
];
