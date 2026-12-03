window.CASOS_CONTABILIDADE = [
  {
    id: "cont-01",
    materia: "Contabilidade Geral e Avançada",
    topico: "1. Estrutura Conceitual (NBC TG Estrutura Conceitual): 1.1 Patrimônio, 1.2 Características qualitativas, 1.3 Entidade que reporta",
    regraTipo: "Definições de Ativo, Passivo e PL, Características Fundamentais e de Melhoria e Entidade que Reporta",
    caso: "Na elaboração do relatório contábil-financeiro para fins gerais (NBC TG Estrutura Conceitual), avalia-se o controle econômico sobre um recurso com potencial de produzir benefícios econômicos, as características fundamentais e de melhoria da informação e o perímetro da entidade que reporta.",
    pergunta: "Quais são as duas características qualitativas FUNDAMENTAIS da informação contábil útil, o que define Ativo e Passivo na Estrutura Conceitual atual, e como se distingue Entidade que Reporta de Pessoa Jurídica?",
    opcoes: [
      "Características FUNDAMENTAIS: Relevância (valor preditivo e/ou valor confirmatório, balizada pela materialidade) e Representação Fidedigna (completa, neutra — apoiada pela prudência — e livre de erro). Características de MELHORIA: Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade. Ativo = recurso econômico presente controlado pela entidade como resultado de eventos passados (direito com potencial de produzir benefícios econômicos); Passivo = obrigação presente da entidade de transferir recurso econômico como resultado de eventos passados. Entidade que reporta não precisa ser pessoa jurídica (pode ser parcela de entidade ou conjunto de entidades, como demonstrações consolidadas ou combinadas).",
      "As características qualitativas fundamentais são Prudência e Comparabilidade, enquanto Relevância e Representação Fidedigna são apenas características de melhoria.",
      "Para reconhecer um Ativo, exige-se obrigatoriamente a propriedade jurídica formal do bem, não bastando o controle econômico.",
      "Toda entidade que reporta deve coincidir exatamente com uma única pessoa jurídica formalmente inscrita."
    ],
    correta: 0,
    gatilho: "Fundamentais = Relevância + Representação Fidedigna (completa, neutra, livre de erro). Melhoria = Comparabilidade, Verificabilidade, Tempestividade, Compreensibilidade (CVTC). Ativo = controle + recurso econômico presente + evento passado.",
    resolucao: "Na revisão da Estrutura Conceitual, a prudência voltou explicitamente como apoio à neutralidade (não superavaliar ativos/receitas nem subavaliar passivos/despesas).",
    regra: "Fundamentais: Relevância e Representação Fidedigna. Melhoria: CVTC. Ativo exige controle (não propriedade)."
  },
  {
    id: "cont-02",
    materia: "Contabilidade Geral e Avançada",
    topico: "1.1 Equação fundamental do patrimônio e 1.6 Patrimônio Líquido",
    regraTipo: "Situações Líquidas Patrimoniais e Contas do Patrimônio Líquido (Lei 6.404/76)",
    caso: "Uma companhia apresenta Capital Social Subscrito, Capital a Integralizar, Ações em Tesouraria, Reservas de Capital, Ajustes de Avaliação Patrimonial (saldo devedor ou credor), Reservas de Lucros e Prejuízos Acumulados.",
    pergunta: "Quais contas reduzem (têm natureza devedora) o Patrimônio Líquido, quando ocorre passivo a descoberto, e qual o destino obrigatório do saldo credor de Lucros Acumulados nas S.A.?",
    opcoes: [
      "Contas retificadoras (devedoras) do PL: Capital a Integralizar, Ações em Tesouraria, Gastos com Emissão de Títulos Patrimoniais, Prejuízos Acumulados (e Ajuste de Avaliação Patrimonial quando devedor). Passivo a descoberto ocorre quando Passivo Exigível > Ativo (PL < 0). Nas S.A. (Lei 6.404/76), a conta Lucros Acumulados não pode apresentar saldo credor remanescente no encerramento do balanço, devendo ser integralmente destinada (reservas de lucros, dividendos ou aumento de capital).",
      "Ações em Tesouraria classificam-se no Ativo Circulante como aplicações financeiras de curto prazo.",
      "Capital a Integralizar aumenta o Patrimônio Líquido por representar direito a receber de acionistas.",
      "Nas sociedades por ações, o saldo credor de Lucros Acumulados pode ser mantido indefinidamente sem destinação."
    ],
    correta: 0,
    gatilho: "Retificadoras do PL = Capital a Integralizar, Ações em Tesouraria, Prejuízos Acumulados, Gastos com emissão de ações. Passivo a descoberto = Ativo < Passivo (PL negativo). S.A. não mantém saldo credor em Lucros Acumulados.",
    resolucao: "Venda de ações em tesouraria com ágio credita Reserva de Capital (não receita no resultado); com deságio debita Reserva de Capital/Lucros (não despesa).",
    regra: "Ações em tesouraria e Capital a integralizar reduzem o PL; S.A. destina 100% do lucro."
  },
  {
    id: "cont-03",
    materia: "Contabilidade Geral e Avançada",
    topico: "1.6 Patrimônio Líquido: Reservas de Capital vs. Reservas de Lucros e Adiantamento para Futuro Aumento de Capital (AFAC)",
    regraTipo: "Constituição e Utilização de Reservas de Capital e de Lucros e Classificação de AFAC",
    caso: "Uma sociedade recebe ágio na emissão de ações, aliena partes beneficiárias e bônus de subscrição, recebe adiantamentos de sócios para futuro aumento de capital (com e sem cláusula de irretratabilidade) e constitui Reserva Legal e Reserva de Contingências.",
    pergunta: "Como se classificam os AFACs (irrevogáveis vs. revogáveis), quais são as destinações permitidas às Reservas de Capital (Art. 200 da Lei 6.404/76) e quais os limites da Reserva Legal (Art. 193)?",
    opcoes: [
      "AFAC irretratável/irrevogável (sem possibilidade de devolução) = Patrimônio Líquido; AFAC revogável (passível de restituição) = Passivo Não Circulante. Reservas de Capital (ágio na emissão de ações, alienação de partes beneficiárias e bônus de subscrição) só podem ser usadas para: absorver prejuízos que ultrapassarem lucros acumulados e reservas de lucros; resgate, reembolso ou compra de ações; resgate de partes beneficiárias; incorporação ao capital social; pagamento de dividendos a ações preferenciais quando assegurada essa vantagem. Reserva Legal: 5% do lucro líquido antes de qualquer outra destinação, até atingir 20% do capital social (limite obrigatório), podendo deixar de ser constituída quando seu saldo + reservas de capital excederem 30% do capital social (limite facultativo).",
      "Todo AFAC, mesmo com cláusula expressa de devolução aos sócios, classifica-se obrigatoriamente no Patrimônio Líquido.",
      "A Reserva Legal é constituída à razão de 10% do lucro líquido sem qualquer teto percentual em relação ao capital social.",
      "Prêmio na emissão de debêntures e doações/subvenções governamentais hoje são contabilizados diretamente como Reserva de Capital sem transitar pelo resultado."
    ],
    correta: 0,
    gatilho: "AFAC irrevogável = PL; revogável = Passivo. Reserva Legal: 5% do LL; teto obrigatório = 20% do CS; teto facultativo = Reserva Legal + Reservas de Capital > 30% do CS.",
    resolucao: "Desde a Lei 11.638/2007, prêmio na emissão de debêntures e subvenções para investimento transitam pelo resultado antes de eventual destinação para reserva de incentivos fiscais.",
    regra: "AFAC irrevogável = PL; Reserva Legal = 5% LL (teto 20% CS ou 30% CS somada às reservas de capital)."
  },
  {
    id: "cont-04",
    materia: "Contabilidade Geral e Avançada",
    topico: "2. Fatos contábeis, 3. Sistema de contas, 4. Escrituração (4.1 Livros e SPED Contábil) e 5. Balancete de verificação",
    regraTipo: "Fatos Permutativos, Modificativos e Mistos; Fórmulas de Lançamento; ECD/SPED e Limitações do Balancete",
    caso: "Analise: (1) compra de mercadorias a prazo; (2) pagamento de duplicata com juros de mora; (3) recebimento de duplicata com desconto concedido; (4) omissão completa de um lançamento contábil verificada apenas na conciliação, apesar de débitos = créditos no balancete.",
    pergunta: "Como se classificam os fatos (1), (2) e (3), qual a 3ª fórmula de lançamento e o que o balancete de verificação NÃO detecta?",
    opcoes: [
      "(1) Fato Permutativo (qualitativo — altera apenas composição patrimonial sem modificar PL); (2) Fato Misto/Composto Diminutivo (baixa ativo/passivo + despesa de juros reduzindo PL); (3) Fato Misto/Composto Diminutivo (entra caixa menor + despesa de desconto concedido reduzindo PL). As 4 fórmulas de lançamento (1ª: 1D/1C; 2ª: 1D/vários C; 3ª: vários D/1C; 4ª: vários D/vários C — mnemônico 11-12-21-22). O balancete de verificação verifica a igualdade matemática entre débitos e créditos (partidas dobradas), mas NÃO detecta omissão total de lançamento, inversão de contas, lançamento duplicado ou erro de valor igual a débito e a crédito.",
      "Compra de mercadorias a prazo constitui fato modificativo diminutivo por gerar uma obrigação no passivo.",
      "O balancete de verificação garante que não há nenhum erro de classificação contábil ou omissão de notas fiscais.",
      "Na 3ª fórmula de lançamento há apenas uma conta debitada e várias contas creditadas."
    ],
    correta: 0,
    gatilho: "Fórmulas: 1ª (1D-1C), 2ª (1D-NC), 3ª (ND-1C), 4ª (ND-NC). Balancete testa igualdade D=C, mas não detecta omissão total, inversão de contas ou duplicidade.",
    resolucao: "O Livro Diário é obrigatório, cronológico e formalizado digitalmente via Escrituração Contábil Digital (ECD) no SPED Contábil.",
    regra: "Fatos: Permutativo (PL igual), Modificativo (altera PL), Misto (ambos). Balancete não pega omissão ou inversão."
  },
  {
    id: "cont-05",
    materia: "Contabilidade Geral e Avançada",
    topico: "6. Instrumentos financeiros: definições, classificação, reconhecimento e mensuração (NBC TG 48 / CPC 48)",
    regraTipo: "Categorias de Ativos Financeiros (Custo Amortizado, VJORA e VJR) e Modelo de Perdas de Crédito Esperadas (ECL)",
    caso: "Uma empresa adquire títulos financeiros e avalia o modelo de negócios da gestão (manter para receber fluxos contratuais; manter para receber fluxos contratuais e vender; ou negociar/outros) e o teste SPPI (somente pagamento de principal e juros).",
    pergunta: "Quais são as 3 categorias de mensuração de ativos financeiros na NBC TG 48 (CPC 48) e onde são reconhecidas as variações do valor justo em cada uma?",
    opcoes: [
      "1) Custo Amortizado (modelo de negócios = manter para receber fluxos contratuais + passa no teste SPPI — juros pelo método da taxa efetiva no resultado, sem marcação a mercado); 2) Valor Justo por meio de Outros Resultados Abrangentes — VJORA (manter para receber fluxos contratuais E vender + passa no SPPI — variação a valor justo vai para ORA no PL e é reciclada ao resultado na baixa de instrumentos de dívida); 3) Valor Justo por meio do Resultado — VJR (categoria residual/negociação ou que falha no SPPI — variações a valor justo vão diretamente ao Resultado). Perdas de crédito são mensuradas pelo modelo de Perdas de Crédito Esperadas (ECL).",
      "Na NBC TG 48, todos os títulos mantidos até o vencimento são mensurados obrigatoriamente a valor justo no resultado.",
      "Instrumentos patrimoniais (ações de outras empresas) designados irrevogavelmente ao VJORA têm seus ganhos reciclados para a DRE na venda.",
      "A NBC TG 48 adota o modelo de perdas incorridas, proibindo reconhecer perdas esperadas antes do inadimplemento."
    ],
    correta: 0,
    gatilho: "NBC TG 48: Custo Amortizado (manter + SPPI) | VJORA (manter e vender + SPPI) | VJR (residual/trading/falha SPPI). ECL = perdas esperadas (12 meses ou vida inteira).",
    resolucao: "Atenção: para ações designadas no reconhecimento inicial como VJORA, as variações permanecem em ORA e NÃO são recicladas para o resultado na venda (apenas dividendos vão ao resultado).",
    regra: "NBC TG 48: Custo Amortizado, VJORA e VJR (modelo de negócios + SPPI); perda de crédito = esperada (ECL)."
  },
  {
    id: "cont-06",
    materia: "Contabilidade Geral e Avançada",
    topico: "7. Provisões, Passivos Contingentes e Ativos Contingentes (NBC TG 25 / CPC 25)",
    regraTipo: "Graus de Probabilidade (Provável, Possível, Remota) e Tratamento Contábil (Reconhecer, Divulgar em Nota ou Não Fazer Nada)",
    caso: "Uma companhia enfrenta três ações judiciais: (A) perda provável (>50%) com valor confiavelmente estimável; (B) perda possível (não provável, mas não remota); (C) perda remota; além disso, possui ação judicial ativa em que o ganho é provável (mas não praticamente certo).",
    pergunta: "Qual é o tratamento contábil correto para (A), (B), (C) e para o ativo contingente com ganho provável?",
    opcoes: [
      "(A) Passivo com obrigação presente, saída PROVÁVEL de recursos e estimativa confiável = RECONHECE PROVISÃO no passivo e divulga em notas explicativas; (B) Passivo Contingente com saída POSSÍVEL = NÃO reconhece no balanço, apenas DIVULGA em notas explicativas; (C) Passivo Contingente com saída REMOTA = NÃO reconhece nem divulga. Ativo Contingente com entrada PROVÁVEL = NÃO reconhece no balanço, apenas DIVULGA em notas explicativas (ativo contingente só deixa de ser contingente e é reconhecido quando a realização do ganho for PRATICAMENTE CERTA).",
      "Passivos contingentes possíveis devem ser provisionados no passivo circulante pelo valor máximo pedido pelo autor.",
      "Ativos contingentes com ganho provável são reconhecidos imediatamente no ativo circulante e como receita na DRE.",
      "Provisões para reestruturação podem ser constituídas livremente apenas por decisão interna não comunicada nem iniciada."
    ],
    correta: 0,
    gatilho: "Passivo: Provável + estimável = Provisiona + Nota | Possível = Só Nota | Remota = Nada. Ativo Contingente: Praticamente certo = Reconhece | Provável = Só Nota | Possível/Remoto = Nada.",
    resolucao: "Provisão é um passivo de prazo ou de valor incertos (não se confunde com contas retificadoras do ativo, como PECLD, nem com passivos certos como férias/13º a pagar).",
    regra: "Passivo: Provável (provisiona), Possível (nota), Remoto (nada). Ativo: Praticamente certo (reconhece), Provável (nota)."
  },
  {
    id: "cont-07",
    materia: "Contabilidade Geral e Avançada",
    topico: "8. Participações Societárias (Lei 6.404/76, NBC TG 18 (R4), ITG 09 (R2) e NBC TG 36 (R3))",
    regraTipo: "Método da Equivalência Patrimonial (MEP), Influência Significativa, Dividendos e Lucros Não Realizados",
    caso: "Uma investidora detém 30% do capital votante de uma coligada (presunção relativa de influência significativa ≥ 20% do capital votante, Art. 243, § 5º da Lei 6.404/76). A coligada apura lucro líquido de R$ 200.000, distribui dividendos de R$ 60.000 e vendeu mercadorias à investidora gerando lucro não realizado (em estoque final na investidora) de R$ 20.000.",
    pergunta: "Como se contabilizam o resultado de equivalência patrimonial (REP), os lucros não realizados (operação ascendente vs. descendente) e o recebimento de dividendos sob o MEP?",
    opcoes: [
      "Sob o MEP: o lucro da coligada aumenta o investimento (D - Investimentos / C - Receita de MEP), mas lucros não realizados em operações intercompanhias devem ser eliminados: na operação ASCENDENTE (coligada vende para investidora), elimina-se proporcionalmente à participação (30% × 20.000 = 6.000 -> REP = 30% × 200.000 - 6.000 = R$ 54.000); na operação DESCENDENTE (investidora vende para coligada), elimina-se integralmente (100% do lucro não realizado, conforme ITG 09). O recebimento de dividendos sob o MEP NÃO é receita: reduz o saldo do investimento (D - Caixa/Dividendos a Receber / C - Investimentos = 30% × 60.000 = R$ 18.000).",
      "Sob o MEP, os dividendos recebidos da coligada são contabilizados como receita operacional na DRE da investidora.",
      "Na operação descendente (investidora vende para coligada), elimina-se apenas o percentual de participação da investidora.",
      "A influência significativa exige obrigatoriamente mais de 50% do capital votante."
    ],
    correta: 0,
    gatilho: "MEP: Lucro da investida = D-Investimento / C-Receita MEP. Dividendos = D-Caixa / C-Investimento (permuta, não receita!). Lucro não realizado: Ascendente (investida -> investidora) = elimina % participação; Descendente (investidora -> investida) = elimina 100% (ITG 09).",
    resolucao: "No método de custo (instrumento financeiro sem influência significativa/controle), os dividendos são reconhecidos como receita (salvo distribuição de lucros pré-aquisição conforme regras aplicáveis).",
    regra: "MEP: Dividendos reduzem o Investimento. Lucro não realizado: Ascendente = % participação; Descendente = 100%."
  },
  {
    id: "cont-08",
    materia: "Contabilidade Geral e Avançada",
    topico: "9. Combinação de negócios (NBC TG 15 (R4), ITG 09 (R2) e NBC TG 36 (R3))",
    regraTipo: "Método de Aquisição, Valor Justo dos Ativos Líquidos, Goodwill (Ágio por Expectativa de Rentabilidade Futura) e Ganho por Compra Vantajosa",
    caso: "A Empresa A adquire 80% do controle da Empresa B pagando R$ 1.000.000. Na data de aquisição, o patrimônio líquido contábil de B é R$ 800.000 e o valor justo líquido dos ativos identificáveis e passivos assumidos de B é R$ 1.100.000 (mais-valia de R$ 300.000). A participação de não controladores (20%) é mensurada pela parcela proporcional do valor justo dos ativos líquidos (R$ 220.000).",
    pergunta: "Qual é o valor do goodwill (ou ganho por compra vantajosa) nessa combinação de negócios, e como são tratados os custos da transação e o goodwill posteriormente?",
    opcoes: [
      "Contraprestação transferida (R$ 1.000.000) + Participação de não controladores (R$ 220.000) = R$ 1.220.000, menos Valor Justo dos ativos líquidos identificáveis (R$ 1.100.000) = Goodwill de R$ 120.000 (no balanço individual da investidora: D-Investimento R$ 880.000 [80% × 1.100.000] e D-Goodwill R$ 120.000). Custos diretamente atribuíveis à aquisição (honorários, auditoria, assessoria) são reconhecidos como DESPESA no resultado quando incorridos (não integram o goodwill). O goodwill NÃO é amortizado, sendo submetido ao teste de recuperabilidade (impairment) no mínimo anualmente. Se o valor justo líquido superasse a contraprestação + PNC, haveria Ganho por Compra Vantajosa reconhecido diretamente no RESULTADO do adquirente (após reavaliação).",
      "Os honorários jurídicos e de auditoria da combinação de negócios são capitalizados como acréscimo ao goodwill.",
      "O goodwill apurado na combinação de negócios deve ser amortizado linearmente em 10 anos na contabilidade societária.",
      "O ganho por compra vantajosa (deságio) é registrado diretamente no Patrimônio Líquido como reserva de capital."
    ],
    correta: 0,
    gatilho: "Goodwill = (Contraprestação + PNC) - VJ Ativos Líquidos Identificáveis. Custos da transação = DESPESA. Goodwill não amortiza (só impairment anual). Compra vantajosa = GANHO NO RESULTADO.",
    resolucao: "No balanço individual (ITG 09), o ágio por rentabilidade futura (goodwill) integra o subgrupo Investimentos; no balanço consolidado (NBC TG 36), é reclassificado para o Intangível.",
    regra: "Goodwill = não amortiza (só impairment); custos da transação = despesa; compra vantajosa = ganho no resultado."
  },
  {
    id: "cont-09",
    materia: "Contabilidade Geral e Avançada",
    topico: "10. Redução ao valor recuperável (NBC TG 01 (R4) / CPC 01)",
    regraTipo: "Valor Recuperável (Maior entre Valor Justo Líquido de Venda e Valor em Uso), Perda por Impairment e Reversão",
    caso: "Um equipamento possui valor contábil líquido de R$ 500.000, valor justo líquido de despesas de venda de R$ 410.000 e valor em uso (fluxos de caixa futuros descontados) de R$ 440.000.",
    pergunta: "Qual é o valor recuperável do equipamento, qual o valor da perda por desvalorização (impairment) e quais as regras para reversão posterior?",
    opcoes: [
      "Valor recuperável = MAIOR entre o valor justo líquido de despesa de venda (R$ 410.000) e o valor em uso (R$ 440.000) = R$ 440.000. Perda por impairment = R$ 500.000 - R$ 440.000 = R$ 60.000 (D - Perda por Desvalorização [Resultado] / C - Perda Estimada por Redução ao Valor Recuperável [retificadora do ativo]). Reversão: é permitida para ativos em geral quando cessarem as circunstâncias da perda, limitada ao valor contábil que o ativo teria (líquido de depreciação/amortização) caso nenhuma perda tivesse sido reconhecida no passado; porém, perda por impairment de GOODWILL JAMAIS pode ser revertida.",
      "O valor recuperável é sempre o MENOR entre o valor justo líquido de venda e o valor em uso.",
      "A perda por impairment de goodwill pode ser revertida nos exercícios seguintes caso o lucro da entidade aumente.",
      "Na reversão de perda por impairment de imobilizado, pode-se elevar o valor contábil acima do custo histórico depreciado original."
    ],
    correta: 0,
    gatilho: "Valor Recuperável = MAIOR (VJ líquido de venda vs. Valor em Uso). Se Contábil > Recuperável -> Perda no resultado. Reversão: teto = valor contábil histórico depreciado; Goodwill = NUNCA reverte.",
    resolucao: "Ativos intangíveis com vida útil indefinida, intangíveis ainda não disponíveis para uso e goodwill devem ser testados anualmente independentemente de haver indícios de desvalorização.",
    regra: "Recuperável = MAIOR (VJ líquido vs. Valor em uso). Reversão limitada ao histórico depreciado; Goodwill nunca reverte."
  },
  {
    id: "cont-10",
    materia: "Contabilidade Geral e Avançada",
    topico: "11. Depreciação, amortização e exaustão e 12. Reparo, conservação e gastos de capital (NBC TG 27 (R4))",
    regraTipo: "Valor Depreciável, Métodos de Depreciação, Início/Fim da Depreciação e Gastos de Capital vs. Gastos do Período",
    caso: "Uma máquina custou R$ 220.000, tem valor residual estimado de R$ 20.000 e vida útil de 5 anos (ou 100.000 unidades produzidas). Posteriormente, realiza-se: (I) manutenção rotineira de limpeza e lubrificação; (II) substituição de componente principal que amplia a vida útil e a capacidade produtiva.",
    pergunta: "Qual é o valor depreciável, quando se inicia e cessa a depreciação, e como se contabilizam os gastos (I) e (II)?",
    opcoes: [
      "Valor depreciável = Custo (R$ 220.000) menos Valor Residual (R$ 20.000) = R$ 200.000 (R$ 40.000/ano pelo método linear). A depreciação INICIA-SE quando o ativo está disponível para uso (no local e condição necessários para funcionar conforme pretendido pela administração, mesmo que ainda ocioso) e CESSA na data mais antiga entre a classificação como mantido para venda (NBC TG 31) e a baixa do ativo (não cessa quando o ativo fica ocioso ou retirado de uso ativo, salvo métodos baseados no uso como unidades produzidas). (I) Reparo e conservação rotineiros = DESPESA do período; (II) Gasto que gera benefícios econômicos futuros adicionais (substituição de componente relevante/melhoria) = CAPITALIZADO no ativo (baixando-se o valor contábil do componente substituído).",
      "A depreciação cessa automaticamente sempre que a máquina fica temporariamente ociosa na fábrica.",
      "Terrenos possuem vida útil definida e devem ser depreciados linearmente em 25 anos.",
      "Manutenção e reparos periódicos rotineiros são capitalizados no custo do ativo imobilizado."
    ],
    correta: 0,
    gatilho: "Valor depreciável = Custo - Residual. Início = disponível para uso. Não para na ociosidade! Cessa = mantido para venda (NBC TG 31) ou baixa. Reparo rotineiro = despesa; melhoria/componente = ativo.",
    resolucao: "Lembre: Depreciação (bens tangíveis do imobilizado — exceto terrenos em regra), Amortização (intangíveis de vida útil definida e benfeitorias em imóveis de terceiros) e Exaustão (recursos naturais esgotáveis: minas, florestas, jazidas).",
    regra: "Depreciação começa quando disponível para uso e não para se ficar ocioso. Manutenção = despesa; Componente/melhoria = ativo."
  },
  {
    id: "cont-11",
    materia: "Contabilidade Geral e Avançada",
    topico: "13. Debêntures e 14. Partes beneficiárias (Lei 6.404/76)",
    regraTipo: "Emissão de Debêntures com Ágio, Deságio e Custos de Transação (NBC TG 08) e Tratamento das Partes Beneficiárias",
    caso: "Uma companhia aberta emite debêntures com valor de face de R$ 1.000.000, captando R$ 1.030.000 (ágio de R$ 30.000) e incorrendo em R$ 10.000 de custos de transação; paralelamente, analisa a emissão de partes beneficiárias.",
    pergunta: "Como são contabilizados os custos de transação e o prêmio/ágio na emissão de debêntures (NBC TG 08), e qual é o tratamento das partes beneficiárias na Lei 6.404/76?",
    opcoes: [
      "Na emissão de debêntures: os custos de transação (R$ 10.000) são contabilizados em conta RETIFICADORA do passivo ('Custos de Transação a Amortizar') e o prêmio/ágio na emissão (R$ 30.000) é registrado no passivo ('Prêmio na Emissão de Debêntures a Apropriar' — não vai diretamente para Reserva de Capital), sendo ambos apropriados ao resultado ao longo do prazo do título pelo método da taxa efetiva de juros (custo amortizado). Partes beneficiárias (Art. 46 da Lei 6.404/76): títulos negociáveis sem valor nominal e estranhos ao capital social que conferem direito de crédito eventual contra a companhia (participação nos lucros anuais limitada a 0,1 = 10% dos lucros); é VEDADA às companhias ABERTAS a emissão de partes beneficiárias; se alienadas onerosamente por companhia fechada, o produto vai para Reserva de Capital.",
      "Os custos de transação na emissão de debêntures são lançados imediatamente como despesa no dia da emissão.",
      "Companhias abertas podem emitir livremente partes beneficiárias até o limite de 50% do lucro líquido.",
      "Partes beneficiárias integram o capital social com direito a voto nas assembleias gerais."
    ],
    correta: 0,
    gatilho: "Debêntures (NBC TG 08): custos de transação = retificadora do passivo; ágio/prêmio = passivo a apropriar (ambos apropriados pela taxa efetiva). Partes beneficiárias: teto 10% lucros; PROIBIDO em Cia Aberta; alienação onerosa = Reserva de Capital.",
    resolucao: "Atenção à pegadinha clássica: antes da Lei 11.638/07 o prêmio na emissão de debêntures ia para Reserva de Capital; hoje é diferido no passivo e apropriado ao resultado pela taxa efetiva.",
    regra: "Debêntures: custos (retificadora passivo) e ágio (passivo) -> taxa efetiva. Partes beneficiárias: vedadas em Cia Aberta, teto 10%."
  },
  {
    id: "cont-12",
    materia: "Contabilidade Geral e Avançada",
    topico: "15. Operações financeiras ativas e passivas, empréstimos/financiamentos e Ajuste a Valor Presente (AVP — NBC TG 12)",
    regraTipo: "Encargos Financeiros a Transcorrer (Conta Retificadora) e Ajuste a Valor Presente (AVP) de Ativos e Passivos",
    caso: "Uma empresa obtém empréstimo bancário de R$ 100.000 com juros prefixados totais de R$ 24.000 embutidos no contrato de R$ 124.000; além disso, realiza venda a prazo de longo prazo por R$ 110.000 cujo valor presente descontado à taxa de mercado é R$ 100.000.",
    pergunta: "Como se classificam os 'Encargos Financeiros a Transcorrer' no balanço e como funciona o Ajuste a Valor Presente (NBC TG 12) na venda a prazo?",
    opcoes: [
      "Os Encargos Financeiros a Transcorrer (R$ 24.000) são conta RETIFICADORA DO PASSIVO ('Empréstimos e Financiamentos'), reduzindo o passivo inicial para o valor líquido recebido (R$ 100.000) e sendo apropriados como despesa financeira pro rata temporis pelo regime de competência. No AVP (NBC TG 12): ativos e passivos decorrentes de operações de longo prazo (e de curto prazo quando houver efeito relevante) são ajustados a valor presente; na venda a prazo de R$ 110.000 com VP de R$ 100.000, reconhece-se Receita de Vendas de R$ 100.000 e conta retificadora de Clientes ('Receita Financeira a Apropriar / AVP' de R$ 10.000), apropriada ao resultado financeiro pelo prazo.",
      "Encargos financeiros a transcorrer são registrados no Ativo Circulante como despesas antecipadas.",
      "Na venda a prazo com AVP, os R$ 110.000 totais são reconhecidos integralmente como Receita Bruta de Vendas no dia da entrega.",
      "O Ajuste a Valor Presente aplica-se exclusivamente a ativos de curto prazo sem relevância financeira."
    ],
    correta: 0,
    gatilho: "Encargos financeiros a transcorrer = RETIFICADORA DO PASSIVO (nunca ativo!). AVP = separa preço à vista (receita/custo) dos juros implícitos (apropriados pelo tempo).",
    resolucao: "Uma das maiores pegadinhas de banca é afirmar que 'Juros a Transcorrer' sobre empréstimos são Ativo (Despesa Antecipada) — na verdade, são Retificadora do Passivo!",
    regra: "Juros a transcorrer = retificadora do passivo; AVP = reconhece valor presente à vista e apropria juros no tempo."
  },
  {
    id: "cont-13",
    materia: "Contabilidade Geral e Avançada",
    topico: "16. Despesas antecipadas e receitas antecipadas e 17. Folha de pagamentos",
    regraTipo: "Princípio da Competência (Prêmios de Seguro a Apropriar, Adiantamentos) e Contabilização da Folha de Pagamentos",
    caso: "Em 01/10/X1, a empresa paga à vista R$ 24.000 por apólice de seguro anual (12 meses) com vigência imediata. No mês, apura folha de pagamento com salários brutos de R$ 50.000, INSS retido dos empregados de R$ 5.000, IRRF de R$ 3.000, INSS patronal de R$ 10.000 e FGTS de R$ 4.000.",
    pergunta: "Qual o saldo de 'Seguros a Apropriar' no Ativo Circulante em 31/12/X1 e qual o total da DESPESA da empresa com a folha de pagamentos do mês?",
    opcoes: [
      "Seguro: R$ 24.000 / 12 meses = R$ 2.000/mês; transcorridos 3 meses (out, nov, dez/X1) = R$ 6.000 de despesa no resultado de X1, restando R$ 18.000 em Despesas Antecipadas (Ativo Circulante) em 31/12/X1. Folha de pagamentos: são DESPESAS da empresa os salários brutos (R$ 50.000) + INSS patronal (R$ 10.000) + FGTS (R$ 4.000) = R$ 64.000. O INSS retido dos empregados (R$ 5.000) e o IRRF (R$ 3.000) NÃO são despesas da empresa — são apenas retenções descontadas dos salários a pagar e recolhidas ao fisco (passivo).",
      "Os R$ 24.000 do seguro são lançados integralmente como despesa em outubro de X1.",
      "O INSS retido dos empregados e o IRRF somam-se aos salários brutos aumentando a despesa total da empresa para R$ 72.000.",
      "Receitas antecipadas (recebidas antes da entrega do bem ou prestação do serviço) são reconhecidas imediatamente na DRE."
    ],
    correta: 0,
    gatilho: "Despesa antecipada = Ativo (apropria pelo tempo/consumo). Receita antecipada = Passivo (apropria na entrega/execução). Folha: Despesa da empresa = Salário Bruto + Encargos Patronais (INSS patronal + FGTS); retenções (INSS empregado/IRRF) saem do salário bruto, não somam despesa!",
    resolucao: "Lembre que o salário líquido a pagar aos empregados no caso é R$ 50.000 - R$ 5.000 - R$ 3.000 = R$ 42.000.",
    regra: "Despesa folha = Salário Bruto + INSS Patronal + FGTS (retenções do empregado não aumentam despesa da empresa)."
  },
  {
    id: "cont-14",
    materia: "Contabilidade Geral e Avançada",
    topico: "18. Operações com mercadorias e estoques (NBC TG 16 (R2) / CPC 16)",
    regraTipo: "Custo de Aquisição, Tributos Recuperáveis vs. Não Recuperáveis, Fretes/Seguros, Descontos Incondicionais vs. Condicionais e Mensuração (Custo vs. VRL)",
    caso: "Uma empresa compra mercadorias por R$ 100.000 (com R$ 12.000 de tributos recuperáveis incluídos), obtém desconto incondicional na nota de R$ 5.000, paga frete sobre compras de R$ 3.000 e depois paga antecipadamente a duplicata obtendo desconto financeiro de R$ 2.000. No encerramento, o custo do estoque é R$ 86.000 e o valor realizável líquido (VRL) é R$ 82.000.",
    pergunta: "Qual é o custo de aquisição inicial do estoque, como se tratam frete sobre vendas e desconto financeiro, e por qual valor o estoque fica no balanço?",
    opcoes: [
      "Custo do estoque = R$ 100.000 (preço) - R$ 5.000 (desconto comercial/incondicional) - R$ 12.000 (tributos recuperáveis) + R$ 3.000 (frete sobre compras) = R$ 86.000. O desconto financeiro (condicional) obtido no pagamento antecipado é RECEITA FINANCEIRA (não reduz o estoque); frete sobre VENDAS é DESPESA COM VENDAS (não integra CMV/estoque). Na avaliação final, o estoque é mensurado pelo MENOR entre o custo (R$ 86.000) e o valor realizável líquido (R$ 82.000), reconhecendo perda estimada de R$ 4.000 no resultado (NBC TG 16).",
      "Tributos recuperáveis integram o custo do estoque, e descontos financeiros obtidos reduzem o valor dos estoques.",
      "O frete pago na entrega das mercadorias vendidas aos clientes incorpora-se ao estoque final.",
      "Pela NBC TG 16, estoques são mensurados pelo MAIOR valor entre custo e valor realizável líquido, e o método UEPS é permitido."
    ],
    correta: 0,
    gatilho: "Estoque = Preço - Desconto incondicional - Tributos recuperáveis + Frete/seguro sobre COMPRAS + Tributos não recuperáveis. Desconto condicional/financeiro = Receita/Despesa financeira. Avaliação = MENOR entre Custo e VRL. UEPS = PROIBIDO!",
    resolucao: "Pela NBC TG 16, são vedados como custo do estoque: desperdícios anormais, custos de armazenagem (salvo se necessários entre etapas produtivas), despesas administrativas gerais e despesas de vendas.",
    regra: "Estoque = líquido de tributos recuperáveis e descontos incondicionais + frete s/ compra; avaliar pelo MENOR (Custo vs. VRL)."
  },
  {
    id: "cont-15",
    materia: "Contabilidade Geral e Avançada",
    topico: "19. Operações de arrendamento mercantil (NBC TG 06 (R3) / CPC 06 / IFRS 16)",
    regraTipo: "Modelo Único do Arrendatário (Ativo de Direito de Uso e Passivo de Arrendamento) vs. Modelo Dual do Arrendador (Operacional vs. Financeiro)",
    caso: "Uma empresa celebra contrato de arrendamento de 5 anos de uma frota de veículos (não sendo de curto prazo ≤ 12 meses nem de baixo valor), assumindo pagamentos futuros descontados a valor presente de R$ 400.000.",
    pergunta: "Qual é o tratamento contábil exigido pela NBC TG 06 (R3) para o ARRENDATÁRIO e para o ARRENDADOR?",
    opcoes: [
      "Para o ARRENDATÁRIO: modelo único — reconhece no balanço um ATIVO DE DIREITO DE USO (depreciado ao longo do prazo/vida útil) e um PASSIVO DE ARRENDAMENTO (valor presente dos pagamentos futuros, apropriando juros como despesa financeira pelo método da taxa efetiva), salvo isenções opcionais para curto prazo (≤ 12 meses sem opção de compra) ou ativo subjacente de baixo valor. Para o ARRENDADOR: mantém a distinção entre arrendamento FINANCEIRO (transfere substancialmente riscos e benefícios da propriedade — baixa o ativo e reconhece recebível) e arrendamento OPERACIONAL (mantém o ativo no balanço e reconhece receita de aluguel linearmente).",
      "Na NBC TG 06 (R3), o arrendatário classifica a maioria dos contratos como arrendamento operacional fora do balanço (off-balance sheet).",
      "O arrendador aplica o modelo único sem distinção entre arrendamento operacional e financeiro.",
      "O passivo de arrendamento é reconhecido pelo valor nominal bruto futuro sem desconto a valor presente."
    ],
    correta: 0,
    gatilho: "NBC TG 06 (R3): Arrendatário = tudo no balanço (Ativo de Direito de Uso + Passivo de Arrendamento a VP), salvo curto prazo (≤12m) ou baixo valor. Arrendador = mantém Financeiro vs. Operacional.",
    resolucao: "Para o arrendatário, a despesa total passa a compor-se de depreciação do ativo de direito de uso + despesa financeira do passivo de arrendamento (em vez de despesa linear de aluguel).",
    regra: "Arrendatário = Ativo de Direito de Uso + Passivo de Arrendamento (a VP). Arrendador = Financeiro vs. Operacional."
  },
  {
    id: "cont-16",
    materia: "Contabilidade Geral e Avançada",
    topico: "20. Ativo Não Circulante Mantido para Venda, Operação Descontinuada (NBC TG 31) e Propriedade para Investimento (NBC TG 28)",
    regraTipo: "Reclassificação para Ativo Circulante (NBC TG 31), Cessação da Depreciação e Propriedade para Investimento (Custo vs. Valor Justo)",
    caso: "Uma empresa decide vender um galpão antes usado na fábrica, que está disponível para venda imediata nas condições atuais e com venda altamente provável em até 12 meses; em outro caso, possui imóvel mantido exclusivamente para auferir aluguéis ou valorização de capital.",
    pergunta: "Como são classificados e mensurados o galpão mantido para venda (NBC TG 31) e a propriedade para investimento (NBC TG 28)?",
    opcoes: [
      "ANC Mantido para Venda (NBC TG 31): reclassificado para o ATIVO CIRCULANTE em linha separada, CESSA A DEPRECIAÇÃO e passa a ser mensurado pelo MENOR entre o valor contábil e o valor justo líquido de despesas de venda; resultados de Operações Descontinuadas são apresentados em linha única destacada na DRE após o lucro das operações continuadas. Propriedade para Investimento (NBC TG 28 — mantida para aluguel ou valorização): pode ser mensurada pelo método do CUSTO (com depreciação) ou pelo método do VALOR JUSTO (sem depreciação, com variação do valor justo indo diretamente para o RESULTADO do período).",
      "Ativo Não Circulante Mantido para Venda permanece no Imobilizado e continua sendo depreciado normalmente até a escritura.",
      "Na Propriedade para Investimento mensurada a valor justo, a variação de valor justo é registrada em Outros Resultados Abrangentes no PL.",
      "Imóvel ocupado pela própria administração da empresa classifica-se como Propriedade para Investimento."
    ],
    correta: 0,
    gatilho: "NBC TG 31 (Mantido para Venda): vai para o ATIVO CIRCULANTE, PARA DE DEPRECIAR e avalia pelo MENOR (Contábil vs. VJ líquido). NBC TG 28 (Propriedade p/ Investimento): Custo (deprecia) ou Valor Justo (não deprecia; variação vai ao RESULTADO).",
    resolucao: "Lembre que imóvel ocupado pelo proprietário é Imobilizado (NBC TG 27), enquanto imóvel para aluguel ou valorização é Propriedade para Investimento (NBC TG 28).",
    regra: "Mantido p/ venda = Ativo Circulante, sem depreciação, menor (Contábil vs. VJ líquido). Prop. Investimento a VJ = variação no Resultado."
  },
  {
    id: "cont-17",
    materia: "Contabilidade Geral e Avançada",
    topico: "21. Ativos Intangíveis (NBC TG 04 (R4) / CPC 04)",
    regraTipo: "Pesquisa vs. Desenvolvimento, Intangíveis Gerados Internamente vs. Adquiridos e Vida Útil Definida vs. Indefinida",
    caso: "Uma companhia desenvolve internamente um novo software/tecnologia, gastando R$ 100.000 na fase de pesquisa e R$ 250.000 na fase de desenvolvimento após comprovar viabilidade técnica, intenção de concluir/usar e benefícios econômicos futuros.",
    pergunta: "Como são contabilizados os gastos nas fases de pesquisa e de desenvolvimento, quais intangíveis gerados internamente jamais podem ser reconhecidos como ativo, e como se tratam intangíveis de vida útil indefinida?",
    opcoes: [
      "Fase de PESQUISA = sempre DESPESA no resultado quando incorrida (jamais capitalizável); Fase de DESENVOLVIMENTO = CAPITALIZADA como Ativo Intangível somente a partir do momento em que a entidade demonstrar todos os critérios técnicos, financeiros e econômicos exigidos pela NBC TG 04 (gastos já reconhecidos como despesa anteriormente não podem ser reativados retroativamente). Goodwill gerado internamente, marcas, títulos de publicações, listas de clientes e itens semelhantes gerados internamente NUNCA são reconhecidos como ativo. Intangíveis com vida útil INDEFINIDA não são amortizados, mas testados anualmente por impairment.",
      "Gastos com pesquisa e marcas geradas internamente devem ser ativados no Intangível e amortizados em 5 anos.",
      "Se a fase de desenvolvimento comprovar viabilidade no ano 2, os gastos de pesquisa lançados como despesa no ano 1 devem ser estornados e ativados.",
      "Ativos intangíveis de vida útil indefinida são amortizados obrigatoriamente no prazo máximo de 10 anos."
    ],
    correta: 0,
    gatilho: "Pesquisa = DESPESA. Desenvolvimento = ATIVO (se cumprir os 6 requisitos). Marca/goodwill/lista de clientes gerados internamente = NUNCA ativa. Vida útil indefinida = não amortiza (só impairment anual).",
    resolucao: "Se a empresa não conseguir separar a fase de pesquisa da fase de desenvolvimento de um projeto interno, trata todos os gastos como se fossem da fase de pesquisa (despesa).",
    regra: "Pesquisa = despesa; Desenvolvimento = ativo (após viabilidade); Marca/goodwill interno = nunca ativa."
  },
  {
    id: "cont-18",
    materia: "Contabilidade Geral e Avançada",
    topico: "22. Apuração e Destinação do Resultado, Compensação de Prejuízos, Dividendos, JCP e Reservas (Lei 6.404/76)",
    regraTipo: "Absorção de Prejuízos (Art. 189), Participações Estatutárias (Art. 190), Reservas de Lucros, Dividendos e JCP",
    caso: "Uma S.A. encerra o exercício com prejuízos acumulados anteriores, reservas de lucros e reservas de capital, e no exercício seguinte apura lucro líquido de R$ 1.000.000, destinando parcelas para Reserva Legal, Reserva de Contingências, Reserva de Incentivos Fiscais, Dividendos e Juros sobre Capital Próprio (JCP).",
    pergunta: "Qual é a ordem legal obrigatória para absorção de prejuízo acumulado (Art. 189 da Lei 6.404/76) e como se contabilizam os JCP (Juros sobre Capital Próprio) na contabilidade societária (ITG 08)?",
    opcoes: [
      "Absorção de prejuízo do exercício (Art. 189, parágrafo único): obrigatoriamente absorvido, nessa ordem, pelos (1) Lucros Acumulados, (2) Reservas de Lucros (sendo a Reserva Legal a última das reservas de lucros a ser utilizada) e (3) Reserva de Capital. JCP (ITG 08): embora dedutível para fins fiscais de IRPJ/CSLL como despesa financeira, na contabilidade societária o JCP recebe o MESMO tratamento de dividendo, sendo debitado diretamente no PATRIMÔNIO LÍQUIDO (Lucros Acumulados / Reservas), sem afetar o lucro líquido contábil (a retenção de IRRF sobre JCP é deduzida do valor líquido a pagar ao acionista).",
      "Na absorção de prejuízos, a Reserva de Capital deve ser consumida antes das Reservas de Lucros, e a Reserva Legal antes das demais reservas de lucros.",
      "Na contabilidade societária (ITG 08), os JCP são contabilizados como despesa financeira na DRE, reduzindo o lucro líquido contábil.",
      "A Reserva de Incentivos Fiscais (Art. 195-A) pode ser livremente distribuída como dividendo sem incidência tributária."
    ],
    correta: 0,
    gatilho: "Ordem absorção prejuízo: 1º Lucros Acumulados -> 2º Reservas de Lucros (Reserva Legal por último) -> 3º Reserva de Capital. JCP (ITG 08): contabiliza direto no PL (igual dividendo), NÃO na DRE!",
    resolucao: "Lembre também que o limite global das reservas de lucros (exceto reservas para contingências, de incentivos fiscais e de lucros a realizar) não pode ultrapassar o capital social (Art. 199 da Lei 6.404/76).",
    regra: "Prejuízo: Lucros Acumulados -> Reservas de Lucros (Legal por último) -> Reserva de Capital. JCP = direto no PL."
  },
  {
    id: "cont-19",
    materia: "Contabilidade Geral e Avançada",
    topico: "23. Mensuração a Valor Justo (NBC TG 46 / CPC 46) e 24. Subvenção e Assistência Governamentais (NBC TG 07 / CPC 07)",
    regraTipo: "Hierarquia do Valor Justo (Níveis 1, 2 e 3), Mercado Principal vs. Mais Vantajoso e Reconhecimento de Subvenção Governamental",
    caso: "Na mensuração a valor justo (NBC TG 46), avalia-se um ativo com cotação ativa em bolsa vs. modelo com dados não observáveis; na NBC TG 07, a entidade recebe subvenção governamental vinculada a cumprimento de condições e aquisição de ativo depreciável.",
    pergunta: "Como se define Valor Justo e seus 3 níveis hierárquicos (NBC TG 46), e como deve ser reconhecida a Subvenção Governamental (NBC TG 07)?",
    opcoes: [
      "Valor Justo (NBC TG 46): preço que seria recebido pela venda de um ativo ou pago pela transferência de um passivo em transação não forçada entre participantes do mercado na data de mensuração (preço de saída, no mercado principal ou, na falta deste, no mais vantajoso; custos de transação NÃO ajustam o valor justo, mas custos de transporte sim). Hierarquia: Nível 1 (preços cotados não ajustados em mercados ativos para itens idênticos), Nível 2 (inputs observáveis direta ou indiretamente além do Nível 1), Nível 3 (dados não observáveis). Subvenção Governamental (NBC TG 07): não é creditada diretamente no PL; é reconhecida no RESULTADO ao longo dos períodos confrontada com as despesas/depreciação que pretende compensar, podendo depois ser destinada à Reserva de Incentivos Fiscais no PL.",
      "Custos de transação (como corretagem) são deduzidos diretamente na determinação do valor justo de um ativo.",
      "Subvenções governamentais para investimento devem ser registradas diretamente como Reserva de Capital no PL, sem transitar pelo resultado.",
      "O Nível 3 da hierarquia do valor justo utiliza cotações idênticas em bolsa de valores ativa."
    ],
    correta: 0,
    gatilho: "Valor Justo = preço de saída; custos de transação NÃO entram no VJ (mas transporte entra). Nível 1 (cotação ativa idêntica), Nível 2 (observáveis), Nível 3 (não observáveis). Subvenção (NBC TG 07) = transita pelo RESULTADO!",
    resolucao: "Para ativos não financeiros, o valor justo considera o maior e melhor uso (highest and best use) fisicamente possível, legalmente permitido e financeiramente viável.",
    regra: "VJ = preço de saída (sem custo de transação); Níveis 1-2-3. Subvenção = sempre transita pelo Resultado."
  },
  {
    id: "cont-20",
    materia: "Contabilidade Geral e Avançada",
    topico: "25. Demonstrações Contábeis (Lei 6.404/76 e NBC TG 26): 25.1 BP, 25.2 DRE, 25.3 DRA, 25.4 DMPL, 25.5 DFC e 25.6 DVA",
    regraTipo: "Obrigatoriedade das Demonstrações (S.A. Aberta, Fechada e Grande Porte), Estrutura da DFC e da DVA",
    caso: "Analise o conjunto completo de demonstrações contábeis exigido pela Lei 6.404/76 e pela NBC TG 26, com atenção especial à DFC (fluxos operacionais, de investimento e de financiamento) e à DVA (riqueza gerada e distribuída).",
    pergunta: "Quando a DFC e a DVA são obrigatórias pela Lei 6.404/76, e quais itens compõem os grupos de distribuição do valor adicionado na DVA?",
    opcoes: [
      "Pela Lei 6.404/76 (Art. 176): a DFC é obrigatória para todas as companhias abertas e para companhias fechadas com Patrimônio Líquido na data do balanço SUPERIOR a R$ 2.000.000 (dispensada apenas para fechadas com PL ≤ R$ 2 milhões); a DVA é obrigatória pela Lei 6.404/76 para todas as companhias ABERTAS (e exigida das sociedades de grande porte pela Lei 11.638/07 conforme normas do CFC). Na DVA, o Valor Adicionado Total a Distribuir reparte-se entre: (1) Pessoal (remuneração direta, benefícios, FGTS — exceto INSS patronal que vai em impostos); (2) Impostos, taxas e contribuições (inclusive INSS patronal); (3) Remuneração de capitais de terceiros (juros, aluguéis); (4) Remuneração de capitais próprios (juros sobre capital próprio, dividendos, lucros retidos/prejuízo do exercício).",
      "A DFC é dispensada para todas as companhias abertas com patrimônio líquido inferior a R$ 10 milhões.",
      "Na DVA, o INSS patronal da empresa é classificado no grupo 'Pessoal' junto com os salários.",
      "A DVA é obrigatória pela Lei 6.404/76 para todas as companhias fechadas de qualquer porte."
    ],
    correta: 0,
    gatilho: "Lei 6.404/76: DFC obrigatória para Cia Aberta e Fechada com PL > R$ 2 milhões; DVA obrigatória na Lei 6.404/76 para Cia Aberta. DVA: INSS patronal = Impostos/contribuições (FGTS = Pessoal)!",
    resolucao: "Pegadinha clássica de DVA: FGTS vai em Pessoal; INSS patronal vai em Impostos, taxas e contribuições!",
    regra: "DFC: Aberta ou Fechada PL > R$ 2M. DVA: Cia Aberta; FGTS = Pessoal, INSS patronal = Impostos."
  },
  {
    id: "cont-21",
    materia: "Contabilidade Geral e Avançada",
    topico: "25.5 Demonstração do Fluxo de Caixa (NBC TG 03 / CPC 03)",
    regraTipo: "Classificação dos Fluxos de Caixa (Operacional, Investimento e Financiamento) e Método Direto vs. Indireto",
    caso: "Na elaboração da DFC (NBC TG 03), a empresa analisa: recebimentos de vendas e pagamentos a fornecedores/empregados/tributos; compra e venda de imobilizado/intangível e concessão/recebimento de empréstimos a terceiros; emissão de ações, obtenção e amortização de empréstimos tomados, pagamento de dividendos e juros pagos/recebidos.",
    pergunta: "Como a NBC TG 03 classifica (1) aquisição de imobilizado à vista vs. a prazo, (2) amortização do principal de empréstimo tomado e (3) juros pagos e dividendos pagos/recebidos?",
    opcoes: [
      "(1) Aquisição de imobilizado à vista = Fluxo de INVESTIMENTO; aquisição de imobilizado a prazo/financiado = transação que NÃO envolve caixa (não entra na DFC no momento da compra, sendo divulgada em nota explicativa; apenas as parcelas pagas posteriormente entram como Financiamento); (2) Amortização do PRINCIPAL de empréstimo tomado = Fluxo de FINANCIAMENTO; (3) Pela NBC TG 03, juros pagos e juros/dividendos recebidos são encorajados a classificar-se como OPERACIONAIS (podendo alternativamente ser Financiamento/Investimento), e dividendos pagos são encorajados como FINANCIAMENTO (podendo alternativamente ser Operacionais). A diferença entre método Direto e Indireto ocorre APENAS na apresentação do Fluxo Operacional.",
      "A aquisição de imobilizado financiada a prazo sem desembolso imediato entra integralmente no Fluxo de Investimento no ato da assinatura.",
      "A amortização do principal de empréstimo bancário tomado classifica-se como Fluxo Operacional.",
      "Os métodos Direto e Indireto apresentam valores totais diferentes para o Fluxo de Caixa Operacional."
    ],
    correta: 0,
    gatilho: "DFC: Compra de imobilizado à vista = Investimento; a prazo = não vai na DFC (só nota; parcelas pagas = Financiamento). Principal pago = Financiamento. Direto vs. Indireto muda só a forma do Fluxo Operacional (resultado final idêntico).",
    resolucao: "No método indireto, ajusta-se o lucro líquido pelos itens que não afetam caixa (depreciação, amortização, MEP, provisões, ganho/perda na venda de imobilizado) e pelas variações do capital de giro.",
    regra: "Compra imobilizado a prazo não vai na DFC; principal empréstimo = Financiamento; Direto vs. Indireto só muda Fluxo Operacional."
  },
  {
    id: "cont-22",
    materia: "Contabilidade Geral e Avançada",
    topico: "25.3 Demonstração do Resultado Abrangente (DRA) e 25.4 DMPL",
    regraTipo: "Itens de Outros Resultados Abrangentes (ORA) com e sem Reclassificação (Reciclagem) e Conteúdo da DMPL",
    caso: "Uma companhia apresenta variações de ajuste acumulado de conversão de investida no exterior, ganhos/perdas atuariais de planos de benefício definido, variação a valor justo de títulos de dívida ao VJORA e reserva de reavaliação (quando admitida/remanescente).",
    pergunta: "Onde se evidenciam os Outros Resultados Abrangentes (ORA), quais itens de ORA são reciclados para a DRE na baixa e como a DRA se relaciona com a DMPL?",
    opcoes: [
      "Outros Resultados Abrangentes (ORA) são receitas e despesas que não transitam pela DRE por exigência/permissão das NBCs, integrando a DRA (que parte do Lucro Líquido do exercício e soma/subtrai os ORA para chegar ao Resultado Abrangente Total) e compondo coluna específica na DMPL. Itens RECICLÁVEIS (reclassificados ao resultado na baixa): ajuste acumulado de conversão de operação no exterior e variação de instrumentos de dívida ao VJORA. Itens NÃO RECICLÁVEIS (transferidos diretamente para Lucros/Prejuízos Acumulados no PL): ganhos/perdas atuariais e variação de ações designadas ao VJORA.",
      "Todos os itens de Outros Resultados Abrangentes são obrigatoriamente reclassificados para a DRE quando realizados.",
      "A DRA substitui a DRE, tornando desnecessária a apresentação da Demonstração do Resultado do Exercício.",
      "A DMPL apresenta apenas as mutações do ativo circulante, excluindo o capital social e as reservas."
    ],
    correta: 0,
    gatilho: "DRA = Lucro Líquido +/- ORA = Resultado Abrangente Total. Recicláveis ao resultado = variação cambial de investida no exterior e títulos de dívida VJORA. Não recicláveis = atuariais e ações VJORA.",
    resolucao: "A DMPL substitui a DLPA (Demonstração de Lucros ou Prejuízos Acumulados), pois a DLPA já está contida em uma das colunas da DMPL.",
    regra: "DRA = LL +/- ORA; Recicláveis = conversão exterior e dívida VJORA; Não recicláveis = atuariais e ações VJORA."
  },
  {
    id: "cont-23",
    materia: "Contabilidade Geral e Avançada",
    topico: "26. Políticas Contábeis, Mudança de Estimativa e Retificação de Erro (NBC TG 23 (R2) / CPC 23)",
    regraTipo: "Aplicação Retrospectiva vs. Prospectiva vs. Reapresentação Retrospectiva",
    caso: "Uma empresa realiza três ajustes: (1) altera o critério de avaliação de estoques de PEPS para Média Ponderada (mudança de política contábil); (2) revisa a vida útil remanescente de um equipamento por novas informações técnicas (mudança de estimativa contábil); (3) descobre erro material de cálculo de depreciação cometido dois anos antes (retificação de erro de período anterior).",
    pergunta: "Qual é o efeito temporal exigido pela NBC TG 23 (R2) para cada um dos três casos (1, 2 e 3), respectivamente?",
    opcoes: [
      "(1) Mudança de Política Contábil = aplicação RETROSPECTIVA (ajusta o saldo de abertura de cada componente afetado do PL do período mais antigo apresentado e reapresenta valores comparativos, salvo impraticabilidade); (2) Mudança de Estimativa Contábil = aplicação PROSPECTIVA (afeta apenas o resultado do período corrente e dos períodos futuros, sem alterar exercícios passados); (3) Retificação de Erro Material de Período Anterior = REAPRESENTAÇÃO RETROSPECTIVA (corrige comparativos e saldo inicial do PL desde o período mais antigo apresentado).",
      "(1) Prospectiva; (2) Retrospectiva; (3) Prospectiva.",
      "Tanto mudanças de estimativa quanto retificações de erro de exercícios anteriores são ajustadas retrospectivamente no patrimônio líquido inicial.",
      "Erros materiais de exercícios anteriores são corrigidos diretamente na DRE do exercício corrente sem reapresentação comparativa."
    ],
    correta: 0,
    gatilho: "Política Contábil -> RETROSPECTIVA (ajusta saldo inicial PL). Estimativa Contábil (vida útil, valor residual, PECLD, provisões) -> PROSPECTIVA (presente e futuro). Erro Material Anterior -> REAPRESENTAÇÃO RETROSPECTIVA.",
    resolucao: "Quando for difícil distinguir mudança de política contábil de mudança de estimativa contábil, a norma determina tratar como mudança de ESTIMATIVA (prospectiva).",
    regra: "Política = retrospectiva; Estimativa = prospectiva; Erro material = reapresentação retrospectiva."
  },
  {
    id: "cont-24",
    materia: "Contabilidade Geral e Avançada",
    topico: "27. Análise das Demonstrações Contábeis",
    regraTipo: "Análise Horizontal vs. Vertical, Índices de Liquidez (Imediata, Seca, Corrente, Geral), Estrutura de Capital e Rentabilidade (ROE, ROA, Giro, Margem — DuPont)",
    caso: "Uma companhia apresenta Ativo Circulante = R$ 300.000 (sendo Caixa R$ 30.000, Clientes R$ 150.000, Estoques R$ 100.000 e Despesas Antecipadas R$ 20.000) e Passivo Circulante = R$ 200.000.",
    pergunta: "Quais são os índices de Liquidez Imediata, Seca e Corrente dessa empresa, e como se decompõe o ROE (Retorno sobre o Patrimônio Líquido) pelo Sistema DuPont?",
    opcoes: [
      "Liquidez Imediata = Disponibilidades / PC = 30.000 / 200.000 = 0,15; Liquidez Seca = (AC - Estoques - Despesas Antecipadas) / PC = (300.000 - 100.000 - 20.000) / 200.000 = 180.000 / 200.000 = 0,90; Liquidez Corrente = AC / PC = 300.000 / 200.000 = 1,50. Pelo Sistema DuPont: ROE (LL / PL) = Margem Líquida (LL / Vendas) × Giro do Ativo (Vendas / Ativo Total) × Multiplicador de Alavancagem Financeira (Ativo Total / PL), onde Margem Líquida × Giro do Ativo = ROA.",
      "Na Liquidez Seca, subtraem-se apenas as disponibilidades do Ativo Circulante.",
      "Análise Vertical compara a evolução temporal de uma mesma conta ao longo de vários exercícios, enquanto Análise Horizontal calcula o peso percentual de cada conta sobre o total do ativo/receita no mesmo ano.",
      "Pelo Sistema DuPont, ROE = Margem Bruta + Liquidez Corrente + Endividamento Geral."
    ],
    correta: 0,
    gatilho: "Liquidez: Imediata = Disp/PC; Seca = (AC - Estoques - Desp. Antecipadas)/PC; Corrente = AC/PC; Geral = (AC+RLP)/(PC+PNC). DuPont: ROE = Margem Líquida × Giro do Ativo × Alavancagem (AT/PL).",
    resolucao: "Atenção à inversão clássica de prova: Análise HORIZONTAL = evolução temporal ao longo dos períodos (número-índice); Análise VERTICAL = estrutura percentual dentro do mesmo período (conta / base).",
    regra: "Liquidez Seca exclui estoques e despesas antecipadas. DuPont: ROE = Margem × Giro × (AT/PL). Horizontal = tempo; Vertical = estrutura."
  },
  {
    id: "cont-25",
    materia: "Contabilidade Geral e Avançada",
    topico: "1.4 Ativos, 1.5 Passivos e 25.1 Balanço Patrimonial (Lei 6.404/76)",
    regraTipo: "Critérios de Classificação Circulante vs. Não Circulante, Ciclo Operacional e Subgrupos do Ativo Não Circulante",
    caso: "Uma indústria de construção naval possui ciclo operacional médio de 18 meses. No Balanço Patrimonial, dispõe de créditos realizáveis em 15 meses, bens destinados à manutenção das atividades, participações societárias permanentes, marcas adquiridas e ativo diferido remanescente.",
    pergunta: "Como o ciclo operacional superior a 12 meses afeta a classificação do Circulante e quais são os 4 subgrupos atuais do Ativo Não Circulante pela Lei 6.404/76?",
    opcoes: [
      "Quando o ciclo operacional da empresa tiver duração maior que 12 meses, a classificação no Circulante (Ativo e Passivo) terá por base o prazo desse CICLO OPERACIONAL (logo, créditos realizáveis em 15 meses num ciclo de 18 meses são Ativo Circulante). Os 4 subgrupos atuais do Ativo Não Circulante (Art. 178, § 1º, II da Lei 6.404/76) são: (1) Ativo Realizável a Longo Prazo; (2) Investimentos; (3) Imobilizado; e (4) Intangível (o Ativo Diferido foi extinto pela Lei 11.941/2009).",
      "Mesmo quando o ciclo operacional é de 18 meses, apenas direitos realizáveis em até 12 meses classificam-se no Ativo Circulante.",
      "Os subgrupos do Ativo Não Circulante são: Realizável a Longo Prazo, Investimentos, Imobilizado, Intangível e Ativo Diferido.",
      "No Passivo Não Circulante permanece o subgrupo 'Resultados de Exercícios Futuros', mantido pela Lei 11.941/2009."
    ],
    correta: 0,
    gatilho: "Ciclo operacional > 12 meses -> Circulante segue o prazo do ciclo! Subgrupos do ANC (mnemônico R-I-I-I): Realizável a Longo Prazo, Investimentos, Imobilizado, Intangível (Diferido e REF foram extintos).",
    resolucao: "Lembre que créditos da sociedade com diretores, acionistas ou empresas coligadas/controladas que NÃO constituírem negócios usuais na exploração do objeto da companhia vão para o Ativo Realizável a Longo Prazo, independentemente do prazo de vencimento (Art. 179, II da Lei 6.404/76).",
    regra: "Ciclo > 12m define Circulante. ANC = R-I-I-I (RLP, Investimentos, Imobilizado, Intangível); negócios não usuais com partes relacionadas = RLP."
  }
  ,{
    id: "cont-26",
    materia: "Contabilidade Geral e Avançada",
    topico: "1.4. Ativos: conceitos, estrutura, classificações, contas, processos de avaliação, registros contábeis e evidenciações",
    regraTipo: "Disponibilidades (Equivalentes de Caixa), Contas a Receber e PECLD (Perdas Estimadas com Créditos de Liquidação Duvidosa)",
    caso: "No encerramento do exercício, uma companhia possui saldo bruto de Duplicatas a Receber de R$ 500.000, saldo anterior não utilizado de PECLD de R$ 8.000 e estima nova perda esperada de R$ 22.000 para o próximo exercício; além disso, detém aplicação financeira de resgate imediato em 30 dias com risco insignificante de mudança de valor.",
    pergunta: "Como se classificam equivalentes de caixa na DFC/BP e qual o valor da despesa líquida de PECLD a ser reconhecida no resultado pelo método da complementação vs. reversão/constituição?",
    opcoes: [
      "Equivalentes de caixa são aplicações financeiras de curto prazo (em regra vencimento ≤ 3 meses da data de aquisição), de alta liquidez, prontamente conversíveis em montante conhecido de caixa e sujeitas a insignificante risco de mudança de valor. Quanto à PECLD (conta retificadora do Ativo Circulante): se havia saldo credor anterior não baixado de R$ 8.000 e o novo saldo estimado é R$ 22.000, o impacto líquido no resultado do período é uma despesa de R$ 14.000 (seja complementando R$ 14.000 diretamente, seja revertendo R$ 8.000 a crédito de resultado e constituindo R$ 22.000 a débito de despesa).",
      "A PECLD é classificada no Passivo Circulante como provisão trabalhista/cível nos termos da NBC TG 25.",
      "Ações ordinárias de alta volatilidade negociadas em bolsa classificam-se como equivalentes de caixa.",
      "Na complementação da PECLD, o saldo final no balanço será R$ 30.000 (R$ 22.000 + R$ 8.000)."
    ],
    correta: 0,
    gatilho: "Equivalente de caixa = vencimento ≤ 3 meses da contratação + liquidez imediata + risco insignificante. PECLD = retificadora do Ativo (ajuste líquido = saldo novo - saldo anterior remanescente).",
    resolucao: "Quando um crédito incobrável é definitivamente baixado contra a PECLD (D - PECLD / C - Duplicatas a Receber), trata-se de fato permutativo dentro do próprio Ativo Circulante (reduz conta retificadora e reduz ativo bruto), sem afetar o resultado naquele momento.",
    regra: "PECLD é conta retificadora do Ativo; baixa contra PECLD é fato permutativo; equivalente de caixa ≤ 3 meses da aquisição."
  },
  {
    id: "cont-27",
    materia: "Contabilidade Geral e Avançada",
    topico: "1.5. Passivos: conceitos, estrutura, classificações, contas, processos de avaliação, registros contábeis e evidenciações",
    regraTipo: "Passivo Exigível vs. Provisões vs. Passivos Contingentes, Ordem de Exigibilidade e Reclassificação de Longo para Curto Prazo",
    caso: "Em 31/12/X1, uma empresa possui: (1) empréstimo bancário de R$ 360.000 pagável em 36 parcelas mensais iguais de R$ 10.000 a partir de janeiro/X2; (2) férias proporcionais + 1/3 já adquiridas pelos empregados (obrigação presente líquida e certa quanto à existência, ainda que sujeita a cálculo); (3) ação judicial com saída provável e valor incerto.",
    pergunta: "Como se classificam no Balanço Patrimonial de 31/12/X1 os itens (1), (2) e (3)?",
    opcoes: [
      "(1) Empréstimo bancário: R$ 120.000 (12 parcelas de X2) no Passivo Circulante e R$ 240.000 (24 parcelas de X3 e X4) no Passivo Não Circulante; (2) Férias + 1/3 a pagar: obrigação presente de existência certa (apropriada mensalmente pela competência) = Passivo Circulante ('Salários e Encargos a Pagar', não provisão da NBC TG 25); (3) Ação judicial com saída provável e prazo/valor incertos = Provisão (NBC TG 25) no Passivo Circulante ou Não Circulante conforme previsão de desembolso.",
      "Todo o empréstimo de R$ 360.000 permanece integralmente no Passivo Não Circulante até o pagamento da última parcela em X4.",
      "Férias e 13º salário a pagar são passivos contingentes apenas divulgados em notas explicativas.",
      "No Balanço Patrimonial brasileiro, os passivos são dispostos em ordem decrescente de prazo de vencimento (do mais longo para o mais curto)."
    ],
    correta: 0,
    gatilho: "Passivo Circulante = vencimento até o término do exercício seguinte (ou ciclo operacional > 12m). Parcelas dos próximos 12 meses = PC; restantes = PNC. Férias/13º = obrigação certa (PC), não provisão contingente.",
    resolucao: "Pela Lei 6.404/76, no Ativo as contas são dispostas em ordem decrescente de grau de liquidez; no Passivo, em ordem decrescente de grau de exigibilidade (do curto prazo para o longo prazo).",
    regra: "Segregue parcelas ≤ 12m (PC) e > 12m (PNC); férias/13º são passivos certos (PC); ordem do Passivo = exigibilidade."
  },
  {
    id: "cont-28",
    materia: "Contabilidade Geral e Avançada",
    topico: "8. Tratamento das Participações Societárias e 9. Combinação de negócios (NBC TG 18, ITG 09, NBC TG 15 e NBC TG 36)",
    regraTipo: "Desdobramento do Custo de Aquisição no Balanço Individual (Valor Patrimonial, Mais-Valia de Ativos Líquidos e Goodwill) e Amortização da Mais-Valia",
    caso: "A Empresa Alfa adquire 100% da Empresa Beta por R$ 1.500.000. Na data da aquisição, o PL contábil de Beta é R$ 1.000.000 e o valor justo de um terreno e de uma máquina depreciável (vida útil remanescente de 5 anos) supera seus valores contábeis em R$ 200.000 (terreno) e R$ 100.000 (máquina).",
    pergunta: "Como se decompõe o preço pago de R$ 1.500.000 no balanço individual de Alfa (ITG 09) e qual o impacto anual nos resultados futuros da mais-valia da máquina vs. terreno e goodwill?",
    opcoes: [
      "Decomposição (100%): (1) Valor Patrimonial Contábil = R$ 1.000.000; (2) Mais-valia de ativos líquidos (VJ - Contábil) = R$ 300.000 (sendo R$ 200.000 terreno + R$ 100.000 máquina); (3) Ágio por expectativa de rentabilidade futura (Goodwill) = R$ 1.500.000 - R$ 1.300.000 = R$ 200.000. Nos exercícios seguintes: a mais-valia da máquina depreciável (R$ 100.000) é REALIZADA/AMORTIZADA em 5 anos (R$ 20.000/ano contra o resultado de equivalência patrimonial); a mais-valia do terreno (R$ 200.000) só é baixada quando o terreno for vendido/baixado; e o goodwill (R$ 200.000) NÃO é amortizado, sujeitando-se apenas ao teste anual de impairment.",
      "Tanto a mais-valia da máquina quanto a do terreno e o goodwill são amortizados linearmente em 5 anos no resultado de Alfa.",
      "O goodwill apurado no caso é de R$ 500.000 (R$ 1.500.000 - R$ 1.000.000), ignorando-se o valor justo dos ativos líquidos.",
      "No balanço consolidado, o goodwill permanece dentro do subgrupo Investimentos."
    ],
    correta: 0,
    gatilho: "Preço pago = PL Contábil + Mais-valia (VJ - Contábil) + Goodwill. Mais-valia de bem depreciável realiza-se conforme depreciação do bem; terreno realiza-se na venda; Goodwill = só impairment.",
    resolucao: "Esse desdobramento em três componentes (PL contábil + Mais-valia + Goodwill) é exatamente o núcleo da ITG 09 (R2) e da NBC TG 15 (R4).",
    regra: "Preço = PL Contábil + Mais-valia + Goodwill. Mais-valia depreciável realiza-se no prazo do bem; Goodwill não amortiza."
  },
  {
    id: "cont-29",
    materia: "Contabilidade Geral e Avançada",
    topico: "11. Depreciação, amortização e exaustão (NBC TG 27)",
    regraTipo: "Cálculo pelos Métodos Linear, Soma dos Dígitos dos Anos (Crescente e Decrescente) e Unidades Produzidas",
    caso: "Um equipamento com valor depreciável de R$ 150.000 (custo R$ 165.000 e valor residual R$ 15.000) tem vida útil estimada de 5 anos.",
    pergunta: "Qual é a despesa de depreciação no 1º ano e no 2º ano pelo método da Soma dos Dígitos dos Anos (quotas decrescentes)?",
    opcoes: [
      "Soma dos dígitos para 5 anos = 1 + 2 + 3 + 4 + 5 = 15. Pelo método das quotas DECRESCENTES: 1º ano = (5/15) × R$ 150.000 = R$ 50.000; 2º ano = (4/15) × R$ 150.000 = R$ 40.000 (seguidos de R$ 30.000 no 3º, R$ 20.000 no 4º e R$ 10.000 no 5º ano).",
      "1º ano = R$ 10.000 e 2º ano = R$ 20.000, pois nas quotas decrescentes a fração inicial é 1/15.",
      "1º ano = R$ 55.000 (5/15 × R$ 165.000), pois o valor residual não é deduzido nesse método.",
      "1º ano = R$ 30.000 e 2º ano = R$ 30.000."
    ],
    correta: 0,
    gatilho: "Soma dos dígitos = n(n+1)/2 (para n=5 -> 15). Decrescente = 5/15, 4/15, 3/15, 2/15, 1/15 sempre sobre o VALOR DEPRECIÁVEL (Custo - Residual).",
    resolucao: "Lembre que o método de depreciação escolhido deve refletir o padrão em que se espera que os benefícios econômicos futuros do ativo sejam consumidos pela entidade (NBC TG 27, item 60).",
    regra: "Soma dos dígitos = n(n+1)/2; aplique sempre sobre (Custo - Valor Residual)."
  },
  {
    id: "cont-30",
    materia: "Contabilidade Geral e Avançada",
    topico: "18. Operações com mercadorias e apuração do custo (NBC TG 16)",
    regraTipo: "Controle Permanente de Estoques (PEPS / FIFO vs. Média Ponderada Móvel), Devoluções e Abatimentos sobre Compras e Vendas",
    caso: "Em ambiente de preços crescentes (inflação), uma empresa compara a avaliação de estoques pelo PEPS (Primeiro que Entra, Primeiro que Sai) versus Média Ponderada Móvel, além de registrar devoluções de vendas e abatimentos concedidos.",
    pergunta: "Em cenário de preços continuamente crescentes, qual método (PEPS ou Média Ponderada Móvel) resulta em MAIOR Estoque Final, MENOR CMV e MAIOR Lucro Bruto, e como são classificadas devoluções de vendas e abatimentos na DRE?",
    opcoes: [
      "Com preços crescentes, o PEPS baixa primeiro as unidades mais antigas e mais baratas para o CMV e mantém no Estoque Final as compras mais recentes e mais caras — resultando em MAIOR Estoque Final, MENOR CMV e MAIOR Lucro Bruto (e maior lucro tributável) em comparação com a Média Ponderada Móvel. Devoluções de vendas (vendas canceladas) e abatimentos sobre vendas são DEDUÇÕES DA RECEITA BRUTA na DRE (enquanto devoluções de compras e abatimentos obtidos reduzem o valor das compras líquidas).",
      "Com preços crescentes, o PEPS gera maior CMV e menor estoque final do que a Média Ponderada Móvel.",
      "Abatimentos concedidos sobre vendas classificam-se como despesas financeiras após o lucro bruto.",
      "A devolução de vendas não afeta a Receita Líquida nem o retorno das mercadorias ao estoque."
    ],
    correta: 0,
    gatilho: "Preços subindo: PEPS -> CMV menor (sai o mais velho/barato) -> Estoque Final maior -> Lucro maior. Devoluções e abatimentos de vendas = dedução da Receita Bruta.",
    resolucao: "Diferença prática entre desconto incondicional (comercial) e abatimento: o desconto comercial é concedido no ato da venda (na própria nota fiscal); o abatimento é concedido posteriormente (ex.: por defeito, avaria ou atraso) para evitar a devolução da mercadoria.",
    regra: "Preços crescentes: PEPS -> menor CMV, maior Estoque Final, maior Lucro. Devoluções/abatimentos = dedução da Receita Bruta."
  },
  {
    id: "cont-31",
    materia: "Contabilidade Geral e Avançada",
    topico: "22. Apuração do Resultado, Participações Estatutárias (Art. 190 da Lei 6.404/76) e Dividendos",
    regraTipo: "Ordem Sucessiva de Cálculo das Participações Estatutárias (Debêntures, Empregados, Administradores, Partes Beneficiárias e Fundos) — Mnemônico D-E-A-P-F",
    caso: "Uma companhia apura Lucro Antes do IR/CSLL (LAIR) de R$ 1.000.000, possui prejuízos acumulados contábeis de R$ 100.000, provisão para IR/CSLL de R$ 200.000 e estatuto prevendo participação de 10% para empregados e 10% para administradores.",
    pergunta: "Qual é a ordem sucessiva obrigatória para calcular as participações estatutárias sobre o lucro (Art. 190 da Lei 6.404/76) e qual o valor das participações de empregados e administradores no exemplo?",
    opcoes: [
      "Deduzem-se primeiro os prejuízos acumulados (R$ 100.000) e a provisão para IR/CSLL (R$ 200.000), restando base inicial de R$ 700.000. A ordem sucessiva (sobre o saldo remanescente após cada dedução anterior) é D-E-A-P-F: (1) Debêntures; (2) Empregados = 10% × 700.000 = R$ 70.000 (sobram R$ 630.000); (3) Administradores = 10% × 630.000 = R$ 63.000 (sobram R$ 567.000); (4) Partes beneficiárias; (5) Contribuições para instituições/fundos de assistência ou previdência de empregados. O Lucro Líquido do exercício será R$ 567.000.",
      "As participações de empregados e administradores são calculadas ambas sobre R$ 1.000.000 (antes de abater prejuízos acumulados e IR/CSLL).",
      "As participações de empregados e administradores têm a mesma base de cálculo simultânea de R$ 700.000 (R$ 70.000 cada).",
      "Na ordem do Art. 190, os administradores recebem antes dos empregados e antes dos debenturistas."
    ],
    correta: 0,
    gatilho: "Base = LAIR - Prejuízos Acumulados - IR/CSLL. Ordem sucessiva (uma reduz a base da seguinte): D-E-A-P-F (Debêntures -> Empregados -> Administradores -> Partes Beneficiárias -> Fundos).",
    resolucao: "Lembre também que, pelo Art. 152, § 1º da Lei 6.404/76, os administradores somente farão jus à participação nos lucros nos exercícios em que for atribuído aos acionistas o dividendo obrigatório.",
    regra: "Abata prejuízo acumulado e IR/CSLL; calcule participações sucessivamente na ordem D-E-A-P-F."
  },
  {
    id: "cont-32",
    materia: "Contabilidade Geral e Avançada",
    topico: "25.2. Demonstração do Resultado do Exercício (DRE) e 25.1. Balanço Patrimonial",
    regraTipo: "Estrutura da DRE (Lei 6.404/76 e NBC TG 26): Receita Bruta -> Receita Líquida -> Lucro Bruto -> Resultado Antes das Receitas/Despesas Financeiras -> LAIR -> Lucro Líquido",
    caso: "Ao estruturar a DRE conforme a Lei 6.404/76 e a NBC TG 26, o contador classifica: tributos incidentes sobre vendas (ICMS/IBS/CBS/ISS/PIS/COFINS), despesas com vendas, despesas administrativas, resultado de equivalência patrimonial (MEP), receitas/despesas financeiras e resultados de operações descontinuadas.",
    pergunta: "Onde são classificados na DRE: (1) tributos incidentes sobre vendas; (2) resultado positivo ou negativo de equivalência patrimonial (MEP); e (3) resultado líquido de operações descontinuadas?",
    opcoes: [
      "(1) Tributos incidentes sobre vendas = deduções da Receita Bruta (para chegar à Receita Líquida de Vendas); (2) Resultado de equivalência patrimonial = item operacional integrante do Resultado Antes das Receitas e Despesas Financeiras (EBIT), não sendo receita/despesa financeira; (3) Operações descontinuadas (NBC TG 31) = apresentadas em valor líquido dos tributos em linha separada APÓS o resultado líquido das operações continuadas e antes do Lucro Líquido total do período.",
      "O resultado de equivalência patrimonial classifica-se no grupo de Receitas/Despesas Financeiras.",
      "Os tributos incidentes sobre vendas são deduzidos somente após a apuração do Lucro Bruto, junto com despesas administrativas.",
      "As operações descontinuadas são somadas diretamente dentro da Receita Bruta de Vendas sem destaque na DRE."
    ],
    correta: 0,
    gatilho: "DRE: Receita Bruta - (Devoluções, Abatimentos, Descontos Incondicionais, Tributos s/ Vendas) = Receita Líquida - CMV = Lucro Bruto +/- Despesas/Receitas Operacionais (inclui MEP) = Resultado antes do Financeiro +/- Financeiro = LAIR - IR/CSLL = Lucro Operações Continuadas +/- Operações Descontinuadas = Lucro Líquido.",
    resolucao: "Pela NBC TG 26, a entidade apresenta a análise das despesas na DRE por natureza (depreciação, compras, benefícios a empregados etc.) ou por função (CMV, vendas, administrativas — exigindo divulgação da natureza em notas explicativas).",
    regra: "Tributos s/ vendas deduzem Receita Bruta; MEP é operacional (antes do financeiro); Operações Descontinuadas vêm após continuadas."
  },
  {
    id: "cont-33",
    materia: "Contabilidade Geral e Avançada",
    topico: "25.5. Demonstração do Fluxo de Caixa (DFC — NBC TG 03)",
    regraTipo: "Cálculo do Fluxo de Caixa das Atividades Operacionais pelo Método Indireto (Ajustes no Lucro Líquido e Variações no Capital de Giro)",
    caso: "Uma empresa apurou Lucro Líquido de R$ 200.000, contendo despesa de depreciação de R$ 30.000 e ganho na venda de imobilizado de R$ 10.000. No período, Duplicatas a Receber aumentou em R$ 25.000, Estoques diminuiu em R$ 15.000 e Fornecedores aumentou em R$ 20.000.",
    pergunta: "Qual é o Fluxo de Caixa das Atividades Operacionais apurado pelo Método Indireto?",
    opcoes: [
      "Lucro Líquido (R$ 200.000) + Depreciação (R$ 30.000 — despesa sem saída de caixa) - Ganho na venda de imobilizado (R$ 10.000 — pertence ao fluxo de investimento) - Aumento de Clientes (R$ 25.000 — variação de ativo operacional com sinal invertido) + Redução de Estoques (R$ 15.000) + Aumento de Fornecedores (R$ 20.000 — variação de passivo operacional com mesmo sinal) = R$ 230.000.",
      "R$ 210.000, pois o aumento de Clientes soma-se ao lucro líquido e o ganho na venda de imobilizado também se soma.",
      "R$ 190.000, pois a depreciação deve ser subtraída do lucro líquido na apuração do fluxo operacional.",
      "R$ 250.000, pois o ganho na venda de imobilizado permanece no fluxo operacional."
    ],
    correta: 0,
    gatilho: "Método Indireto DFC: Lucro Líquido + Despesas sem caixa (depreciação/amortização/provisão) - Receitas sem caixa (MEP positivo) - Ganho venda imobilizado (+ Perda venda imobilizado) - ΔAtivo Operacional + ΔPassivo Operacional.",
    resolucao: "Regra infalível do capital de giro no método indireto: aumento de Ativo Operacional = menos caixa (subtrai); aumento de Passivo Operacional = mais caixa (soma).",
    regra: "DFC Indireto: soma depreciação, subtrai ganho de imobilizado; ΔAtivo Operacional inverte sinal, ΔPassivo Operacional mantém sinal."
  },
  {
    id: "cont-34",
    materia: "Contabilidade Geral e Avançada",
    topico: "25.6. Demonstração do Valor Adicionado (DVA — NBC TG 09)",
    regraTipo: "Cálculo do Valor Adicionado Gerado (Receitas - Insumos Adquiridos de Terceiros - Depreciação/Amortização/Exaustão + Valor Adicionado Recebido em Transferência)",
    caso: "Uma empresa apresenta: Receita Bruta de Vendas (com tributos incluídos) = R$ 1.000.000; PECLD (constituição líquida) = R$ 20.000; Custo das Mercadorias Vendidas (já líquido de tributos recuperáveis, mas para a DVA considera-se o valor bruto dos insumos adquiridos de terceiros de R$ 440.000); Energia elétrica/serviços de terceiros = R$ 60.000; Depreciação = R$ 50.000; Resultado de Equivalência Patrimonial positivo = R$ 30.000 e Receitas Financeiras = R$ 10.000.",
    pergunta: "Qual é o Valor Adicionado Total a Distribuir na DVA?",
    opcoes: [
      "Receitas (R$ 1.000.000 - R$ 20.000 de PECLD = R$ 980.000) - Insumos adquiridos de terceiros (R$ 440.000 + R$ 60.000 = R$ 500.000) = Valor Adicionado Bruto de R$ 480.000 - Retenções/Depreciação (R$ 50.000) = Valor Adicionado Líquido Produzido de R$ 430.000 + Valor Adicionado Recebido em Transferência (MEP R$ 30.000 + Receitas Financeiras R$ 10.000 = R$ 40.000) = Valor Adicionado Total a Distribuir de R$ 470.000.",
      "R$ 430.000, pois o resultado de equivalência patrimonial e as receitas financeiras não integram o Valor Adicionado Total a Distribuir.",
      "R$ 520.000, pois a depreciação e a PECLD são somadas positivamente para ampliar o valor adicionado.",
      "R$ 980.000, pois insumos adquiridos de terceiros não são deduzidos na DVA."
    ],
    correta: 0,
    gatilho: "DVA: Receitas (inclui tributos s/ venda, deduz PECLD) - Insumos de terceiros (inclui tributos recuperáveis nos insumos!) = VA Bruto - Depreciação/Amortização/Exaustão = VA Líquido + VA Recebido em Transferência (MEP, dividendos, receitas financeiras) = VA Total a Distribuir.",
    resolucao: "Atenção à regra ouro da DVA: tanto nas Receitas quanto nos Insumos Adquiridos de Terceiros, os tributos incidentes (recuperáveis ou não) permanecem embutidos na linha correspondente (a diferença líquida aparecerá na distribuição ao governo!).",
    regra: "DVA = (Receitas - PECLD - Insumos de terceiros - Depreciação) + (MEP + Dividendos + Receitas Financeiras)."
  },
  {
    id: "cont-35",
    materia: "Contabilidade Geral e Avançada",
    topico: "27. Análise das Demonstrações: Prazos Médios, Ciclo Operacional, Ciclo Financeiro e Capital Circulante Líquido",
    regraTipo: "PMRE (Estoques), PMRV (Recebimento), PMPF (Pagamento a Fornecedores), Ciclo Operacional e Ciclo Financeiro (Caixa)",
    caso: "Uma empresa comercial apresenta: Prazo Médio de Renovação de Estoques (PMRE) = 45 dias; Prazo Médio de Recebimento de Vendas (PMRV) = 35 dias; Prazo Médio de Pagamento a Fornecedores (PMPF) = 50 dias.",
    pergunta: "Quais são o Ciclo Operacional e o Ciclo Financeiro (Ciclo de Caixa) dessa empresa, e o que significa um Ciclo Financeiro negativo?",
    opcoes: [
      "Ciclo Operacional = PMRE + PMRV = 45 + 35 = 80 dias (tempo médio desde a compra da mercadoria até o recebimento da venda). Ciclo Financeiro (Ciclo de Caixa) = Ciclo Operacional - PMPF = 80 - 50 = 30 dias (período em que a empresa precisa financiar suas operações com recursos próprios ou onerosos). Se o PMPF fosse maior que o Ciclo Operacional (Ciclo Financeiro negativo), significaria situação favorável de tesouraria em que a empresa recebe dos clientes antes de pagar aos fornecedores, financiando o giro com recursos não onerosos de fornecedores.",
      "Ciclo Operacional = 45 + 35 + 50 = 130 dias, e Ciclo Financeiro = 80 dias.",
      "Um Ciclo Financeiro negativo indica insolvência imediata e incapacidade de pagar fornecedores.",
      "Ciclo Operacional = PMRV - PMRE = -10 dias."
    ],
    correta: 0,
    gatilho: "Ciclo Operacional = PMRE + PMRV. Ciclo Financeiro (Caixa) = PMRE + PMRV - PMPF (quanto menor/negativo, melhor para a liquidez).",
    resolucao: "Lembre também da Análise Dinâmica (Modelo Fleuriet): Capital de Giro (CDG = Passivo Permanente - Ativo Permanente), Necessidade de Capital de Giro (NCG = Ativo Circulante Operacional - Passivo Circulante Operacional) e Saldo de Tesouraria (T = Ativo Circulante Financeiro - Passivo Circulante Financeiro = CDG - NCG).",
    regra: "Ciclo Operacional = PMRE + PMRV; Ciclo Financeiro = Ciclo Operacional - PMPF."
  },
  {
    id: "cont-36",
    materia: "Contabilidade Geral e Avançada",
    topico: "25. Demonstrações Contábeis e Notas Explicativas (NBC TG 26)",
    regraTipo: "Conjunto Completo das Demonstrações Contábeis, Base de Continuidade Operacional, Regime de Competência e Compensação de Contas",
    caso: "Na elaboração das demonstrações contábeis segundo a NBC TG 26 (CPC 26), a administração avalia a capacidade de continuidade operacional, o regime de competência e a vedação à compensação de ativos e passivos ou receitas e despesas.",
    pergunta: "Qual é a regra da NBC TG 26 sobre compensação (netting) entre ativos e passivos ou entre receitas e despesas?",
    opcoes: [
      "A entidade NÃO deve compensar ativos e passivos ou receitas e despesas, a menos que a compensação seja exigida ou permitida por outro pronunciamento/norma contábil (a mensuração de ativos líquidos de provisões para perdas — como PECLD sobre clientes ou perda estimada sobre estoques — NÃO constitui compensação vedada). Ganhos e perdas decorrentes de um grupo de transações semelhantes (ex.: variações cambiais ou ganhos/perdas na venda de ativos não circulantes) são apresentados em base líquida, salvo se materiais (quando devem ser divulgados separadamente).",
      "A entidade pode compensar livremente saldos de contas a pagar com contas a receber de clientes distintos para apresentar apenas o saldo líquido.",
      "O Balanço Patrimonial é elaborado pelo regime de caixa, enquanto apenas a DRE segue o regime de competência.",
      "A única demonstração contábil elaborada pelo regime de caixa é a Demonstração do Fluxo de Caixa (DFC)."
    ],
    correta: 0,
    gatilho: "NBC TG 26: vedada compensação de ativos/passivos ou receitas/despesas sem norma que permita (conta retificadora como PECLD não é compensação proibida). Só a DFC usa regime de caixa!",
    resolucao: "Quando houver incertezas significativas quanto à capacidade de a entidade manter-se em continuidade operacional, tais incertezas devem ser divulgadas em notas explicativas; se não houver continuidade, as demonstrações devem ser elaboradas em base de liquidação/realização com divulgação da base utilizada.",
    regra: "Proibida compensação sem previsão normativa; conta retificadora não é compensação; só a DFC segue regime de caixa."
  }
];
