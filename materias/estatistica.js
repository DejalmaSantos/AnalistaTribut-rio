window.CASOS_ESTATISTICA = [
  // =========================================================================
  // 2.1 ESTATÍSTICA DESCRITIVA: TENDÊNCIA CENTRAL, DISPERSÃO E POSIÇÃO
  // =========================================================================
  {
    id: "est-desc-1",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Média, Mediana e Moda (Assimetria e Outliers)",
    caso: "Os valores (em R$ mil) de 6 autos de infração lavrados em uma semana foram: 10, 12, 12, 14, 16 e 116.",
    pergunta: "Quais são a moda, a mediana e a média aritmética dessa amostra, respectivamente, e qual medida representa melhor o centro sem distorção?",
    opcoes: [
      "Moda = 12; Mediana = 13; Média = 30 — a mediana (13) resiste ao valor extremo (116).",
      "Moda = 12; Mediana = 12; Média = 30 — a média é imune a valores extremos.",
      "Moda = 14; Mediana = 13; Média = 18 — a moda é sempre a média.",
      "Moda = 12; Mediana = 14; Média = 30."
    ],
    correta: 0,
    gatilho: "Amostra com número PAR de elementos (n = 6): a mediana é a média aritmética dos 2 termos centrais (3º e 4º valores ordenados).",
    resolucao: "Rol ordenado: [10, 12, 12, 14, 16, 116]. Moda = 12 (mais frequente). Mediana = (12 + 14)/2 = 13. Média = (10+12+12+14+16+116)/6 = 180/6 = 30. Como há assimetria positiva forte puxada por 116 (Média > Mediana > Moda), a mediana representa melhor o centro típico.",
    regra: "n par -> Mediana = média dos 2 centrais; Assimetria à direita (outlier alto) -> Média > Mediana > Moda."
  },
  {
    id: "est-desc-2",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Variância e Desvio-Padrão (Populacional vs. Amostral)",
    caso: "Considere a amostra de 4 tempos de análise (em horas): {2, 4, 6, 8}, cuja média é 5 horas.",
    pergunta: "Qual é a variância amostral (s²) e a variância populacional (σ²) desse conjunto, respectivamente?",
    opcoes: [
      "s² = 20/3 ≈ 6,67 h² (divide por n - 1 = 3) e σ² = 20/4 = 5 h² (divide por N = 4).",
      "s² = 5 h² e σ² = 6,67 h².",
      "s² = 20 h² e σ² = 5 h².",
      "s² = 0 e σ² = 5 h²."
    ],
    correta: 0,
    gatilho: "Soma dos desvios ao quadrado Σ(xi - x̄)² = (2-5)² + (4-5)² + (6-5)² + (8-5)² = 9 + 1 + 1 + 9 = 20. Amostra divide por (n - 1); população divide por N.",
    resolucao: "Σ(xi - 5)² = 20. Variância amostral (não viesada): s² = 20 / (4 - 1) = 20/3 ≈ 6,67. Variância populacional: σ² = 20 / 4 = 5.",
    regra: "Variância amostral (s²) divide por (n - 1); Variância populacional (σ²) divide por N."
  },
  {
    id: "est-desc-3",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Propriedades Lineares de Média e Variância (Y = aX + b)",
    caso: "Uma variável X possui média E[X] = 20 e desvio-padrão DP(X) = 4. Define-se uma nova variável transformada Y = 3X + 10.",
    pergunta: "Quais são a média e o desvio-padrão de Y, respectivamente?",
    opcoes: [
      "Média = 70 e Desvio-Padrão = 12 (somar constante +10 desloca a média, mas NÃO altera a dispersão).",
      "Média = 70 e Desvio-Padrão = 22.",
      "Média = 60 e Desvio-Padrão = 12.",
      "Média = 70 e Desvio-Padrão = 36."
    ],
    correta: 0,
    gatilho: "E[aX + b] = a·E[X] + b; já DP(aX + b) = |a|·DP(X) e Var(aX + b) = a²·Var(X) — a constante 'b' desaparece na dispersão.",
    resolucao: "E[Y] = 3(20) + 10 = 70. DP(Y) = |3| × 4 = 12 (e a variância seria 3² × 16 = 144).",
    regra: "Em Y = aX + b: Média multiplica por 'a' e soma 'b'; Desvio-padrão multiplica por |a| (ignora 'b'); Variância multiplica por a²."
  },
  {
    id: "est-desc-4",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Coeficiente de Variação (Comparação de Dispersão Relativa)",
    caso: "A equipe A tem média de 50 processos/mês e desvio-padrão de 10. A equipe B tem média de 200 processos/mês e desvio-padrão de 30.",
    pergunta: "Qual equipe apresenta maior dispersão RELATIVA e quais são os coeficientes de variação (CV) de A e B?",
    opcoes: [
      "Equipe A (CV = 20%) tem maior dispersão relativa do que a Equipe B (CV = 15%), embora B tenha maior desvio-padrão absoluto.",
      "Equipe B (CV = 30%) tem maior dispersão relativa do que a Equipe A (CV = 10%).",
      "Ambas têm exatamente a mesma dispersão relativa.",
      "Equipe A (CV = 5%) e Equipe B (CV = 15%)."
    ],
    correta: 0,
    gatilho: "Para comparar séries com médias ou unidades diferentes, usa-se o Coeficiente de Variação: CV = (Desvio-Padrão / Média) × 100%.",
    resolucao: "CV(A) = 10 / 50 = 0,20 = 20%. CV(B) = 30 / 200 = 0,15 = 15%. Logo, A é relativamente mais dispersa/heterogênea.",
    regra: "Coeficiente de Variação: CV = s / x̄ (adimensional; quanto menor o CV, mais homogênea é a série)."
  },
  {
    id: "est-desc-5",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Medidas de Posição (Quartis, Intervalo Interquartil e Boxplot)",
    caso: "Em um gráfico Boxplot da arrecadação por setor, o 1º quartil (Q1) vale R$ 40 mil, a mediana (Q2) vale R$ 55 mil e o 3º quartil (Q3) vale R$ 80 mil.",
    pergunta: "Qual é o Intervalo Interquartil (IIQ) e qual percentual dos dados está contido dentro da caixa (entre Q1 e Q3)?",
    opcoes: [
      "IIQ = R$ 40 mil (80 - 40), concentrando os 50% centrais das observações.",
      "IIQ = R$ 15 mil, concentrando 25% das observações.",
      "IIQ = R$ 80 mil, concentrando 75% das observações.",
      "IIQ = R$ 25 mil, concentrando 100% das observações."
    ],
    correta: 0,
    gatilho: "Q1 deixa 25% abaixo; Q3 deixa 75% abaixo. A distância Q3 - Q1 (IIQ) engloba 75% - 25% = 50% centrais dos dados.",
    resolucao: "IIQ = Q3 - Q1 = 80 - 40 = R$ 40 mil. A caixa do boxplot vai de Q1 (25%) a Q3 (75%), abrigando os 50% centrais.",
    regra: "IIQ = Q3 - Q1 (abrange os 50% centrais); Mediana = Q2 = P50."
  },
  {
    id: "est-desc-6",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Histograma, Frequência Relativa e Densidade",
    caso: "Em uma distribuição de frequências de 80 contribuintes, a classe 'de R$ 10 mil a R$ 20 mil' possui frequência absoluta igual a 24.",
    pergunta: "Qual é a frequência relativa dessa classe e qual é a frequência acumulada se as classes anteriores somavam 36 contribuintes?",
    opcoes: [
      "Frequência relativa = 30% (24/80) e frequência acumulada = 60 contribuintes (75%).",
      "Frequência relativa = 24% e frequência acumulada = 36.",
      "Frequência relativa = 45% e frequência acumulada = 80.",
      "Frequência relativa = 30% e frequência acumulada = 12."
    ],
    correta: 0,
    gatilho: "Frequência relativa fr = fi / N; Frequência acumulada Fac = soma das frequências até a classe atual.",
    resolucao: "fr = 24 / 80 = 0,30 = 30%. Fac = 36 + 24 = 60 (que corresponde a 60/80 = 75% do total).",
    regra: "fr = fi / N (soma das fr = 1 ou 100%); Fac = soma acumulada até a classe."
  },

  // =========================================================================
  // 2.2 PROBABILIDADE E DISTRIBUIÇÕES DE PROBABILIDADE
  // =========================================================================
  {
    id: "est-prob-1",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Probabilidade Condicional P(A | B)",
    caso: "Em um cadastro de 200 empresas, 80 são importadoras (I), 50 estão em malha fiscal (M), e 20 são simultaneamente importadoras e estão em malha fiscal (I ∩ M).",
    pergunta: "Sabendo que uma empresa sorteada ao acaso é importadora (dado I), qual é a probabilidade de ela estar em malha fiscal, P(M | I)?",
    opcoes: [
      "25% (20 / 80 = 0,25).",
      "10% (20 / 200 = 0,10).",
      "40% (20 / 50 = 0,40).",
      "65% (130 / 200)."
    ],
    correta: 0,
    gatilho: "A condição 'sabendo que é importadora' reduz o espaço amostral de 200 para apenas as 80 importadoras: P(M | I) = P(M ∩ I) / P(I).",
    resolucao: "P(M | I) = 20 / 80 = 1/4 = 0,25 (25%).",
    regra: "P(A | B) = P(A ∩ B) / P(B) — o denominador passa a ser exclusivamente o evento condicionante B."
  },
  {
    id: "est-prob-2",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Independência vs. Eventos Mutuamente Excludentes",
    caso: "Dois eventos A e B possuem probabilidades P(A) = 0,4 e P(B) = 0,5.",
    pergunta: "Qual é P(A ∪ B) caso A e B sejam: (1) independentes; e (2) mutuamente excludentes?",
    opcoes: [
      "(1) Independentes: 0,70 [0,4 + 0,5 - 0,20]; (2) Mutuamente excludentes: 0,90 [0,4 + 0,5 - 0].",
      "(1) Independentes: 0,90; (2) Mutuamente excludentes: 0,70.",
      "(1) Independentes: 0,20; (2) Mutuamente excludentes: 0,90.",
      "Em ambos os casos P(A ∪ B) = 0,90."
    ],
    correta: 0,
    gatilho: "Independentes: P(A ∩ B) = P(A)·P(B) = 0,4×0,5 = 0,20. Mutuamente excludentes (disjuntos): P(A ∩ B) = 0.",
    resolucao: "P(A ∪ B) = P(A) + P(B) - P(A ∩ B). Se independentes: 0,4 + 0,5 - 0,20 = 0,70. Se mutuamente excludentes: 0,4 + 0,5 - 0 = 0,90.",
    regra: "Independentes: P(A ∩ B) = P(A)·P(B); Mutuamente excludentes: P(A ∩ B) = 0 (com P>0, eventos disjuntos NUNCA são independentes)."
  },
  {
    id: "est-prob-3",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Teorema de Bayes (Diagnóstico de Malha Fiscal)",
    caso: "Sabe-se que 10% das declarações contêm fraude real (F). Um algoritmo dispara alerta em 80% das declarações com fraude, mas também dispara falso alerta em 10% das declarações regulares (não-F).",
    pergunta: "Se o algoritmo disparou alerta para uma declaração, qual é a probabilidade real de ela conter fraude, P(F | Alerta)?",
    opcoes: [
      "8/17 ≈ 47,1% — P(F|A) = (0,10 × 0,80) / [(0,10 × 0,80) + (0,90 × 0,10)] = 0,08 / 0,17.",
      "80% (confunde sensibilidade P(Alerta | F) com P(F | Alerta)).",
      "8% (apenas o numerador 0,10 × 0,80).",
      "90%."
    ],
    correta: 0,
    gatilho: "Teorema de Bayes: Probabilidade a posteriori = (Verdadeiros Positivos) / (Todos os Positivos = Verdadeiros Positivos + Falsos Positivos).",
    resolucao: "Fraude com alerta: 0,10 × 0,80 = 0,08. Regular com falso alerta: 0,90 × 0,10 = 0,09. Total de alertas = 0,08 + 0,09 = 0,17. Logo, P(F | Alerta) = 0,08 / 0,17 = 8/17 ≈ 47,06%.",
    regra: "Bayes: P(H | E) = [P(H)·P(E|H)] / [P(H)·P(E|H) + P(~H)·P(E|~H)]."
  },
  {
    id: "est-prob-4",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição Binomial (Ensaios de Bernoulli independentes)",
    caso: "A probabilidade de uma carga ser selecionada para canal vermelho é p = 0,20, de forma independente entre cargas. Um importador traz n = 3 cargas.",
    pergunta: "Qual é o valor esperado E[X], a variância Var(X) e a probabilidade de exatamente 1 carga cair no canal vermelho, P(X = 1)?",
    opcoes: [
      "E[X] = 0,60; Var(X) = 0,48; P(X = 1) = C(3,1) × 0,20¹ × 0,80² = 3 × 0,20 × 0,64 = 0,384 (38,4%).",
      "E[X] = 0,20; Var(X) = 0,16; P(X = 1) = 0,20.",
      "E[X] = 0,60; Var(X) = 0,60; P(X = 1) = 0,128.",
      "E[X] = 1,50; Var(X) = 0,48; P(X = 1) = 0,512."
    ],
    correta: 0,
    gatilho: "Binomial B(n, p): E[X] = n·p; Var(X) = n·p·(1 - p); P(X = k) = C(n, k)·p^k·(1 - p)^(n - k).",
    resolucao: "E[X] = 3 × 0,20 = 0,60. Var(X) = 3 × 0,20 × 0,80 = 0,48. P(X = 1) = 3 × (0,20) × (0,64) = 0,384.",
    regra: "Binomial(n, p): Média = np; Variância = npq (onde q = 1 - p); sempre multiplica pela combinação C(n, k)."
  },
  {
    id: "est-prob-5",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição de Poisson (Eventos raros no tempo/espaço)",
    caso: "O número de falhas diárias em um servidor segue distribuição de Poisson com média λ = 2 falhas/dia.",
    pergunta: "Qual é a variância do número de falhas diárias e qual é a probabilidade de ocorrerem ZERO falhas em um dia, P(X = 0)?",
    opcoes: [
      "Variância = 2 (igual à média λ) e P(X = 0) = e⁻² (≈ 0,135).",
      "Variância = 4 e P(X = 0) = 0.",
      "Variância = 1 e P(X = 0) = 2·e⁻².",
      "Variância = 2 e P(X = 0) = 1 - e⁻²."
    ],
    correta: 0,
    gatilho: "Na Poisson(λ), E[X] = Var(X) = λ; e P(X = k) = (e^(-λ) · λ^k) / k!.",
    resolucao: "Var(X) = λ = 2. Para k = 0: P(X = 0) = (e⁻² · 2⁰) / 0! = e⁻² · 1 / 1 = e⁻².",
    regra: "Poisson(λ): Média = Variância = λ; P(X = 0) = e^(-λ); P(X ≥ 1) = 1 - e^(-λ)."
  },
  {
    id: "est-prob-6",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição Normal (Padronização Z e Regra Empírica)",
    caso: "O tempo de análise de processos segue distribuição Normal com média μ = 40 minutos e desvio-padrão σ = 5 minutos.",
    pergunta: "Qual é o escore padronizado Z para um tempo de 50 minutos e qual é a probabilidade aproximada de um processo levar entre 30 e 50 minutos (μ ± 2σ)?",
    opcoes: [
      "Z = +2,0 e probabilidade aproximada de 95% (95,4%).",
      "Z = +10,0 e probabilidade de 68%.",
      "Z = +2,0 e probabilidade de 68%.",
      "Z = -2,0 e probabilidade de 99,7%."
    ],
    correta: 0,
    gatilho: "Padronização Z = (X - μ) / σ. Regra empírica da Normal: μ ± 1σ ≈ 68%; μ ± 2σ ≈ 95%; μ ± 3σ ≈ 99,7%.",
    resolucao: "Z = (50 - 40) / 5 = 10 / 5 = +2. O intervalo [30, 50] corresponde exatamente a [40 - 2×5, 40 + 2×5] = μ ± 2σ, que concentra ~95% da área sob a curva normal.",
    regra: "Z = (X - μ)/σ; Normal: ±1σ ≈ 68% | ±2σ ≈ 95% | ±3σ ≈ 99,7%."
  },
  {
    id: "est-prob-7",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição Exponencial (Tempo até ocorrência e Falta de Memória)",
    caso: "O tempo de espera entre chegadas de contribuintes segue distribuição Exponencial com média E[T] = 10 minutos (taxa λ = 0,1 chegada/min).",
    pergunta: "Se um contribuinte já esperou 15 minutos sem ser atendido, qual é o tempo médio adicional esperado de espera pela propriedade da falta de memória?",
    opcoes: [
      "10 minutos — a distribuição Exponencial é contínua e sem memória: P(T > s + t | T > s) = P(T > t).",
      "0 minutos, pois o tempo médio de 10 minutos já foi ultrapassado.",
      "25 minutos.",
      "5 minutos."
    ],
    correta: 0,
    gatilho: "Exponencial é a ÚNICA distribuição contínua com propriedade de ausência de memória (no discreto é a Geométrica); além disso, E[T] = 1/λ e Var(T) = 1/λ².",
    resolucao: "Pela falta de memória, o tempo já decorrido (15 min) não altera a distribuição do tempo restante, cuja esperança continua sendo E[T] = 1/λ = 10 minutos.",
    regra: "Exponencial(λ): E[T] = 1/λ; DP(T) = 1/λ; Var(T) = 1/λ²; possui falta de memória."
  },
  {
    id: "est-prob-8",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Esperança e Variância da Soma/Diferença de Variáveis Independentes",
    caso: "Sejam X e Y duas variáveis aleatórias independentes com E[X] = 30, Var(X) = 9, E[Y] = 20 e Var(Y) = 16.",
    pergunta: "Quais são a média E[X - Y] e o desvio-padrão DP(X - Y) da diferença X - Y?",
    opcoes: [
      "E[X - Y] = 10 e DP(X - Y) = 5 (variâncias SEMPRE se somam: Var(X - Y) = Var(X) + Var(Y) = 9 + 16 = 25 -> √25 = 5).",
      "E[X - Y] = 10 e DP(X - Y) = 1 (subtraiu as variâncias — erro grave!).",
      "E[X - Y] = 50 e DP(X - Y) = 7.",
      "E[X - Y] = 10 e DP(X - Y) = 25."
    ],
    correta: 0,
    gatilho: "Armadilha clássica: na diferença X - Y de variáveis independentes, as médias se subtraem, mas as VARIÂNCIAS SE SOMAM (Var(X - Y) = Var(X) + Var(Y)).",
    resolucao: "E[X - Y] = 30 - 20 = 10. Var(X - Y) = 9 + 16 = 25. Logo, DP(X - Y) = √25 = 5.",
    regra: "Para X e Y independentes: Var(X + Y) = Var(X) + Var(Y) E Var(X - Y) = Var(X) + Var(Y) (variância nunca subtrai)."
  },

  // =========================================================================
  // 2.3 INFERÊNCIA ESTATÍSTICA: AMOSTRAGEM, ESTIMAÇÃO E TESTES DE HIPÓTESES
  // =========================================================================
  {
    id: "est-inf-1",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: amostragem, estimação e testes",
    regraTipo: "Técnicas de Amostragem Probabilística (Estratificada vs. Conglomerados)",
    caso: "Para auditar empresas, o Fisco divide a população em 3 grupos homogêneos por porte (Micro, Média e Grande) e sorteia proporcionalmente dentro de CADA grupo.",
    pergunta: "Qual técnica de amostragem probabilística foi utilizada?",
    opcoes: [
      "Amostragem Estratificada (divide em estratos internamente homogêneos e sorteia elementos de todos os estratos).",
      "Amostragem por Conglomerados (sorteia apenas alguns grupos inteiros e ignora os demais).",
      "Amostragem por Conveniência (não probabilística).",
      "Amostragem Sistemática (intervalo k = N/n)."
    ],
    correta: 0,
    gatilho: "Estratificada = grupos homogêneos por dentro + sorteio EM TODOS os estratos; Conglomerados = grupos heterogêneos por dentro + sorteio DE ALGUNS conglomerados.",
    resolucao: "Como houve divisão por porte (estratos homogêneos) com sorteio dentro de cada faixa, caracteriza-se a amostragem aleatória estratificada.",
    regra: "Estratificada = todos os grupos participam (estratos homogêneos); Conglomerados = sorteia-se o próprio grupo/quarteirão/lote."
  },
  {
    id: "est-inf-2",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: amostragem, estimação e testes",
    regraTipo: "Estimação Intervalar (Intervalo de Confiança e Margem de Erro)",
    caso: "Em uma amostra de n = 100 notas fiscais, a média amostral foi x̄ = R$ 500,00 com desvio-padrão conhecido σ = R$ 40,00. Para 95% de confiança, usa-se z = 1,96.",
    pergunta: "Qual é o erro padrão da média e o intervalo de confiança de 95% para a média populacional μ?",
    opcoes: [
      "Erro padrão = R$ 4,00 (40/√100) e IC 95% = [R$ 492,16 ; R$ 507,84] (500 ± 1,96 × 4).",
      "Erro padrão = R$ 40,00 e IC 95% = [R$ 421,60 ; R$ 578,40].",
      "Erro padrão = R$ 0,40 e IC 95% = [R$ 499,22 ; R$ 500,78].",
      "Erro padrão = R$ 4,00 e IC 95% = [R$ 496,00 ; R$ 504,00]."
    ],
    correta: 0,
    gatilho: "Erro padrão da média = σ / √n = 40 / 10 = 4. Margem de erro = z · (σ / √n) = 1,96 × 4 = 7,84.",
    resolucao: "IC = x̄ ± z · (σ / √n) = 500 ± 1,96 × (40 / 10) = 500 ± 7,84 = [492,16 ; 507,84]. Note que quadruplicar n reduz a margem de erro pela metade.",
    regra: "IC(μ) = x̄ ± z · (σ/√n); aumentar n diminui o erro (proporcional a 1/√n); aumentar a confiança (ex. 95% -> 99%) alarga o intervalo."
  },
  {
    id: "est-inf-3",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: amostragem, estimação e testes",
    regraTipo: "Erros Tipo I (α), Tipo II (β) e Poder do Teste (1 - β)",
    caso: "Em um teste de hipóteses, H0 afirma que o contribuinte está regular e H1 afirma que há omissão de receita. O nível de significância adotado é α = 5% e o poder do teste é 85%.",
    pergunta: "Qual é o significado de α = 5% e qual é a probabilidade de cometer o Erro Tipo II (β)?",
    opcoes: [
      "α = 5% é a probabilidade máxima de rejeitar H0 sendo ela verdadeira (falso alarme); e β = 1 - Poder = 15% (não rejeitar H0 sendo ela falsa).",
      "α = 5% é a probabilidade de H0 ser verdadeira; β = 85%.",
      "α = 5% é o Erro Tipo II; β = 95%.",
      "Poder do teste = α + β = 90%."
    ],
    correta: 0,
    gatilho: "Erro Tipo I = rejeitar H0 verdadeira (probabilidade α); Erro Tipo II = aceitar/não rejeitar H0 falsa (probabilidade β); Poder = 1 - β.",
    resolucao: "Se o poder (probabilidade de detectar H1 quando H0 é falsa) é 85%, então β = 1 - 0,85 = 0,15 (15%).",
    regra: "Erro I (α) = condenar inocente (rejeitar H0 V); Erro II (β) = absolver culpado (não rejeitar H0 F); Poder = 1 - β."
  },
  {
    id: "est-inf-4",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: amostragem, estimação e testes",
    regraTipo: "Regra de Decisão pelo Valor-p (p-value)",
    caso: "Ao testar H0: μ = 100 contra H1: μ ≠ 100 ao nível de significância α = 5% (0,05), o software estatístico retornou valor-p = 0,018.",
    pergunta: "Qual deve ser a conclusão estatística do analista?",
    opcoes: [
      "Rejeitar H0 ao nível de 5%, pois o valor-p (0,018) é menor ou igual a α (0,05) — resultado estatisticamente significativo.",
      "Não rejeitar H0, pois o valor-p é menor que 0,05.",
      "Concluir que a probabilidade de H0 ser verdadeira é exatamente 1,8%.",
      "Aumentar α para 1% para poder rejeitar H0."
    ],
    correta: 0,
    gatilho: "Macete universal: 'Se o p é baixo (p ≤ α), H0 vai embora (rejeita H0)'.",
    resolucao: "Como p = 0,018 < α = 0,05, há evidência amostral suficiente para rejeitar H0 ao nível de 5% (mas não se rejeitaria a α = 1% = 0,01).",
    regra: "p-valor ≤ α -> Rejeita H0 (significativo); p-valor > α -> Não rejeita H0."
  },
  {
    id: "est-inf-5",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: amostragem, estimação e testes",
    regraTipo: "Propriedades de Estimadores Pontuais (Não Viesado, Consistente e Eficiente)",
    caso: "Dois estimadores não viesados T1 e T2 estimam o mesmo parâmetro θ. Sabe-se que Var(T1) = 4 e Var(T2) = 9 para o mesmo tamanho amostral n.",
    pergunta: "Qual estimador é mais eficiente e o que significa um estimador ser 'não viesado'?",
    opcoes: [
      "T1 é mais eficiente por ter menor variância (4 < 9); 'não viesado' significa que sua esperança matemática é igual ao parâmetro: E[T] = θ.",
      "T2 é mais eficiente por ter maior variância; 'não viesado' significa variância igual a zero.",
      "Ambos são igualmente eficientes pois têm a mesma média.",
      "T1 é viesado porque sua variância é menor."
    ],
    correta: 0,
    gatilho: "Não viesado (não tendencioso): E[T] = θ (viés = 0). Eficiente: entre estimadores não viesados, é o que possui MENOR variância.",
    resolucao: "Como ambos são não viesados (E[T1] = E[T2] = θ), vence em eficiência aquele com menor dispersão (Var(T1) = 4 < Var(T2) = 9).",
    regra: "Não viesado: E[T] = θ; Mais eficiente: menor Var(T); Consistente: converge para θ quando n -> ∞."
  },

  // =========================================================================
  // 2.4 CORRELAÇÃO E REGRESSÃO (SIMPLES, MÚLTIPLA E LOGÍSTICA)
  // =========================================================================
  {
    id: "est-reg-1",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão (simples, múltipla e logística)",
    regraTipo: "Correlação Linear de Pearson (r) e Coeficiente de Determinação (R²)",
    caso: "Em uma regressão linear simples entre faturamento (X) e tributo recolhido (Y), o coeficiente de correlação linear de Pearson foi r = -0,80 (ou +0,80 em cenário positivo).",
    pergunta: "Qual é o valor do coeficiente de determinação R² na regressão linear simples e o que ele indica?",
    opcoes: [
      "R² = r² = 0,64 (64%), indicando que 64% da variação total de Y é explicada linearmente por X.",
      "R² = 0,80 (80%).",
      "R² = -0,64 (-64%).",
      "R² = 0,40 (40%)."
    ],
    correta: 0,
    gatilho: "Na regressão linear SIMPLES, R² é exatamente o quadrado da correlação de Pearson: R² = r² (sempre entre 0 e 1).",
    resolucao: "R² = (±0,80)² = 0,64 = 64%. Isso significa que o modelo linear explica 64% da variabilidade de Y, restando 36% no resíduo.",
    regra: "Correlação r ∈ [-1, 1] (sinal = direção da inclinação); R² = r² ∈ [0, 1] (% da variação de Y explicada pelo modelo)."
  },
  {
    id: "est-reg-2",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão (simples, múltipla e logística)",
    regraTipo: "Regressão Linear Simples: Cálculo de β1 e β0 por Mínimos Quadrados (MQO)",
    caso: "Em uma regressão linear simples ŷ = β0 + β1·x, sabe-se que a média de X é x̄ = 10, a média de Y é ȳ = 50, a covariância Cov(X, Y) = 60 e a variância Var(X) = 20.",
    pergunta: "Quais são os valores estimados da inclinação (β1) e do intercepto (β0), e qual é a previsão ŷ para x = 15?",
    opcoes: [
      "β1 = 3; β0 = 20; previsão para x = 15 é ŷ = 65.",
      "β1 = 0,33; β0 = 46,7; previsão ŷ = 51,7.",
      "β1 = 3; β0 = 50; previsão ŷ = 95.",
      "β1 = 60; β0 = 20; previsão ŷ = 920."
    ],
    correta: 0,
    gatilho: "Fórmulas MQO: β1 = Cov(X, Y) / Var(X) e β0 = ȳ - β1·x̄ (a reta de regressão passa sempre pelo ponto médio (x̄, ȳ)).",
    resolucao: "β1 = 60 / 20 = 3. β0 = 50 - 3 × 10 = 50 - 30 = 20. Equação: ŷ = 20 + 3x. Para x = 15: ŷ = 20 + 3(15) = 65.",
    regra: "MQO Simples: β1 = Cov(X,Y)/Var(X); β0 = ȳ - β1·x̄."
  },
  {
    id: "est-reg-3",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão (simples, múltipla e logística)",
    regraTipo: "Regressão Linear Múltipla: Leitura Ceteris Paribus e R² Ajustado",
    caso: "Modelo estimado: ŷ = 10 + 2,5·X1 - 1,2·X2, onde Y é a arrecadação (R$ mil), X1 é o número de auditores e X2 é o tempo médio de trâmite (dias).",
    pergunta: "Qual é a interpretação correta do coeficiente +2,5 e por que se usa o R² ajustado ao adicionar novas variáveis explicativas?",
    opcoes: [
      "Mantendo X2 constante (ceteris paribus), cada auditor adicional aumenta Y em média em R$ 2,5 mil; o R² ajustado penaliza a inclusão de variáveis irrelevantes (enquanto o R² comum nunca diminui).",
      "Cada auditor aumenta Y em R$ 10 mil; o R² comum diminui sempre que se adiciona uma variável.",
      "O sinal negativo de -1,2 indica erro matemático no modelo.",
      "O R² ajustado é sempre maior que o R² comum."
    ],
    correta: 0,
    gatilho: "Na múltipla, cada βj mede o efeito parcial de Xj mantendo as demais constantes ('ceteris paribus'). O R² comum nunca cai ao inserir regressores, já o R² ajustado penaliza graus de liberdade.",
    resolucao: "β1 = +2,5 indica variação média de +2,5 em Y para ΔX1 = +1, fixado X2. Para comparar modelos com quantidades diferentes de variáveis explicativas, usa-se o R² ajustado.",
    regra: "Regressão Múltipla: coeficientes são parciais (ceteris paribus); R² nunca cai ao adicionar variáveis -> use R² ajustado para comparar modelos."
  },
  {
    id: "est-reg-4",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão (simples, múltipla e logística)",
    regraTipo: "Regressão Múltipla: Multicolinearidade e Testes t vs. F",
    caso: "Em uma regressão múltipla com duas variáveis altamente correlacionadas entre si (X1 e X2 com r = 0,98), o teste F global foi altamente significativo (p = 0,0001), mas os testes t individuais de β1 e β2 deram não significativos (p > 0,20), com R² = 0,91.",
    pergunta: "Qual problema econométrico/estatístico clássico está diagnosticado nesse cenário?",
    opcoes: [
      "Multicolinearidade severa entre X1 e X2 (infla a variância/erro-padrão dos estimadores individuais sem enviesá-los, tornando os testes t individuais não significativos apesar do F global significativo).",
      "Heterocedasticidade pura, que torna os estimadores viesados.",
      "Autocorrelação de primeira ordem.",
      "Falta de ajuste global do modelo."
    ],
    correta: 0,
    gatilho: "Sintoma clássico de multicolinearidade: R² alto + Teste F global significativo + Testes t individuais não significativos + correlação alta entre regressores.",
    resolucao: "A multicolinearidade não viola a não-tendenciosidade de MQO, mas aumenta muito os erros-padrão individuais, mascarando a significância isolada nos testes t.",
    regra: "Multicolinearidade = regressores muito correlacionados -> R² alto e F significativo, mas testes t individuais ruins (erros-padrão inflados)."
  },
  {
    id: "est-reg-5",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão (simples, múltipla e logística)",
    regraTipo: "Regressão Logística: Logito, Probabilidade e Razão de Chances (Odds Ratio)",
    caso: "Para prever a probabilidade p de fraude fiscal (Y = 1) vs. regularidade (Y = 0), ajustou-se uma regressão logística: ln[p / (1 - p)] = -2 + 0,693·X (sabendo que e^(0,693) ≈ 2,0).",
    pergunta: "Como se interpreta o coeficiente β1 = 0,693 em termos de razão de chances (odds ratio) quando X aumenta em 1 unidade?",
    opcoes: [
      "A chance (odds = p/(1-p)) de fraude é multiplicada por e^(0,693) ≈ 2,0 (dobra, aumento de 100% na chance), e a probabilidade prevista fica sempre limitada entre 0 e 1.",
      "A probabilidade p aumenta em exatos 69,3 pontos percentuais a cada unidade de X.",
      "A probabilidade p pode assumir valores maiores que 1 ou menores que 0.",
      "A chance de fraude cai pela metade."
    ],
    correta: 0,
    gatilho: "Na regressão logística, o modelo é linear no LOGITO = ln[p/(1-p)], não diretamente em p; exponenciar β1 dá o Odds Ratio (OR = e^β1).",
    resolucao: "Como β1 = 0,693, a razão de chances é OR = e^(0,693) ≈ 2. Assim, cada aumento de 1 unidade em X dobra a razão de chances p/(1-p), mantendo p = 1 / (1 + e^(-(β0 + β1·X))) sempre no intervalo (0, 1).",
    regra: "Regressão Logística: Y binário (0/1); p ∈ (0, 1); Logito = ln[p/(1-p)] = β0 + β1·X; Odds Ratio = e^(β1)."
  }
];
