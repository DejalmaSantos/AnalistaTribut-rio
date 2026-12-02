window.CASOS_FLUENCIA_DADOS = [
  {
    id: "dados-01",
    materia: "Fluência em Dados",
    topico: "1. Conceitos (1.1 Atributos, 1.2 Métricas, 1.3 Transformação de dados)",
    regraTipo: "Atributos vs. Métricas (Dimensões/Categóricas vs. Fatos/Quantitativas) e Transformação de Dados",
    caso: "Em uma base fiscal ou analítica, o analista separa colunas como UF, CNAE, regime tributário e data de emissão das colunas de valor da operação, quantidade de itens e alíquota aplicada, e executa limpeza, normalização de tipos, codificação e derivação de novas variáveis.",
    pergunta: "Qual é a distinção fundamental entre atributo (dimensão) e métrica (medida), e o que envolve a transformação de dados?",
    opcoes: [
      "Atributo (dimensão/característica) descreve ou categoriza o dado (ex.: UF, data, categoria, status — geralmente usado para agrupar/filtrar); Métrica (medida) expressa grandeza numérica quantificável sobre a qual se aplicam agregações matemáticas (soma, média, contagem, percentil). Transformação de dados envolve limpeza (tratamento de nulos/duplicatas/outliers), tipagem/formatação, normalização/padronização, enriquecimento/junção e criação de variáveis derivadas (feature engineering).",
      "Métrica é o rótulo categórico (como UF ou nome do contribuinte), e atributo é sempre a soma monetária agregada.",
      "Transformação de dados significa alterar os registros históricos originais sem rastreabilidade nem validação de qualidade.",
      "Métricas numéricas nunca podem ser segmentadas ou agrupadas por atributos dimensionais."
    ],
    correta: 0,
    gatilho: "Atributo = descreve/agrupa/filtra (UF, data, regime). Métrica = numérica e agregável (soma, média, contagem). Transformação = limpar, padronizar, tipar, enriquecer/derivar.",
    resolucao: "Separar corretamente dimensões (atributos) e fatos/métricas evita erros semânticos, como somar identificadores numéricos (ex.: somar códigos de CEP ou CPF).",
    regra: "Atributo = categoriza/agrupa; Métrica = grandeza numérica agregável; Transformação = padroniza, limpa e enriquece."
  },
  {
    id: "dados-02",
    materia: "Fluência em Dados",
    topico: "2. Análise de Dados (2.1 Conceitos de analytics, 2.2 Agrupamentos, 2.3 Tendências, 2.4 Projeções)",
    regraTipo: "Níveis de Analytics (Descritiva, Diagnóstica, Preditiva e Prescritiva), Agrupamentos, Tendências e Projeções",
    caso: "Uma equipe de dados: (1) resume o que ocorreu no faturamento do trimestre; (2) investiga por que houve queda em determinado setor; (3) estima a probabilidade de inadimplência ou projeta séries futuras; (4) recomenda a melhor ação de alocação de recursos sob restrições.",
    pergunta: "A quais níveis de analytics correspondem as quatro etapas (1, 2, 3 e 4), e o que distingue agrupamento de projeção?",
    opcoes: [
      "(1) Descritiva ('o que aconteceu?' — agregações, distribuições, agrupamentos/segmentações, tendências históricas); (2) Diagnóstica ('por que aconteceu?' — causas, correlações, segmentação comparativa); (3) Preditiva ('o que provavelmente acontecerá?' — projeções, séries temporais, classificação/regressão); (4) Prescritiva ('o que devemos fazer?' — otimização, simulação de cenários, recomendação de decisão). Agrupamento reúne observações semelhantes por similaridade ou atributos; projeção estende padrões/modelos para horizontes futuros.",
      "(1) Prescritiva; (2) Preditiva; (3) Diagnóstica; (4) Descritiva.",
      "A análise descritiva estima probabilidades futuras e prescreve decisões ótimas sob restrições.",
      "Agrupamento e projeção são sinônimos perfeitos: agrupar registros significa prever valores futuros de séries temporais."
    ],
    correta: 0,
    gatilho: "Analytics: Descritiva (o quê) -> Diagnóstica (por quê) -> Preditiva (o que vai ocorrer / projeção) -> Prescritiva (qual ação tomar).",
    resolucao: "Em séries temporais e projeções, é essencial decompor tendência, sazonalidade e componente aleatório/ruído, evitando extrapolações cegas sem considerar mudanças estruturais.",
    regra: "Descritiva (o quê) | Diagnóstica (por quê) | Preditiva (projeção/futuro) | Prescritiva (ação/decisão)."
  },
  {
    id: "dados-03",
    materia: "Fluência em Dados",
    topico: "3. Visualização de dados (3.1 Microsoft Fabric, 3.2 Bibliotecas Python, R e Javascript)",
    regraTipo: "Arquitetura Unificada do Microsoft Fabric e Ecossistema Visual em Python, R e JavaScript",
    caso: "Um ambiente analítico corporativo unifica engenharia de dados, data warehouse, ciência de dados, análise em tempo real e business intelligence sobre o mesmo lago de dados (OneLake), enquanto equipes geram gráficos programáticos em Python, R e JavaScript.",
    pergunta: "Qual é o armazenamento unificado central do Microsoft Fabric e quais são bibliotecas representativas de visualização em Python, R e JavaScript?",
    opcoes: [
      "No Microsoft Fabric, o OneLake é o data lake corporativo unificado (SaaS, multi-cloud/aberto com formato Delta/Parquet) que serve de base única para workloads como Data Factory, Data Engineering, Data Warehouse, Real-Time Intelligence, Data Science e Power BI. Em visualização: Python conta com Matplotlib, Seaborn e Plotly; R conta com ggplot2 (baseado na Gramática dos Gráficos) e Plotly; JavaScript conta com D3.js, Chart.js e Apache ECharts.",
      "O Microsoft Fabric exige duplicar manualmente cópias isoladas incompatíveis para cada carga de trabalho, sem armazenamento unificado.",
      "ggplot2 é biblioteca nativa de JavaScript, e D3.js é pacote exclusivo do R base.",
      "Power BI no Fabric opera apenas com planilhas locais desconectadas, sem integração ao ecossistema de dados."
    ],
    correta: 0,
    gatilho: "Microsoft Fabric = plataforma unificada sobre OneLake (Delta/Parquet) integrando engenharia, DW, ciência de dados, tempo real e Power BI. Python: Matplotlib/Seaborn/Plotly; R: ggplot2; JS: D3.js/Chart.js/ECharts.",
    resolucao: "Na visualização de dados, a escolha do gráfico deve respeitar a relação analítica e a fidelidade visual (evitando eixos truncados enganosos ou gráficos 3D que distorcem proporções).",
    regra: "Fabric -> OneLake unificado. Python (Matplotlib/Seaborn/Plotly) | R (ggplot2) | JS (D3.js/Chart.js/ECharts)."
  },
  {
    id: "dados-04",
    materia: "Fluência em Dados",
    topico: "4. Governança de Dados (4.1 Conceitos, 4.2 Papéis, 4.3 Tipos: centralizada, compartilhada e federada)",
    regraTipo: "Governança de Dados: Conceitos, Papéis (Data Owner, Data Steward, Data Custodian) e Modelos (Centralizado, Compartilhado, Federado)",
    caso: "Uma instituição define políticas, padrões, catálogos, segurança e conformidade de dados; atribui responsabilidade de negócio por domínio, curadoria operacional e administração técnica de infraestrutura; e compara modelos centralizados, compartilhados (híbridos) e federados (domínio/data mesh).",
    pergunta: "Qual é a diferença entre Data Owner, Data Steward e Data Custodian, e como se distinguem governança centralizada, compartilhada e federada?",
    opcoes: [
      "Data Owner (Dono do Dado) responde pela definição de regras de negócio, classificação e uso autorizado do domínio de dados; Data Steward (Curador/Gestor de Dados) operacionaliza qualidade, metadados, glossário e conformidade no dia a dia; Data Custodian (Custodiante) cuida da infraestrutura técnica, armazenamento, backups e controles técnicos de acesso. Governança CENTRALIZADA concentra decisões e políticas em um núcleo único; COMPARTILHADA/HÍBRIDA combina diretrizes corporativas comuns com execução/curadoria distribuída; FEDERADA delega autonomia de governança e produtos de dados a domínios descentralizados sob padrões/interoperabilidade acordados.",
      "Data Custodian é o executivo de negócio que define o valor estratégico do dado, e Data Owner é o administrador de banco de dados.",
      "Governança federada significa ausência total de padrões, políticas ou interoperabilidade entre áreas.",
      "Governança centralizada impede qualquer controle de acesso ou definição de políticas de dados."
    ],
    correta: 0,
    gatilho: "Data Owner = negócio/decisão/classificação; Data Steward = qualidade/metadados/curadoria; Data Custodian = infraestrutura/segurança técnica. Modelos: Centralizada, Compartilhada (híbrida) e Federada.",
    resolucao: "Governança de dados não é um software: é um sistema de direitos decisórios, papéis, políticas, padrões e processos para tratar dados como ativo estratégico.",
    regra: "Owner (negócio) | Steward (qualidade/metadados) | Custodian (infraestrutura). Modelos: centralizada, compartilhada, federada."
  },
  {
    id: "dados-05",
    materia: "Fluência em Dados",
    topico: "5. Qualidade de Dados (5.1 Conceitos, 5.2 Dimensões)",
    regraTipo: "Dimensões da Qualidade de Dados: Acurácia/Precisão, Completude, Consistência, Tempestividade/Atualidade, Unicidade e Validade",
    caso: "Ao auditar um conjunto de registros, um analista identifica: (1) campos obrigatórios em branco; (2) CPFs duplicados para a mesma pessoa; (3) data de saída anterior à data de entrada; (4) formato de código fora da regra permitida; (5) divergência com a realidade do fato; (6) dados defasados em relação ao momento da decisão.",
    pergunta: "A quais dimensões da qualidade de dados correspondem essas seis falhas (1 a 6), respectivamente?",
    opcoes: [
      "(1) Completude (presença/preenchimento dos dados obrigatórios); (2) Unicidade (ausência de duplicidades indevidas); (3) Consistência (coerência lógica/referencial entre campos, tabelas ou sistemas); (4) Validade (conformidade com formato, domínio, tipo ou regra sintática/semântica); (5) Acurácia/Precisão (proximidade/correspondência exata com o valor real do mundo); (6) Tempestividade/Atualidade (disponibilidade do dado no tempo adequado e atualizado para o uso).",
      "(1) Unicidade; (2) Completude; (3) Tempestividade; (4) Acurácia; (5) Validade; (6) Consistência.",
      "Consistência significa apenas o dado estar salvo em disco, mesmo que contradiga outras tabelas do mesmo sistema.",
      "Acurácia e completude são dimensões idênticas: um campo vazio sempre indica dado impreciso no mundo real."
    ],
    correta: 0,
    gatilho: "Dimensões: Completude (sem nulos/vazios), Unicidade (sem duplicatas), Consistência (sem contradição entre dados), Validade (dentro da regra/formato), Acurácia (fiel ao real), Tempestividade (no prazo/atualizado).",
    resolucao: "Alta qualidade de dados exige prevenção na origem (validação de entrada) e monitoramento contínuo por regras automatizadas.",
    regra: "Qualidade: completude, unicidade, consistência, validade, acurácia e tempestividade."
  },
  {
    id: "dados-06",
    materia: "Fluência em Dados",
    topico: "6. Versionamento de códigos (6.1 Ferramentas, 6.2 Comandos)",
    regraTipo: "Controle de Versão (Git / GitHub / GitLab), Branches, Commits e Comandos Essenciais",
    caso: "Um desenvolvedor ou analista cria uma ramificação isolada para testar uma transformação de dados, registra alterações com mensagens claras, envia para o repositório remoto e mescla na branch principal após revisão.",
    pergunta: "Qual é a função dos comandos Git (`git init`, `git clone`, `git status`, `git add`, `git commit`, `git branch` / `git checkout` ou `git switch`, `git merge`, `git pull`, `git push`, `git log`, `git diff`)?",
    opcoes: [
      "`git init` inicializa repositório local; `git clone` copia repositório remoto; `git status` mostra estado da working tree e staging area; `git add` envia alterações para a área de preparação (staging); `git commit` grava snapshot imutável no histórico local; `git switch`/`git checkout` e `git branch` gerenciam ramificações (branches); `git merge` integra históricos de branches; `git pull` busca e mescla mudanças do remoto (`git fetch` + `git merge`); `git push` envia commits locais ao remoto; `git log` exibe histórico; `git diff` mostra diferenças linha a linha.",
      "`git commit` envia automaticamente o código para o servidor remoto sem necessidade de `git push`, apagando o histórico anterior.",
      "`git add` descarta permanentemente todas as alterações locais e restaura o último commit.",
      "`git merge` exclui o repositório Git e converte o projeto em arquivo compactado sem histórico."
    ],
    correta: 0,
    gatilho: "Working Dir -> (`git add`) -> Staging Area -> (`git commit`) -> Repositório Local <-> (`git pull` / `git push`) -> Repositório Remoto.",
    resolucao: "Trabalhar em branches de funcionalidade/correção facilita revisão de código (Pull/Merge Request), reversão segura e reprodutibilidade de análises.",
    regra: "Git: `add` (staging) -> `commit` (histórico local) -> `push`/`pull` (remoto); `branch`/`switch` + `merge`."
  },
  {
    id: "dados-07",
    materia: "Fluência em Dados",
    topico: "7. Linguagens de programação (7.1 SQL, 7.2 Python, 7.3 R)",
    regraTipo: "SQL (DDL, DML, DQL, DCL, TCL, Joins, GROUP BY/HAVING e Window Functions), Python (pandas/NumPy) e R (tidyverse/data.table)",
    caso: "Em análise de dados e consultas estruturadas, compara-se filtragem antes vs. depois de agregação em SQL, cálculo acumulado/rankeado sem colapsar linhas via funções de janela, manipulação tabular em Python (`pandas`) e manipulação/análise estatística em R (`dplyr`/`tidyverse`).",
    pergunta: "Qual é a diferença entre `WHERE` e `HAVING` em SQL, e o que faz uma Window Function (`OVER (...)`) em relação ao `GROUP BY`?",
    opcoes: [
      "Em SQL, `WHERE` filtra LINHAS individuais antes do agrupamento (`GROUP BY`) e de funções de agregação; `HAVING` filtra GRUPOS após o `GROUP BY` e a agregação. Já `GROUP BY` colapsa linhas em um resumo por grupo, enquanto uma Window Function (`SUM(...) OVER (PARTITION BY ... ORDER BY ...)`) calcula agregações, rankings (`ROW_NUMBER`, `RANK`, `DENSE_RANK`) ou deslocamentos (`LAG`, `LEAD`) sobre uma janela de linhas preservando cada linha individual do resultado.",
      "`WHERE` filtra grupos após o `GROUP BY`, e `HAVING` filtra linhas antes da leitura da tabela.",
      "Window Functions (`OVER`) sempre reduzem a tabela a uma única linha por partição, igual ao `GROUP BY` sem `SELECT` de colunas.",
      "Em Python `pandas`, `.loc` indexa estritamente por posição inteira (0-based), enquanto `.iloc` indexa estritamente por rótulo de índice/coluna."
    ],
    correta: 0,
    gatilho: "SQL: `WHERE` (antes de agrupar) vs. `HAVING` (depois de agrupar). `GROUP BY` colapsa linhas; `OVER (...)` mantém as linhas. Pandas: `.loc` = rótulo; `.iloc` = posição inteira.",
    resolucao: "Tanto Python (`pandas`, `polars`, `numpy`, `scikit-learn`) quanto R (`dplyr`, `tidyr`, `ggplot2`, `stats`) são linguagens interpretadas de alto nível amplamente usadas em ciência de dados e estatística, com R destacando-se historicamente em modelagem estatística e visualização.",
    regra: "SQL: `WHERE` (pré-agregação) vs. `HAVING` (pós-agregação); Window (`OVER`) preserva linhas. `.loc` = rótulo; `.iloc` = posição."
  },
  {
    id: "dados-08",
    materia: "Fluência em Dados",
    topico: "8. Bancos de dados (8.1 Relacionais, 8.2 Não relacionais, 8.3 Modelagem, 8.4 SGBDs Relacionais, 8.5 NoSQL)",
    regraTipo: "Modelagem Relacional (ER, Normalização 1FN/2FN/3FN, ACID) vs. NoSQL (BASE, Documento, Chave-Valor, Colunar, Grafo) e SGBDs",
    caso: "Uma arquitetura compara bancos relacionais transacionais normalizados (PostgreSQL, MySQL, Oracle, SQL Server) com bancos não relacionais (MongoDB/documental, Redis/chave-valor, Cassandra/colunar, Neo4j/grafo) e modelagem dimensional (Star Schema / Snowflake).",
    pergunta: "Quais são as propriedades ACID dos bancos relacionais, o que exigem as 1ª, 2ª e 3ª Formas Normais (FN), e quais são os 4 tipos principais de bancos NoSQL?",
    opcoes: [
      "ACID = Atomicidade (tudo ou nada na transação), Consistência (leva o banco de um estado íntegro a outro íntegro respeitando regras/restrições), Isolamento (transações concorrentes não interferem indevidamente) e Durabilidade (após commit, o dado persiste mesmo após falha). Normalização: 1FN = atributos atômicos (sem grupos repetitivos); 2FN = está em 1FN e todo atributo não-chave depende totalmente de toda a chave primária composta (sem dependência parcial); 3FN = está em 2FN e não há dependência transitiva de atributos não-chave em relação a outra coluna não-chave. Tipos NoSQL: Documento (ex.: MongoDB), Chave-Valor (ex.: Redis), Colunar/Família de Colunas (ex.: Cassandra/HBase) e Grafo (ex.: Neo4j).",
      "ACID significa Alta Disponibilidade, Consistência Eventual, Independência de Esquema e Durabilidade em Memória.",
      "Na 3FN são permitidas dependências transitórias entre atributos não-chave, e na 1FN são permitidas listas não atômicas no mesmo campo.",
      "PostgreSQL e Oracle são bancos NoSQL orientados a grafos, enquanto MongoDB é SGBD relacional rígido."
    ],
    correta: 0,
    gatilho: "ACID (Atomicidade, Consistência, Isolamento, Durabilidade). 1FN = atômico; 2FN = sem dependência parcial; 3FN = sem dependência transitiva. NoSQL: Documento, Chave-Valor, Colunar, Grafo.",
    resolucao: "Sistemas transacionais (OLTP) costumam priorizar normalização e ACID; ambientes analíticos/DW (OLAP) usam modelagem dimensional (tabela fato com métricas e chaves estrangeiras + tabelas dimensão descritivas).",
    regra: "ACID; 1FN (atômico) -> 2FN (sem parcial) -> 3FN (sem transitiva); NoSQL (documento, chave-valor, colunar, grafo)."
  },
  {
    id: "dados-09",
    materia: "Fluência em Dados",
    topico: "9. Big Data (9.1 Soluções, 9.2 Relação com outras disciplinas, 9.3 Arquitetura, 9.4 Modelos de entrega e distribuição)",
    regraTipo: "Vs do Big Data, Processamento Distribuído (Hadoop/MapReduce, Spark), Arquiteturas (Lambda, Kappa, Lakehouse) e ETL vs. ELT",
    caso: "Diante de volumes massivos, alta velocidade de chegada e variedade de dados (estruturados, semiestruturados e não estruturados), a organização avalia processamento distribuído em memória com Apache Spark, formatos colunares (Parquet/ORC) e arquiteturas Lakehouse / Lambda / Kappa.",
    pergunta: "Quais são os 'Vs' clássicos do Big Data, qual a diferença entre ETL e ELT, e o que caracteriza a arquitetura Data Lakehouse?",
    opcoes: [
      "Os 'Vs' do Big Data incluem Volume (escala/quantidade), Velocidade (ritmo de geração/ingestão/streaming), Variedade (estruturados, semiestruturados como JSON/XML e não estruturados como textos/áudios/imagens), Veracidade (confiabilidade/qualidade) e Valor (utilidade analítica/decisória). ETL extrai, transforma antes de carregar no destino; ELT extrai, carrega bruto no data lake/cloud e transforma dentro da plataforma escalável. A arquitetura Data Lakehouse combina a flexibilidade, baixo custo e suporte a múltiplos formatos do Data Lake com transações ACID, governança, schema enforcement e performance analítica/BI do Data Warehouse.",
      "ELT significa que nenhuma transformação ocorre jamais, e o Data Lakehouse proíbe qualquer controle de esquema ou qualidade.",
      "Apache Spark processa dados exclusivamente em disco rígido sem uso de memória ou processamento distribuído paralelo.",
      "Big Data aplica-se apenas a pequenas planilhas estáticas de poucas linhas em formato CSV."
    ],
    correta: 0,
    gatilho: "Vs = Volume, Velocidade, Variedade, Veracidade, Valor. ETL (transforma antes de carregar) vs. ELT (carrega e transforma no destino). Lakehouse = Data Lake + recursos de Data Warehouse (ACID/governança/BI).",
    resolucao: "Big Data dialoga diretamente com Estatística, Aprendizado de Máquina, Engenharia de Dados, Segurança da Informação e Governança.",
    regra: "Big Data (Volume, Velocidade, Variedade, Veracidade, Valor); ELT carrega e transforma; Lakehouse une Lake e DW."
  },
  {
    id: "dados-10",
    materia: "Fluência em Dados",
    topico: "10. Computação em nuvens (10.1 Plataformas de computação em nuvem para Big Data)",
    regraTipo: "Modelos de Serviço em Nuvem (IaaS, PaaS, SaaS), Modelos de Implantação e Serviços de Big Data na Nuvem",
    caso: "Uma organização avalia contratar infraestrutura virtualizada bruta, plataformas gerenciadas de processamento/desenvolvimento ou aplicações prontas sob demanda em provedores de nuvem (como AWS, Microsoft Azure e Google Cloud) para cargas de Big Data.",
    pergunta: "Como se distinguem IaaS, PaaS e SaaS quanto à responsabilidade gerencial e ao nível de abstração, e o que é responsabilidade compartilhada na nuvem?",
    opcoes: [
      "IaaS (Infrastructure as a Service — ex.: máquinas virtuais, rede e armazenamento bruto) dá maior controle sobre infraestrutura e exige que o cliente gerencie SO, runtimes e aplicações; PaaS (Platform as a Service — ex.: ambientes gerenciados de bancos, Spark/analytics e runtime) abstrai a gestão do SO e infraestrutura subjacente para o cliente focar em código e dados; SaaS (Software as a Service) entrega o software completo pronto e gerenciado como serviço. No modelo de responsabilidade compartilhada, o provedor protege a segurança DA nuvem (infraestrutura física, rede, hipervisor), enquanto o cliente permanece responsável pela segurança NA nuvem (seus dados, classificação, acessos/IAM, configurações e aplicações).",
      "No modelo SaaS, o cliente é o único responsável pela manutenção física dos servidores e data centers do provedor.",
      "No modelo IaaS, o provedor de nuvem gerencia automaticamente toda a lógica de aplicação, regras de acesso e classificação de dados do cliente.",
      "Na responsabilidade compartilhada, o provedor assume integralmente a responsabilidade legal pela classificação e acesso indevido aos dados do cliente."
    ],
    correta: 0,
    gatilho: "IaaS (infraestrutura) -> PaaS (plataforma gerenciada) -> SaaS (aplicação pronta). Responsabilidade compartilhada: provedor cuida DA nuvem; cliente cuida dos dados, acessos e configurações NA nuvem.",
    resolucao: "Na nuvem para Big Data, separar armazenamento (object storage) da computação (clusters sob demanda) permite escalar cada recurso conforme a necessidade e o custo.",
    regra: "IaaS < PaaS < SaaS (mais abstração); cliente sempre responde por dados, acessos e configurações."
  },
  {
    id: "dados-11",
    materia: "Fluência em Dados",
    topico: "11. Ciência de dados (11.1 Importância da informação, 11.2 Ciclo de vida, 11.3 Papéis)",
    regraTipo: "Ciclo de Vida em Ciência de Dados (CRISP-DM), Leakage / Overfitting e Papéis (Engenheiro, Cientista, Analista, Gestor)",
    caso: "Um projeto de ciência de dados segue compreensão do problema/negócio, compreensão e preparação dos dados, modelagem, avaliação e implantação/monitoramento, com divisão rigorosa entre treino, validação e teste.",
    pergunta: "Quais são as fases do ciclo de vida CRISP-DM, o que é 'data leakage' (vazamento de dados) e overfitting, e como se diferenciam engenheiro de dados, cientista de dados e analista de dados?",
    opcoes: [
      "Fases do CRISP-DM: (1) Entendimento do Negócio/Problema; (2) Entendimento dos Dados; (3) Preparação dos Dados; (4) Modelagem; (5) Avaliação; (6) Implantação (deployment — seguida de monitoramento contínuo). Data leakage ocorre quando informações indisponíveis no momento da predição real (ex.: variáveis futuras ou estatísticas calculadas no conjunto inteiro antes do split treino/teste) contaminam o treinamento; overfitting ocorre quando o modelo 'decora' ruídos do treino e perde capacidade de generalização em dados novos. Papéis: Engenheiro de Dados constrói pipelines, ingestão, armazenamento e arquitetura; Cientista de Dados formula hipóteses, modela estatística/ML e valida predições; Analista de Dados explora dados, cria métricas/relatórios/dashboards e apoia análises descritivas/diagnósticas.",
      "Overfitting ocorre quando o modelo é simples demais e erra tanto no treino quanto no teste (underfitting), enquanto data leakage é apenas backup em nuvem.",
      "Engenheiro de dados e cientista de dados possuem atribuições idênticas, não havendo distinção entre pipelines e modelagem.",
      "A avaliação do modelo deve ser feita exclusivamente nos mesmos dados usados para treiná-lo, sem separação de teste."
    ],
    correta: 0,
    gatilho: "CRISP-DM: Negócio -> Dados -> Preparação -> Modelagem -> Avaliação -> Implantação. Overfitting = decora treino e generaliza mal; Data leakage = contaminação indevida de informação.",
    resolucao: "A informação transforma dados brutos em suporte decisório confiável quando há contexto, qualidade, método científico e alinhamento ao problema.",
    regra: "CRISP-DM (6 fases); Overfitting = baixa generalização; Data leakage = contaminação indevida de dados."
  },
  {
    id: "dados-12",
    materia: "Fluência em Dados",
    topico: "12. Inteligência Artificial (12.1 Conceitos e aplicações de IA e de aprendizado de máquina)",
    regraTipo: "IA vs. Machine Learning vs. Deep Learning; Aprendizado Supervisionado, Não Supervisionado e por Reforço",
    caso: "Um sistema aprende padrões a partir de exemplos rotulados (ex.: fraude vs. regular ou valor contínuo), outro agrupa registros sem rótulos prévios (clustering/redução de dimensionalidade) e outro aprende por tentativa, recompensa e penalidade em interação com um ambiente.",
    pergunta: "Como se classificam essas três paradigmas de Aprendizado de Máquina (Machine Learning), e quais métricas avaliam classificação (precisão, revocação/recall, F1, ROC-AUC) e regressão (RMSE, MAE, R²)?",
    opcoes: [
      "Aprendizado SUPERVISIONADO usa dados rotulados para prever categorias (classificação) ou valores contínuos (regressão); NÃO SUPERVISIONADO identifica estruturas/padrões em dados não rotulados (ex.: clustering/agrupamento, detecção de anomalias, redução de dimensionalidade); por REFORÇO aprende uma política de ação por recompensa/penalidade em um ambiente. Em classificação binária, Precisão mede TP / (TP + FP) e Revocação (Recall/Sensibilidade) mede TP / (TP + FN), combinadas no F1-score; em regressão, erro absoluto médio (MAE), raiz do erro quadrático médio (RMSE) e coeficiente de determinação (R²) avaliam ajuste e erro.",
      "Aprendizado não supervisionado exige obrigatoriamente rótulos de saída para cada linha durante todo o treino.",
      "Aprendizado por reforço dispensa ambiente, estado, ação e sinal de recompensa.",
      "Alta revocação (recall) significa sempre ausência de falsos positivos (FP = 0)."
    ],
    correta: 0,
    gatilho: "ML: Supervisionado (com rótulo: classificação/regressão), Não supervisionado (sem rótulo: clustering/anomalias), Reforço (ambiente + recompensa). Precisão = TP/(TP+FP); Recall = TP/(TP+FN).",
    resolucao: "Deep Learning é subárea de ML baseada em redes neurais artificiais com múltiplas camadas, muito eficaz em dados não estruturados (texto, visão computacional, áudio).",
    regra: "ML: supervisionado, não supervisionado e por reforço; Precisão (TP/(TP+FP)) vs. Recall (TP/(TP+FN))."
  },
  {
    id: "dados-13",
    materia: "Fluência em Dados",
    topico: "13. Inteligência artificial generativa (13.1 LLMs, 13.2 Capacidades e limitações, 13.3 Erro probabilístico, alucinação e viés, 13.4 Prompts e verificação)",
    regraTipo: "LLMs (Transformers, Tokens, Atenção, Temperatura, RAG), Alucinação, Viés Algorítmico, Prompt Engineering e Verificação",
    caso: "Ao utilizar um modelo de linguagem de grande escala (LLM) para redigir minutas, resumir textos ou apoiar análises, o usuário observa que o modelo gera respostas fluentes mas estatisticamente plausíveis e potencialmente incorretas ('alucinação'), reflete vieses dos dados de treinamento e depende de instruções claras, contexto (ex.: RAG) e checagem humana.",
    pergunta: "O que é 'alucinação' em LLMs, por que ela ocorre e como engenharia de prompts, RAG e verificação reduzem riscos?",
    opcoes: [
      "Alucinação ocorre quando um LLM gera afirmações falsas, inventadas ou não sustentadas nas fontes com aparência de alta fluência e confiança — porque o modelo opera por previsão probabilística de tokens com base em padrões estatísticos aprendidos no treinamento, não por consulta factual determinística a uma base de verdade. Engenharia de prompts (clareza, papel, critérios, restrições, exemplos/few-shot, raciocínio estruturado), RAG (Retrieval-Augmented Generation — ancoragem em documentos recuperados) e verificação obrigatória com fontes primárias reduzem alucinações e erros.",
      "Por ser um LLM, toda resposta gerada com linguagem confiante é factualmente verificada e isenta de erro probabilístico ou viés.",
      "A temperatura de amostragem em um LLM controla o tamanho físico do disco rígido do servidor.",
      "RAG significa remover qualquer referência documental e exigir que o modelo invente citações normativas de memória."
    ],
    correta: 0,
    gatilho: "LLM = previsão probabilística de tokens -> pode 'alucinar' com fluência. Mitigação = prompt claro + contexto/RAG + verificação humana em fontes oficiais.",
    resolucao: "Viés algorítmico pode surgir de dados históricos enviesados, amostragem desequilibrada ou escolhas de modelagem/rotulação, exigindo auditoria e mitigação contínua.",
    regra: "LLMs são probabilísticos: podem alucinar e enviesar; exija contexto/RAG e verificação em fontes confiáveis."
  },
  {
    id: "dados-14",
    materia: "Fluência em Dados",
    topico: "14. Ética, riscos e governança da IA (14.1 Transparência/explicabilidade, 14.2 Vieses, 14.3 Supervisão humana, 14.4 Sigilo/dados pessoais, 14.5 Portaria RFB nº 647/2026)",
    regraTipo: "Governança de IA no Setor Público, Explicabilidade, Supervisão Humana, Sigilo/LGPD e Portaria RFB nº 647/2026",
    caso: "Um sistema de IA apoia análises ou triagens em órgão público, exigindo transparência/explicabilidade proporcional ao risco, mitigação de vieses, supervisão humana e responsabilidade decisória do agente público, observância da LGPD e do sigilo fiscal/legal, bem como as diretrizes da Política de IA da RFB (Portaria RFB nº 647/2026).",
    pergunta: "Por que a supervisão humana e a responsabilidade decisória do agente público são indispensáveis no uso de IA na Administração Pública, e quais cuidados regem dados pessoais/sigilosos e a Portaria RFB nº 647/2026?",
    opcoes: [
      "Sistemas de IA são ferramentas de apoio à decisão e à produtividade, não substituem o juízo jurídico-administrativo nem a responsabilidade legal e funcional do agente público competente; além disso, o uso de IA deve observar transparência/explicabilidade, mitigação de vieses, proteção de dados pessoais (LGPD) e estrito respeito aos sigilos legais (como o sigilo fiscal), alinhando-se às regras de governança, ética, segurança e conformidade da Política de IA da RFB (Portaria RFB nº 647/2026).",
      "A adoção de inteligência artificial transfere a responsabilidade legal e administrativa de atos oficiais para o algoritmo ou modelo estatístico.",
      "Dados protegidos por sigilo fiscal ou dados pessoais sensíveis podem ser enviados livremente a serviços externos de IA sem autorização, base legal ou salvaguardas.",
      "Explicabilidade e mitigação de vieses são irrelevantes em sistemas que impactam direitos ou análises fiscais de contribuintes."
    ],
    correta: 0,
    gatilho: "IA no setor público: agente público mantém responsabilidade decisória + supervisão humana + respeito a LGPD/sigilo legal + governança/ética (Portaria RFB nº 647/2026).",
    resolucao: "Quanto maior o risco ou o impacto sobre direitos e obrigações do cidadão/contribuinte, maior deve ser o rigor de explicabilidade, rastreabilidade, controle e revisão humana.",
    regra: "Responsabilidade decisória é do agente público; exija sigilo/LGPD, explicabilidade e conformidade (Portaria RFB nº 647/2026)."
  },
  {
    id: "dados-15",
    materia: "Fluência em Dados",
    topico: "15. Processamento de linguagem natural (PLN)",
    regraTipo: "PLN (NLP): Tokenização, Normalização/Limpeza, Embeddings, Classificação, NER, Resumo e Busca Semântica",
    caso: "Um pipeline de Processamento de Linguagem Natural (PLN) trata textos não estruturados (como relatos, descrições de mercadorias, contratos ou manifestações) por meio de tokenização, normalização, representações vetoriais (embeddings) e tarefas como classificação, extração de entidades (NER) e resumo.",
    pergunta: "O que é tokenização e embedding em PLN, e quais são tarefas típicas aplicadas a textos administrativos ou fiscais?",
    opcoes: [
      "Tokenização divide o texto em unidades menores (tokens — palavras, subpalavras ou caracteres) processáveis pelo modelo; Embeddings são representações numéricas vetoriais densas que capturam relações semânticas/contextuais entre tokens ou trechos. Tarefas típicas de PLN incluem classificação de textos, reconhecimento de entidades nomeadas (NER — ex.: datas, valores, órgãos, bens), extração de informações, resumo, tradução, análise de sentimento/intenção e recuperação/busca semântica.",
      "Tokenização significa criptografar irreversivelmente o texto com chave privada, e embedding significa converter o documento em imagem escaneada sem texto.",
      "PLN aplica-se exclusivamente a planilhas numéricas puras sem qualquer conteúdo textual ou linguístico.",
      "Embeddings transformam palavras distintas com significados opostos ou semelhantes em vetores sem relação geométrica ou semântica."
    ],
    correta: 0,
    gatilho: "PLN: Tokenização (divide em tokens) + Embeddings (vetores semânticos). Tarefas: classificação, NER (entidades), resumo, busca semântica, extração de dados.",
    resolucao: "Modelos modernos baseados em arquitetura Transformer e atenção contextual capturam o sentido de uma palavra conforme o contexto da frase (ex.: 'banco' financeiro vs. assento).",
    regra: "PLN: tokenização e embeddings vetoriais; tarefas = classificação, NER, resumo, extração e busca semântica."
  },
  {
    id: "dados-16",
    materia: "Fluência em Dados",
    topico: "16. Segurança da informação aplicada à fluência em dados (16.1 a 16.6)",
    regraTipo: "CIDAA (Confidencialidade, Integridade, Disponibilidade, Autenticidade), Classificação, Controle de Acesso (RBAC/Privilégio Mínimo) e Compartilhamento Seguro",
    caso: "Na gestão de bases, scripts, pastas e dashboards, a equipe aplica princípios básicos de segurança da informação, classifica os dados conforme sensibilidade/sigilo, restringe acessos ao estritamente necessário e revisa permissões de compartilhamento.",
    pergunta: "Como se definem Confidencialidade, Integridade, Disponibilidade e Autenticidade, e o que exigem o princípio do privilégio mínimo e o compartilhamento seguro de dashboards/arquivos?",
    opcoes: [
      "Confidencialidade = acesso restrito apenas a quem está autorizado; Integridade = preservação da exatidão e completude do dado/sistema, impedindo alteração ou destruição não autorizada; Disponibilidade = garantia de acesso tempestivo e confiável aos usuários/sistemas autorizados quando necessário; Autenticidade = comprovação da identidade real da origem/autor/emissor do dado ou transação. Princípio do privilégio mínimo (least privilege) concede apenas as permissões estritamente necessárias para a função; no compartilhamento de arquivos, pastas, dashboards e relatórios, deve-se verificar links públicos indevidos, agregação/anonimização adequada e permissão por perfil (RBAC) para não expor dados sensíveis ou sigilosos.",
      "Disponibilidade significa tornar públicos e irrestritos todos os dados sigilosos sem qualquer controle de acesso.",
      "Integridade refere-se apenas à velocidade da rede Wi-Fi, não à fidedignidade ou não alteração indevida dos dados.",
      "O privilégio mínimo consiste em conceder permissão de leitura e escrita irrestrita a todos os usuários de toda a organização."
    ],
    correta: 0,
    gatilho: "CIDAA: Confidencialidade (quem pode ver), Integridade (não alterado indevidamente), Disponibilidade (acessível quando preciso), Autenticidade (origem legítima). Privilégio mínimo + checar links/permissões em dashboards.",
    resolucao: "Em dashboards e relatórios, um erro frequente é ocultar campos visualmente na tela enquanto os dados brutos subjacentes continuam acessíveis na consulta ou exportação.",
    regra: "CIDAA + privilégio mínimo; ao compartilhar arquivos/dashboards, valide permissões, anonimização e ausência de links abertos."
  },
  {
    id: "dados-17",
    materia: "Fluência em Dados",
    topico: "17. Criptografia e proteção técnica básica (17.1 Em repouso e em trânsito, 17.2 HTTPS, VPN e armazenamento criptografado)",
    regraTipo: "Criptografia em Repouso vs. em Trânsito, TLS/HTTPS, VPN e Gestão de Chaves",
    caso: "Um sistema protege dados armazenados em disco/bancos/buckets e protege dados transmitidos pela rede entre navegador, aplicações, APIs ou redes remotas.",
    pergunta: "Qual é a diferença entre criptografia em repouso e em trânsito, e qual o papel de HTTPS/TLS e VPN?",
    opcoes: [
      "Criptografia EM REPOUSO protege dados armazenados de forma persistente (em discos, bancos de dados, backups, storages) contra acesso físico ou lógico não autorizado ao suporte; Criptografia EM TRÂNSITO protege dados enquanto trafegam por redes contra interceptação, leitura ou adulteração. HTTPS (HTTP sobre TLS) cifra e autentica a comunicação web entre cliente e servidor; VPN (Virtual Private Network) cria túnel criptografado seguro sobre redes públicas/não confiáveis — sendo ambos complementares à criptografia em repouso e à boa gestão de chaves.",
      "HTTPS/VPN protegem apenas dados gravados em discos rígidos desligados, não tendo efeito sobre o tráfego na rede.",
      "Criptografia em repouso dispensa qualquer controle de acesso ou gestão de chaves.",
      "A criptografia torna os dados completamente inúteis para o sistema autorizado que possui a chave legítima."
    ],
    correta: 0,
    gatilho: "Em repouso = dados armazenados (disco/banco/storage). Em trânsito = dados trafegando na rede (HTTPS/TLS, VPN).",
    resolucao: "Mesmo com criptografia, o vazamento de chaves de acesso, tokens ou credenciais compromete a proteção técnica.",
    regra: "Repouso = armazenamento (disco/banco); Trânsito = rede (HTTPS/TLS, VPN); gestão de chaves é crítica."
  },
  {
    id: "dados-18",
    materia: "Fluência em Dados",
    topico: "18. Riscos humanos e engenharia social (18.1 Manipulação para obtenção de dados)",
    regraTipo: "Engenharia Social (Phishing, Smishing, Vishing, Pretexting), Gatilhos de Urgência/Autoridade e Defesa",
    caso: "Um usuário recebe mensagem urgente por e-mail (phishing) ou SMS/mensageiro (smishing) simulando remetente confiável ou autoridade, solicitando credenciais, códigos MFA, dados sigilosos ou clique em link malicioso.",
    pergunta: "Como se distinguem phishing e smishing, quais gatilhos psicológicos a engenharia social explora e qual a conduta segura diante de solicitações suspeitas?",
    opcoes: [
      "Phishing usa frequentemente e-mails (ou páginas falsas) fraudulentos para enganar vítimas e obter credenciais, dados ou execução de código; smishing ocorre via SMS ou mensagens de texto/aplicativos móveis (assim como vishing envolve chamadas/áudio). A engenharia social explora urgência, medo, autoridade, confiança ou curiosidade para induzir ação precipitada. A conduta segura é desconfiar de urgência atípica, verificar o remetente/domínio por canal oficial independente, nunca compartilhar senhas/códigos/dados sensíveis por links recebidos e reportar a tentativa à equipe de segurança.",
      "Smishing é um tipo de antivírus corporativo, e phishing é uma técnica de compressão de arquivos ZIP.",
      "Diante de mensagem urgente pedindo senha ou dado sigiloso por link suspeito, deve-se clicar imediatamente e informar as credenciais para confirmar autenticidade.",
      "Engenharia social ataca apenas falhas de software sem envolver manipulação psicológica de pessoas."
    ],
    correta: 0,
    gatilho: "Phishing = e-mail/isca falsa; Smishing = SMS/mensagem. Gatilhos = urgência/medo/autoridade. Defesa = não clicar em link suspeito, checar por canal oficial e reportar.",
    resolucao: "Controles técnicos (MFA, filtros, permissões) são essenciais, mas a atenção humana é a última barreira contra engenharia social.",
    regra: "Phishing/smishing exploram urgência/autoridade; jamais informe credenciais ou dados por link suspeito — valide por canal oficial."
  },
  {
    id: "dados-19",
    materia: "Fluência em Dados",
    topico: "19. Segurança em dados usados por IA e automação (19.1 Dados sensíveis/vazamento em prompts, 19.2 Bases de treino, teste e validação)",
    regraTipo: "Segurança em Prompts e Automação de IA, Vazamento de Dados/Sigilo e Integridade das Bases de Treino, Teste e Validação",
    caso: "Ao integrar fluxos de automação ou consultas a modelos de IA, a equipe avalia o risco de enviar dados pessoais, sensíveis ou protegidos por sigilo em prompts/APIs, bem como a integridade, autorização e separação das bases de treino, teste e validação.",
    pergunta: "Quais são os principais riscos ao inserir dados sensíveis ou sigilosos em prompts/ferramentas de IA e quais cuidados são exigidos nas bases de treino, teste e validação?",
    opcoes: [
      "Inserir dados pessoais (LGPD), sensíveis, confidenciais ou protegidos por sigilo legal em prompts ou automações pode causar vazamento, exposição indevida, retenção/registro em logs ou uso não autorizado — devendo-se utilizar apenas ambientes homologados/seguros, anonimizar/minimizar dados quando cabível e respeitar classificações de sigilo. Nas bases de treino, teste e validação, deve-se garantir base legal/autorização, qualidade e representatividade (evitando vieses), isolamento rigoroso entre treino, validação e teste (sem vazamento/contaminação) e proteção contra envenenamento/adulteração de dados.",
      "Colar dados sigilosos ou pessoais em qualquer prompt de IA externa é seguro porque o texto nunca transita pela rede nem fica sujeito a políticas de retenção ou acesso.",
      "Bases de teste e validação devem ser idênticas ao conjunto de treino e podem conter dados sem qualquer controle de acesso ou legalidade.",
      "Automação com IA dispensa revisão de permissões, logs e bases de dados após entrar em produção."
    ],
    correta: 0,
    gatilho: "Prompts/IA: nunca expor dado sigiloso/pessoal em ambiente não autorizado; minimizar/anonimizar. Bases: autorização/LGPD, sem viés/envenenamento e sem contaminação entre treino, validação e teste.",
    resolucao: "Segurança em IA e automação une proteção de dados/sigilo, integridade das bases e governança contínua do ciclo de vida.",
    regra: "IA/automação: proteja dados pessoais/sigilosos em prompts e mantenha bases íntegras, autorizadas e sem vazamento entre treino e teste."
  },
  {
    id: "dados-20",
    materia: "Fluência em Dados",
    topico: "1. Conceitos (1.1 Atributos, 1.2 Métricas, 1.3 Transformação de dados)",
    regraTipo: "Granularidade, Cardinalidade, Escalas de Mensuração (Nominal, Ordinal, Intervalar, Razão) e Normalização/Padronização",
    caso: "Um analista examina a granularidade (nível de detalhe de cada linha, ex.: item de nota vs. nota fiscal vs. consolidado mensal), a cardinalidade de atributos (ex.: sexo/UF vs. CPF/chave única) e a escala de variáveis numéricas (ex.: temperatura em °C vs. valor monetário/peso).",
    pergunta: "Qual é a diferença entre escala intervalar e escala de razão, e o que significa alta cardinalidade em um atributo?",
    opcoes: [
      "Escala INTERVALAR possui intervalos constantes, mas zero arbitrário/relativo (ex.: 0 °C não significa ausência térmica, logo 20 °C não é 'o dobro de calor' de 10 °C); escala de RAZÃO possui zero absoluto/real (ex.: R$ 0,00 ou 0 kg significa ausência da grandeza, permitindo proporções/razões válidas como 'o dobro'). Alta cardinalidade significa grande quantidade de valores distintos em um atributo (ex.: identificador único ou código de produto variado), o que afeta agrupamentos, índices, visualizações e codificação em modelos.",
      "Na escala de razão, o zero é meramente arbitrário e não permite comparar proporções como 'o dobro' ou 'a metade'.",
      "Alta cardinalidade significa que a coluna possui apenas dois valores possíveis ('Sim' e 'Não').",
      "Granularidade refere-se exclusivamente ao formato de arquivo (CSV vs. JSON), sem relação com o nível de detalhe da linha."
    ],
    correta: 0,
    gatilho: "Intervalar = zero arbitrário (sem 'dobro'). Razão = zero absoluto (há 'dobro'/proporção). Alta cardinalidade = muitos valores distintos.",
    resolucao: "A granularidade de uma tabela define o que exatamente cada linha representa — misturar níveis de granularidade sem agregação adequada gera duplicações ou distorções.",
    regra: "Escala de razão tem zero absoluto; alta cardinalidade = muitos valores distintos; granularidade = nível de detalhe da linha."
  },
  {
    id: "dados-21",
    materia: "Fluência em Dados",
    topico: "2. Análise de Dados (2.2 Agrupamentos, 2.3 Tendências, 2.4 Projeções)",
    regraTipo: "Clusterização (K-means / Hierárquico), Decomposição de Séries Temporais (Tendência, Sazonalidade, Ruído) e Médias Móveis / Suavização",
    caso: "Para analisar o comportamento de séries temporais e perfis de entidades, aplica-se suavização por média móvel para reduzir ruído de curto prazo, identificam-se padrões repetitivos em períodos fixos do ano e segmentam-se registros em grupos homogêneos internos e heterogêneos entre si.",
    pergunta: "Como se distinguem tendência, sazonalidade e componente aleatório/ruído em uma série temporal, e qual o objetivo da análise de agrupamentos (clustering)?",
    opcoes: [
      "Tendência é o movimento direcional de longo prazo (crescimento, queda ou estagnação sustentada); Sazonalidade é o padrão oscilatório regular e recorrente em intervalos fixos dentro de um ciclo (ex.: mensal, trimestral, semanal, dia da semana); Componente aleatório/ruído (irregular) é a variação imprevisível remanescente após remover tendência e sazonalidade. A análise de agrupamentos (clustering) particiona observações em grupos de modo que elementos do mesmo grupo sejam o mais similares possível entre si e distintos dos demais grupos.",
      "Sazonalidade é a tendência irreversível de 50 anos, e tendência é a oscilação diária do horário comercial.",
      "O objetivo da clusterização é criar grupos em que os elementos sejam o mais diferentes possível entre si dentro do mesmo grupo.",
      "Médias móveis eliminam totalmente qualquer efeito de sazonalidade ou tendência de longo prazo."
    ],
    correta: 0,
    gatilho: "Série temporal = Tendência (longo prazo) + Sazonalidade (padrão cíclico repetitivo) + Ruído (aleatório). Clustering = alta similaridade interna, baixa similaridade entre grupos.",
    resolucao: "Ignorar a sazonalidade ao fazer projeções pode levar a confundir alta de fim/início de período com tendência permanente.",
    regra: "Série: tendência (longo prazo), sazonalidade (ciclo repetitivo) e ruído. Agrupamento: similaridade interna, diferença externa."
  },
  {
    id: "dados-22",
    materia: "Fluência em Dados",
    topico: "7. Linguagens de programação (7.1 SQL, 7.2 Python, 7.3 R)",
    regraTipo: "Tipos de JOIN em SQL (INNER, LEFT, RIGHT, FULL OUTER), Valores NULL e Vetorização em Python/R",
    caso: "Ao relacionar duas tabelas em SQL (ex.: contribuintes e declarações), o analista precisa manter todos os registros da tabela à esquerda mesmo sem correspondência na tabela à direita, e tratar valores ausentes (`NULL`).",
    pergunta: "Qual é a diferença entre `INNER JOIN` e `LEFT JOIN` em SQL, e por que `coluna = NULL` não funciona como se espera em SQL?",
    opcoes: [
      "`INNER JOIN` retorna apenas as linhas que têm correspondência nas duas tabelas segundo a condição de junção; `LEFT JOIN` (ou `LEFT OUTER JOIN`) retorna todas as linhas da tabela à esquerda e os dados correspondentes da direita (preenchendo com `NULL` quando não houver correspondência). Em SQL, `NULL` representa valor desconhecido/ausente (não um valor concreto), logo `= NULL` avalia como desconhecido/falso — devendo-se usar `IS NULL` ou `IS NOT NULL`.",
      "`LEFT JOIN` exclui todas as linhas da tabela à esquerda que não tenham correspondência na tabela à direita.",
      "Em SQL, `NULL = NULL` avalia sempre como verdadeiro (`TRUE`) no filtro `WHERE`.",
      "`INNER JOIN` duplica cartesianamente todas as linhas quando não há chave de junção."
    ],
    correta: 0,
    gatilho: "`INNER JOIN` = interseção/correspondentes; `LEFT JOIN` = tudo da esquerda + correspondentes da direita. `NULL` exige `IS NULL` / `IS NOT NULL`.",
    resolucao: "Tanto em Python (`pandas` / `numpy`) quanto em R, operações vetorizadas aplicam funções diretamente sobre vetores/séries/colunas com clareza e desempenho superior a laços explícitos linha a linha.",
    regra: "`INNER JOIN` exige correspondência; `LEFT JOIN` preserva a esquerda; para nulos em SQL use `IS NULL`."
  },
  {
    id: "dados-23",
    materia: "Fluência em Dados",
    topico: "8. Bancos de dados (8.1 Relacionais, 8.2 Não relacionais, 8.3 Modelagem, 8.4 SGBDs Relacionais, 8.5 NoSQL)",
    regraTipo: "Chave Primária (PK), Chave Estrangeira (FK), Integridade Referencial, BASE vs. ACID e Teorema CAP",
    caso: "Em um banco relacional, uma tabela filha referencia a chave primária de uma tabela pai; em sistemas distribuídos NoSQL, avaliam-se compensações entre consistência, disponibilidade e tolerância a partições de rede (CAP) e modelo BASE.",
    pergunta: "O que garante a integridade referencial por meio de chave estrangeira (FK), e o que significam as siglas BASE e CAP em sistemas distribuídos?",
    opcoes: [
      "A integridade referencial (via Foreign Key) assegura que o valor de uma chave estrangeira em uma tabela filha exista como chave primária na tabela referenciada ou seja nulo (quando permitido), evitando registros 'órfãos'. BASE significa Basically Available (disponibilidade básica), Soft state (estado mutável ao longo do tempo sem exigir sincronia imediata) e Eventually consistent (consistência eventual após propagação). Pelo Teorema CAP em sistemas distribuídos, diante de uma partição de rede (P), o sistema deve escolher entre Consistência (C — toda leitura recebe a escrita mais recente ou erro) e Disponibilidade (A — toda requisição recebe resposta não-erro, mesmo que não seja a versão mais recente).",
      "Chave estrangeira permite inserir livremente qualquer código inexistente na tabela pai sem gerar erro de integridade.",
      "Pelo Teorema CAP, em uma partição de rede é possível garantir simultaneamente 100% de consistência estrita e 100% de disponibilidade sem qualquer trade-off.",
      "BASE significa um conjunto rígido de regras de normalização exclusiva de bancos relacionais de arquivo único."
    ],
    correta: 0,
    gatilho: "FK = integridade referencial (sem órfãos). BASE = Basically Available, Soft state, Eventually consistent. CAP: diante de partição (P), escolhe entre Consistência (C) e Disponibilidade (A).",
    resolucao: "Compreender ACID vs. BASE e a modelagem ER/dimensional é central para escolher o banco adequado ao caso de uso.",
    regra: "FK garante integridade referencial; BASE = consistência eventual; CAP = trade-off entre C e A na partição P."
  },
  {
    id: "dados-24",
    materia: "Fluência em Dados",
    topico: "16. Segurança da informação aplicada à fluência em dados (16.2 Classificação da informação, 16.4 Controle de acesso, 16.5 Riscos)",
    regraTipo: "Classificação da Informação, RBAC / ABAC, Riscos de Dados (Vazamento, Alteração Indevida, Acesso Não Autorizado, Perda, Uso Inadequado)",
    caso: "Um gestor de dados avalia cinco riscos em um projeto orientado por dados: (1) saída de dados restritos para fora do perímetro autorizado; (2) modificação não autorizada de registros ou scripts; (3) leitura de dados por usuário sem permissão; (4) indisponibilidade/exclusão sem recuperação; (5) emprego de dado lícito para finalidade incompatível ou fora da competência.",
    pergunta: "Como se diferenciam acesso não autorizado, alteração indevida, vazamento de dados, perda de dados e uso inadequado, e o que é controle de acesso baseado em papéis (RBAC)?",
    opcoes: [
      "Acesso não autorizado = obter acesso/permissão indevida a recurso/dado; Vazamento = exposição/exfiltração de dados confidenciais/restritos a partes não autorizadas; Alteração indevida = modificação/corrupção não autorizada (fere integridade); Perda de dados = destruição/indisponibilidade sem recuperação (fere disponibilidade/integridade); Uso inadequado = utilizar dados acessados para fim ilícito, incompatível ou não autorizado (mesmo que o usuário tenha acesso técnico). RBAC (Role-Based Access Control) atribui permissões a papéis/funções organizacionais e associa usuários a esses papéis.",
      "Uso inadequado e perda de dados significam exatamente a mesma coisa: copiar um arquivo para backup em disco externo.",
      "RBAC concede acesso irrestrito a todos os bancos de dados a qualquer funcionário com base apenas no horário do relógio.",
      "Vazamento de dados ocorre apenas quando há exclusão acidental de um arquivo sem modificação de conteúdo."
    ],
    correta: 0,
    gatilho: "Acesso indevido = entrar sem poder; Vazamento = expor/vazar; Alteração indevida = adulterar; Perda = sumir/sem backup; Uso inadequado = finalidade indevida. RBAC = permissão por papel/função.",
    resolucao: "A classificação prévia da informação (ex.: pública, restrita, sigilosa) orienta criptografia, retenção, trilha de auditoria e políticas de compartilhamento.",
    regra: "Identifique o risco exato (acesso, vazamento, alteração, perda ou uso inadequado) e aplique RBAC + classificação."
  }
];
