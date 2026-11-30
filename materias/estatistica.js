window.CASOS_ESTATISTICA = [
  {
    id: "est-01",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Média, Mediana, Moda e Sensibilidade a Outliers",
    caso: "Os valores (em R$ mil) de 6 autos de infração lavrados em uma semana foram: 10, 12, 12, 14, 16 e 116.",
    pergunta: "Quais são a moda, a mediana e a média aritmética dessa amostra, respectivamente, e qual medida representa melhor o centro sem distorção?",
    opcoes: [
      "Moda = 12; Mediana = 13; Média = 30 — a mediana (13) resiste ao valor extremo (116).",
      "Moda = 12; Mediana = 12; Média = 30 — a média é imune a valores extremos.",
      "Moda = 14; Mediana = 13; Média = 18 — a moda é sempre igual à média.",
      "Moda = 12; Mediana = 14; Média = 30."
    ],
    correta: 0,
    gatilho: "Amostra com número PAR de elementos (n = 6): a mediana é a média aritmética dos 2 termos centrais (3º e 4º valores ordenados).",
    resolucao: "Rol ordenado: [10, 12, 12, 14, 16, 116]. Moda = 12. Mediana = (12 + 14)/2 = 13. Média = 180/6 = 30. Assimetria positiva (Média > Mediana > Moda).",
    regra: "n par -> Mediana = média dos 2 centrais; Assimetria à direita (outlier alto) -> Média > Mediana > Moda."
  },
  {
    id: "est-02",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Média Geométrica e Média Harmônica (Taxas de Crescimento e Velocidade/Produtividade)",
    caso: "A arrecadação de um tributo cresceu 10% no 1º ano (fator 1,10) e 21% no 2º ano (fator 1,21); paralelamente, um auditor percorre um trajeto de ida a 60 km/h e volta a 40 km/h.",
    pergunta: "Qual média deve ser usada para obter a taxa média anual composta de crescimento e a velocidade média total do trajeto?",
    opcoes: [
      "Média Geométrica para fatores de crescimento: √(1,10 × 1,21) = √1,331 = 1,1537 (+15,37% ao ano); Média Harmônica para taxas/velocidades em distâncias iguais: 2 / (1/60 + 1/40) = 48 km/h (sempre: Harmônica ≤ Geométrica ≤ Aritmética para valores positivos distintos).",
      "Média Aritmética em ambos os casos: +15,5% ao ano e 50 km/h.",
      "Média Harmônica para crescimento e Média Geométrica para velocidade.",
      "Mediana em ambos os casos."
    ],
    correta: 0,
    gatilho: "Taxas acumuladas/juros compostos = Média Geométrica (raiz n-ésima do produto dos fatores); Razões com mesmo numerador (km/h, processos/hora) = Média Harmônica.",
    resolucao: "Desigualdade fundamental das médias para números positivos não todos iguais: MH < MG < MA.",
    regra: "Fatores multiplicativos -> Média Geométrica; Taxas/velocidades em percursos iguais -> Média Harmônica (MH ≤ MG ≤ MA)."
  },
  {
    id: "est-03",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Variância e Desvio-Padrão (Populacional vs. Amostral) e Propriedades Lineares",
    caso: "Considere a amostra {2, 4, 6, 8} (média = 5) e a transformação linear Y = 3X + 10.",
    pergunta: "Qual é a variância amostral (s²) de X e qual é o desvio-padrão de Y?",
    opcoes: [
      "s²(X) = 20/3 ≈ 6,67 (divide por n - 1 = 3) e DP(Y) = 3 × DP(X) = 3 × √(20/3) ≈ 7,75 (somar +10 desloca a média, mas NÃO altera a dispersão).",
      "s²(X) = 5 e DP(Y) = 3 × √5 + 10.",
      "s²(X) = 20 e DP(Y) = 9 × √20.",
      "s²(X) = 5 e DP(Y) = 5."
    ],
    correta: 0,
    gatilho: "Σ(xi - 5)² = 9 + 1 + 1 + 9 = 20. Variância amostral divide por (n - 1); populacional divide por N. Em Y = aX + b: DP(Y) = |a|·DP(X) e Var(Y) = a²·Var(X).",
    resolucao: "s²(X) = 20 / (4 - 1) = 20/3. A constante aditiva (+10) desloca todos os pontos igualmente, mantendo inalterada a distância entre eles.",
    regra: "s² divide por (n - 1); σ² divide por N; Var(aX + b) = a²·Var(X); DP(aX + b) = |a|·DP(X)."
  },
  {
    id: "est-04",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: tendência central, dispersão e posição",
    regraTipo: "Coeficiente de Variação (CV) e Intervalo Interquartil (Boxplot)",
    caso: "A equipe A tem média de 50 processos e desvio-padrão de 10; a equipe B tem média de 200 processos e desvio-padrão de 30. Em um boxplot, Q1 = 40, Q2 = 55 e Q3 = 80.",
    pergunta: "Qual equipe tem maior dispersão relativa e qual é o Intervalo Interquartil (IIQ) do boxplot?",
    opcoes: [
      "Equipe A (CV = 10/50 = 20% > CV_B = 30/200 = 15%) tem maior dispersão relativa; IIQ = Q3 - Q1 = 80 - 40 = 40 (concentra os 50% centrais dos dados).",
      "Equipe B (CV = 30%) tem maior dispersão relativa; IIQ = 15.",
      "Ambas têm o mesmo CV; IIQ = 80.",
      "Equipe A (CV = 5%); IIQ = 25."
    ],
    correta: 0,
    gatilho: "CV = s / x̄ (adimensional; menor CV = série mais homogênea). IIQ = Q3 - Q1 = 50% centrais.",
    resolucao: "CV(A) = 20% vs. CV(B) = 15%. No boxplot, a caixa vai de Q1 (25%) até Q3 (75%).",
    regra: "CV = s / x̄; IIQ = Q3 - Q1 (abrange os 50% centrais)."
  },
  {
    id: "est-05",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: detecção de outliers, assimetria e curtose",
    regraTipo: "Critério de Tukey para Outliers no Boxplot, Assimetria (Pearson) e Curtose",
    caso: "Em um conjunto de dados com Q1 = 20 e Q3 = 40 (IIQ = 20), aplica-se o critério padrão de Tukey (1,5 × IIQ) para identificar outliers superiores e inferiores.",
    pergunta: "Quais são os limites inferior e superior (cercas de Tukey) acima ou abaixo dos quais um ponto é considerado outlier?",
    opcoes: [
      "Limite inferior = Q1 - 1,5×IIQ = 20 - 30 = -10; Limite superior = Q3 + 1,5×IIQ = 40 + 30 = 70 (valores < -10 ou > 70 são outliers).",
      "Limite inferior = 0; Limite superior = 60.",
      "Limite inferior = 10; Limite superior = 50.",
      "Limite inferior = -20; Limite superior = 80."
    ],
    correta: 0,
    gatilho: "Cercas de Tukey no Boxplot: LI = Q1 - 1,5·IIQ e LS = Q3 + 1,5·IIQ. Curtose: Mesocúrtica (Normal, K=3 ou excesso 0), Leptocúrtica (pico afunilado/caudas pesadas, excesso > 0), Platicúrtica (achatada, excesso < 0).",
    resolucao: "Pelo coeficiente de assimetria de Pearson: AS = (Média - Moda)/s ou 3·(Média - Mediana)/s. Se AS > 0, assimetria positiva (cauda à direita); se AS < 0, assimetria negativa (cauda à esquerda).",
    regra: "Outliers Boxplot: < Q1 - 1,5·IIQ ou > Q3 + 1,5·IIQ. Leptocúrtica = pico alto; Platicúrtica = achatada."
  },
  {
    id: "est-06",
    materia: "Estatística",
    topico: "2.1 Estatística descritiva: dados agrupados em classes",
    regraTipo: "Média, Classe Modal e Mediana em Tabelas de Frequência com Intervalos de Classe",
    caso: "Uma tabela de frequência apresenta três classes: [0, 10) com frequência 4; [10, 20) com frequência 10; [20, 30) com frequência 6 (total N = 20).",
    pergunta: "Qual é a média aproximada pelos pontos médios de classe e qual é a classe mediana?",
    opcoes: [
      "Pontos médios = 5, 15 e 25 -> Média = (4×5 + 10×15 + 6×25) / 20 = (20 + 150 + 150) / 20 = 320 / 20 = 16; Classe mediana = [10, 20) (pois o 10º e o 11º elementos caem na frequência acumulada de 4 + 10 = 14).",
      "Média = 15; Classe mediana = [20, 30).",
      "Média = 20; Classe mediana = [0, 10).",
      "Média = 16; Classe modal = [20, 30)."
    ],
    correta: 0,
    gatilho: "Dados agrupados em classes: usa-se o ponto médio xi = (Li + Ls)/2 para calcular a média; a classe modal é a de maior frequência (aqui [10, 20) com freq. 10) e a classe mediana contém a posição N/2.",
    resolucao: "Para interpolação linear da mediana: Md = Linf + [((N/2 - Fant) / fmd) × h] = 10 + [((10 - 4) / 10) × 10] = 10 + 6 = 16.",
    regra: "Classes: Média usa ponto médio xi; Mediana usa frequência acumulada até N/2."
  },
  {
    id: "est-07",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Probabilidade Condicional, Independência e Teorema de Bayes",
    caso: "10% das declarações contêm fraude (F). Um algoritmo dispara alerta em 80% das declarações com fraude e em 10% das declarações regulares (~F).",
    pergunta: "Dado que o algoritmo disparou alerta, qual é a probabilidade real de fraude P(F | Alerta)?",
    opcoes: [
      "8/17 ≈ 47,1% — P(F|Alerta) = (0,10 × 0,80) / [(0,10 × 0,80) + (0,90 × 0,10)] = 0,08 / 0,17.",
      "80% (confunde P(Alerta|F) com P(F|Alerta)).",
      "8% (apenas o numerador).",
      "90%."
    ],
    correta: 0,
    gatilho: "Bayes = Verdadeiros Positivos / (Verdadeiros Positivos + Falsos Positivos).",
    resolucao: "VP = 0,10 × 0,80 = 0,08. FP = 0,90 × 0,10 = 0,09. Total de alertas = 0,17 -> P(F | Alerta) = 0,08 / 0,17 = 8/17.",
    regra: "Bayes: P(H|E) = [P(H)·P(E|H)] / [P(H)·P(E|H) + P(~H)·P(E|~H)]."
  },
  {
    id: "est-08",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Variáveis Aleatórias Discretas e Contínuas: Esperança E[X], Variância Var(X) e Covariância",
    caso: "Duas variáveis aleatórias X e Y têm Var(X) = 9, Var(Y) = 16 e Cov(X, Y) = -6.",
    pergunta: "Quanto vale Var(2X - Y) e qual é o coeficiente de correlação linear ρ(X, Y)?",
    opcoes: [
      "Var(2X - Y) = 2²·Var(X) + (-1)²·Var(Y) + 2·(2)·(-1)·Cov(X,Y) = 4(9) + 1(16) - 4(-6) = 36 + 16 + 24 = 76; e ρ(X,Y) = Cov(X,Y) / [DP(X)·DP(Y)] = -6 / (3 × 4) = -0,50.",
      "Var(2X - Y) = 36 - 16 = 20; ρ(X,Y) = -0,50.",
      "Var(2X - Y) = 28; ρ(X,Y) = +0,50.",
      "Var(2X - Y) = 52; ρ(X,Y) = -0,125."
    ],
    correta: 0,
    gatilho: "Atenção ao sinal na variância da diferença: Var(aX - bY) = a²·Var(X) + b²·Var(Y) - 2ab·Cov(X,Y)! Como Cov = -6, -4(-6) SOMA +24!",
    resolucao: "Se X e Y forem independentes, Cov(X,Y) = 0 e Var(X - Y) = Var(X) + Var(Y) (variâncias sempre se somam na independência!).",
    regra: "Var(aX ± bY) = a²Var(X) + b²Var(Y) ± 2ab·Cov(X,Y); se independentes, Cov = 0 e variâncias sempre somam."
  },
  {
    id: "est-09",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição Binomial e Distribuição de Bernoulli",
    caso: "Em uma malha fiscal, cada declaração tem probabilidade p = 0,20 de apresentar inconsistência, de forma independente. Seleciona-se uma amostra de n = 4 declarações.",
    pergunta: "Quais são a esperança E[X], a variância Var(X) e a probabilidade de exatamente 1 declaração apresentar inconsistência P(X = 1)?",
    opcoes: [
      "E[X] = np = 4 × 0,20 = 0,80; Var(X) = np(1-p) = 4 × 0,20 × 0,80 = 0,64; P(X = 1) = C(4,1) × (0,20)¹ × (0,80)³ = 4 × 0,20 × 0,512 = 0,4096 (40,96%).",
      "E[X] = 0,80; Var(X) = 0,80; P(X = 1) = 0,20.",
      "E[X] = 0,20; Var(X) = 0,16; P(X = 1) = 0,1024.",
      "E[X] = 1,00; Var(X) = 0,64; P(X = 1) = 0,5120."
    ],
    correta: 0,
    gatilho: "Binomial B(n, p): n ensaios independentes com reposição/probabilidade constante p. P(X = k) = C(n,k)·p^k·(1-p)^(n-k).",
    resolucao: "Note que na Binomial a variância é sempre estritamente menor que a média (npq < np, pois q = 1 - p < 1).",
    regra: "Binomial: E[X] = np | Var(X) = npq | P(X=k) = C(n,k)·p^k·q^(n-k)."
  },
  {
    id: "est-10",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição de Poisson e Soma de Poissons Independentes",
    caso: "Um posto aduaneiro recebe em média λ = 3 cargas suspeitas por hora, segundo um processo de Poisson.",
    pergunta: "Qual é a variância do número de cargas suspeitas em 1 hora, qual é a probabilidade de chegarem exatamente 2 cargas em 1 hora, e qual é a média em 4 horas?",
    opcoes: [
      "Variância em 1h = λ = 3; P(X = 2) = (e⁻³ · 3²) / 2! = 4,5·e⁻³; Média em 4h = 4 × 3 = 12 cargas.",
      "Variância em 1h = √3; P(X = 2) = 3·e⁻³; Média em 4h = 3.",
      "Variância em 1h = 9; P(X = 2) = 9·e⁻³; Média em 4h = 12.",
      "Variância em 1h = 3; P(X = 2) = e⁻²; Média em 4h = 7."
    ],
    correta: 0,
    gatilho: "Poisson(λ): E[X] = Var(X) = λ; P(X = k) = (e^(-λ) · λ^k) / k!. Escalonamento no tempo/espaço: se 1h tem λ, t horas têm t·λ.",
    resolucao: "Propriedade aditiva: se X ~ Poisson(λ1) e Y ~ Poisson(λ2) são independentes, então X + Y ~ Poisson(λ1 + λ2).",
    regra: "Poisson: E[X] = Var(X) = λ; P(X=k) = e^(-λ)·λ^k / k!; escala linearmente no tempo."
  },
  {
    id: "est-11",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição Normal Padrão (Regra Empírica 68-95-99,7 e Padronização Z)",
    caso: "O tempo de análise de um processo segue distribuição Normal com média μ = 30 minutos e desvio-padrão σ = 5 minutos.",
    pergunta: "Qual é a probabilidade aproximada de um processo levar entre 20 e 40 minutos, e qual é a probabilidade de levar mais de 35 minutos (sabendo que Φ(1) ≈ 0,8413)?",
    opcoes: [
      "Entre 20 e 40 min corresponde a μ ± 2σ (Z entre -2 e +2) ≈ 95,4% (regra empírica); mais de 35 min corresponde a Z > (35-30)/5 = +1 -> 1 - 0,8413 = 0,1587 (15,87%).",
      "Entre 20 e 40 min ≈ 68%; mais de 35 min = 84,13%.",
      "Entre 20 e 40 min ≈ 99,7%; mais de 35 min = 50%.",
      "Entre 20 e 40 min ≈ 50%; mais de 35 min = 2,5%."
    ],
    correta: 0,
    gatilho: "Regra Empírica da Normal: μ ± 1σ ≈ 68,27%; μ ± 2σ ≈ 95,45%; μ ± 3σ ≈ 99,73%. Simetria em torno da média: P(X > μ) = P(X < μ) = 0,50.",
    resolucao: "Para variáveis contínuas (Normal, Exponencial, Uniforme), a probabilidade em um ponto exato é sempre zero: P(X = a) = 0, logo P(X ≤ a) = P(X < a).",
    regra: "Normal: ±1σ ≈ 68% | ±2σ ≈ 95,4% | ±3σ ≈ 99,7%. Em contínuas, P(X = a) = 0."
  },
  {
    id: "est-12",
    materia: "Estatística",
    topico: "2.2 Probabilidade e distribuições de probabilidade",
    regraTipo: "Distribuição Uniforme Contínua e Distribuição Exponencial",
    caso: "Um tempo de espera X segue Distribuição Uniforme Contínua no intervalo [10, 30] minutos; já o tempo entre chegadas Y segue Distribuição Exponencial com taxa λ = 0,25 chegadas/minuto.",
    pergunta: "Quais são a média e a variância de X (Uniforme) e qual é o tempo médio entre chegadas E[Y] (Exponencial)?",
    opcoes: [
      "Uniforme[10,30]: E[X] = (10 + 30)/2 = 20 min, Var(X) = (30 - 10)² / 12 = 400/12 = 100/3 ≈ 33,33 min²; Exponencial: E[Y] = 1/λ = 1/0,25 = 4 min (e DP(Y) = 1/λ = 4 min).",
      "Uniforme: E[X] = 20, Var(X) = 20; Exponencial: E[Y] = 0,25 min.",
      "Uniforme: E[X] = 15, Var(X) = 100; Exponencial: E[Y] = 2 min.",
      "Uniforme: E[X] = 20, Var(X) = 400; Exponencial: E[Y] = 16 min."
    ],
    correta: 0,
    gatilho: "Uniforme[a,b]: E[X] = (a+b)/2, Var(X) = (b-a)²/12. Exponencial(λ): E[Y] = DP(Y) = 1/λ, Var(Y) = 1/λ², P(Y > t) = e^(-λt).",
    resolucao: "Na Exponencial, a média e o desvio-padrão são numericamente iguais (1/λ), resultando sempre em Coeficiente de Variação CV = 1 (100%).",
    regra: "Uniforme[a,b]: E=(a+b)/2, Var=(b-a)²/12 | Exponencial(λ): E=DP=1/λ."
  }
  ,{
    id: "est-13",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: técnicas de amostragem",
    regraTipo: "Amostragem Probabilística vs. Não Probabilística (Estratificada, Conglomerados, Sistemática, Conveniência)",
    caso: "Um auditor divide os contribuintes em três faixas homogêneas de faturamento (pequenas, médias e grandes empresas) e sorteia aleatoriamente 10% de cada grupo; já em outra auditoria, sorteia 5 municípios inteiros e fiscaliza todas as empresas desses 5 municípios.",
    pergunta: "Quais técnicas de amostragem probabilística foram utilizadas no primeiro e no segundo caso, respectivamente?",
    opcoes: [
      "1º caso: Amostragem Estratificada (divide em estratos homogêneos internamente e heterogêneos entre si, sorteando dentro de todos); 2º caso: Amostragem por Conglomerados / Clusters (divide em grupos heterogêneos internamente — municípios —, sorteia alguns grupos e censeia os sorteados).",
      "1º caso: Conglomerados; 2º caso: Estratificada.",
      "1º caso: Conveniência (não probabilística); 2º caso: Bola de neve.",
      "Ambos os casos são amostragem sistemática."
    ],
    correta: 0,
    gatilho: "Estratificada = grupos homogêneos, sorteia DENTRO DE TODOS os grupos (reduz variância). Conglomerados = grupos heterogêneos (miniaturas da população), sorteia ALGUNS GRUPOS inteiros (reduz custo logístico).",
    resolucao: "Na amostragem sistemática, escolhe-se um ponto de partida aleatório r entre 1 e k (= N/n) e selecionam-se os elementos r, r+k, r+2k...",
    regra: "Estratificada = sorteia dentro de todos os estratos homogêneos; Conglomerados = sorteia alguns grupos e examina todos."
  },
  {
    id: "est-14",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: Teorema Central do Limite (TCL) e Estimação Pontual",
    regraTipo: "Distribuição Amostral da Média, Erro-Padrão e Propriedades de Estimadores (Não Viesado, Consistente, Eficiente)",
    caso: "De uma população qualquer com média μ = 100 e desvio-padrão σ = 20, extrai-se uma amostra aleatória simples de tamanho n = 64.",
    pergunta: "Pelo Teorema Central do Limite (TCL), qual é a distribuição aproximada da média amostral X̄ e qual é o seu erro-padrão?",
    opcoes: [
      "X̄ segue aproximadamente distribuição Normal com média μ = 100 e erro-padrão σ / √n = 20 / √64 = 20 / 8 = 2,5 (ou seja, variância σ² / n = 400 / 64 = 6,25).",
      "X̄ tem média 100 e erro-padrão 20.",
      "X̄ tem média 100/64 e erro-padrão 2,5.",
      "O TCL só vale se a população original já tiver distribuição Normal."
    ],
    correta: 0,
    gatilho: "TCL: para n suficientemente grande (regra prática n ≥ 30), X̄ ~ N(μ, σ²/n) independentemente da forma da população original! Erro-padrão = σ / √n.",
    resolucao: "Para reduzir o erro-padrão da média pela metade, é preciso quadruplicar (4×) o tamanho da amostra n.",
    regra: "TCL: X̄ ~ N(μ, σ²/n); Erro-padrão = σ / √n (quadruplicar n reduz o erro pela metade)."
  },
  {
    id: "est-15",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: Intervalos de Confiança (IC)",
    regraTipo: "Construção e Interpretação de Intervalo de Confiança para a Média e Proporção",
    caso: "Uma amostra de n = 100 processos apresentou média amostral x̄ = 50 min e desvio-padrão populacional σ = 15 min. Adote z_(0,975) = 1,96 para 95% de confiança.",
    pergunta: "Qual é o Intervalo de Confiança de 95% para a média populacional μ e como se interpreta corretamente o nível de 95%?",
    opcoes: [
      "IC(95%) = 50 ± 1,96 × (15 / √100) = 50 ± 2,94 = [47,06 ; 52,94] — significa que, em repetidas amostragens de mesmo tamanho, aproximadamente 95% dos intervalos construídos conterão o verdadeiro parâmetro fixo μ.",
      "IC(95%) = [35 ; 65] — significa que 95% dos processos da população duram entre 47,06 e 52,94 min.",
      "IC(95%) = [47,06 ; 52,94] — significa que μ é uma variável aleatória com 95% de chance de mudar de valor.",
      "Aumentar o nível de confiança de 95% para 99% estreita (diminui) a largura do intervalo."
    ],
    correta: 0,
    gatilho: "IC = estimador ± (valor crítico × erro-padrão). Maior confiança (99% vs. 95%) -> maior z crítico -> intervalo MAIS LARGO; maior amostra n -> menor erro-padrão -> intervalo MAIS ESTREITO.",
    resolucao: "Na inferência clássica (frequentista), o parâmetro populacional μ é fixo (desconhecido) e os limites do intervalo é que são variáveis aleatórias.",
    regra: "IC = x̄ ± z·(σ/√n). Mais confiança = IC mais largo; Maior amostra n = IC mais estreito."
  },
  {
    id: "est-16",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: Dimensionamento de Amostra",
    regraTipo: "Cálculo do Tamanho Mínimo de Amostra (n) para Média e Proporção (Caso Conservador)",
    caso: "Deseja-se estimar a proporção p de declarações com inconsistência com margem de erro máxima E = 0,05 (5 p.p.) e confiança de 95% (z = 1,96 ≈ 2), sem informação prévia sobre p (caso conservador).",
    pergunta: "Qual é o tamanho mínimo aproximado de amostra n necessário (usando z = 2)?",
    opcoes: [
      "n = (z² · p̂ · q̂) / E² = (2² × 0,5 × 0,5) / 0,05² = (4 × 0,25) / 0,0025 = 1 / 0,0025 = 400 declarações.",
      "n = 100 declarações.",
      "n = 200 declarações.",
      "n = 1.600 declarações."
    ],
    correta: 0,
    gatilho: "Quando p é desconhecido, adota-se o caso conservador que maximiza p(1-p): p = 0,50 e q = 0,50 -> p·q = 0,25.",
    resolucao: "Para estimar a média com σ conhecido: n = (z · σ / E)².",
    regra: "Tamanho amostral para proporção (conservador p=0,5): n = (z² · 0,25) / E²."
  },
  {
    id: "est-17",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: Testes de Hipóteses",
    regraTipo: "Erro Tipo I (α), Erro Tipo II (β), Poder do Teste (1 - β) e Valor-p (p-value)",
    caso: "Em um teste de hipóteses ao nível de significância α = 5% (0,05), obteve-se estatística de teste com valor-p = 0,018.",
    pergunta: "Qual decisão estatística deve ser tomada em relação à hipótese nula (H0) e o que representam o Erro Tipo I e o Poder do Teste?",
    opcoes: [
      "Rejeita-se H0 (pois valor-p = 0,018 < α = 0,05); Erro Tipo I (α) = rejeitar H0 quando ela é verdadeira (falso positivo); Poder do Teste (1 - β) = probabilidade de rejeitar H0 corretamente quando H0 é falsa.",
      "Não se rejeita H0 (pois valor-p < α); Erro Tipo I = aceitar H0 falsa.",
      "Rejeita-se H0; valor-p = 0,018 é a probabilidade de H0 ser verdadeira.",
      "Aumentar o tamanho da amostra n diminui o poder do teste."
    ],
    correta: 0,
    gatilho: "Regra do valor-p: 'p-value baixo, H0 vai pro espaço' (se valor-p ≤ α -> rejeita H0). Erro Tipo I = α (rejeitar H0 verdadeira); Erro Tipo II = β (não rejeitar H0 falsa); Poder = 1 - β.",
    resolucao: "O valor-p NÃO é a probabilidade de H0 ser verdadeira; é a probabilidade de observar uma estatística tão ou mais extrema que a obtida, supondo H0 verdadeira.",
    regra: "Valor-p ≤ α -> Rejeita H0. Erro I = rejeitar H0 verdadeira (α); Erro II = não rejeitar H0 falsa (β); Poder = 1 - β."
  },
  {
    id: "est-18",
    materia: "Estatística",
    topico: "2.3 Inferência estatística: Testes Paramétricos e Não Paramétricos",
    regraTipo: "Escolha do Teste Adequado: Teste Z, Teste t de Student, Qui-Quadrado (χ²) e ANOVA",
    caso: "Considere quatro situações: (1) comparar a média de uma amostra pequena (n = 15) de população normal com σ desconhecido; (2) testar independência entre duas variáveis categóricas em tabela de contingência; (3) comparar simultaneamente as médias de 4 grupos distintos.",
    pergunta: "Quais testes estatísticos correspondem a (1), (2) e (3), respectivamente?",
    opcoes: [
      "(1) Teste t de Student (com n - 1 = 14 graus de liberdade); (2) Teste Qui-Quadrado (χ²) de independência; (3) Análise de Variância (ANOVA — teste F, que compara variância entre grupos vs. dentro dos grupos).",
      "(1) Teste Qui-Quadrado; (2) ANOVA; (3) Teste t pareado.",
      "(1) Teste Z; (2) Teste t; (3) Regressão Logística.",
      "(1) ANOVA; (2) Teste F; (3) Teste binomial."
    ],
    correta: 0,
    gatilho: "σ desconhecido + amostra pequena normal = t de Student (gl = n - 1); variáveis categóricas (frequências observadas vs. esperadas) = Qui-Quadrado (χ²); 3 ou mais médias = ANOVA (estatística F).",
    resolucao: "Na ANOVA, H0 afirma que todas as k médias populacionais são iguais (μ1 = μ2 = ... = μk) e H1 afirma que pelo menos uma média difere das demais.",
    regra: "σ desconhecido -> t-Student; Categóricas -> Qui-Quadrado (χ²); ≥ 3 médias -> ANOVA (teste F)."
  },
  {
    id: "est-19",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão linear",
    regraTipo: "Coeficiente de Correlação Linear de Pearson (r) vs. Coeficiente de Determinação (R²)",
    caso: "Em um modelo de regressão linear simples entre receita declarada (X) e imposto recolhido (Y), obteve-se coeficiente de correlação linear r = -0,80 (ou +0,80).",
    pergunta: "Quanto vale o Coeficiente de Determinação (R²) e o que ele indica?",
    opcoes: [
      "R² = r² = (±0,80)² = 0,64 (64%) — indica que 64% da variação total da variável dependente Y é explicada pela variação linear da variável explicativa X.",
      "R² = -0,80 — indica correlação causal obrigatória.",
      "R² = 0,80 (80%).",
      "R² varia de -1 a +1."
    ],
    correta: 0,
    gatilho: "Na regressão linear simples (1 variável X), R² = r², variando sempre entre 0 e 1 (0% a 100%). Correlação r varia entre -1 e +1 e mede apenas associação LINEAR (não implica causalidade!).",
    resolucao: "Se r = 0, não há correlação LINEAR, mas pode existir relação não linear forte (ex.: parábola Y = X² simétrica em torno de zero).",
    regra: "Regressão simples: R² = r² ∈ [0, 1]; r ∈ [-1, +1] mede associação linear (correlação ≠ causalidade)."
  },
  {
    id: "est-20",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão linear",
    regraTipo: "Método dos Mínimos Quadrados Ordinários (MQO) e Interpretação dos Coeficientes (β0 e β1)",
    caso: "Ajustou-se por MQO a reta Ŷ = 12 + 0,18·X, onde X é o faturamento mensal (em R$ mil) e Y é o ICMS recolhido (em R$ mil).",
    pergunta: "Como se interpreta o coeficiente angular β1 = 0,18 e qual propriedade matemática a reta de MQO sempre satisfaz?",
    opcoes: [
      "Para cada aumento de R$ 1 mil no faturamento X, o ICMS estimado Ŷ aumenta em média R$ 0,18 mil (R$ 180); além disso, a reta de MQO passa sempre pelo ponto das médias (x̄, ȳ) e a soma dos resíduos Σei é sempre zero.",
      "O intercepto 12 é a taxa marginal de crescimento do imposto.",
      "A soma dos resíduos ao quadrado é maximizada pelo MQO.",
      "β1 tem sempre o mesmo sinal da covariância, mas sinal oposto ao de r."
    ],
    correta: 0,
    gatilho: "MQO minimiza Σ(yi - ŷi)². Fórmula do coeficiente angular: β1 = Cov(X,Y) / Var(X) = r · (sY / sX). A reta sempre passa por (x̄, ȳ) e Σei = 0.",
    resolucao: "Note que β1, Cov(X,Y) e r têm sempre exatamente o mesmo sinal (+, - ou 0).",
    regra: "MQO: minimiza Σei²; passa por (x̄, ȳ); Σei = 0; β1 = Cov(X,Y)/Var(X) = r·(sY/sX)."
  },
  {
    id: "est-21",
    materia: "Estatística",
    topico: "2.4 Correlação e regressão linear",
    regraTipo: "Pressupostos Clássicos de Gauss-Markov (Homocedasticidade, Autocorrelação e Multicolinearidade)",
    caso: "Ao diagnosticar os resíduos de uma regressão múltipla por MQO, verifica-se que: (A) a variância dos erros cresce conforme aumenta o porte da empresa; (B) duas variáveis explicativas X1 e X2 têm correlação de 0,98 entre si.",
    pergunta: "Quais problemas econométricos ocorrem em (A) e em (B), respectivamente, e qual é seu impacto?",
    opcoes: [
      "(A) Heterocedasticidade (violação da variância constante dos erros — os estimadores de MQO continuam não viesados, mas perdem eficiência e os erros-padrão ficam inválidos); (B) Multicolinearidade severa (infla a variância/erros-padrão dos coeficientes β̂, tornando difícil isolar o efeito individual de X1 e X2).",
      "(A) Multicolinearidade; (B) Heterocedasticidade.",
      "(A) Autocorrelação serial; (B) Overfitting por falta de variáveis.",
      "Ambos tornam os estimadores de MQO viesados."
    ],
    correta: 0,
    gatilho: "Homocedasticidade = Var(εi) = σ² constante (violação = heterocedasticidade). Multicolinearidade = alta correlação entre variáveis explicativas (detectada pelo VIF — Variance Inflation Factor).",
    resolucao: "Já a autocorrelação serial (correlação entre εt e εt-1) ocorre tipicamente em séries temporais e pode ser testada pelo teste de Durbin-Watson.",
    regra: "Heterocedasticidade = variância dos erros não constante; Multicolinearidade = correlação alta entre X's (infla erro-padrão)."
  },
  {
    id: "est-22",
    materia: "Estatística",
    topico: "2.4 Regressão linear múltipla: R² Ajustado e Seleção de Variáveis",
    regraTipo: "R² Ordinário vs. R² Ajustado (Penalização por Graus de Liberdade)",
    caso: "Ao incluir uma nova variável explicativa irrelevante em um modelo de regressão linear múltipla, observa-se o comportamento de R² e R² ajustado.",
    pergunta: "O que acontece obrigatoriamente com o R² ordinário e o que pode ocorrer com o R² ajustado?",
    opcoes: [
      "O R² ordinário nunca diminui (sempre aumenta ou permanece igual ao adicionar qualquer variável), enquanto o R² ajustado penaliza a perda de graus de liberdade e PODE DIMINUIR se a variável adicionada não melhorar suficientemente o ajuste.",
      "Ambos aumentam obrigatoriamente com qualquer variável incluída.",
      "O R² ajustado é sempre maior que o R² ordinário.",
      "O R² ajustado nunca pode assumir valor negativo."
    ],
    correta: 0,
    gatilho: "R²_ajustado = 1 - [(1 - R²)(n - 1) / (n - k - 1)], onde k é o número de regressores. Ele só sobe se a estatística t da nova variável for maior que 1 em módulo.",
    resolucao: "Por isso, para comparar modelos com quantidades diferentes de variáveis explicativas, usa-se R² ajustado, AIC ou BIC — nunca o R² bruto.",
    regra: "R² nunca cai ao adicionar variáveis; R² ajustado penaliza k e pode cair se a variável for fraca."
  },
  {
    id: "est-23",
    materia: "Estatística",
    topico: "2.4 Regressão logística",
    regraTipo: "Modelo Logit, Função Sigmoide, Log-Odds e Odds Ratio (Razão de Chances)",
    caso: "Em um modelo de regressão logística para prever fraude fiscal (Y = 1), o coeficiente estimado para a variável binária 'omissão de entrega' (X1 = 1) foi β1 = 0,693 (sabendo que e^(0,693) ≈ 2,0).",
    pergunta: "Como se interpreta o valor e^(β1) ≈ 2,0 e qual é a faixa de saída da probabilidade prevista p̂ = P(Y = 1 | X)?",
    opcoes: [
      "e^(β1) ≈ 2,0 é a Odds Ratio (razão de chances): manter as demais variáveis constantes, a chance (odds = p / (1 - p)) de fraude dobra (multiplica-se por 2) quando há omissão; a probabilidade prevista p̂ = 1 / (1 + e^(-z)) fica sempre estritamente entre 0 e 1.",
      "A probabilidade de fraude aumenta exatamente em 200 pontos percentuais.",
      "Na regressão logística, os parâmetros são estimados por Mínimos Quadrados Ordinários (MQO).",
      "A saída p̂ pode assumir valores menores que 0 ou maiores que 1."
    ],
    correta: 0,
    gatilho: "Regressão logística modela o logaritmo natural da chance: ln[p / (1 - p)] = β0 + β1X1 + ... (Logit). Logo, Odds Ratio = e^(βj). Estimação é feita por Máxima Verossimilhança (MLE), não MQO!",
    resolucao: "Se βj > 0, e^(βj) > 1 (aumenta a chance); se βj < 0, 0 < e^(βj) < 1 (reduz a chance); se βj = 0, e⁰ = 1 (efeito nulo).",
    regra: "Logística: ln[p/(1-p)] = Xβ | Odds Ratio = e^β | p ∈ (0, 1) | Estimação por Máxima Verossimilhança."
  },
  {
    id: "est-24",
    materia: "Estatística",
    topico: "2.1 a 2.4 Análise Exploratória, Séries Temporais e Números-Índices",
    regraTipo: "Componentes de Séries Temporais e Índices de Laspeyres vs. Paasche",
    caso: "Ao analisar a arrecadação mensal ao longo de vários anos e calcular índices de preços de uma cesta fiscal:",
    pergunta: "Quais são os quatro componentes clássicos de uma série temporal e qual é a diferença entre os índices de Laspeyres e Paasche?",
    opcoes: [
      "Componentes: Tendência (T), Sazonalidade (S — oscilações periódicas fixas intra-anuais), Ciclo (C — flutuações plurianuais) e Irregularidade/Ruído (I). Índices: Laspeyres pondera pelas quantidades do PERÍODO-BASE (q0 — tende a superestimar a inflação por ignorar substituição); Paasche pondera pelas quantidades do PERÍODO CORRENTE (qt).",
      "Laspeyres usa quantidades correntes (qt) e Paasche usa quantidades-base (q0).",
      "Sazonalidade refere-se apenas a choques aleatórios imprevisíveis.",
      "O índice de Fisher é a média aritmética entre Laspeyres e Paasche."
    ],
    correta: 0,
    gatilho: "Laspeyres = base (q0); Paasche = atual/corrente (qt); Fisher = média GEOMÉTRICA entre Laspeyres e Paasche: √(L × P).",
    resolucao: "Séries estacionárias têm média, variância e autocovariância constantes ao longo do tempo (diferenciação ΔYt = Yt - Yt-1 é usada para remover tendência).",
    regra: "Laspeyres = quantidades-base (q0); Paasche = quantidades atuais (qt); Fisher = √(L × P)."
  }
];
