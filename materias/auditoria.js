window.CASOS_AUDITORIA = [
  {
    id: "aud-01",
    materia: "Auditoria",
    topico: "1.1. Normas Brasileiras de Contabilidade (NBC TA e NBC PA)",
    regraTipo: "Ceticismo Profissional, Julgamento Profissional, Asseguração Razoável, Risco de Auditoria (RI × RC × RD) e NBC PA",
    caso: "Durante o planejamento de uma auditoria independente, o auditor avalia a estrutura de controle interno da entidade, estima os riscos de distorção relevante e calibra seus procedimentos para manter o risco de auditoria em nível aceitavelmente baixo, observando ética, independência e controle de qualidade.",
    pergunta: "Como se decompõe o Risco de Auditoria, o que significam asseguração razoável e ceticismo profissional (NBC TA 200), e qual o objeto das normas NBC PA?",
    opcoes: [
      "Risco de Auditoria (RA) = Risco de Distorção Relevante [Risco Inerente (RI) × Risco de Controle (RC)] × Risco de Detecção (RD) — onde RI e RC são riscos da entidade (não controlados pelo auditor) e RD é o único risco controlado pelo auditor (relação inversa: quanto maiores RI e RC, menor deve ser o RD aceitável, exigindo mais testes substantivos). Asseguração razoável é nível alto, mas NÃO absoluto de segurança (devido às limitações inerentes da auditoria: amostragem, controles internos, natureza persuasiva da evidência e julgamento). Ceticismo profissional é postura que inclui mente questionadora, alerta para indícios de erro ou fraude e avaliação crítica das evidências. NBC PA regula as normas profissionais do auditor independente (independência, educação continuada, controle de qualidade, exame de qualificação).",
      "Asseguração razoável equivale a garantia absoluta de 100% de que não existe nenhuma distorção ou fraude nas demonstrações contábeis.",
      "O auditor controla diretamente o Risco Inerente e o Risco de Controle, mas não tem qualquer influência sobre o Risco de Detecção.",
      "Quanto maior for o Risco de Distorção Relevante (RI × RC), maior deve ser o Risco de Detecção aceito pelo auditor."
    ],
    correta: 0,
    gatilho: "RA = (RI × RC) × RD. RI e RC = da entidade; RD = do auditor (inversamente proporcional a RI × RC). Asseguração razoável ≠ absoluta. NBC TA = normas técnicas; NBC PA = normas profissionais.",
    resolucao: "Pela NBC PA 400 (Independência), o auditor deve manter independência de pensamento e independência na aparência.",
    regra: "RA = RI × RC × RD (RD inverso a RI × RC); asseguração razoável ≠ absoluta; ceticismo = mente questionadora."
  },
  {
    id: "aud-02",
    materia: "Auditoria",
    topico: "1.2. Amostragem em Auditoria (NBC TA 530)",
    regraTipo: "Amostragem Estatística vs. Não Estatística, Risco de Amostragem vs. Não Amostragem, Estratificação e Projeção de Distorções",
    caso: "Ao selecionar uma amostra de notas fiscais ou lançamentos para teste substantivo, o auditor avalia o risco de concluir incorretamente com base na amostra, estratifica a população por faixa de valor e analisa uma anomalia isolada identificada.",
    pergunta: "Qual é a distinção entre risco de amostragem e risco não resultante de amostragem, e como o auditor deve projetar distorções encontradas na amostra?",
    opcoes: [
      "Risco de amostragem decorre da possibilidade de a conclusão do auditor com base na amostra ser diferente da que alcançaria se toda a população fosse submetida ao mesmo procedimento (em testes de controle: risco de subavaliação ou superavaliação da confiabilidade; em testes de detalhes: risco de aceitação incorreta — mais grave para eficácia — ou rejeição incorreta). Risco NÃO resultante de amostragem decorre de fatores humanos/técnicos sem relação com o tamanho da amostra (uso de procedimento inadequado, falha na interpretação da evidência ou não reconhecimento de erro). Nos testes de detalhes, o auditor deve projetar as distorções encontradas na amostra para a população, EXCETO quando uma distorção for demonstradamente uma ANOMALIA (evento isolado comprovadamente não representativo da população).",
      "Amostragem não estatística permite que o auditor prescinda de qualquer critério técnico ou documentação da seleção.",
      "Distorções comprovadamente anômalas (eventos isolados irrepetíveis) devem ser projetadas multiplicativamente para toda a população.",
      "O risco não resultante de amostragem é eliminado automaticamente ao aumentar o tamanho da amostra para 90% da população."
    ],
    correta: 0,
    gatilho: "Amostragem estatística = seleção aleatória + teoria das probabilidades. Risco de amostragem vs. não amostragem (erro humano/procedimento). Anomalia = não se projeta para a população.",
    resolucao: "A estratificação divide uma população em subpopulações discretas com características semelhantes (geralmente valor monetário), reduzindo a variabilidade dentro de cada estrato e o tamanho da amostra necessária.",
    regra: "NBC TA 530: projeta distorções da amostra para a população, exceto anomalias comprovadas; estratificação reduz variabilidade."
  },
  {
    id: "aud-03",
    materia: "Auditoria",
    topico: "1.3. Testes de observância e 1.4. Testes substantivos",
    regraTipo: "Testes de Observância / Controles (TOC) vs. Testes Substantivos (Testes de Detalhes e Procedimentos Analíticos Substantivos)",
    caso: "Um auditor verifica: (1) se as requisições de compra contêm aprovação formal e segregação de funções conforme o controle interno instituído; (2) a exatidão monetária dos saldos de clientes por confirmação externa e a razoabilidade da receita mensal por meio de índices e comparações financeiras.",
    pergunta: "Como se classificam os procedimentos (1) e (2) e quais são as duas espécies de testes substantivos?",
    opcoes: [
      "(1) Testes de Observância / Testes de Controles (avaliam a efetividade operacional dos controles internos na prevenção, detecção e correção de distorções relevantes); (2) Testes Substantivos (visam detectar distorções relevantes no nível de afirmações nas classes de transações, saldos contábeis e divulgações), dividindo-se em: (a) Testes de Detalhes (ex.: inspeção documental, confirmação externa/circularização, recálculo, contagem física) e (b) Procedimentos Analíticos Substantivos (avaliação de informações financeiras por meio de análise de relações plausíveis entre dados financeiros e não financeiros).",
      "Testes de observância mensuram diretamente o valor monetário exato das distorções nos saldos do balanço.",
      "Procedimentos analíticos substantivos não podem ser utilizados para obter evidência substantiva em auditoria.",
      "Se os controles internos forem avaliados como muito eficazes, o auditor pode eliminar 100% dos testes substantivos para todas as classes de transações relevantes."
    ],
    correta: 0,
    gatilho: "Observância (Controles) = avalia eficácia do controle interno. Substantivos = detecta distorções nos saldos/transações (Testes de Detalhes + Procedimentos Analíticos Substantivos). Sempre há algum teste substantivo para saldos/transações relevantes!",
    resolucao: "Mesmo quando os controles internos são considerados plenamente eficazes, a NBC TA 330 exige que o auditor planeje e execute procedimentos substantivos para cada classe de transações, saldo contábil e divulgação relevante.",
    regra: "Observância = testa controles; Substantivos = Testes de Detalhes + Procedimentos Analíticos (sempre exigidos para itens relevantes)."
  },
  {
    id: "aud-04",
    materia: "Auditoria",
    topico: "1.5. Testes para subavaliação e testes para superavaliação",
    regraTipo: "Direção do Teste de Auditoria (Rastreamento / Tracing vs. Comprovação / Vouching) e Natureza das Contas",
    caso: "Na auditoria fiscal e contábil, sabe-se que contribuintes ou gestores podem tender a superavaliar ativos/despesas (para reduzir lucro tributável) ou subavaliar passivos/receitas (para ocultar obrigações ou omissão de receitas).",
    pergunta: "Qual é a direção do teste para detectar SUBAVALIAÇÃO (integridade/omissão) e para detectar SUPERAVALIAÇÃO (ocorrência/existência)?",
    opcoes: [
      "Para testar SUBAVALIAÇÃO (afirmação de integridade — verificar se todos os fatos reais foram registrados): parte-se do DOCUMENTO DE ORIGEM / FATO EXTERNO em direção ao REGISTRO CONTÁBIL (rastreamento / tracing — ex.: partir das notas fiscais de saída ou ordens de embarque para o razão de receitas, ou de pagamentos subsequentes para o passivo). Para testar SUPERAVALIAÇÃO (afirmações de existência/ocorrência — verificar se os registros contabilizados realmente existiram): parte-se do REGISTRO CONTÁBIL em direção ao DOCUMENTO COMPROBATÓRIO / BEM FÍSICO (comprovação / vouching — ex.: partir do razão de estoques/imobilizado ou despesas para notas fiscais e inspeção física).",
      "Para testar superavaliação de ativos, parte-se do bem físico no pátio em direção ao razão contábil.",
      "Para testar subavaliação de receitas, parte-se do saldo do razão de receitas em direção às notas fiscais emitidas.",
      "Contas de passivo e receita são testadas prioritariamente contra superavaliação, enquanto contas de ativo e despesa são testadas prioritariamente contra subavaliação."
    ],
    correta: 0,
    gatilho: "SUBAVALIAÇÃO (omissão/integridade) = Documento/Fato -> Razão Contábil (Tracing). SUPERAVALIAÇÃO (ficção/existência) = Razão Contábil -> Documento/Físico (Vouching). Regra prática: Ativo/Despesa = risco de superavaliação; Passivo/Receita = risco de subavaliação.",
    resolucao: "Dominar a direção do teste (Documento → Razão vs. Razão → Documento) resolve dezenas de questões de auditoria contábil e fiscal!",
    regra: "Subavaliação: Documento -> Razão. Superavaliação: Razão -> Documento. Ativo/Despesa (super); Passivo/Receita (sub)."
  },
  {
    id: "aud-05",
    materia: "Auditoria",
    topico: "1.6. Evidências de auditoria (NBC TA 500) e 1.7. Procedimentos de auditoria",
    regraTipo: "Suficiência (Quantidade) e Adequação (Qualidade: Relevância e Confiabilidade) e os 7 Procedimentos de Auditoria",
    caso: "Um auditor coleta informações por meio de inspeção de documentos e ativos tangíveis, observação de processos, confirmação externa (circularização positiva e negativa), recálculo, reexecução, procedimentos analíticos e indagação.",
    pergunta: "Qual é a diferença entre suficiência e adequação da evidência de auditoria (NBC TA 500), e quando a confirmação externa NEGATIVA pode ser usada como único procedimento substantivo?",
    opcoes: [
      "Suficiência é a medida da QUANTIDADE da evidência (afetada pelo risco de distorção e pela qualidade da evidência); Adequação é a medida da QUALIDADE da evidência (sua RELEVÂNCIA e CONFIABILIDADE — fontes externas independentes, documentos originais e controles eficazes aumentam a confiabilidade; evidência escrita é mais confiável que oral). Na circularização (NBC TA 505): confirmação POSITIVA pede resposta em qualquer caso (concordando ou discordando); confirmação NEGATIVA pede resposta apenas se o terceiro discordar — e NÃO pode ser usada como único procedimento substantivo, salvo se presentes cumulativamente: risco de distorção muito baixo com controles eficazes, população com grande número de saldos pequenos e homogêneos, taxa muito baixa de exceções esperada e ausência de razão para que destinatários desconsiderem os pedidos.",
      "Suficiência refere-se à qualidade da evidência, e adequação refere-se exclusivamente à quantidade de páginas dos papéis de trabalho.",
      "A indagação isolada aos gestores da entidade auditada fornece evidência suficiente e apropriada sobre a eficácia dos controles internos.",
      "A confirmação externa negativa é o procedimento preferencial e suficiente sozinho para saldos elevados, complexos e com alto risco."
    ],
    correta: 0,
    gatilho: "Suficiência = quantidade; Adequação = qualidade (relevância + confiabilidade). Circularização: Positiva (responde sempre) vs. Negativa (só se discordar — raríssima como único teste). Indagação sozinha nunca basta!",
    resolucao: "Os 7 procedimentos da NBC TA 500: Inspeção, Observação, Confirmação Externa, Recálculo, Reexecução, Procedimentos Analíticos e Indagação.",
    regra: "Suficiência = quantidade; Adequação = qualidade (relevância + confiabilidade). Circularização negativa exige 4 condições estritas."
  },
  {
    id: "aud-06",
    materia: "Auditoria",
    topico: "1.8. Documentação de auditoria (NBC TA 230)",
    regraTipo: "Papéis de Trabalho: Finalidade, Propriedade, Prazo de Montagem Final e Prazo Mínimo de Retenção",
    caso: "Após a emissão do relatório de auditoria, a firma de auditoria conclui a montagem administrativa do arquivo final de auditoria e mantém a guarda dos papéis de trabalho (correntes e permanentes).",
    pergunta: "A quem pertencem os papéis de trabalho da auditoria, qual o prazo orientativo máximo para montagem do arquivo final e qual o prazo mínimo de guarda (NBC TA 230)?",
    opcoes: [
      "Os papéis de trabalho são de PROPRIEDADE do AUDITOR / firma de auditoria (devendo manter confidencialidade e só disponibilizá-los a terceiros com autorização da entidade auditada ou por dever legal/regulatório). O prazo apropriado para concluir a montagem administrativa do arquivo final de auditoria geralmente NÃO excede 60 dias após a data do relatório do auditor (não se podendo apagar/descartar documentação antes do fim do período de retenção). O prazo mínimo de retenção dos papéis de trabalho geralmente NÃO é inferior a 5 anos a partir da data do relatório do auditor (ou do relatório do grupo, se posterior).",
      "Os papéis de trabalho pertencem à entidade auditada, devendo ser entregues integralmente a ela após o encerramento dos trabalhos.",
      "O prazo mínimo de retenção da documentação de auditoria é de 1 ano após a data do balanço.",
      "Durante os 60 dias de montagem final, o auditor pode substituir ou apagar conclusões substantivas antigas por novas evidências não obtidas antes do relatório."
    ],
    correta: 0,
    gatilho: "Papéis de trabalho = propriedade do AUDITOR (sigilo profissional). Montagem do arquivo final ≤ 60 dias após o relatório. Guarda/retenção ≥ 5 anos após o relatório.",
    resolucao: "A documentação deve ser suficiente para permitir que um auditor experiente, sem envolvimento prévio com o trabalho, entenda a natureza, época, extensão dos procedimentos, resultados, evidências e conclusões.",
    regra: "Papéis de trabalho = do auditor; montagem ≤ 60 dias; guarda ≥ 5 anos."
  },
  {
    id: "aud-07",
    materia: "Auditoria",
    topico: "1.9. Relatório de auditoria (NBC TA 700, 701, 705, 706 e 570)",
    regraTipo: "Opinião Não Modificada vs. Opiniões Modificadas (Com Ressalva, Adversa e Abstenção de Opinião) e Parágrafos de Ênfase vs. Outros Assuntos",
    caso: "Um auditor analisa distorções relevantes ou limitações na obtenção de evidências avaliando se os efeitos são relevantes (materiais) e se são generalizados (pervasivos) ou não generalizados nas demonstrações contábeis.",
    pergunta: "Como se combinam 'Natureza do Assunto' (Distorção vs. Limitação de Escopo) e 'Generalização' para definir os 3 tipos de opinião modificada (NBC TA 705), e qual a diferença entre Parágrafo de Ênfase e Parágrafo de Outros Assuntos (NBC TA 706)?",
    opcoes: [
      "Distorção Relevante + NÃO generalizada = Opinião COM RESSALVA; Distorção Relevante + GENERALIZADA = Opinião ADVERSA; Limitação de Escopo (impossibilidade de obter evidência) com efeito possível Relevante + NÃO generalizada = Opinião COM RESSALVA; Limitação de Escopo com efeito possível Relevante + GENERALIZADA = ABSTENÇÃO DE OPINIÃO. Parágrafo de Ênfase chama atenção para assunto já apresentado/divulgado nas demonstrações contábeis fundamental para o entendimento do usuário; Parágrafo de Outros Assuntos refere-se a assunto NÃO apresentado/divulgado nas demonstrações relevante para entender a auditoria, as responsabilidades ou o relatório do auditor. Nenhum deles substitui opinião modificada!",
      "Distorção relevante e generalizada enseja abstenção de opinião, enquanto limitação de escopo generalizada enseja opinião adversa.",
      "O Parágrafo de Ênfase dispensa o auditor de emitir opinião modificada quando há distorção relevante não corrigida.",
      "Os Principais Assuntos de Auditoria (PAA — NBC TA 701) são obrigatórios para todas as pequenas e médias empresas fechadas."
    ],
    correta: 0,
    gatilho: "Matriz NBC TA 705: Distorção + Não generalizada = Ressalva | Distorção + Generalizada = Adversa | Limitação + Não generalizada = Ressalva | Limitação + Generalizada = Abstenção. Ênfase = está nas DCs; Outros Assuntos = fora das DCs.",
    resolucao: "Os PAA (Principais Assuntos de Auditoria — NBC TA 701) são obrigatórios para entidades listadas (companhias abertas), mas NÃO são incluídos quando o auditor se abstém de opinar (vedação expressa da NBC TA 705).",
    regra: "Distorção generalizada = Adversa; Limitação generalizada = Abstenção; Não generalizada = Ressalva. Ênfase = nas DCs; Outros = fora."
  },
  {
    id: "aud-08",
    materia: "Auditoria",
    topico: "2.1. Identificação de fraudes na escrita contábil (NBC TA 240)",
    regraTipo: "Erro vs. Fraude, Triângulo da Fraude (Incentivo/Pressão, Oportunidade e Racionalização) e Manipulação de Relatórios vs. Apropriação Indébita de Ativos",
    caso: "Na auditoria contábil e fiscal, distingue-se o ato não intencional (erro) do ato intencional praticado com dolo para obter vantagem injusta ou ilegal (fraude), analisando os fatores de risco de fraude.",
    pergunta: "Quais são os 3 elementos do Triângulo da Fraude (NBC TA 240), as duas categorias principais de fraude relevantes para o auditor, e de quem é a responsabilidade primária pela prevenção e detecção de fraudes?",
    opcoes: [
      "Triângulo da Fraude: (1) Incentivo ou Pressão para cometer fraude; (2) Oportunidade percebida (ex.: controles internos frágeis ou burlando controles pela administração); (3) Racionalização / Atitude que justifica o ato fraudulento. Duas categorias na NBC TA 240: (a) informações contábeis fraudulentas (manipulação de registros, omissão/antecipação intencional de receitas ou ocultação de passivos); e (b) apropriação indébita de ativos (desvio de recebimentos, furto de bens, pagamentos fictícios). A responsabilidade PRIMÁRIA pela prevenção e detecção de fraudes é dos RESPONSÁVEIS PELA GOVERNANÇA e da ADMINISTRAÇÃO da entidade (ao auditor cabe obter asseguração razoável de que as demonstrações estão livres de distorção relevante por fraude ou erro).",
      "A responsabilidade primária pela prevenção e detecção de todas as fraudes internas da empresa pertence exclusivamente ao auditor independente.",
      "O risco de não detecção de distorção relevante resultante de fraude é menor que o resultante de erro, pois fraudes nunca envolvem conluio ou falsificação documental.",
      "Fraude caracteriza-se pela ausência de intencionalidade ou dolo do agente."
    ],
    correta: 0,
    gatilho: "Triângulo da Fraude = Pressão/Incentivo + Oportunidade + Racionalização. Categorias = Relatório fraudulento + Apropriação indébita de ativos. Responsabilidade primária = Governança e Administração.",
    resolucao: "O risco de não detectar fraude cometida pela própria administração (management override of controls) é maior do que fraude cometida por empregados, devido à capacidade de burlar controles.",
    regra: "Fraude = dolo; Triângulo = Pressão + Oportunidade + Racionalização; Responsabilidade primária = Governança e Administração."
  },
  {
    id: "aud-09",
    materia: "Auditoria",
    topico: "2.2. Auditoria no ativo circulante: 2.2.1 Recomposição contábil do fluxo de caixa e 2.2.2 Saldo credor na conta caixa",
    regraTipo: "Recomposição Analítica da Conta Caixa (Saldo Inicial + Entradas Comprovadas - Saídas Comprovadas) e Presunção Legal de Omissão de Receitas por Saldo Credor de Caixa",
    caso: "A empresa apresenta saldo final de Caixa contabilmente positivo, mas o auditor/auditor-fiscal identifica pagamentos efetivamente realizados em datas anteriores aos supostos suprimentos ou receitas registradas, revelando 'estouro de caixa' (saldo credor reconstituído) em datas intermediárias.",
    pergunta: "O que significa contábil e fiscalmente a identificação de saldo credor na conta Caixa (ainda que apurado por recomposição diária/cronológica do fluxo de caixa)?",
    opcoes: [
      "Como o Caixa é conta patrimonial de natureza DEVEDORA (não é fisicamente possível pagar mais dinheiro do que havia disponível em caixa), a existência de saldo credor na conta Caixa — inclusive quando apurado mediante recomposição cronológica excluindo suprimentos não comprovados ou antecipando saídas omitidas — evidencia o pagamento de obrigações com recursos à margem da escrituração (caixa dois), caracterizando presunção legal de OMISSÃO DE RECEITAS (falta de emissão de documentos fiscais / receitas não contabilizadas).",
      "Saldo credor na conta Caixa indica superavaliação de receitas tributáveis declaradas ao fisco.",
      "Se o saldo final do Caixa em 31/12 for positivo, eventuais saldos credores diários ao longo do ano são irrelevantes e não configuram infração fiscal.",
      "Saldo credor de caixa comprova que houve apenas atraso no registro de despesas dedutíveis."
    ],
    correta: 0,
    gatilho: "Caixa é DEVEDOR por natureza! Se Caixa ficar CREDOR (no razão ou na recomposição diária) = saiu dinheiro que não estava contabilizado = presunção legal de OMISSÃO DE RECEITAS!",
    resolucao: "Na recomposição do fluxo de caixa, o auditor-fiscal ordena cronologicamente entradas comprovadas e saídas efetivas: o maior saldo credor apurado no período demonstra o montante mínimo de receitas omitidas.",
    regra: "Saldo credor de Caixa (inclusive na recomposição cronológica) = presunção legal de omissão de receitas."
  },
  {
    id: "aud-10",
    materia: "Auditoria",
    topico: "2.2.3. Suprimento das disponibilidades sem comprovação quanto à efetiva entrega dos recursos financeiros",
    regraTipo: "Suprimentos Fictícios de Caixa (Aumento de Capital, Adiantamentos de Clientes, Empréstimos de Sócios/Terceiros, Alienação de Bens/Investimentos)",
    caso: "Para cobrir um iminente saldo credor na conta Caixa, a contabilidade registra entradas de numerário a título de empréstimo de sócio, adiantamento de cliente, integralização de capital em dinheiro ou venda de veículo do imobilizado, mas a empresa não comprova a origem nem a efetiva entrega financeira dos recursos.",
    pergunta: "Qual é a consequência contábil e fiscal da falta de comprovação cumulativa da origem e da efetiva entrega dos recursos nesses suprimentos de caixa?",
    opcoes: [
      "Exige-se comprovação CUMULATIVA da origem legítima dos recursos (capacidade financeira do supridor) E da efetiva entrega/transferência financeira (comprovantes bancários/TED/DOC/cheques coincidentes em datas e valores); na falta dessa comprovação, o lançamento de suprimento é glosado na recomposição de caixa, fazendo emergir o saldo credor oculto e configurando presunção legal de OMISSÃO DE RECEITAS (caixa dois).",
      "Basta apresentar um contrato particular de mútuo assinado pelo sócio sem qualquer comprovante bancário de transferência para validar o suprimento em espécie.",
      "Adiantamentos de clientes em dinheiro dispensam comprovação da efetiva entrega dos recursos financeiros.",
      "A glosa de suprimento de caixa não comprovado aumenta o custo das mercadorias vendidas."
    ],
    correta: 0,
    gatilho: "Suprimento de caixa (sócio, capital, cliente, venda de bem) exige DUPLA prova: ORIGEM + EFETIVA ENTREGA FINANCEIRA. Sem prova = glosa na recomposição = saldo credor de caixa = omissão de receitas!",
    resolucao: "Essa regra aplica-se igualmente a aumentos de capital social supostamente integralizados em dinheiro sem comprovação da efetiva entrega dos recursos (tópico 2.5.1).",
    regra: "Suprimento de caixa sem prova de origem + efetiva entrega = glosa + omissão de receitas."
  },
  {
    id: "aud-11",
    materia: "Auditoria",
    topico: "2.2.4. Aquisições de mercadorias, bens, serviços e outros ativos não contabilizados e sem comprovação da origem do numerário",
    regraTipo: "Omissão de Compras / Pagamentos à Margem da Escrituração (Ativo Oculto / Passivo Fictício / Caixa Dois)",
    caso: "Por meio de cruzamento de notas fiscais eletrônicas de fornecedores (NF-e emitidas contra o CNPJ da empresa), o auditor constata compras de mercadorias e máquinas não registradas na contabilidade, pagas sem saída registrada no Caixa ou Bancos.",
    pergunta: "O que indicam as aquisições de mercadorias, bens ou serviços não contabilizados e sem comprovação da origem do numerário utilizado no pagamento?",
    opcoes: [
      "Indicam utilização de recursos mantidos fora da escrituração oficial ('caixa dois' oriundo de vendas/receitas omitidas anteriormente) e subsequente omissão das vendas correspondentes às mercadorias adquiridas sem registro (giro marginal), configurando presunção legal de OMISSÃO DE RECEITAS.",
      "Indicam que a empresa superavaliou suas despesas operacionais para reduzir o lucro líquido.",
      "Compras não contabilizadas não geram qualquer reflexo tributário ou contábil se as mercadorias já tiverem sido revendidas sem nota.",
      "Demonstram apenas excesso de conservadorismo na avaliação dos estoques finais."
    ],
    correta: 0,
    gatilho: "Compra não contabilizada paga sem origem oficial = dinheiro de caixa dois (receitas omitidas) + revenda sem nota = omissão de receitas.",
    resolucao: "O cruzamento de NF-e de entrada (destinatário) com o Livro Registro de Entradas e a escrituração contábil é procedimento padrão de auditoria fiscal.",
    regra: "Aquisições não contabilizadas sem origem oficial de numerário = presunção de omissão de receitas."
  },
  {
    id: "aud-12",
    materia: "Auditoria",
    topico: "2.2.5. Baixa fictícia de títulos não recebidos e 2.2.6. Cotejamento de recebíveis com registros contábeis de receitas",
    regraTipo: "Circularização de Clientes, Baixa Indevida de Duplicatas a Receber e Corte (Cut-off) de Receitas",
    caso: "Ao circularizar clientes e cotejar o razão de Duplicatas a Receber com os extratos bancários e registros de receitas, o auditor encontra: (1) títulos baixados como 'recebidos em caixa' cujos clientes confirmam ainda estar em aberto ou já quitados anteriormente sem ingresso bancário correspondente; (2) divergências entre faturamento registrado e recebíveis.",
    pergunta: "O que pode estar oculto por trás da baixa fictícia de títulos a receber não recebidos ou do descompasso entre recebíveis e receitas?",
    opcoes: [
      "A baixa fictícia de títulos pode ocultar: (a) desvio/apropriação indébita de numerário por empregado/gestor (esquema 'lapping' — cobrir desvio anterior com recebimento posterior); (b) compensação fraudulenta de caixa dois; ou (c) perda fictícia lançada como despesa dedutível para reduzir lucro tributável; já o cotejamento entre recebíveis, expedição e receitas detecta omissão de faturamento (vendas a prazo não contabilizadas) ou erros/fraudes de corte (cut-off) entre exercícios.",
      "A baixa fictícia de títulos a receber aumenta artificialmente o saldo do ativo circulante da empresa.",
      "O cotejamento de recebíveis com receitas serve exclusivamente para calcular a depreciação do ativo imobilizado.",
      "Clientes confirmarem que já pagaram há meses um título que ainda consta em aberto no balanço indica subavaliação do ativo."
    ],
    correta: 0,
    gatilho: "Baixa fictícia de recebíveis -> desvio de caixa (lapping), caixa dois ou despesa fictícia de perda. Cotejamento recebíveis × receitas -> testa integridade (omissão de vendas) e cut-off.",
    resolucao: "Lembre-se do procedimento de cut-off (corte): testar notas fiscais próximas à data de encerramento do exercício para verificar se a transferência de controle ocorreu dentro do período correto.",
    regra: "Baixa fictícia de títulos = desvio/lapping ou despesa fictícia; cotejamento recebíveis × receitas = integridade e cut-off."
  },
  {
    id: "aud-13",
    materia: "Auditoria",
    topico: "2.2.7. Superavaliação na formação dos custos de estoque",
    regraTipo: "Efeito da Superavaliação ou Subavaliação de Estoque Final e Custos sobre o CMV e o Lucro",
    caso: "Em auditoria de estoques, analisa-se o impacto da manipulação de estoques e custos na equação básica: CMV = Estoque Inicial (EI) + Compras Líquidas (C) - Estoque Final (EF), e Lucro Bruto = Receita Líquida - CMV.",
    pergunta: "Se uma empresa SUPERAVALIA o Estoque Final (EF) no encerramento do exercício, qual é o impacto imediato no CMV e no Lucro Líquido daquele exercício? E se ela SUPERAVALIA as compras/custos de produção absorvidos no CMV?",
    opcoes: [
      "Pela equação CMV = EI + C - EF: se o Estoque Final (EF) é SUPERAVALIADO, o CMV fica SUBAVALIADO e o Lucro do exercício fica SUPERAVALIADO (no exercício seguinte, como esse EF vira EI, o efeito se inverte, subavaliando o lucro do ano seguinte). Por outro lado, se a empresa SUPERAVALIA compras/custos imputados diretamente ao CMV (ex.: custos fictícios ou inclusão indevida de despesas operacionais no custo dos produtos vendidos), o CMV fica SUPERAVALIADO e o Lucro Tributável fica SUBAVALIADO.",
      "Superavaliar o Estoque Final aumenta o CMV e reduz o lucro líquido do mesmo exercício.",
      "Erros na avaliação do Estoque Final afetam apenas o exercício corrente, sem qualquer reflexo no resultado do exercício seguinte.",
      "Incluir despesas administrativas ou fictícias no CMV reduz o CMV e aumenta o lucro tributável."
    ],
    correta: 0,
    gatilho: "Equação de ouro: CMV = EI + C - EF. EF ↑ -> CMV ↓ -> Lucro ↑ (no ano seguinte: EI ↑ -> CMV ↑ -> Lucro ↓). Compras/Custos imputados ao CMV ↑ -> CMV ↑ -> Lucro ↓.",
    resolucao: "Gravar a fórmula CMV = EI + C - EF evita qualquer erro de sinal em questões de auditoria de estoques e apuração de lucro!",
    regra: "EF superavaliado -> CMV menor -> Lucro maior (e o inverso no ano seguinte). Custos fictícios no CMV -> Lucro menor."
  },
  {
    id: "aud-14",
    materia: "Auditoria",
    topico: "2.3. Auditoria no ativo não circulante: 2.3.1. Auditoria em investimentos (2.3.1.1 Participações societárias e 2.3.1.2 Propriedades para investimento)",
    regraTipo: "Conferência de MEP, Goodwill/Mais-Valia, Dividendos Recebidos e Critérios de Propriedade para Investimento",
    caso: "Na auditoria do subgrupo Investimentos, o auditor revisa participações em coligadas/controladas avaliadas pelo MEP e imóveis classificados como Propriedade para Investimento.",
    pergunta: "Quais distorções típicas o auditor busca ao auditar Participações Societárias (MEP) e Propriedades para Investimento?",
    opcoes: [
      "Em Participações Societárias (MEP): verificar se há influência significativa/controle real, se o percentual aplicado considera o capital total ou votante conforme a norma, se dividendos recebidos foram erroneamente lançados como receita (em vez de reduzir o investimento), se lucros não realizados intercompanhias foram eliminados e se o goodwill foi submetido a impairment (sem amortização). Em Propriedades para Investimento: verificar se o imóvel realmente é mantido para aluguel ou valorização de capital (e não para uso próprio — imobilizado — ou venda no curso ordinário — estoque) e se o método escolhido (custo ou valor justo) foi aplicado consistentemente a todas as propriedades para investimento (com variação de valor justo transitando pelo resultado).",
      "Verificar se os dividendos recebidos de coligadas avaliadas pelo MEP foram devidamente creditados como receita operacional na DRE.",
      "Confirmar se o goodwill apurado na aquisição de controlada foi amortizado linearmente em 5 anos.",
      "Validar a classificação de imóvel ocupado pela sede administrativa da própria empresa como propriedade para investimento."
    ],
    correta: 0,
    gatilho: "Auditoria Investimentos: MEP -> dividendos baixam investimento, elimina lucro não realizado, goodwill não amortiza. Prop. Investimento -> aluguel/valorização (não uso próprio nem revenda); método único (custo ou VJ no resultado).",
    resolucao: "A mudança do método do valor justo para o método do custo em propriedade para investimento é altamente improvável de gerar apresentação mais apropriada (NBC TG 28).",
    regra: "Investimentos: conferir MEP (dividendos, lucros não realizados, goodwill) e destinação real da propriedade para investimento."
  },
  {
    id: "aud-15",
    materia: "Auditoria",
    topico: "2.3.2. Auditoria no ativo imobilizado (2.3.2.1 Ativos ocultos, 2.3.2.2 Alienação fictícia, 2.3.2.3 Depreciação, 2.3.2.4 Impairment)",
    regraTipo: "Ativos Ocultos (Omissão de Ativo), Alienação Fictícia (Baixa Simulada com Perda Dedutível) e Manipulação de Depreciação/Impairment",
    caso: "Na auditoria do Imobilizado, o auditor compara o inventário físico dos bens no parque fabril com o razão analítico do imobilizado e analisa baixas contábeis e taxas de depreciação.",
    pergunta: "O que caracterizam 'ativos ocultos' e 'alienação fictícia de bens' no imobilizado, e quais testes detectam cada um?",
    opcoes: [
      "Ativos ocultos (omissão de ativo) = bens fisicamente existentes e em uso na entidade que não estão registrados na contabilidade (ex.: adquiridos com recursos de caixa dois ou baixados indevidamente) — detectados partindo da INSPEÇÃO FÍSICA para o RAZÃO CONTÁBIL (teste de subavaliação/integridade). Alienação fictícia de bens = registro contábil simulado de venda/baixa de bem (muitas vezes gerando prejuízo não operacional dedutível ou desviando o bem para sócios/terceiros ligados) enquanto o bem permanece fisicamente na empresa ou sem comprovação financeira da alienação — detectada partindo do RAZÃO DE BAIXAS para documentos fiscais/financeiros e inspeção física.",
      "Ativos ocultos são bens registrados no balanço que não existem fisicamente na empresa.",
      "Para detectar ativos ocultos, o auditor parte do razão contábil em direção ao pátio físico da fábrica.",
      "Superestimar a despesa de depreciação aumenta o lucro líquido e o imposto de renda a pagar."
    ],
    correta: 0,
    gatilho: "Ativo oculto = existe no físico, falta no razão (Físico -> Razão). Alienação fictícia = baixado no razão, continua no físico ou sem prova financeira (Razão -> Físico/Documento).",
    resolucao: "Superestimar depreciação ou perdas por impairment reduz artificialmente o lucro tributável; subestimá-las infla artificialmente o lucro e o patrimônio.",
    regra: "Ativo oculto: Físico -> Razão. Alienação fictícia: Razão -> Físico/Documento."
  },
  {
    id: "aud-16",
    materia: "Auditoria",
    topico: "2.3.3. Auditoria no ativo intangível (Classificação e mensuração de intangíveis)",
    regraTipo: "Critérios de Reconhecimento (Identificabilidade, Controle e Benefícios Futuros), Pesquisa vs. Desenvolvimento e Amortização",
    caso: "Ao examinar o subgrupo Intangível, o auditor encontra ativação de gastos com treinamento de pessoal, publicidade/propaganda, pesquisa básica e marca criada internamente pela própria companhia.",
    pergunta: "Qual deve ser a conclusão do auditor quanto à ativação de gastos com treinamento, publicidade, pesquisa e marca gerada internamente?",
    opcoes: [
      "Todos esses itens devem ser GLOSADOS do Ativo Intangível e reclassificados como DESPESA do período, pois a NBC TG 04 proíbe expressamente o reconhecimento como ativo intangível de gastos com pesquisa, treinamento, publicidade/atividades promocionais, despesas pré-operacionais/reorganização e marcas ou goodwill gerados internamente.",
      "Gastos com treinamento de pessoal e campanhas publicitárias devem ser ativados no Intangível e amortizados em 10 anos.",
      "Marcas criadas internamente podem ser ativadas sempre que a diretoria estimar seu valor de mercado.",
      "Somente gastos com pesquisa básica podem ser ativados, enquanto gastos com desenvolvimento devem ir para despesa."
    ],
    correta: 0,
    gatilho: "Proibidos no Intangível (NBC TG 04): pesquisa, treinamento, publicidade/propaganda, pré-operacionais, marca/goodwill/lista de clientes gerados internamente -> tudo é DESPESA!",
    resolucao: "O auditor deve ainda revisar a vida útil (definida vs. indefinida), o método/taxa de amortização e os testes anuais de impairment.",
    regra: "Treinamento, propaganda, pesquisa e marca interna = nunca são Ativo Intangível (são despesa)."
  },
  {
    id: "aud-17",
    materia: "Auditoria",
    topico: "2.4. Auditoria no passivo circulante e no passivo não circulante (2.4.1 Omissão de passivos, 2.4.2 Passivos fictícios, 2.4.3 Passivos já pagos e não baixados)",
    regraTipo: "Passivo Fictício e Passivo Pago e Não Baixado (Presunção Legal de Omissão de Receitas) vs. Omissão de Passivos",
    caso: "Ao circularizar fornecedores e examinar contas a pagar e empréstimos, o auditor constata: (1) duplicatas registradas no passivo cuja quitação já havia sido confirmada pelos credores meses antes ('passivo pago e não baixado'); (2) obrigações sem lastro documental/contratual ('passivo fictício'); (3) faturas de dezembro omitidas do passivo ('falta de registro de passivos').",
    pergunta: "Por que a manutenção no passivo de obrigações já pagas e não baixadas ou de passivos fictícios configura presunção legal de OMISSÃO DE RECEITAS (Art. 281 do RIR / Art. 40 da Lei 9.430/96)?",
    opcoes: [
      "Porque, se a obrigação já foi efetivamente paga ao credor sem que tenha saído dinheiro da conta Caixa ou Bancos da escrituração oficial, presume-se por lei que o pagamento foi realizado com recursos mantidos fora da contabilidade ('caixa dois' oriundo de receitas omitidas); analogamente, o passivo fictício serve para justificar falsamente futuras saídas de caixa ou encobrir caixa dois. Já a falta de registro contábil de passivos de curto prazo (subavaliação de passivos) visa melhorar artificialmente índices de liquidez/endividamento ou omitir despesas.",
      "Passivos já pagos e não baixados comprovam que o credor perdoou a dívida sem qualquer reflexo fiscal.",
      "A omissão de passivos de curto prazo reduz artificialmente o patrimônio líquido e piora a liquidez corrente.",
      "Passivo fictício e passivo pago e não baixado configuram superavaliação de receitas tributáveis."
    ],
    correta: 0,
    gatilho: "Passivo fictício OU Passivo já pago e não baixado = pagou com dinheiro por fora (caixa dois) = PRESUNÇÃO LEGAL DE OMISSÃO DE RECEITAS! Falta de registro de passivo = subavaliação do passivo (melhora liquidez artificialmente).",
    resolucao: "Para detectar falta de registro de passivos (subavaliação), o procedimento clássico é o exame de PAGAMENTOS SUBSEQUENTES após o encerramento do exercício (ex.: pagamentos em janeiro/fevereiro referentes a competência de dezembro).",
    regra: "Passivo fictício ou já pago e não baixado = presunção legal de omissão de receitas. Omissão de passivo = testar pagamentos subsequentes."
  },
  {
    id: "aud-18",
    materia: "Auditoria",
    topico: "2.5. Auditoria no patrimônio líquido (2.5.1 Aumento de capital sem comprovação, 2.5.2 Reservas, 2.5.3 Subvenções em reserva de incentivos fiscais)",
    regraTipo: "Integralização Fictícia de Capital, Destinação Indevida de Reservas e Regime das Subvenções para Investimento",
    caso: "Na auditoria do Patrimônio Líquido, verificam-se: (1) aumento do capital social supostamente integralizado em moeda corrente sem comprovante bancário nem origem financeira dos sócios; (2) constituição de reservas sem observância dos limites da Lei 6.404/76; (3) destinação de subvenção governamental para Reserva de Incentivos Fiscais.",
    pergunta: "Quais irregularidades o auditor verifica nesses três pontos do Patrimônio Líquido?",
    opcoes: [
      "(1) Aumento de capital em dinheiro sem comprovação da origem e da efetiva entrega dos recursos financeiros = suprimento fictício de caixa, ensejando glosa na recomposição do fluxo de caixa e presunção de omissão de receitas; (2) Reservas: conferir cálculo da Reserva Legal (5% do LL até 20% do CS), respeito ao teto global das reservas de lucros (Art. 199 da Lei 6.404/76) e impossibilidade de constituir reserva de lucros quando houver prejuízo não absorvido; (3) Subvenção governamental: deve transitar primeiro pelo RESULTADO (NBC TG 07) antes de eventual destinação para Reserva de Incentivos Fiscais (Art. 195-A da Lei 6.404/76), não podendo ser distribuída aos sócios como dividendo sem perder o tratamento fiscal específico.",
      "Aumento de capital em espécie dispensa comprovante de entrega financeira se constar na alteração contratual registrada na Junta Comercial.",
      "A Reserva de Incentivos Fiscais pode ser constituída diretamente a partir da conta Caixa, sem transitar pelo resultado do exercício.",
      "É permitido constituir reservas estatutárias de lucros mesmo quando a companhia encerra o exercício com prejuízo acumulado superior às reservas existentes."
    ],
    correta: 0,
    gatilho: "Capital integralizado em dinheiro sem prova financeira = suprimento fictício = omissão de receitas. Subvenção = DRE -> Reserva de Incentivos Fiscais (vedada distribuição como dividendo).",
    resolucao: "Antes de destinar lucro líquido para reservas de lucros, é obrigatório absorver eventual prejuízo acumulado.",
    regra: "Aumento de capital sem prova financeira = omissão de receitas; Subvenção = DRE antes da Reserva de Incentivos Fiscais."
  },
  {
    id: "aud-19",
    materia: "Auditoria",
    topico: "2.6. Auditoria em contas de resultado (2.6.1 Registro de receitas e despesas, 2.6.2 Ocultação de receitas, 2.6.3 Subavaliação de receitas e Superavaliação de custos e despesas)",
    regraTipo: "Cruzamentos Fiscais/Contábeis para Detectar Omissão/Subavaliação de Receitas e Superavaliação de Custos/Despesas",
    caso: "Um auditor-fiscal confronta a receita declarada na escrituração com: movimentação financeira/extratos bancários sem origem comprovada (Art. 42 da Lei 9.430/96), informações de administradoras de cartões (DECRED/e-Financeira), notas fiscais eletrônicas emitidas, levantamento quantitativo por espécie de estoques e despesas dedutíveis sem documentação hábil ou sem necessidade operacional.",
    pergunta: "O que caracterizam: (a) depósitos bancários de origem não comprovada; (b) diferença positiva apurada em levantamento quantitativo de estoques (saídas omitidas); e (c) contabilização de despesas fictícias ou pessoais dos sócios?",
    opcoes: [
      "(a) Valores creditados em conta de depósito ou investimento mantida junto à instituição financeira, em relação aos quais o titular regularmente intimado não comprove mediante documentação hábil e idônea a origem dos recursos = presunção legal de OMISSÃO DE RECEITAS (Art. 42 da Lei 9.430/96); (b) Levantamento quantitativo (EI + Entradas - EF = Saídas reais; se Saídas reais > Saídas contabilizadas) = OMISSÃO DE SAÍDAS / RECEITAS; (c) Despesas fictícias, sem documentação idônea ou estranhas à atividade operacional (despesas pessoais de sócios) = SUPERAVALIAÇÃO DE CUSTOS E DESPESAS (redução indevida do lucro líquido e da base de IRPJ/CSLL, ensejando glosa e autuação).",
      "Depósitos bancários sem origem comprovada configuram presunção de superavaliação de despesas dedutíveis.",
      "Se as saídas reais calculadas pela equação de estoques forem maiores que as saídas registradas em nota fiscal, houve superavaliação de receitas declaradas.",
      "Despesas pessoais dos sócios pagas pela empresa são plenamente dedutíveis como despesas administrativas operacionais."
    ],
    correta: 0,
    gatilho: "Depósito bancário sem origem (Art. 42 Lei 9.430/96) = omissão de receitas. Levantamento quantitativo (Saída real > Saída declarada) = omissão de receitas. Despesa sem lastro/pessoal = glosa por superavaliação de despesas.",
    resolucao: "O levantamento quantitativo físico-contábil (Inventário Inicial + Compras - Inventário Final = Vendas) é uma das técnicas mais poderosas da auditoria fiscal de mercadorias.",
    regra: "Depósito sem origem = omissão de receita; Saída real > declarada = omissão de receita; Despesa sem lastro/pessoal = glosa."
  },
  {
    id: "aud-20",
    materia: "Auditoria",
    topico: "2.7. Distribuição disfarçada de lucros ou dividendos (2.7.1 In natura por valor superior ao de mercado, 2.7.2 Em contrapartida à liquidação de obrigações)",
    regraTipo: "Distribuição Disfarçada de Lucros (DDL — Art. 60 do DL 1.598/77 / RIR): Negócios com Pessoas Ligadas em Condições Não Comutativas",
    caso: "Uma pessoa jurídica: (1) aliena bem do seu ativo a sócio/administrador por valor notoriamente inferior ao de mercado, ou adquire bem de sócio por valor notoriamente superior ao de mercado; (2) entrega bem in natura para quitar lucros/dividendos atribuindo-lhe valor artificialmente manipulado em relação ao valor de mercado ou quita obrigações pessoais de sócios em contrapartida a supostos lucros sem apuração regular.",
    pergunta: "O que caracteriza a Distribuição Disfarçada de Lucros (DDL) na legislação tributária e qual é sua consequência na apuração do lucro tributável?",
    opcoes: [
      "A DDL ocorre quando a pessoa jurídica pratica negócios com pessoa ligada (sócio, acionista, administrador, cônjuge ou parente) em condições de favorecimento não usuais de mercado — como alienar bem por valor notoriamente inferior ao de mercado, adquirir bem por valor notoriamente superior ao de mercado, pagar aluguéis/royalties/remunerações sem correspondência efetiva ou transferir bens/liquidar obrigações de sócios sob aparência de distribuição regular de lucros sem lastro contábil ou fora do valor de mercado. Consequência fiscal: a diferença entre o valor de mercado e o valor praticado (ou o valor da vantagem indevida) é adicionada ao lucro real / base tributável da pessoa jurídica (além das consequências tributárias aplicáveis ao beneficiário).",
      "A venda de imóvel da empresa para o sócio por 10% do seu valor de mercado é operação regular sem qualquer ajuste fiscal na pessoa jurídica.",
      "Distribuição disfarçada de lucros aplica-se exclusivamente a operações realizadas com fornecedores independentes sem qualquer vínculo societário.",
      "A DDL permite deduzir integralmente como despesa operacional o sobrepreço pago na compra de bem particular do sócio."
    ],
    correta: 0,
    gatilho: "DDL = negócio com PESSOA LIGADA fora do valor de mercado ou liquidação indevida de obrigação pessoal -> diferença/vantagem é adicionada ao lucro tributável da PJ!",
    resolucao: "A auditoria de DDL compara os valores contratuais/contábeis com laudos de avaliação, cotações de mercado e a efetiva existência de lucros apurados em balanço.",
    regra: "DDL (pessoa ligada fora do preço de mercado ou quitação pessoal indevida) -> diferença adicionada ao lucro tributável."
  },
  {
    id: "aud-21",
    materia: "Auditoria",
    topico: "2.8. Auditoria em operações de importação",
    regraTipo: "Subfaturamento vs. Superfaturamento na Importação, Interposição Fraudulenta de Terceiros e Custo de Aquisição",
    caso: "Na auditoria contábil e aduaneira de importações, o auditor confronta a Declaração de Importação (DI/DUIMP), fatura comercial (commercial invoice), conhecimento de embarque (B/L ou AWB), contratos de câmbio, extratos bancários e registros contábeis de estoque/custo.",
    pergunta: "Quais fraudes e distorções específicas o auditor investiga nas operações de importação (subfaturamento, superfaturamento e interposição fraudulenta)?",
    opcoes: [
      "1) Subfaturamento na importação: declaração de preço inferior ao real na alfândega para reduzir tributos aduaneiros (II, IPI, PIS/COFINS-Importação, ICMS) e remeter a diferença por canais paralelos não contabilizados; 2) Superfaturamento na importação: declaração de preço artificialmente elevado para inflar o custo das mercadorias vendidas/imobilizado (reduzindo IRPJ/CSLL no Brasil) e remeter divisas ao exterior de forma disfarçada; 3) Interposição fraudulenta de terceiros (ocultação do real adquirente/encomendante mediante uso de 'laranjas' ou trading de fachada sem capacidade operacional/financeira, punível inclusive com pena de perdimento); 4) Conferência da correta composição do custo contábil de importação (valor aduaneiro + tributos não recuperáveis + frete/seguro/despesas aduaneiras até o porto/armazém, excluindo tributos recuperáveis e variações cambiais posteriores ao desembaraço).",
      "Na importação, o superfaturamento de preços serve para aumentar os tributos aduaneiros pagos pelo importador e elevar o lucro tributável no Brasil.",
      "Variações cambiais ocorridas após o desembaraço aduaneiro sobre a dívida com o fornecedor estrangeiro integram o custo histórico dos estoques.",
      "Tributos recuperáveis pagos na importação (como PIS/COFINS-Importação não cumulativos e ICMS creditável) devem ser somados ao custo do estoque."
    ],
    correta: 0,
    gatilho: "Importação: Subfaturamento = paga menos imposto aduaneiro (diferença sai por fora). Superfaturamento = infla custo no Brasil (paga menos IRPJ/CSLL) + remessa ilícita de divisas. Interposição fraudulenta = ocultação do real adquirente. Variação cambial pós-desembaraço = resultado financeiro (não estoque).",
    resolucao: "O cruzamento entre SISCOMEX/DUIMP, contratos de câmbio registrados no Banco Central e a escrituração contábil/estoque revela inconsistências de preço, origem de recursos e titularidade.",
    regra: "Subfaturamento (menos imposto aduaneiro) | Superfaturamento (infla custo/remessa) | Interposição fraudulenta (oculta real adquirente)."
  },
  {
    id: "aud-22",
    materia: "Auditoria",
    topico: "3. Sigilo das operações de instituições financeiras (LC nº 105/2001)",
    regraTipo: "Requisição de Informações Financeiras pela Administração Tributária (Art. 6º da LC 105/2001 — STF ADI 2.390/RE 601.314) e Dever de Sigilo Fiscal",
    caso: "Durante procedimento de fiscalização devidamente instaurado, um Auditor-Fiscal da Receita Federal necessita examinar extratos e movimentações bancárias do contribuinte fiscalizado para verificar compatibilidade entre movimentação financeira e receitas declaradas.",
    pergunta: "Segundo a LC nº 105/2001 (Art. 6º) e a jurisprudência consolidada do STF, a Administração Tributária pode requisitar diretamente às instituições financeiras informações sobre movimentações bancárias do contribuinte sem prévia autorização judicial?",
    opcoes: [
      "SIM — o Art. 6º da LC nº 105/2001 (declarado constitucional pelo STF) autoriza as autoridades e os agentes fiscais tributários da União, dos Estados, do Distrito Federal e dos Municípios a examinar documentos, livros e registros de instituições financeiras, inclusive os referentes a contas de depósitos e aplicações financeiras, quando houver PROCESSO ADMINISTRATIVO INSTAURADO ou PROCEDIMENTO FISCAL EM CURSO e tais exames sejam considerados INDISPENSÁVEIS pela autoridade administrativa competente — transferindo-se o sigilo bancário para a esfera do SIGILO FISCAL (sem quebra pública, mantendo-se o dever absoluto de sigilo pelo fisco).",
      "NÃO — o STF declarou inconstitucional o Art. 6º da LC 105/2001, exigindo autorização judicial prévia em 100% dos procedimentos fiscais da Receita Federal.",
      "A Receita Federal pode requisitar extratos bancários de qualquer cidadão mesmo sem procedimento fiscal instaurado e divulgá-los livremente em portal público.",
      "As administradoras de cartões de crédito e entidades equiparadas a instituições financeiras estão excluídas do alcance da LC nº 105/2001."
    ],
    correta: 0,
    gatilho: "Art. 6º LC 105/2001 (constitucional — STF): Fisco acessa dados bancários SEM autorização judicial desde que haja: (1) processo administrativo instaurado ou procedimento fiscal em curso + (2) indispensabilidade declarada pela autoridade competente -> transferência de sigilo (bancário -> fiscal).",
    resolucao: "Além disso, pelo Art. 5º da LC 105/2001, as instituições financeiras informam periodicamente à Administração Tributária da União os montantes globais mensalmente movimentados (e-Financeira), vedada a inserção de qualquer elemento que permita identificar sua origem ou a natureza dos gastos.",
    regra: "LC 105/2001, Art. 6º: acesso direto pelo Fisco exige procedimento fiscal/processo instaurado + indispensabilidade (transferência de sigilo)."
  },
  {
    id: "aud-23",
    materia: "Auditoria",
    topico: "1.6 e 1.7. Procedimentos de auditoria: Inspeção, Observação, Confirmação Externa, Recálculo, Reexecução, Analíticos e Indagação",
    regraTipo: "Diferença entre Recálculo e Reexecução e Uso de Procedimentos Analíticos nas Três Fases da Auditoria",
    caso: "Um auditor: (1) confere a exatidão matemática da planilha de depreciação e de juros; (2) executa novamente, de forma independente, o procedimento de conciliação bancária ou bloqueio de crédito originalmente feito pelo controle interno da empresa; (3) aplica procedimentos analíticos no planejamento, nos testes substantivos e na revisão final.",
    pergunta: "Qual é a diferença entre Recálculo e Reexecução, e em quais fases da auditoria os procedimentos analíticos são obrigatórios (NBC TA 520 / NBC TA 315)?",
    opcoes: [
      "Recálculo consiste na verificação da exatidão matemática de documentos ou registros (manual ou eletronicamente); Reexecução é a execução independente pelo auditor de procedimentos ou controles que foram originalmente realizados como parte do controle interno da entidade. Procedimentos analíticos são OBRIGATÓRIOS na fase de AVALIAÇÃO DE RISCOS (planejamento — NBC TA 315) e na REVISÃO GERAL / CONCLUSÃO perto do final da auditoria (NBC TA 520), sendo FACULTATIVOS como procedimentos analíticos substantivos durante a execução.",
      "Recálculo e reexecução são sinônimos exatos que significam apenas entrevistar verbalmente o contador da empresa.",
      "Procedimentos analíticos são proibidos na fase de planejamento e obrigatórios apenas nos testes substantivos.",
      "A reexecução consiste exclusivamente na contagem física de estoques no almoxarifado."
    ],
    correta: 0,
    gatilho: "Recálculo = conferir conta matemática. Reexecução = refazer controle/procedimento da entidade. Procedimentos analíticos: OBRIGATÓRIOS no Planejamento (riscos) e na Conclusão (revisão final); FACULTATIVOS como teste substantivo.",
    resolucao: "Essa distinção entre obrigatório no início/fim e facultativo como teste substantivo é clássica em provas de Auditoria.",
    regra: "Recálculo (matemática) vs. Reexecução (refazer controle). Analíticos = obrigatórios no início e no fim; facultativos no meio."
  },
  {
    id: "aud-24",
    materia: "Auditoria",
    topico: "1.9. Relatório de auditoria: Continuidade Operacional (NBC TA 570) e Eventos Subsequentes (NBC TA 560)",
    regraTipo: "Incerteza Relevante sobre Continuidade Operacional e Eventos Subsequentes que Exigem Ajuste vs. Apenas Divulgação",
    caso: "Entre a data do balanço (31/12/X1) e a data do relatório do auditor (15/03/X2), ocorrem dois fatos: (A) falência de um cliente relevante que já estava em grave crise em 31/12/X1 confirmando perda de crédito existente na data do balanço; (B) incêndio ocorrido em fevereiro/X2 que destruiu uma fábrica até então íntegra em 31/12/X1.",
    pergunta: "Como a NBC TA 560 / NBC TG 24 classificam os eventos (A) e (B), e qual o efeito no relatório do auditor quando existe incerteza relevante sobre continuidade operacional adequadamente divulgada nas demonstrações?",
    opcoes: [
      "(A) Evento subsequente que evidencia condições que JÁ EXISTIAM na data do balanço = exige AJUSTE nas demonstrações contábeis de X1; (B) Evento subsequente indicativo de condições que SURGIRAM APÓS a data do balanço = NÃO ajusta valores de X1, mas exige DIVULGAÇÃO em notas explicativas se material. Quanto à continuidade operacional (NBC TA 570): se o uso do pressuposto de continuidade for apropriado, mas existir incerteza relevante ADEQUADAMENTE divulgada nas demonstrações, o auditor emite opinião NÃO MODIFICADA e inclui seção separada obrigatória intitulada 'Incerteza relevante relacionada com a continuidade operacional' (sem emitir opinião modificada).",
      "Tanto a falência de cliente por crise anterior quanto o incêndio ocorrido em fevereiro de X2 exigem ajuste retroativo nos saldos de 31/12/X1.",
      "Existindo incerteza relevante sobre continuidade operacional adequadamente divulgada em nota explicativa, o auditor deve obrigatoriamente emitir opinião adversa.",
      "Após a data do relatório do auditor, o auditor tem obrigação contínua de executar novos procedimentos de auditoria sobre as demonstrações já emitidas."
    ],
    correta: 0,
    gatilho: "Evento Subsequente: condição já existia em 31/12 -> AJUSTA DCs; condição surgiu após 31/12 -> SÓ DIVULGA em nota. Continuidade operacional com incerteza relevante divulgada -> Opinião NÃO modificada + seção específica.",
    resolucao: "Se a incerteza relevante sobre continuidade operacional NÃO estiver adequadamente divulgada nas demonstrações, aí sim o auditor deve emitir opinião com ressalva ou adversa (NBC TA 570).",
    regra: "Evento subsequente: existia em 31/12 (ajusta) vs. surgiu depois (divulga). Incerteza continuidade divulgada = opinião sem ressalva + seção própria."
  },
  {
    id: "aud-25",
    materia: "Auditoria",
    topico: "1.1 e 1.8. Materialidade (NBC TA 320) e Avaliação de Distorções Identificadas (NBC TA 450)",
    regraTipo: "Materialidade Geral, Materialidade para Execução (Performance Materiality) e Distorções Claramente Triviais",
    caso: "No planejamento, o auditor define a materialidade global para as demonstrações contábeis como um todo, fixa um valor menor para execução da auditoria (para reduzir a probabilidade de que o agregado das distorções não corrigidas e não detectadas ultrapasse a materialidade global) e estabelece um limite abaixo do qual as distorções são claramente triviais.",
    pergunta: "Por que a materialidade para execução (performance materiality) é sempre INFERIOR à materialidade global, e o que ocorre com distorções acima do limite de claramente trivial?",
    opcoes: [
      "A materialidade para execução é fixada em patamar INFERIOR à materialidade global justamente para criar margem de segurança e reduzir a um nível adequadamente baixo a probabilidade de que a soma das distorções não corrigidas e não detectadas supere a materialidade global. Todas as distorções identificadas acima do limite de 'claramente trivial' devem ser acumuladas pelo auditor e comunicadas tempestivamente ao nível apropriado da administração com pedido de correção.",
      "A materialidade para execução é fixada em valor superior ao dobro da materialidade global.",
      "Distorções abaixo da materialidade global, mas acima do limite de claramente trivial, são ignoradas e não precisam ser acumuladas nem comunicadas à administração.",
      "A materialidade é determinada exclusivamente por fórmula matemática fixa prevista em lei, sem julgamento profissional."
    ],
    correta: 0,
    gatilho: "Materialidade Execução < Materialidade Global (margem de segurança contra agregação de erros). Acima de 'claramente trivial' -> acumula todas e pede correção à administração.",
    resolucao: "Além da magnitude (valor), o auditor avalia a natureza qualitativa das distorções (ex.: fraude, descumprimento legal ou reversão de prejuízo em lucro podem ser materiais mesmo em valor pequeno).",
    regra: "Materialidade de execução < Materialidade global; toda distorção não trivial é acumulada e comunicada."
  }
  ,{
    id: "aud-26",
    materia: "Auditoria",
    topico: "2.2.6. Cotejamento de recebíveis com os registros contábeis de receitas",
    regraTipo: "Testes de Corte (Cut-off) de Vendas, Reconhecimento de Receita (NBC TG 47) e Circularização de Clientes",
    caso: "Nos últimos dias de dezembro/X1, uma empresa emite notas fiscais de venda de mercadorias que somente foram expedidas e entregues ao controle dos clientes em janeiro/X2 (sem cláusula de entrega futura/consignação que transferisse controle em X1), contabilizando a receita e o recebível ainda em X1.",
    pergunta: "Qual distorção o cotejamento entre recebíveis, notas fiscais, documentos de expedição/entrega e registros contábeis de receitas detecta nesse caso, e qual afirmação da administração foi violada?",
    opcoes: [
      "Detecta falha de CORTE (cut-off) / antecipação indevida de receita (violação das afirmações de OCORRÊNCIA e CORTE / competência), pois pela NBC TG 47 a receita só deve ser reconhecida quando a obrigação de desempenho é satisfeita pela transferência do controle do bem/serviço ao cliente — superavaliando receitas, lucros e duplicatas a receber de X1.",
      "Detecta subavaliação das receitas e dos recebíveis do exercício de X1.",
      "Pela NBC TG 47, a simples emissão da nota fiscal antes da entrega e sem transferência de controle autoriza reconhecer a receita no exercício anterior.",
      "O teste de corte (cut-off) aplica-se exclusivamente à contagem física de dinheiro em espécie no caixa."
    ],
    correta: 0,
    gatilho: "Cut-off de receitas: testa notas fiscais e comprovantes de entrega perto do fim do ano (dezembro/janeiro) para validar competência e transferência de controle (NBC TG 47).",
    resolucao: "Em sentido inverso, mercadorias já entregues aos clientes em dezembro/X1 cujo faturamento e baixa de estoque só foram registrados em janeiro/X2 configuram omissão/postergação de receita em X1.",
    regra: "Cotejamento recebíveis × expedição × receitas testa corte (cut-off), ocorrência e integridade das vendas."
  },
  {
    id: "aud-27",
    materia: "Auditoria",
    topico: "2.2.7. Superavaliação na formação dos custos de estoque",
    regraTipo: "Glosa de Custos Indevidos no Estoque/CMV (Despesas Administrativas, Despesas de Vendas, Desperdícios Anormais e Tributos Recuperáveis)",
    caso: "Ao auditar a ficha de formação de custos dos estoques de uma indústria, o auditor verifica que foram incorporados ao custo dos produtos em elaboração e acabados: (1) despesas gerais da diretoria administrativa e comissões de vendedores; (2) perdas anormais extraordinárias de matéria-prima por incêndio/vazamento; e (3) ICMS/PIS/COFINS recuperáveis.",
    pergunta: "Quais são os efeitos contábeis e fiscais da inclusão indevida desses itens na formação dos custos de estoque?",
    opcoes: [
      "Todos os três itens são vedados pela NBC TG 16 no custo dos estoques (devendo ser reconhecidos diretamente como despesa do período ou, no caso dos tributos recuperáveis, registrados como crédito fiscal a recuperar no ativo): (a) enquanto os produtos permanecem em estoque final, há SUPERAVALIAÇÃO DO ESTOQUE FINAL (inflando o ativo circulante e distorcendo o CMV); (b) quando os produtos são vendidos, o inclusionamento de tributos recuperáveis no custo ou de custos fictícios superavalia o CMV e reduz indevidamente o lucro tributável.",
      "Despesas com vendas e comissões de vendedores devem integrar obrigatoriamente o custo de produção dos estoques.",
      "Perdas anormais extraordinárias de materiais são capitalizadas no estoque final para serem diluídas nos anos seguintes.",
      "Tributos recuperáveis na aquisição de matéria-prima integram o custo unitário do estoque."
    ],
    correta: 0,
    gatilho: "Não entram no estoque (NBC TG 16): desperdício anormal, armazenagem pós-produção (salvo exceção), despesas administrativas, despesas de vendas e tributos recuperáveis.",
    resolucao: "O auditor confronta o mapa de rateio de custos com o razão contábil de despesas e os documentos fiscais de entrada para segregar custos de produção válidos de despesas do período e créditos tributários.",
    regra: "Despesas administrativas/vendas, perdas anormais e tributos recuperáveis não integram o custo dos estoques."
  },
  {
    id: "aud-28",
    materia: "Auditoria",
    topico: "2.3.1.2. Classificação e mensuração de propriedades para investimento",
    regraTipo: "Segregação entre Propriedade para Investimento (NBC TG 28), Imobilizado (NBC TG 27) e Estoque (NBC TG 16) e Mudança de Uso",
    caso: "Uma empresa possui três imóveis: (1) prédio administrativo onde funciona sua matriz; (2) terrenos mantidos a longo prazo para valorização de capital sem destinação operacional; (3) unidades residenciais construídas especificamente para venda imediata no curso ordinário dos negócios.",
    pergunta: "Como cada um desses imóveis deve ser classificado no balanço e quando ocorre transferência para ou de Propriedade para Investimento?",
    opcoes: [
      "(1) Prédio da matriz (uso próprio na produção/fornecimento/administração) = Ativo Imobilizado (NBC TG 27); (2) Terrenos para valorização de capital a longo prazo (ou imóveis para aluguel) = Propriedade para Investimento no subgrupo Investimentos (NBC TG 28); (3) Unidades construídas para venda no curso ordinário = Estoques no Ativo Circulante (NBC TG 16). A transferência para ou de Propriedade para Investimento só ocorre quando houver efetiva MUDANÇA DE USO comprovada (ex.: início de ocupação pelo proprietário ou início de desenvolvimento com objetivo de venda).",
      "Imóveis construídos por incorporadora para venda imediata no curso normal dos negócios classificam-se como Propriedade para Investimento.",
      "A simples intenção subjetiva da diretoria, sem mudança real de uso, basta para transferir um imóvel entre Imobilizado e Propriedade para Investimento.",
      "Terrenos mantidos para valorização de capital a longo prazo classificam-se no Ativo Intangível."
    ],
    correta: 0,
    gatilho: "Uso próprio = Imobilizado; Aluguel/valorização = Propriedade para Investimento (subgrupo Investimentos); Venda no curso normal = Estoque. Transferência exige efetiva mudança de uso.",
    resolucao: "Em imóveis de uso misto (parte ocupada pela entidade e parte alugada), se puderem ser vendidos ou arrendados separadamente, contabilizam-se separadamente; caso contrário, só é Propriedade para Investimento se a parcela de uso próprio for insignificante.",
    regra: "Uso próprio (Imobilizado) | Aluguel/valorização (Prop. Investimento) | Venda habitual (Estoque)."
  },
  {
    id: "aud-29",
    materia: "Auditoria",
    topico: "2.3.2.3. Superestimação ou subestimação de depreciação e 2.3.2.4. Superestimação ou subestimação de perdas por desvalorização (Impairment)",
    regraTipo: "Auditoria de Estimativas Contábeis (NBC TA 540): Vida Útil, Valor Residual, Premissas de Fluxo de Caixa e Taxa de Desconto no Impairment",
    caso: "Na auditoria do imobilizado, o auditor observa que a administração reduziu abruptamente a vida útil estimada de máquinas sem fundamento técnico (aumentando a despesa de depreciação) ou utilizou premissas irreais de fluxo de caixa e taxa de desconto inadequada no teste de recuperabilidade (impairment).",
    pergunta: "Quais procedimentos de auditoria (NBC TA 540) são aplicáveis para detectar superestimação ou subestimação de depreciação e de perdas por impairment?",
    opcoes: [
      "Revisar criticamente o método, as premissas e os dados usados pela administração nas estimativas contábeis (vida útil econômica, valor residual, taxa de desconto compatível com os riscos do ativo e projeções de fluxo de caixa); realizar recálculo independente da depreciação (conferindo data de início de disponibilidade para uso, baixas e bens totalmente depreciados); inspecionar fisicamente sinais de obsolescência, dano físico ou ociosidade; e comparar premissas internas com evidências externas de mercado e histórico real da entidade.",
      "Aceitar automaticamente as taxas fiscais de depreciação sem verificar a vida útil econômica real nem revisar o valor residual.",
      "Permitir que bens já 100% depreciados continuem gerando despesa mensal de depreciação.",
      "Validar o cálculo do valor em uso mesmo quando os fluxos de caixa futuros não foram trazidos a valor presente."
    ],
    correta: 0,
    gatilho: "Auditoria de depreciação e impairment (NBC TA 540): revisar premissas (vida útil, valor residual, taxa de desconto), recalcular, inspecionar estado físico/obsolescência e checar bens 100% depreciados.",
    resolucao: "Lembre que, uma vez que a depreciação acumulada atinja o valor depreciável (Custo - Valor Residual), o bem para de ser depreciado mesmo que continue em operação.",
    regra: "Audite premissas de vida útil, residual e taxa de desconto; recalcule e inspecione estado físico/obsolescência."
  },
  {
    id: "aud-30",
    materia: "Auditoria",
    topico: "2.4.1. Falta de registro contábil dos passivos de curto prazo e 2.4.2. Passivos fictícios",
    regraTipo: "Procedimentos Específicos para Passivos Omitidos vs. Passivos Fictícios",
    caso: "Um auditor planeja testes distintos para duas contas do passivo: em Fornecedores, suspeita que faturas recebidas perto do encerramento não foram contabilizadas (subavaliação); em Empréstimos de Terceiros, suspeita da existência de contrato simulado sem ingresso real de recursos (superavaliação / passivo fictício).",
    pergunta: "Quais procedimentos de auditoria são específicos para detectar (1) falta de registro de passivos de curto prazo e (2) passivos fictícios?",
    opcoes: [
      "(1) Para falta de registro de passivos (subavaliação/integridade): examinar PAGAMENTOS SUBSEQUENTES realizados após a data do balanço (verificando se referem-se a obrigações já existentes até 31/12), inspecionar notas fiscais/faturas recebidas e não contabilizadas perto do corte, circularizar fornecedores habituais (inclusive com saldo zero) e revisar atas/contratos/processos jurídicos. (2) Para passivos fictícios (superavaliação/existência): partir do RAZÃO DE PASSIVOS para documentação contratual original, comprovação do ingresso financeiro efetivo dos recursos na conta bancária da empresa (TED/DOC/extrato), capacidade financeira do suposto credor e confirmação externa independente.",
      "Para detectar passivos omitidos, basta conferir a soma matemática do razão de fornecedores já contabilizados.",
      "Passivos fictícios aumentam o índice de liquidez corrente e superavaliam o patrimônio líquido.",
      "Circularizar fornecedores com saldo zero no balanço é procedimento inútil e proibido pela norma de auditoria."
    ],
    correta: 0,
    gatilho: "Omissão de passivos -> Pagamentos subsequentes + NF/faturas não lançadas + circularizar fornecedores (inclusive saldo zero). Passivo fictício -> Razão -> Contrato + comprovante bancário de ingresso efetivo do dinheiro.",
    resolucao: "Circularizar fornecedores habituais com saldo contábil zero é uma técnica clássica justamente para descobrir passivos omitidos!",
    regra: "Omissão de passivo = pagamentos subsequentes e circularização (inclusive saldo zero); Passivo fictício = exigir prova do ingresso financeiro."
  },
  {
    id: "aud-31",
    materia: "Auditoria",
    topico: "2.5.3. Contabilização indevida de subvenções governamentais em reserva de incentivos fiscais",
    regraTipo: "Auditoria de Subvenções Governamentais (NBC TG 07 e Art. 195-A da Lei 6.404/76): Trânsito pelo Resultado, Cumprimento de Condições e Restrição de Distribuição",
    caso: "Ao auditar a Reserva de Incentivos Fiscais no Patrimônio Líquido, o auditor detecta que a empresa: (1) creditou o benefício diretamente no PL sem transitar pelo resultado; (2) constituiu a reserva mesmo tendo encerrado o exercício com prejuízo líquido; ou (3) utilizou o saldo da reserva de incentivos fiscais para distribuir dividendos aos acionistas.",
    pergunta: "Qual é a irregularidade contábil e fiscal em cada uma dessas três situações?",
    opcoes: [
      "(1) Pela NBC TG 07, a subvenção governamental não pode ser creditada diretamente no PL — deve ser reconhecida no RESULTADO (confrontada com as despesas/custos que pretende compensar) e somente depois destinada do lucro líquido para a Reserva de Incentivos Fiscais (Art. 195-A da Lei 6.404/76); (2) Como é reserva de lucros, não pode ser constituída quando não houver lucro líquido suficiente após absorção de prejuízos; (3) O saldo da Reserva de Incentivos Fiscais não pode ser distribuído como dividendo (só pode ser utilizado para absorver prejuízos após exauridas as demais reservas de lucros, exceto a legal, ou incorporado ao capital social, sob pena de tributação).",
      "Subvenções governamentais devem ser contabilizadas diretamente na Reserva de Incentivos Fiscais sem jamais transitar pela DRE.",
      "A Reserva de Incentivos Fiscais pode ser constituída mesmo quando a empresa apura prejuízo líquido no exercício.",
      "Os valores registrados na Reserva de Incentivos Fiscais podem ser distribuídos livremente em dinheiro aos sócios sem qualquer restrição."
    ],
    correta: 0,
    gatilho: "Subvenção (NBC TG 07 + Art. 195-A): 1) Transita pela DRE; 2) Exige lucro líquido para destinar à Reserva de Incentivos Fiscais; 3) Não pode ser distribuída como dividendo (só absorve prejuízo ou aumenta capital).",
    resolucao: "Lembre também que a subvenção só deve ser reconhecida quando houver razoável segurança de que a entidade cumprirá todas as condições estabelecidas e receberá a subvenção.",
    regra: "Subvenção passa pela DRE -> Reserva de Incentivos Fiscais (só com lucro e vedada distribuição como dividendo)."
  },
  {
    id: "aud-32",
    materia: "Auditoria",
    topico: "2.7.1. Distribuição de lucros ou dividendos in natura por valor superior ao de mercado e 2.7.2. Em contrapartida à liquidação de obrigações",
    regraTipo: "Auditoria de Transações com Partes Relacionadas (NBC TA 550) e Detecção de Distribuição Disfarçada de Lucros (DDL)",
    caso: "Uma empresa entrega imóvel ou equipamento ao sócio a título de pagamento de dividendos atribuindo-lhe valor contábil muito inferior ao seu valor justo de mercado (ou recebe bem do sócio para quitar mútuo/obrigação superavaliando o bem entregue pelo sócio), ou liquida dívidas pessoais do sócio usando recursos da sociedade.",
    pergunta: "Como o auditor identifica e avalia essas operações sob a NBC TA 550 (Partes Relacionadas) e a legislação fiscal (DDL)?",
    opcoes: [
      "O auditor inspeciona contratos, escrituras, atas societárias, laudos de avaliação independente e movimentações das contas correntes de sócios/partes relacionadas (NBC TA 550): na entrega de bem in natura ao sócio por valor contábil inferior ao de mercado (beneficiando o sócio com a mais-valia não tributada na PJ) ou na aceitação de bem do sócio superavaliado para liquidar obrigações, há transferência disfarçada de patrimônio/lucros fora das condições comutativas de mercado, exigindo apuração da diferença entre o valor de mercado e o valor atribuído na operação para ajuste contábil/fiscal.",
      "Na entrega de bens da empresa aos sócios como dividendo in natura, a diferença entre o valor de mercado e o valor contábil histórico não possui qualquer relevância contábil ou fiscal.",
      "A quitação de despesas e dívidas particulares dos sócios pela pessoa jurídica classifica-se regularmente como custo operacional dedutível.",
      "Transações com partes relacionadas dispensam divulgação em notas explicativas e revisão de valores de mercado."
    ],
    correta: 0,
    gatilho: "Auditoria DDL / Partes Relacionadas (NBC TA 550): confrontar valor atribuído na operação com valor de mercado/laudo; verificar se há lucro apurado real e se houve quitação indevida de dívida pessoal do sócio.",
    resolucao: "Lembre que, pelo Art. 10 da Lei 9.249/95, os lucros ou dividendos pagos ou entregues por meio de bens e direitos devem ser avaliados pelo valor contábil ou de mercado, observadas as condições legais específicas e a vedação à dissimulação/DDL.",
    regra: "Compare operação com sócio ao valor de mercado e verifique lastro em lucros reais e contas de partes relacionadas."
  },
  {
    id: "aud-33",
    materia: "Auditoria",
    topico: "2.8. Auditoria em operações de importação",
    regraTipo: "Conferência Documental Aduaneira/Cambial (DI/DUIMP, Commercial Invoice, B/L, Contrato de Câmbio), Valoração Aduaneira e Custo de Importação",
    caso: "Ao auditar importações de mercadorias para revenda, o auditor verifica: (1) se frete internacional, seguro internacional e Imposto de Importação (II — não recuperável) foram incluídos no estoque; (2) se IPI, ICMS e PIS/COFINS-Importação recuperáveis foram excluídos do estoque; (3) se a variação cambial do fornecedor estrangeiro ocorrida entre o desembaraço aduaneiro e o pagamento do câmbio foi lançada no resultado financeiro.",
    pergunta: "Esse tratamento contábil adotado pela empresa auditada está correto conforme a NBC TG 16 e a NBC TG 02?",
    opcoes: [
      "SIM — está inteiramente correto: integram o custo do estoque importado o valor aduaneiro (mercadoria + frete e seguro internacionais até o porto/aeroporto de destino), os tributos NÃO recuperáveis (como o Imposto de Importação — II) e despesas aduaneiras até o local/condição atual; são excluídos do custo do estoque os tributos recuperáveis (IPI, ICMS, PIS/COFINS-Importação quando creditáveis); e a variação cambial ocorrida APÓS o reconhecimento inicial/desembaraço sobre a obrigação em moeda estrangeira é reconhecida no RESULTADO FINANCEIRO (receita ou despesa financeira), sem alterar o custo histórico do estoque.",
      "NÃO — o Imposto de Importação (II) deve ser excluído do custo do estoque, enquanto o ICMS recuperável deve ser somado ao estoque.",
      "NÃO — toda variação cambial ocorrida até a quitação final do contrato de câmbio meses depois deve retroagir para alterar o custo unitário do estoque.",
      "NÃO — frete e seguro internacionais são despesas administrativas gerais que nunca integram o custo das mercadorias importadas."
    ],
    correta: 0,
    gatilho: "Custo Importação: Valor aduaneiro (mercadoria + frete/seguro internacionais) + Imposto de Importação (não recuperável) + despesas desembaraço. Exclui tributos recuperáveis. Variação cambial pós-desembaraço = Resultado Financeiro!",
    resolucao: "O auditor deve ainda confrontar o valor pago no contrato de câmbio com o valor declarado na DI/DUIMP e na fatura comercial para detectar subfaturamento, superfaturamento ou interposição fraudulenta.",
    regra: "Importação: II entra no estoque; tributos recuperáveis ficam fora; variação cambial posterior vai ao Resultado Financeiro."
  },
  {
    id: "aud-34",
    materia: "Auditoria",
    topico: "3. Sigilo das operações de instituições financeiras (LC nº 105/2001)",
    regraTipo: "Hipóteses de Quebra de Sigilo Bancário (Art. 1º, § 4º), Dever de Comunicação de Operações Suspeitas (COAF / Lavagem de Dinheiro) e Responsabilidade Penal por Quebra Ilegal",
    caso: "Analise a LC nº 105/2001 quanto: (1) ao dever das instituições financeiras de conservar sigilo em suas operações ativas e passivas e serviços prestados; (2) à comunicação de indícios de ilícitos penais/lavagem de dinheiro às autoridades competentes; (3) à penalidade pela quebra de sigilo fora das hipóteses autorizadas na lei.",
    pergunta: "Segundo a LC nº 105/2001, a comunicação feita pelas instituições financeiras às autoridades competentes da prática de ilícitos penais ou administrativos (incluindo fornecimento de informações sobre operações que envolvam recursos provenientes de qualquer prática criminosa) constitui violação do dever de sigilo?",
    opcoes: [
      "NÃO — pelo Art. 1º, § 3º, inciso IV da LC nº 105/2001, NÃO constitui violação do dever de sigilo a comunicação, às autoridades competentes, da prática de ilícitos penais ou administrativos, abrangendo o fornecimento de informações sobre operações que envolvam recursos provenientes de qualquer prática criminosa. Já a quebra de sigilo fora das hipóteses autorizadas nesta Lei Complementar constitui CRIME e sujeita os responsáveis à pena de reclusão, de 1 a 4 anos, e multa (Art. 10 da LC 105/2001), sem prejuízo de outras sanções cabíveis.",
      "SIM — qualquer comunicação de operação suspeita de lavagem de dinheiro ao COAF ou às autoridades competentes viola o sigilo bancário previsto na LC nº 105/2001.",
      "A quebra de sigilo bancário fora das hipóteses legais da LC nº 105/2001 configura mera infração administrativa disciplinar sem tipificação penal.",
      "As administradoras de cartões de crédito, empresas de factoring e bolsas de valores não estão sujeitas às regras de sigilo da LC nº 105/2001."
    ],
    correta: 0,
    gatilho: "LC 105/2001: comunicar operação criminosa/ilícita (Art. 1º, § 3º, IV) = NÃO viola sigilo. Quebrar sigilo fora das hipóteses da LC 105/2001 = CRIME (reclusão de 1 a 4 anos + multa, Art. 10). Abrange bancos, cartões de crédito, factoring, bolsas, seguradoras etc.",
    resolucao: "Lembre também que, pelo Art. 1º, § 4º da LC 105/2001, a quebra de sigilo poderá ser decretada pelo Poder Judiciário quando necessária para apuração de ocorrência de qualquer ilícito, em qualquer fase do inquérito ou do processo judicial.",
    regra: "LC 105/2001: comunicação de ilícito não viola sigilo; quebra ilegal é crime (1 a 4 anos de reclusão + multa)."
  }
];
