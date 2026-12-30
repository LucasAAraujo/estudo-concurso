window.SHARED_TOPICS = [
  { key: 'bd-sql', group: 'D1 · Bancos de Dados & SQL (10 pts · #3 · 38h)', label: 'SQL Avançado: DDL/DML/DQL/DCL, JOINs, Subconsultas, CTEs Recursivas, Window Functions, Views, Procedures e Planos', driveRef: '01. BD > 06. SQL + 12. SQL Avançado' },
  { key: 'bd-sgbd-modelagem', group: 'D1 · Bancos de Dados & SQL (10 pts · #3 · 38h)', label: 'Modelagem Conceitual, Lógica e Física (MER, Cardinalidade, Chaves, Normalização 1FN–BCNF e Desnormalização)', driveRef: '01. BD > 01–05 + 11. SGBDs > 01. Oracle' },
  { key: 'bd-acid-nosql', group: 'D1 · Bancos de Dados & SQL (10 pts · #3 · 38h)', label: 'Transações (ACID), Isolamento/RPO-RTO, Índices/Particionamento + NoSQL (MongoDB, Redis, Cassandra, Neo4j, Séries Temporais, CAP)', driveRef: '01. BD > 11. ACID + 02.01 NoSQL/CAP + 11.02 Mongo DB' },
  { key: 'ia-ml', group: 'D6 · ML, Ciência de Dados & IA (8 pts · #2 · 56h)', label: 'Aprendizado de Máquina: Tipos, CRISP-DM/KDD + Supervisionados (k-NN, SVM, Árvores, NB, Logística, Ensembles)', driveRef: '03. IA/ML > 01. Ciência de Dados/ML + 02.05 Mineração' },
  { key: 'ia-estatistica-eval', group: 'D5/D6 · BI, Dados & Métricas ML (#2/#10)', label: 'Métricas ML (Confusão, Precisão, Recall, F1, ROC/PR-AUC, RMSE), Desbalanceamento, Validação Cruzada e L1/L2', driveRef: '02. Dados > 02. BI · 03. Data Lake · 06. Gov. · 07. Dados Abertos · 09. Pipeline' },
  { key: 'ia-dl-nlp-bigdata', group: 'D3/D6 · Big Data, Spark, DL & PLN (#4/#2)', label: 'Big Data (Apache Spark lazy/shuffle/skew, Hadoop/HDFS/MapReduce/YARN/Hive) + Deep Learning (CNN/RNN) + PLN (TF-IDF/NER)', driveRef: '03. IA/ML > 02. NLP · 06. Visão Comp. + 02.04/08 Big Data' },
  { key: 'ia-llm-prompts', group: 'D6/D7 · IA Generativa, LLMs & Prompts (#2/#8)', label: 'LLMs & Transformers (BPE/WordPiece, Atenção), Prompt Engineering (Few-Shot), Alucinações, Prompt Injection & Guardrails', driveRef: '03. IA/ML > 03. IA Generativa + 04. Ética na IA' },
  { key: 'ia-agentes-rag', group: 'D6 · RAG, Vetoriais & Agentes (#2 · 56h)', label: 'Embeddings, Similaridade de Cosseno, HNSW/Vetoriais, RAG (Chunking, Reranking, Grounding — 4q FGV 2024–26) & Agentes', driveRef: '03. IA/ML > 05. RAG - Questões' },
  { key: 'devops-k8s-cicd', group: 'D2/D3 · Docker, K8s & CI/CD (#12/#4)', label: 'Docker & Kubernetes (liveness/readiness, kube-proxy, Pods/Services), Git (reset×revert), CI/CD e IaC', driveRef: '09. DevOps > 01. DevOps/CI-CD · 02. Docker · 03. Kubernetes' },
  { key: 'devops-iac-obs', group: 'D3 · Observabilidade, Airflow & DataOps (#4 · 36h)', label: 'Observabilidade (Logs, Métricas/PromQL, Cardinalidade, Traces), Apache Airflow/CDC, Idempotência e DataOps', driveRef: '09.01 DevOps/CI-CD (+ resumo Observabilidade/Airflow/DataOps)' },
  { key: 'cloud-virt', group: 'D3 · Computação em Nuvem (#4 · 31% de D3!)', label: 'Computação em Nuvem (IaaS/PaaS/SaaS, Serverless/Cold Start, Multi-AZ, Elasticidade, FinOps e Portabilidade)', driveRef: '13. Outros > 02. Computação em Nuvem' },
  { key: 'dev-linguagens', group: 'D2 · Programação Python & R (#12 · 18h)', label: 'Python (pandas/NumPy/SciPy/statsmodels/sklearn + POO/Funcional) & Linguagem R (tidyverse, data.table, ggplot2, Shiny, tidymodels, mlr3)', driveRef: '05. Programação > 02. Python · 03. R · 05–08. NumPy/Pandas/Matplot/Git' },
  { key: 'dev-apis-ed', group: 'D2/D3 · APIs REST/GraphQL, Scraping & ED (#4/#12)', label: 'APIs REST/GraphQL, JSON/XML, Web Scraping, Algoritmos/Complexidade/Hash & Mensageria', driveRef: '07. Eng. SW > 03. Web Services + 07. Web Scraping' },
  { key: 'engsw-testes-uml', group: 'D2/D8 · Testes/TDD & BPM/BPMN (#12/#6)', label: 'Testes (Unitário, Integração, Regressão, Qualidade de Dados, TDD/pytest) & BPM/BPMN (Gateways, AS-IS×TO-BE)', driveRef: '07. Eng. SW > 02. Testes + 06. BPM e BPMN' },
  { key: 'lgpd-base', group: 'D7 · LGPD & Privacidade (#8 · 24% de D7!)', label: 'LGPD (Lei 13.709/18) — Princípios, bases legais (arts. 7º/11), direitos dos titulares e agentes de tratamento', driveRef: '10. Legislação > 01. LGPD' },
  { key: 'lgpd-avancado', group: 'D7 · LGPD Avançada & Anonimização (#8 · 26h)', label: 'LGPD pt. 2 — Privacy by Design/Default, DPO, Incidentes/ANPD, Anonimização, Pseudonimização, Mascaramento e Tokenização', driveRef: '10. Legislação > 01. LGPD (pt. 2)' },
  { key: 'seg-cripto-pki', group: 'D7 · Segurança & Criptografia (#8 · 26h)', label: 'Criptografia (Simétrica/Assimétrica/Hash/Assinatura/OCSP×LCR), CIDAN e Segurança em Nuvem/APIs/Pipelines/Cadeia de Suprimentos', driveRef: '06. Segurança > 01. Segurança da Informação' },
  { key: 'seg-iso-iam-zt', group: 'D7 · IAM, Zero Trust & ISO 27001/2/5 (#8 · 26h)', label: 'IAM (RBAC/ABAC/Privilégio Mínimo/Segregação), Zero Trust (NIST 800-207), ISO/IEC 27001/27002/27005, Continuidade e Incidentes', driveRef: '06. Segurança > 03. Continuidade · 04. IAM · 05. Zero Trust · 07. ISO 27001/2 · 09. Incidentes' },
  { key: 'gov-pmbok-digital', group: 'D8 · Projetos PMBOK/Scrum (45% de D8!) & Gov Digital (#6 · 38h)', label: 'Gestão de Projetos (PMBOK, Scrum, EAP regra 100%, Caminho Crítico, Valor Agregado CPI/SPI) + Governo Digital/ePING', driveRef: '08.02 PMBOK 7 + 04.01 Scrum + 13.01 Serviços Públicos Digitais' },
  { key: 'dir-adm-cf', group: 'G4/D8 · Improbidade, Ética & Adm. Pública (#9/#6)', label: 'Princípios Constitucionais, Moralidade, Integridade, Conflito de Interesses e Improbidade (Lei 8.429 pós-2021)', driveRef: '' },
  { key: 'ingles-tecnico', group: 'G2 · Língua Inglesa FGV (8 pts · #7 · 24h)', label: 'Língua Inglesa FGV — Vocabulário em contexto/falsos cognatos (34%), Informação explícita T/F (26%) e Conectores (17%)', driveRef: '' }
];

window.BACEN_SCHEDULE_DATA = {
  id: 'bacen',
  shortName: 'BACEN Perfil 3 (FGV)',
  meta: {
    title: 'Cronograma BACEN 2026/2027 — Auditor Perfil 3: Inteligência de Dados (FGV)',
    subtitle: '84 Blocos Diários Realistas + Dia da Prova · 100% do Edital nº 01/2026 · Calibrado por 1.158 questões reais FGV (27 provas 2022–2026) · Prova: 11/04/2027 · 38 Vagas · R$ 20.000',
    badges: [
      '84 Blocos Realistas (1 fatia digerível/turno · ~103 dias)',
      '100% do Edital Perfil 3 + Gerais FGV cobertos',
      'Curva A/B/C só com histórico real (0q = Novo no Edital)',
      '21 Tópicos Sincronizados com TCE-GO + 6 Simulados/Discursivas'
    ],
    examDateIso: '2027-04-11',
    footerNote:
      'Edital BCB nº 01/2026 (FGV) — Perfil 3: Inteligência de Dados. 84 blocos diários realistas + Prova (450h em ~15 semanas): 100% dos tópicos de G1–G4 e D1–D8, calibrados por 1.158 questões reais da FGV (27 cadernos 2022–2026), separando Curva A/B/C (histórico real) de Emergentes e Novos no Edital (0q FGV).'
  },

  kpis: [
    { value: '84 Blocos', label: '1 tema/turno (sem overdose!)' },
    { value: '1.158q FGV', label: '27 provas auditadas (22–26)' },
    { value: '450 horas', label: '68% Esp · 22% Ger · 10% Disc' },
    { value: '6 Simulados', label: '+ 8 Apostas Discursivas' },
    { value: '11/04/2027', label: '90q Obj + 2 Disc (40 pts)' }
  ],

  dailyRoutine: [
    {
      id: 'rot-1',
      time: '05h30 – 07h20',
      block: 'ANTES DO TRABALHO · OURO',
      blockSub: '1h40 foco absoluto',
      tagType: 'amber',
      detailHtml:
        '<strong>TURNO MAIS NOBRE (cérebro zerado):</strong> dedicado ao <strong>Tópico da Manhã</strong> do bloco (foco em D4 Estatística, D6 ML/IA e matérias mais densas). Apenas 1 fatia executável por manhã — qualidade > quantidade.'
    },
    {
      id: 'rot-2',
      time: '07h20 – 07h55',
      block: 'Banho, café e trajeto',
      tagType: 'plain',
      detailHtml:
        '<em>Opcional no trajeto (passivo):</em> áudio-resumo de lei seca (Improbidade 8.429 pós-2021, 8.112, 12.846, LGPD ou DAMA-DMBOK).'
    },
    {
      id: 'rot-3',
      time: '08h00 – 12h00',
      block: 'TRABALHO · MANHÃ',
      blockSub: '~35–40 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>15 a 20 questões FGV no QConcursos</strong> do conteúdo estudado no <strong>bloco anterior (D+1)</strong>, em 2–3 pausas curtas. <em>Regra dos 60s:</em> errou ou chutou? Leia o melhor comentário e anote 1 linha no <code>erros_do_dia.md</code>.'
    },
    {
      id: 'rot-4',
      time: 'Almoço (30–35 min)',
      block: 'ARMA SECRETA · GERAIS FGV',
      tagType: 'amber',
      detailHtml:
        '<strong>10 a 12 questões de Gerais FGV:</strong> revezar G1 Português (10 pts), G2 Inglês (8 pts), G3 RLM (6 pts) e G4 Legislação (6 pts). Garante o mínimo de 15/30 com folga sem roubar tempo da manhã/noite!'
    },
    {
      id: 'rot-5',
      time: '13h30 – 18h00',
      block: 'TRABALHO · TARDE',
      blockSub: '~35–40 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>15 a 20 questões de Revisão D+7 / "Questões FGV que Errei"</strong> ou Fast-Track Dev (SQL, Python, Docker/K8s, Nuvem). Nos últimos 5 min, salve 5–10 frases no <code>erros_do_dia.md</code>.'
    },
    {
      id: 'rot-6',
      time: '18h30 – 19h30',
      block: 'CASAL & JANTAR PROTEGIDO',
      blockSub: '1h00 livre',
      tagType: 'green',
      detailHtml:
        'Banho, <strong>jantar com a esposa sem celular</strong> e descompressão do expediente. Protege seu foco para os 4 meses inteiros.'
    },
    {
      id: 'rot-7',
      time: '19h30 – 19h45',
      block: 'AQUECIMENTO',
      blockSub: '15 min',
      tagType: 'blue',
      detailHtml:
        'Revisão ativa em voz baixa das pegadinhas FGV anotadas hoje no <code>erros_do_dia.md</code>.'
    },
    {
      id: 'rot-8',
      time: '19h45 – 21h05',
      block: 'NOITE · BLOCO 1',
      blockSub: '1h20 foco profundo',
      tagType: 'blue',
      detailHtml:
        '<strong>Tópico da Noite</strong> do bloco (uma fatia focada e fechável!). Onde aparecer <code>🔗 Sincronizado</code> do TCE-GO, pule a teoria básica e vá direto às lacunas + questões FGV!'
    },
    {
      id: 'rot-9',
      time: '21h05 – 21h15',
      block: 'Pausa real (10 min)',
      tagType: 'plain',
      detailHtml: 'Água, alongamento, conversar com a esposa (sem tela).'
    },
    {
      id: 'rot-10',
      time: '21h15 – 22h25',
      block: 'NOITE · BLOCO 2',
      blockSub: '1h10 fixação / disc.',
      tagType: 'blue',
      detailHtml:
        '<strong>10–15 questões de fixação imediata</strong> do que você acabou de estudar OU <strong>25 min de esqueleto manuscrito de discursiva</strong> (2× por semana).'
    },
    {
      id: 'rot-11',
      time: '22h25 – 22h50',
      block: 'LEITURA LEVE + SONO',
      blockSub: '6h40–7h sono',
      tagType: 'green',
      detailHtml:
        '15–25 min de leitura por prazer (ficção/fantasia/história, sem tela) → <strong>dormir até 22h50</strong> para acordar inteiro às 05h30.'
    }
  ],

  weekendRoutine: {
    saturday: {
      title: 'Modo Guerra — Sábado (07h30 – 15h00 | ~6h líquidas)',
      items: [
        '<strong>07h30 – 10h30 (3h00):</strong> Bloco Manhã — baterias maiores de questões FGV ou tópicos mais densos do bloco estendido.',
        '<strong>10h30 – 11h00:</strong> Café reforçado e pausa real.',
        '<strong>11h00 – 13h30 (2h30):</strong> Bloco Tarde — fechar o 2º tópico do bloco ou PDFs do Drive.',
        '<strong>14h00 – 15h00 (1h00 opcional):</strong> Revisão semanal do <code>erros_do_dia.md</code> + 1 esqueleto discursivo.',
        '<strong>Após 15h00: TARDE/NOITE 100% LIVRES</strong> para casal e descanso!'
      ]
    },
    sunday: {
      title: 'Modo Guerra — Domingo / Simulados FGV (07h30 – 14h30 | ~6h líquidas)',
      items: [
        '<strong>Simulados 1 a 4 (Parciais FGV):</strong> 07h30–10h00 Simulado Parcial → pausa → 10h30–12h30 <strong>Discursiva manuscrita (30 linhas cada)</strong> → 13h00–14h30 Correção cirúrgica.',
        '<strong>Simulados 5 e 6 (Completos — padrão 11/04/2027!):</strong> 08h00–13h00 <strong>90q Objetiva (5h reais)</strong> → almoço sem celular → 14h30–17h30 <strong>2 Discursivas × 30 linhas</strong> + diagnóstico.',
        '<strong>Restante do domingo: LIVRE</strong> para recarga mental!'
      ]
    },
    goldenRulesHtml:
      '<strong>4 Regras de Ouro — BACEN Perfil 3 (84 Blocos · 450h):</strong> <strong>(1) Respeite o tamanho real de cada bloco:</strong> são 84 blocos para ~103 dias — você tem ~18 dias de margem para imprevistos e revisões sem correr. <strong>(2) Separe fato estatístico de aposta do edital:</strong> priorize primeiro <code>🔥 Curva A</code> (alta incidência comprovada em 1.158q FGV), depois <code>⚡ Curva B</code> e <code>✨ Emergente</code>, e estude <code>🆕 Novo no Edital (0q)</code> com foco conceitual + repertório de discursiva. <strong>(3) Não deixe passar 1 semana sem escrever à mão:</strong> a Discursiva vale 40 pts (mín. 10/20 em cada). <strong>(4) Use os 21 tópicos sincronizados com o TCE-GO</strong> para não estudar duas vezes a mesma teoria.'
  },

  qconcursosNotebooks: [
    {
      title: '01 – Gerais FGV (100h · 30 pts):',
      text: 'FGV 2022–2026 | G1 Português (Interpretação 23%, Tipos/Argumentação 23%, Norma 20%, Reescrita 11%) · G2 Inglês (Vocabulário 34%, T/F 26%, Conectores 17%) · G3 RLM (Contagem/Prob 20%, Aritmética 20%, Porcentagem 19%, Lógica 14%) · G4 Legislação (Improbidade 8.429 pós-2021 34%, 12.846 21%, 8.112 21%).'
    },
    {
      title: '02 – Núcleo Estatística, ML & Dados FGV (202h · 36 pts):',
      text: 'FGV 2022–2026 (CVM Perfil 7, TCE-PA/RR/GO/SC, CGE-SP, MPES 2026, STN, RFB, TJDFT) | D4 Distribuições/Descritiva/Testes/IC/Regressão · D6 Agrupamento/PLN/DL/Supervisionados/Métricas/LLMs/RAG · D1 SQL/ER/ACID/NoSQL/Índices/Dimensional · D3 Nuvem/Spark/APIs/Kafka/Observabilidade.'
    },
    {
      title: '03 – Projetos, Governança, BI & R FGV (104h · 24 pts):',
      text: 'FGV 2022–2026 | D8 Gestão de Projetos (PMBOK/Scrum/EAP/Caminho Crítico/CPI-SPI = 45%!), Adm. Pública, BPMN, BSC/OKR, LAI · D7 LGPD casos, Cripto/OCSP, IAM/Zero Trust, ISO 27001/2/5, DAMA-DMBOK · D5 EDA, BI, Gestalt, Power BI/DAX · D2 Pandas/NumPy, Docker/K8s, R (tidyverse/ggplot2/Shiny), Testes/TDD.'
    }
  ],

  doubleCoverage: [
    {
      title: '100/130 pts nas Específicas (77% da nota!):',
      text: '60 pts na Objetiva (critério nº 1 de desempate) + 40 pts nas 2 Discursivas (100% conteúdo específico, mín. 10/20 em cada).'
    },
    {
      title: 'D4 (72h · 14 blocos) + D6 (56h · 11 blocos) = Maior ROI:',
      text: 'Somam 335 questões reais FGV e sustentam 5 das 8 apostas discursivas (Fraude/Classes Raras, RAG, Regressão/DiD, k-Means/Silhueta, Drift/SHAP).'
    },
    {
      title: '3 Grandes Surpresas do Raio-X (1.158q):',
      text: 'Gestão de Projetos/PMBOK/Scrum é 45% de D8 (41/91q); Linguagem R empata com Python puro em D2 (12q cada); e em G3 RLM, Contagem + Aritmética + Porcentagem somam ~60%!'
    },
    {
      title: 'Estatística (D4) + RLM (G3) + EDA (D5) + ML (D6):',
      text: 'Probabilidade, padronização Z-score, outliers, regressão e correlação pontuam em 4 disciplinas ao mesmo tempo.'
    },
    {
      title: '15 subtópicos com 0q FGV marcados honestamente:',
      text: 'Inferência Causal, Sobrevivência, EVT, Painel/GLM, SHAP/LIME, Agentes, Multimodal, DAX, KPIs, SCD, Parquet, Reprodutibilidade, Governança de Modelos, Multicritério e Contexto BCB aparecem com selo próprio "Novo no Edital (0q)" — nunca confundidos com Curva A!'
    }
  ],

  subjects: [
    '#1 D4 · Estatística e Econometria (10 pts · meta 72h)',
    '#2 D6 · Aprendizado de Máquina e IA (8 pts · meta 56h)',
    '#3 D1 · Bancos de Dados e Modelagem (10 pts · meta 38h)',
    '#4 D3 · Engenharia de Dados (8 pts · meta 36h)',
    '#5 G1 · Português FGV (10 pts · meta 36h)',
    '#6 D8 · Decisão, Projetos & Setor Público (6 pts · meta 38h)',
    '#7 G2 · Inglês FGV (8 pts · meta 24h)',
    '#8 D7 · Governança, LGPD e Segurança (6 pts · meta 26h)',
    '#9 G4 · Legislação e Ética — 8.429/12.846/8.112 (6 pts · meta 18h)',
    '#10 D5 · BI, EDA e Visualização (6 pts · meta 22h)',
    '#11 G3 · Raciocínio Lógico FGV (6 pts · meta 21h)',
    '#12 D2 · Programação Python, R & K8s (6 pts · meta 18h)',
    'Prova Discursiva FGV (8 Apostas · meta 45h · 40 pts)'
  ],

  simuladosMeta: [
    {
      id: 'bsim-1',
      dayId: 'bacen-13',
      stageLabel: 'Bloco 13 · Fase 1 (D4 pt. 1 + D1 pt. 1 + G1/G2)',
      title: 'SIMULADO FGV 1 (Parcial — Estatística Base + SQL/Modelagem)',
      scope: '50q FGV (10 G1 Port + 8 G2 Inglês + 18 D4 Descritiva/Prob/Distribuições/IC/Testes + 14 D1 Fundamentos/ER/Normalização/SQL/ACID)',
      totalQuestions: 50,
      duration: '2h30 (sugestão: 07h30–10h00)',
      caseStudy: {
        id: 'bec-1',
        title: 'DISCURSIVA #1 — Aposta Auditada #4 (1 ou 2 × 30 linhas)',
        desc: 'Aposta #4 (D1+D3+D5 · MPES 2026 & CVM 2024): Arquitetura analítica OLTP × DW (Inmon/Kimball) × Data Lake/Lakehouse e modelagem dimensional (Estrela × Floco + SCD 1/2/3).'
      }
    },
    {
      id: 'bsim-2',
      dayId: 'bacen-26',
      stageLabel: 'Bloco 26 · Fase 1 (D4 Completo + D1 Completo + G1/G2/G4)',
      title: 'SIMULADO FGV 2 (Parcial — Econometria, Causal, NoSQL/DW & Gerais)',
      scope: '55q FGV (15 G1/G2/G4 Improbidade-12.846-8.112 + 22 D4 Regressão/GLMs/Painel/ARIMA/Sobrevivência/Causal/EVT + 18 D1 Completo)',
      totalQuestions: 55,
      duration: '2h45 (sugestão: 07h30–10h15)',
      caseStudy: {
        id: 'bec-2',
        title: 'DISCURSIVA #2 — Aposta Auditada #5 (30 linhas à mão)',
        desc: 'Aposta #5 (D4+D8 · TJDFT 2022): Avaliação de impacto de medida regulatória do BCB usando Regressão, Diferenças-em-Diferenças (tendências paralelas) e testes de hipóteses.'
      }
    },
    {
      id: 'bsim-3',
      dayId: 'bacen-39',
      stageLabel: 'Bloco 39 · Fase 2 (D6 ML/IA Completo + G3 RLM + Revisão D4/D1)',
      title: 'SIMULADO FGV 3 (Parcial — Machine Learning, DL, PLN, LLMs/RAG & RLM)',
      scope: '60q FGV (12 G3 RLM + 8 G1/G2 + 28 D6 Completo + 12 Revisão D4/D1)',
      totalQuestions: 60,
      duration: '3h00 (sugestão: 07h30–10h30)',
      caseStudy: {
        id: 'bec-3',
        title: 'DISCURSIVA #3 — Apostas Auditadas #1 e #7 (2 × 30 linhas)',
        desc: 'Aposta #1 (TOP 1 · TJDFT 2022 & TCE-GO 2024): Classificador de fraude/risco com classes raras (Precisão, Recall, F1, PR-AUC, limiar e validação sem leakage). Aposta #7 (MPES 2026 & CVM 2024): Segmentação/anomalias com padronização, k-Means, cotovelo e silhueta.'
      }
    },
    {
      id: 'bsim-4',
      dayId: 'bacen-56',
      stageLabel: 'Bloco 56 · Fase 3 (D3 Eng. Dados + D8 Projetos/Decisão + D7 Gov/LGPD/Seg)',
      title: 'SIMULADO FGV 4 (Parcial — Eng. Dados, Projetos/D8 & Governança/LGPD)',
      scope: '60q FGV (12 Gerais + 18 D3 Nuvem/Spark/APIs/Kafka/Airflow/Obs + 15 D8 Projetos/BPMN/Adm.Pub/BSC/LAI/PO + 15 D7 LGPD/Cripto/IAM/ISO/DAMA)',
      totalQuestions: 60,
      duration: '3h00 (sugestão: 07h30–10h30)',
      caseStudy: {
        id: 'bec-4',
        title: 'DISCURSIVA #4 — Apostas Auditadas #2 e #3 (2 × 30 linhas)',
        desc: 'Aposta #2 (D6+D7+D8 · TCE-SC 2026): Assistente LLM com RAG para normas (chunking, embeddings, reranking, alucinação, guardrails e LGPD). Aposta #3 (D7+D1+D8 · TCE-PA 2024 & CGE-SP 2025): Governança e qualidade de dados com DAMA-DMBOK, metadados e LGPD.'
      }
    },
    {
      id: 'bsim-5',
      dayId: 'bacen-65',
      stageLabel: 'Bloco 65 · Fim da Fase 3 (100% do Edital Coberto!)',
      title: 'SIMULADO FGV 5 COMPLETO (90q Obj + Apostas #6 e #8)',
      scope: '90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8) + Diagnóstico das 3 piores matérias (<65%)',
      totalQuestions: 90,
      duration: 'Manhã 5h (Obj) + Tarde 4h (2 Disc)',
      caseStudy: {
        id: 'bec-5',
        title: 'DISCURSIVA #5 — Apostas Auditadas #6 e #8 (2 × 30 linhas · 40 pts)',
        desc: 'Aposta #6 (D3+D2+D1 · Pix): Pipeline batch/streaming com CDC, Kafka, Spark, idempotência e observabilidade. Aposta #8 (D6+D7+D8 · CVM 2024): Modelo em produção com data/concept drift, SHAP, risco de modelo e supervisão humana.'
      }
    },
    {
      id: 'bsim-6',
      dayId: 'bacen-78',
      stageLabel: 'Bloco 78 · Fase 4 (Ensaio Geral Final — Padrão 11/04/2027)',
      title: 'SIMULADO FINAL GERAL FGV (90q Obj + 2 Discursivas Inéditas)',
      scope: '90q no peso EXATO (30 Gerais + 60 Específicas, cartão-resposta, sem celular) + 2 Discursivas inéditas (incl. reserva EAP/Caminho Crítico ou BSC/OKR)',
      totalQuestions: 90,
      duration: 'Manhã 5h + Tarde 4h reais!',
      caseStudy: {
        id: 'bec-6',
        title: 'DISCURSIVA FINAL INÉDITA (2 × 30 linhas)',
        desc: 'Ensaio completo de resistência física e mental para 11/04/2027 + consolidação do Caderno de Erros definitivo.'
      }
    }
  ],

  phases: [
    {
      id: 'bfase-1',
      title: 'FASE 1 — PESOS MÁXIMOS (10 pts cada): #1 D4 Estatística & Econometria (14 blocos) + #3 D1 Bancos de Dados (10 blocos) + G1, G2 e G4',
      range: 'Blocos 01 a 26 · Metas 4 meses: D4 (72h) · D1 (38h) · G1 (36h) · G2 (24h) · G4 (18h)',
      workColTitle: 'Trabalho & Almoço — Questões FGV (QConcursos)',
      homeColTitle: 'Manhã (05h30) & Noite (19h45) — 1 Fatia por Turno',
      days: [
        {
          id: 'bacen-01',
          blockLabel: 'Bloco 01',
          topicTitle: '[D4] Estatística Descritiva pt. 1 (Posição & Boxplot) + [G1] Diagnóstico Interpretação FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Compreensão e interpretação de textos.', curva: 'A', qCount: 39 },
            { id: 'w2', html: '<strong>Trabalho · D4 Diagnóstico:</strong> 10q leves de leitura de médias/gráficos FGV (só para sentir a banca).' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Descritiva pt. 1:</strong> População × amostra, parâmetros × estatísticas, tipos de variáveis e escalas (nominal, ordinal, intervalar, razão), distribuições de frequência, <strong>média, mediana, moda, quartis/percentis e leitura de boxplot</strong>.',
              curva: 'A',
              qCount: 28,
              noDrivePdf: true,
              fgvTip: 'Foque no efeito de outliers (puxam a média, quase não mexem na mediana) e na leitura rápida de quartis/IQR no boxplot.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · Fixação D4 pt. 1:</strong> 15q FGV de média, mediana, moda, quartis e boxplot + anotar erros no <code>erros_do_dia.md</code>.',
              curva: 'A',
              qCount: 28
            }
          ]
        },
        {
          id: 'bacen-02',
          blockLabel: 'Bloco 02',
          topicTitle: '[D4] Estatística Descritiva pt. 2 (Dispersão, Forma & Correlação) + [G2] Diagnóstico Inglês FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Média, mediana, moda, quartis e boxplot (FGV).', curva: 'A', qCount: 28 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 10q de Vocabulário em contexto e falsos cognatos.', curva: 'A', qCount: 18 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Descritiva pt. 2:</strong> <strong>Variância (populacional n × amostral n-1), desvio-padrão, coeficiente de variação (CV)</strong>, assimetria (positiva/negativa), curtose, <strong>covariância e correlação (Pearson linear × Spearman monotônica)</strong>.',
              curva: 'A',
              qCount: 28,
              noDrivePdf: true,
              fgvTip: 'Pegadinha clássica FGV: transformação linear Y = aX + b → Média(Y) = a·Média(X) + b, mas Var(Y) = a²·Var(X) (somar constante NÃO altera a variância!).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · Fixação D4 pt. 2:</strong> 15q FGV de variância, desvio-padrão, CV, assimetria e correlação.',
              curva: 'A',
              qCount: 28
            }
          ]
        },
        {
          id: 'bacen-03',
          blockLabel: 'Bloco 03',
          topicTitle: '[D4] Probabilidade Condicional, Independência & Teorema de Bayes',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Dispersão, variância, CV e correlação (FGV).', curva: 'A', qCount: 28 },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Tipos e gêneros textuais / argumentação.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Probabilidade Base:</strong> Espaço amostral, regras da soma e produto, <strong>probabilidade condicional, eventos independentes × mutuamente exclusivos</strong>, esperança matemática E(X) e propriedades da variância.',
              curva: 'B',
              qCount: 19,
              noDrivePdf: true,
              fgvTip: 'Mutuamente exclusivos (P(A∩B)=0) com P>0 NÃO são independentes! A FGV cobra essa pegadinha direto.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D4 — Probabilidade Total & Teorema de Bayes:</strong> Árvore de probabilidade e cálculo de <strong>Bayes</strong> em cenários práticos (teste diagnóstico, fraude, falso positivo) + 12q FGV.',
              curva: 'B',
              qCount: 19,
              noDrivePdf: true,
              fgvTip: 'Em questões de Bayes, monte uma tabela 2×2 com base 1.000 ou 10.000 — resolve em metade do tempo e evita erro de fórmula.'
            }
          ]
        },
        {
          id: 'bacen-04',
          blockLabel: 'Bloco 04',
          topicTitle: '[D4] Distribuições Discretas (Binomial & Poisson) + [D1] Fundamentos & Ciclo de Vida dos Dados',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Probabilidade condicional, independência e Teorema de Bayes (FGV).', curva: 'B', qCount: 19 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Compreensão explícita (True/False ou I/II/III).', curva: 'A', qCount: 14 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Distribuições Discretas:</strong> Variáveis aleatórias discretas, <strong>Bernoulli, Binomial (E=np, Var=npq) e Poisson (E=λ, Var=λ)</strong> — quando aplicar cada uma e aproximação Poisson da Binomial.',
              curva: 'A',
              qCount: 57,
              noDrivePdf: true,
              fgvTip: 'Distribuições é o assunto #1 disparado de D4 (57 de 197q!). Treine reconhecer o modelo pelo enunciado (n fixo = Binomial; taxa por intervalo = Poisson).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — Fundamentos & Ciclo de Vida dos Dados:</strong> Dado, informação, conhecimento, evidência e inteligência; estruturados/semi/não estruturados; <strong>cadastrais, transacionais, analíticos, geoespaciais, temporais, mestres e de referência</strong>; ciclo de vida (criação→descarte); fontes internas/externas; dados abertos, públicos e restritos.',
              curva: 'B',
              qCount: 7,
              driveRef: '02. Dados > 06. Governança · 07. Dados Abertos'
            }
          ]
        },
        {
          id: 'bacen-05',
          blockLabel: 'Bloco 05',
          topicTitle: '[D4] Distribuições Contínuas (Normal, Exponencial & TCL) + [D1] Metadados, Catálogo & Linhagem',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Distribuições Binomial e Poisson (FGV).', curva: 'A', qCount: 57 },
            { id: 'w2', html: '10q D1 (D+1): Fundamentos, tipos de dados, ciclo de vida e dados abertos (FGV).', curva: 'B', qCount: 7 },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Norma-padrão (crase, concordância, pontuação).', curva: 'A', qCount: 33 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Distribuições Contínuas & TCL:</strong> <strong>Uniforme, Exponencial (falta de memória!), Normal (padronização Z = (x-μ)/σ, regra 68-95-99,7, uso da tabela)</strong> e <strong>Teorema Central do Limite (TCL)</strong>.',
              curva: 'A',
              qCount: 57,
              noDrivePdf: true,
              fgvTip: 'Na Exponencial, E(X) = 1/λ e P(X > s+t | X > s) = P(X > t). No TCL, a média amostral tende à Normal com desvio-padrão σ/√n.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — Metadados & Rastreabilidade:</strong> <strong>Metadados técnicos, operacionais e de negócio</strong>; <strong>catálogo, glossário de negócios, dicionário de dados, linhagem (lineage), proveniência, rastreabilidade e auditabilidade</strong>.',
              curva: 'B',
              qCount: 7,
              driveRef: '02. Dados > 06. Governança e Gestão de Dados - Teoria.pdf',
              fgvTip: 'Diferencie bem: Glossário = termos de negócio; Dicionário = estrutura técnica (tipos/tamanhos); Catálogo = inventário pesquisável; Linhagem = caminho ponta a ponta.'
            }
          ]
        },
        {
          id: 'bacen-06',
          blockLabel: 'Bloco 06',
          topicTitle: 'Bloco Estendido: [D4] t de Student, Qui-quadrado e F + [D1] Modelagem Conceitual/Lógica (MER)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30) · Bateria D4:</strong> 25q FGV de Distribuições (Binomial, Poisson, Exponencial, Normal, TCL) + revisão dos erros.', curva: 'A', qCount: 57 },
            { id: 'w2', html: '12q G1 Português FGV (Reescrita mantendo sentido).', curva: 'A', qCount: 19 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D4 — Distribuições Amostrais (t, Qui² e F):</strong> Propriedades, graus de liberdade, relação com a Normal (caudas mais pesadas na t; soma de Z² na Qui²; razão de variâncias na F) e quando usar cada uma.',
              curva: 'A',
              qCount: 57,
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D1 — Modelagem ER & Relacional:</strong> Modelagem conceitual, lógica e física; <strong>MER</strong> (entidades fortes/fracas, atributos compostos/multivalorados, relacionamentos, cardinalidade, generalização/especialização), chaves e integridade referencial.',
              curva: 'A',
              qCount: 18,
              driveRef: '01. BD > 01–04. Conceitos, Projeto, Mod. Conceitual e Lógica'
            }
          ]
        },
        {
          id: 'bacen-07',
          blockLabel: 'Bloco 07',
          topicTitle: '[D4] Amostragem & Vieses + [D1] Normalização (1FN–BCNF) & Desnormalização',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D1 (D+1): Modelagem ER, cardinalidades e chaves (FGV).', curva: 'A', qCount: 18 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Conectores e relações lógicas.', curva: 'A', qCount: 9 },
            { id: 'w3', html: '10q Revisão D+7 (D4 Descritiva & Bayes).' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Amostragem & Erro Amostral:</strong> Amostragem probabilística (<strong>aleatória simples, sistemática, estratificada, por conglomerados</strong>) × não probabilística (conveniência, cotas, bola de neve), viés de seleção e erro amostral × não amostral.',
              curva: 'B',
              qCount: 10,
              noDrivePdf: true,
              fgvTip: 'Estratificada = grupos homogêneos dentro, sorteia de TODOS os estratos. Conglomerados = grupos heterogêneos dentro, sorteia ALGUNS conglomerados.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — Normalização (1FN–BCNF) & Desnormalização:</strong> Dependências funcionais, <strong>1FN (atomicidade), 2FN (sem dep. parcial), 3FN (sem dep. transitiva), BCNF</strong> e trade-offs de desnormalização para leitura analítica.',
              curva: 'A',
              qCount: 18,
              syncKey: 'bd-sgbd-modelagem',
              driveRef: '01. BD > 05. Normalização + 11.01 Oracle',
              fgvTip: 'A FGV costuma mostrar uma tabela preenchida e perguntar qual forma normal foi violada — sempre cheque primeiro se a chave primária é composta (2FN)!'
            }
          ]
        },
        {
          id: 'bacen-08',
          blockLabel: 'Bloco 08',
          topicTitle: '[D4] Estimação Pontual, Intervalo de Confiança & Tamanho Amostral + [D1] SQL pt. 1 (Cláusulas & NULL)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Amostragem e vieses (FGV).', curva: 'B', qCount: 10 },
            { id: 'w2', html: '15q D1 (D+1): Normalização 1FN–BCNF e desnormalização (FGV).', curva: 'A', qCount: 18, relatedSyncKey: 'bd-sgbd-modelagem' },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Significação das palavras, parônimos e coesão.', curva: 'B', qCount: 19 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Estimação & Intervalo de Confiança:</strong> Estimadores (não viesado, consistente, eficiente), EMV/Momentos, <strong>IC para média (Z com σ conhecido × t com σ desconhecido) e proporção</strong>, margem de erro e <strong>cálculo de tamanho amostral n</strong>.',
              curva: 'A',
              qCount: 24,
              noDrivePdf: true,
              fgvTip: 'Reduzir a margem de erro pela metade exige 4× mais amostra (n cresce com 1/E²)! E IC 95% é sobre o método de construção, não probabilidade do parâmetro fixo.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — SQL pt. 1 (Fast-Track Dev + Pegadinhas FGV):</strong> DDL, DML, DQL, DCL; ordem lógica (<code>FROM→WHERE→GROUP BY→HAVING→SELECT→ORDER BY</code>), <strong>lógica 3-valores com NULL</strong>, <code>COUNT(*) × COUNT(col)</code>, <code>UNION × UNION ALL</code>, <code>INTERSECT/EXCEPT</code>.',
              curva: 'A',
              qCount: 32,
              driveRef: '01. BD > 06. Modelagem Física (SQL) - Teoria.pdf',
              fgvTip: 'SQL é o líder absoluto de D1 (32/133q)! Cuidado com comparações com NULL (nunca use = NULL, só IS NULL) e WHERE filtrando linhas vs HAVING filtrando grupos.'
            }
          ]
        },
        {
          id: 'bacen-09',
          blockLabel: 'Bloco 09',
          topicTitle: '[D4] Testes de Hipóteses pt. 1 (p-valor, Erros I/II, z e t) + [D1] SQL pt. 2 (JOINs, Subconsultas & Funções)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Estimação, IC e tamanho de amostra (FGV).', curva: 'A', qCount: 24 },
            { id: 'w2', html: '15q D1 (D+1): SQL cláusulas, NULL, GROUP BY/HAVING e conjuntos (FGV).', curva: 'A', qCount: 32 },
            { id: 'w3', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Ideia principal, inferência e pronomes.', curva: 'B', qCount: 12 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Testes de Hipóteses pt. 1:</strong> H0 × H1, uni × bilateral, <strong>p-valor (interpretação exata!), Erro Tipo I (α), Erro Tipo II (β), nível de significância e poder do teste (1-β)</strong>; testes z e t (uma amostra, duas amostras independentes e pareadas).',
              curva: 'A',
              qCount: 26,
              noDrivePdf: true,
              fgvTip: 'Clássico FGV: p-valor NÃO é a probabilidade de H0 ser verdadeira! É P(observar dado tão ou mais extremo | H0 verdadeira).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — SQL pt. 2:</strong> <strong>JOINs (INNER, LEFT, RIGHT, FULL, CROSS, SELF)</strong>, subconsultas correlacionadas (`EXISTS`/`IN`/`ANY`/`ALL`), <strong>funções de texto, data e conversão (`CAST`/`COALESCE`)</strong>, <code>DELETE × TRUNCATE × DROP</code> e integridade (`CASCADE` × `RESTRICT`/`NO ACTION`).',
              curva: 'A',
              qCount: 32,
              driveRef: '01. BD > 06. Modelagem Física (SQL) - Teoria.pdf',
              fgvTip: 'Atenção FGV: NOT IN com NULL na subconsulta retorna ZERO linhas! Prefira NOT EXISTS.'
            }
          ]
        },
        {
          id: 'bacen-10',
          blockLabel: 'Bloco 10',
          topicTitle: '[D4] Testes de Hipóteses pt. 2 (ANOVA, Qui² & Não Paramétricos) + [D1] SQL Avançado (CTEs, Window & Views)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Testes de hipóteses, p-valor, Erros I/II e testes z/t (FGV).', curva: 'A', qCount: 26 },
            { id: 'w2', html: '15q D1 (D+1): JOINs, subconsultas, DELETE×TRUNCATE e CASCADE (FGV).', curva: 'A', qCount: 32 },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Interpretação e inferência.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Testes de Hipóteses pt. 2:</strong> <strong>ANOVA (tabela de variância e estatística F)</strong>, <strong>Qui-quadrado (aderência e independência)</strong> e <strong>Testes Não Paramétricos</strong> (Mann-Whitney, Wilcoxon pareado, Kruskal-Wallis, Kolmogorov-Smirnov/Shapiro-Wilk).',
              curva: 'A',
              qCount: 26,
              noDrivePdf: true,
              fgvTip: 'Decore o par paramétrico ↔ não paramétrico: t indep. ↔ Mann-Whitney | t pareado ↔ Wilcoxon | ANOVA ↔ Kruskal-Wallis.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — SQL Avançado:</strong> <strong>CTEs (`WITH` e CTEs recursivas!)</strong>, <strong>Funções de Janela (`OVER`, `PARTITION BY`, `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `LAG`/`LEAD`)</strong>, <strong>Views (e materializadas), tabelas temporárias, stored procedures e functions</strong>.',
              curva: 'E',
              qCount: 6,
              syncKey: 'bd-sql',
              driveRef: '01. BD > 12. SQL Avançado - Teoria.pdf',
              fgvTip: 'CTEs caíram na CVM 2024 e TCE-SC 2026! Diferencie RANK (pula posições: 1,1,3) × DENSE_RANK (não pula: 1,1,2) × ROW_NUMBER (1,2,3).'
            }
          ]
        },
        {
          id: 'bacen-11',
          blockLabel: 'Bloco 11',
          topicTitle: 'DESCANSO ESTRATÉGICO #1 · Pausa de Recarga Mental',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Sono cheio (8h+), família e consolidar memória antes do Simulado 1.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: máx. 20 min leves lendo o Caderno de Erros no celular).</em>' }
          ]
        },
        {
          id: 'bacen-12',
          blockLabel: 'Bloco 12',
          topicTitle: 'Bloco Estendido: [D4] Testes A/B & Bootstrap + [D1] ACID, Isolamento, Índices & Planos de Execução',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30):</strong> 15q D4 (ANOVA/Qui²/Não Param.) + 15q D1 (CTEs/Window Functions/Views).', curva: 'A', relatedSyncKey: 'bd-sql' },
            { id: 'w2', html: '10q G1 Português + 8q G2 Inglês FGV (ritmo de prova).', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D4 — Experimentos, Testes A/B & Reamostragem:</strong> Desenho de experimentos (randomização, grupo controle), <strong>Testes A/B</strong> (tamanho amostral, MDE, peeking, correção de Bonferroni para múltiplas comparações), <strong>Bootstrap e Jackknife</strong>, comunicação de incertezas.',
              curva: 'E',
              qCount: 4,
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D1 — ACID, Isolamento, Índices & Otimização:</strong> Transações e <strong>ACID</strong>, <strong>níveis de isolamento (dirty/non-repeatable/phantom read)</strong>, bloqueios/deadlock, <strong>RPO × RTO e backup/WAL</strong>; <strong>índices (B-Tree, Hash, Bitmap), particionamento e planos de execução (`EXPLAIN`)</strong>.',
              curva: 'A',
              qCount: 31,
              driveRef: '01. BD > 11. Transações (ACID) - Teoria.pdf',
              fgvTip: 'ACID (16q) + Índices/Planos (15q) = 31q em D1! Decore a matriz de anomalias de isolamento e quando índice piora escrita (INSERT/UPDATE).'
            }
          ]
        },
        {
          id: 'bacen-13',
          blockLabel: 'Bloco 13',
          topicTitle: 'SIMULADO FGV 1 (D4 Base + D1 Base + G1/G2) + DISCURSIVA #1 (Aposta #4: DW/Lakehouse/SCD)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 1 (2h30):</span> 50q FGV (10 G1 + 8 G2 + 18 D4 Base + 14 D1 Base).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #1 (1h30 · 30 linhas à mão):</span> <strong>Aposta #4:</strong> OLTP × DW (Inmon/Kimball) × Lakehouse e Modelo Dimensional com SCD.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> anotar cada pegadinha no <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'bacen-14',
          blockLabel: 'Bloco 14',
          topicTitle: '[D4] Econometria pt. 1 (Regressão Linear Simples & Múltipla / MQO) + [D1] NoSQL & Teorema CAP',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D1 (D+1): ACID, níveis de isolamento, RPO×RTO e índices/planos (FGV).', curva: 'A', qCount: 31 },
            { id: 'w2', html: '10q Revisão Erros do Simulado 1.' },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Norma-padrão.' , curva: 'A', qCount: 33 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Regressão Linear Simples & Múltipla (MQO):</strong> Estimação por MQO, interpretação dos coeficientes (ceteris paribus), <strong>R² vs R² ajustado</strong>, decomposição SQT = SQE + SQR, teste F global vs teste t individual e variáveis dummy.',
              curva: 'A',
              qCount: 21,
              noDrivePdf: true,
              fgvTip: 'Regressão foi discursiva no TJDFT 2022! R² nunca diminui ao adicionar variável — use R² ajustado para comparar modelos.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — NoSQL & Teorema CAP:</strong> Bancos de <strong>documentos (MongoDB), chave-valor (Redis), colunar (Cassandra), grafos (Neo4j), séries temporais (InfluxDB/Timescale), distribuídos e em memória</strong>; <strong>Teorema CAP</strong> (CP × AP) e BASE.',
              curva: 'A',
              qCount: 16,
              syncKey: 'bd-acid-nosql',
              driveRef: '02. Dados > 01. NoSQL + CAP + 11.02 Mongo DB',
              fgvTip: 'FGV descreve um cenário (ex.: rede de fraudes → Grafos/Neo4j; telemetria/sensor → Séries Temporais; cache/sessão → Chave-Valor/Redis) e pede qual banco escolher.'
            }
          ]
        },
        {
          id: 'bacen-15',
          blockLabel: 'Bloco 15',
          topicTitle: '[D4] Econometria pt. 2 (Pressupostos MQO, VIF, Heterocedasticidade & Autocorrelação) + [D1] DW, Data Lake, Lakehouse & Data Mesh',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Regressão Linear Simples e Múltipla / MQO (FGV).', curva: 'A', qCount: 21 },
            { id: 'w2', html: '15q D1 (D+1): NoSQL (MongoDB, Redis, Cassandra, Neo4j) e CAP (FGV).', curva: 'A', qCount: 16, relatedSyncKey: 'bd-acid-nosql' },
            { id: 'w3', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e T/F.', curva: 'A', qCount: 32 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Diagnósticos de Regressão:</strong> Pressupostos clássicos de Gauss-Markov, análise de resíduos, <strong>multicolinearidade (VIF), heterocedasticidade (White/Breusch-Pagan), autocorrelação (Durbin-Watson)</strong> e consequências de cada violação.',
              curva: 'A',
              qCount: 21,
              noDrivePdf: true,
              fgvTip: 'Decore: heterocedasticidade e autocorrelação mantêm MQO NÃO VIESADO, mas tornam os erros-padrão inválidos (testes t/F falham) e perdem eficiência!'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — Arquiteturas Analíticas:</strong> <strong>OLTP × OLAP</strong>, <strong>Data Warehouse (Inmon × Kimball), Data Mart, Data Lake (schema-on-read), Data Lakehouse (ACID sobre Lake), Data Mesh (domínios/dados como produto)</strong> e arquiteturas híbridas/em nuvem.',
              curva: 'B',
              qCount: 9,
              driveRef: '02. Dados > 02. BI · 03. Data Lake',
              fgvTip: 'DW segundo Inmon (orientado a assunto, integrado, variante no tempo, não volátil) caiu na discursiva do MPES 2026!'
            }
          ]
        },
        {
          id: 'bacen-16',
          blockLabel: 'Bloco 16',
          topicTitle: '[D4] Regressão Logística & GLMs + [D1] Modelagem Dimensional (Estrela, Floco, OLAP & SCD 1/2/3)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4 (D+1): Diagnósticos MQO (VIF, heterocedasticidade, autocorrelação) — FGV.', curva: 'A', qCount: 21 },
            { id: 'w2', html: '15q D1 (D+1): OLTP×OLAP, DW, Data Mart, Data Lake, Lakehouse e Data Mesh (FGV).', curva: 'B', qCount: 9 },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Coesão e conectores.', curva: 'B', qCount: 18 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Regressão Logística & GLMs:</strong> Função logística/sigmoide, <strong>chances (odds), razão de chances (odds ratio), log-odds (logit)</strong>, estimação por Máxima Verossimilhança; <strong>Modelos Lineares Generalizados (GLMs)</strong> (família exponencial + função de ligação: Poisson/log, Binomial/logit).',
              curva: 'A',
              qCount: 21,
              noDrivePdf: true,
              fgvTip: 'Regressão Logística tem base forte na FGV; GLMs têm 0q na amostra — foque nos 3 componentes do GLM (aleatório, sistemático, função de ligação).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 — Modelagem Dimensional & SCD:</strong> Tabela fato (granularidade, medidas aditivas/semi/não aditivas) e dimensões; <strong>Esquema Estrela × Floco de Neve</strong>; operações OLAP (drill-down, roll-up, slice, dice, pivot); <strong>Dimensões Lentamente Mutáveis (SCD Tipos 1, 2 e 3)</strong>.',
              curva: 'B',
              qCount: 14,
              driveRef: '02. Dados > 02. Business Intelligence - Teoria.pdf',
              fgvTip: 'Modelo estrela caiu na discursiva da CVM 2024! SCD tem 0q na amostra, mas é clássico: Tipo 1 sobrescreve, Tipo 2 cria nova linha com vigência (mantém histórico!), Tipo 3 nova coluna.'
            }
          ]
        },
        {
          id: 'bacen-17',
          blockLabel: 'Bloco 17',
          topicTitle: '[D4] Dados em Painel (Efeitos Fixos × Aleatórios) + [G4] Ética, Princípios & Conflito de Interesses',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D1 (D+1): Modelagem Dimensional (Estrela/Floco/OLAP/SCD) — FGV.', curva: 'B', qCount: 14 },
            { id: 'w2', html: '10q D4 (D+1): Regressão Logística e GLMs (FGV).', curva: 'A', qCount: 21 },
            { id: 'w3', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Conectores e inferência.', curva: 'A', qCount: 9 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Econometria de Dados em Painel:</strong> Estrutura de painel (unidades × tempo), <strong>Pooled, Efeitos Fixos (FE — controla heterogeneidade não observada constante no tempo) × Efeitos Aleatórios (RE)</strong> e <strong>Teste de Hausman</strong>.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões na amostra FGV — estude de forma objetiva (conceito + quando rejeitar H0 no Hausman → usar Efeitos Fixos).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G4 — Ética no Serviço Público & Conflito de Interesses:</strong> Princípios constitucionais da Adm. Pública (LIMPE), moralidade, interesse público, probidade, integridade e <strong>Lei nº 12.813/2013 (Conflito de Interesses e quarentena de 6 meses)</strong>.',
              curva: 'B',
              qCount: 5,
              syncKey: 'dir-adm-cf'
            }
          ]
        },
        {
          id: 'bacen-18',
          blockLabel: 'Bloco 18',
          topicTitle: '[D4] Séries Temporais (Estacionariedade & ARIMA) + [G4] Improbidade Administrativa (Lei 8.429 pós-2021)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '12q G4 (D+1): Princípios constitucionais, Ética e Conflito de Interesses (FGV).', curva: 'B', qCount: 5 },
            { id: 'w2', html: '15q Revisão D+7 (D1 SQL Avançado + ACID).' },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Tipos textuais e argumentação.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Séries Temporais:</strong> Decomposição (<strong>tendência, sazonalidade, ciclo, ruído branco</strong>), <strong>estacionariedade (fraca/forte, teste ADF de raiz unitária)</strong>, diferenciação, <strong>FAC e FACP</strong>, <strong>modelos AR, MA, ARMA, ARIMA(p,d,q) e cointegração</strong>.',
              curva: 'C',
              qCount: 8,
              noDrivePdf: true,
              fgvTip: 'Baixa incidência histórica geral (8q), mas ganha importância no contexto econômico do BCB. Saiba ler p (AR), d (diferenciações) e q (MA).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G4 — Improbidade Administrativa (Lei 8.429/92 após Lei 14.230/21):</strong> <strong>Exigência de DOLO específico (não existe mais modalidade culposa!)</strong>, arts. 9º (enriquecimento), 10 (prejuízo ao erário) e <strong>11 (rol TAXATIVO!)</strong>, sanções, legitimidade do MP e <strong>prescrição (8 anos / intercorrente 4 anos)</strong>.',
              curva: 'A',
              qCount: 13,
              fgvTip: 'LÍDER de G4 (13/38q = 34%)! A FGV cobra quase sempre o fim da culpa e o rol taxativo do art. 11 trazidos em 2021.'
            }
          ]
        },
        {
          id: 'bacen-19',
          blockLabel: 'Bloco 19',
          topicTitle: 'Bloco Estendido: [D4] Análise de Sobrevivência (KM/Cox) + [G4] Lei Anticorrupção (Lei 12.846/13)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30):</strong> 15q G4 (Improbidade 8.429 pós-2021) + 15q D4 (Séries Temporais + Regressão) — FGV.', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e reescrita).', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D4 — Análise de Sobrevivência:</strong> Tempo até evento (ex.: inadimplência/churn), <strong>dados censurados (censura à direita)</strong>, função de sobrevivência S(t) e risco h(t), estimador não paramétrico de <strong>Kaplan-Meier</strong>, teste log-rank e <strong>Modelo de Riscos Proporcionais de Cox</strong>.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões na amostra FGV — foque nos conceitos essenciais (o que é censura, KM é não paramétrico, Cox assume riscos proporcionais).'
            },
            {
              id: 'h2',
              html: '<strong>Tarde · G4 — Lei Anticorrupção (Lei 12.846/2013):</strong> <strong>Responsabilidade OBJETIVA (administrativa e civil) das Pessoas Jurídicas</strong>, atos lesivos (art. 5º), <strong>multa (0,1% a 20% do faturamento bruto)</strong>, PAR, <strong>Acordo de Leniência (CGU)</strong> e Programas de Integridade.',
              curva: 'A',
              qCount: 8,
              fgvTip: '2º maior tema de G4 (21%): lembre que a responsabilidade da PJ é OBJETIVA (independe de culpa/dolo), enquanto dirigentes respondem subjetivamente.'
            }
          ]
        },
        {
          id: 'bacen-20',
          blockLabel: 'Bloco 20',
          topicTitle: '[D4] Inferência Causal pt. 1 (PSM & DiD) + [G4] Lei 8.112/90 & Responsabilidade Civil do Estado',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G4 (D+1): Lei Anticorrupção 12.846/13 (FGV).', curva: 'A', qCount: 8 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Textos econômicos/técnicos.', curva: 'A', qCount: 18 },
            { id: 'w3', html: '10q Revisão D+7 (D1 NoSQL & Modelagem Dimensional).' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Inferência Causal pt. 1:</strong> Correlação ≠ causalidade, <strong>resultados potenciais/contrafactual (Rubin)</strong>, viés de seleção/confundidores, <strong>Propensity Score Matching (PSM)</strong> e <strong>Diferenças-em-Diferenças (DiD — pressuposto de tendências paralelas!)</strong>.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões históricas FGV, mas novidade forte do Edital e Aposta Discursiva #5! Domine o pressuposto de tendências paralelas do DiD.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G4 — Lei 8.112/90 & Resp. Civil Estado:</strong> Deveres e vedações (arts. 116–117), <strong>independência das instâncias (só vincula absolvição penal por inexistência do fato ou negativa de autoria!)</strong>, penalidades (advertência, suspensão até 90d, demissão art. 132), PAD/Sindicância + <strong>CF art. 37 §6º (resp. objetiva Estado + regresso subjetivo)</strong>.',
              curva: 'A',
              qCount: 12,
              fgvTip: 'Pegadinha clássica FGV: absolvição penal por FALTA DE PROVAS NÃO afasta a punição administrativa!'
            }
          ]
        },
        {
          id: 'bacen-21',
          blockLabel: 'Bloco 21',
          topicTitle: '[D4] Inferência Causal pt. 2 (RDD/Sintético) + Valores Extremos (GEV/Pareto) + [G1] Argumentação FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G4 (D+1): Lei 8.112/90 e Responsabilidade Civil do Estado (FGV).', curva: 'A', qCount: 12 },
            { id: 'w2', html: '10q D4: Revisão geral de Regressão, Testes de Hipóteses e IC.', curva: 'A', qCount: 26 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D4 — Causal pt. 2 & Teoria de Valores Extremos (EVT):</strong> <strong>RDD (Regression Discontinuity — ponto de corte)</strong> e <strong>Synthetic Control</strong>; <strong>EVT</strong>: máximos por bloco → <strong>GEV (Gumbel, Fréchet, Weibull)</strong>; excessos acima de limiar (POT) → <strong>Pareto Generalizada (GPD)</strong> e escolha do limiar.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões na amostra FGV — estude em nível conceitual/aplicado (risco de cauda extrema no SFN) sem perder dias em demonstrações pesadas.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G1 Português FGV — Compreensão, Tipos Textuais & Argumentação:</strong> Estruturação dissertativa/narrativa/descritiva/injuntiva, inferência, pressupostos, subentendidos, ironia e falácias + 15q FGV.',
              curva: 'A',
              qCount: 78,
              fgvTip: 'Interpretação (39q) + Tipos/Argumentação (39q) = 47% de toda prova de Português da FGV!'
            }
          ]
        },
        {
          id: 'bacen-22',
          blockLabel: 'Bloco 22',
          topicTitle: 'DESCANSO ESTRATÉGICO #2 · Fim da Carga Teórica de D4, D1 e G4!',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Recarga total após fechar os dois pesos 10 (D4 + D1) e toda a Legislação (G4).' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-23',
          blockLabel: 'Bloco 23',
          topicTitle: '[G1] Português FGV Completo (Norma-Padrão, Ortografia, Verbos, Reescrita & Coesão)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G1 FGV: Norma-padrão (ortografia oficial, classes, tempos/modos verbais, concordância, regência, crase, colocação pronominal e pontuação).', curva: 'A', qCount: 33 },
            { id: 'w2', html: '15q Revisão D4 & D1 (questões erradas).' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · G1 — Norma-Padrão & Estrutura Morfossintática:</strong> Ortografia, emprego das classes, tempos/modos verbais, coordenação e subordinação, pontuação com valor semântico, concordância, regência, crase e próclise/ênclise/mesóclise.',
              curva: 'A',
              qCount: 33,
              fgvTip: 'Na FGV, gramática quase sempre vem ligada à mudança de sentido (ex.: trocar a vírgula ou o tempo verbal altera o significado?).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G1 — Reescrita, Significação & Coesão:</strong> Reescrita mantendo sentido e formalidade, sinônimos/parônimos/ambiguidade, referenciação (anáfora/catáfora) e valor lógico dos conectores + 15q FGV.',
              curva: 'A',
              qCount: 56
            }
          ]
        },
        {
          id: 'bacen-24',
          blockLabel: 'Bloco 24',
          topicTitle: '[G2] Língua Inglesa FGV Completo (8 pts!) + Revisão Consolidada de D4',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G4: Bateria mista das 3 leis (8.429 pós-2021 + 12.846 + 8.112) — FGV.', curva: 'A', qCount: 29 },
            { id: 'w2', html: '15q G1 Português FGV (Reescrita e coesão).', curva: 'A', qCount: 37 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · G2 — Língua Inglesa FGV (8 pts = 27% dos Gerais!):</strong> Vocabulário em contexto e falsos cognatos (34%), informação explícita True/False (26%), conectores lógicos (17%), ideia principal/inferência (11%), modais e referência pronominal (11%) + 16q cronometradas.',
              curva: 'A',
              qCount: 53,
              syncKey: 'ingles-tecnico',
              fgvTip: 'Bateria cronometrada sem traduzir mentalmente: elimine alternativas que extrapolam o texto (armadilha favorita da FGV em T/F).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · Revisão Consolidada D4:</strong> Montar sua folha de 1 página com fórmulas de D4 (Descritiva, Distribuições, IC, Testes, MQO, ARIMA e resumo conceitual de Painel/Sobrevivência/Causal/EVT).'
            }
          ]
        },
        {
          id: 'bacen-25',
          blockLabel: 'Bloco 25',
          topicTitle: 'Bloco Estendido: Consolidação Fase 1 (D4 + D1 + G1 + G2 + G4)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30):</strong> 25q D4 (misto completo) + 20q D1 (misto completo) — FGV.', curva: 'A' },
            { id: 'w2', html: '15q G4 (Improbidade/12.846/8.112) — FGV.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Tarde · Caderno de Erros Fase 1:</strong> Revisar 100% dos erros anotados de D4, D1 e G4.' },
            { id: 'h2', html: '<strong>Tarde · Treino Cronometrado G1+G2:</strong> 10q Português + 8q Inglês em 50 minutos reais.' }
          ]
        },
        {
          id: 'bacen-26',
          blockLabel: 'Bloco 26',
          topicTitle: 'SIMULADO FGV 2 (D4 Completo + D1 Completo + G1/G2/G4) + DISCURSIVA #2 (Aposta #5: Regressão/DiD)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 2 (2h45):</span> 55q FGV (15 G1/G2/G4 + 22 D4 Completo + 18 D1 Completo).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #2 (1h30 · 30 linhas à mão):</span> <strong>Aposta #5:</strong> Avaliação de impacto de política regulatória (Regressão + DiD + Testes de Hipóteses).' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> atualizar <code>erros_do_dia.md</code>.' }
          ]
        }
      ]
    },

    {
      id: 'bfase-2',
      title: 'FASE 2 — PESO 8 (16 pts Obj + Núcleo Discursiva): #2 D6 ML & IA (11 blocos) + #4 D3 Eng. Dados (5 blocos) + #11 G3 RLM (5 blocos)',
      range: 'Blocos 27 a 44 · Metas 4 meses: D6 (56h) · D3 (36h) · G3 (21h)',
      workColTitle: 'Trabalho & Almoço — Questões FGV (QConcursos)',
      homeColTitle: 'Manhã (05h30) & Noite (19h45) — 1 Fatia por Turno',
      days: [
        {
          id: 'bacen-27',
          blockLabel: 'Bloco 27',
          topicTitle: '[D6] Tipos de Aprendizado, CRISP-DM & KDD + [G3] Contagem e Probabilidade (Líder de RLM!)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q Revisão D+7 (D4 Econometria/Causal + G4 Improbidade).' },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Interpretação.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Tipos de Aprendizado & Metodologias:</strong> <strong>Supervisionado, Não Supervisionado, Semissupervisionado e Reforço</strong>; problemas de classificação, regressão, agrupamento, recomendação e anomalias; <strong>fases do CRISP-DM e KDD</strong>.',
              curva: 'A',
              qCount: 14,
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML + 02.05 Mineração'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G3 RLM — Contagem & Probabilidade:</strong> Princípio Fundamental da Contagem, <strong>permutação, arranjo, combinação</strong>, Princípio da Casa dos Pombos e noções de probabilidade + 12q FGV.',
              curva: 'A',
              qCount: 15,
              fgvTip: 'Empatado em #1 de G3 (20,3%)! Na FGV, Contagem + Aritmética + Porcentagem = ~60% de RLM.'
            }
          ]
        },
        {
          id: 'bacen-28',
          blockLabel: 'Bloco 28',
          topicTitle: '[D6] Preparação de Dados, Feature Engineering & Data Leakage + [G3] Aritmética, Proporção & Medidas',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): Tipos de aprendizado, CRISP-DM e KDD (FGV).', curva: 'A', qCount: 14 },
            { id: 'w2', html: '12q G3 (D+1): Contagem e probabilidade (FGV).', curva: 'A', qCount: 15 },
            { id: 'w3', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e T/F.', curva: 'A', qCount: 32 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Preparação de Dados & Data Leakage:</strong> Divisão treino/validação/teste, <strong>engenharia e seleção de atributos</strong> (filter/wrapper/embedded), codificação (One-Hot, Label, Target Encoding), normalização/padronização e <strong>prevenção de Data Leakage</strong>.',
              curva: 'A',
              qCount: 12,
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML',
              fgvTip: 'Regra de ouro contra Data Leakage: fit() do scaler/imputer SEMPRE só no conjunto de TREINO, e transform() na validação/teste!'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G3 RLM — Aritmética, Proporcionalidade & Medidas:</strong> Números inteiros/racionais/reais, regra de três simples/composta, proporcionalidade direta/inversa e <strong>unidades de medida (comprimento, área, volume, massa e tempo)</strong> + 12q FGV.',
              curva: 'A',
              qCount: 15
            }
          ]
        },
        {
          id: 'bacen-29',
          blockLabel: 'Bloco 29',
          topicTitle: '[D6] Modelos Supervisionados (k-NN, NB, SVM, Árvores & Logística) + [G3] Porcentagem, Juros & Gráficos',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): Preparação de dados, feature engineering e data leakage (FGV).', curva: 'A', qCount: 12 },
            { id: 'w2', html: '12q G3 (D+1): Aritmética, proporcionalidade e medidas (FGV).', curva: 'A', qCount: 15 },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Reescrita e norma.', curva: 'A', qCount: 33 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Algoritmos Supervisionados:</strong> <strong>k-NN</strong> (lazy learner, sensível à escala/maldição da dimensionalidade), <strong>Naive Bayes</strong> (independência condicional), <strong>SVM</strong> (margem máxima, vetores de suporte, kernel trick), <strong>Árvores de Decisão (Entropia, Ganho de Informação e Gini)</strong> e Regressão Linear/Logística.',
              curva: 'A',
              qCount: 14,
              syncKey: 'ia-ml',
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML + 02.05 Mineração',
              fgvTip: 'Ganho de informação/entropia caiu na discursiva da CVM 2024! Saiba calcular entropia de nó binário e diferenciar k-NN × SVM × Árvore.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G3 RLM — Porcentagem, Juros & Gráficos/Tabelas:</strong> Aumentos/descontos sucessivos, juros simples e compostos e <strong>compreensão de dados em gráficos e tabelas</strong> + 12q FGV.',
              curva: 'A',
              qCount: 14,
              fgvTip: 'Variação sucessiva (+20% depois -20% = -4%, não 0%!) é clássico absoluto da FGV.'
            }
          ]
        },
        {
          id: 'bacen-30',
          blockLabel: 'Bloco 30',
          topicTitle: '[D6] Ensembles (Random Forest, Gradient Boosting, XGBoost & LightGBM) + [G3] Lógica Proposicional & Conjuntos',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): Supervisionados (k-NN, NB, SVM, Árvores) — FGV.', curva: 'A', qCount: 14, relatedSyncKey: 'ia-ml' },
            { id: 'w2', html: '12q G3 (D+1): Porcentagem, juros e gráficos/tabelas (FGV).', curva: 'A', qCount: 14 },
            { id: 'w3', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Conectores e pronomes.', curva: 'A', qCount: 9 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Ensembles (Bagging × Boosting):</strong> <strong>Bagging / Random Forest</strong> (paralelo, bootstrap + subconjunto aleatório de features → reduz variância) vs <strong>Boosting / Gradient Boosting / XGBoost / LightGBM</strong> (sequencial corrigindo erros anteriores → reduz viés; regularização e leaf-wise no LightGBM).',
              curva: 'E',
              qCount: 2,
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML',
              fgvTip: 'Apenas 2q antigas na amostra, mas fortíssimo em provas recentes de Dados! Decore: Bagging reduz variância; Boosting reduz viés.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G3 RLM — Lógica Proposicional & Conjuntos:</strong> Proposições, conectivos, tabela-verdade, <strong>equivalências (P→Q ≡ ~Q→~P ≡ ~P∨Q), negações (De Morgan + Quantificadores Todo/Algum/Nenhum + Predicados)</strong> e operações com conjuntos/Venn + 12q FGV.',
              curva: 'A',
              qCount: 10,
              fgvTip: 'Negação de P→Q é P∧~Q ("mantém a 1ª E nega a 2ª")!'
            }
          ]
        },
        {
          id: 'bacen-31',
          blockLabel: 'Bloco 31',
          topicTitle: '[D6] Agrupamento (k-Means/DBSCAN), Associação, Anomalias & Recomendação + [G3] Geometria, Matrizes & Sequências',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '12q D6 (D+1): Ensembles (RF, XGBoost, LightGBM) + Revisão Supervisionados.', curva: 'E', qCount: 2 },
            { id: 'w2', html: '12q G3 (D+1): Lógica proposicional, equivalências, quantificadores e conjuntos (FGV).', curva: 'A', qCount: 10 },
            { id: 'w3', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Interpretação e argumentação.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Não Supervisionado, Anomalias & Recomendação (LÍDER DE D6!):</strong> <strong>k-Means</strong> (centróides, padronização obrigatória, <strong>método do cotovelo e índice de silhueta</strong>), <strong>Agrupamento Hierárquico</strong> (dendrograma), <strong>DBSCAN</strong> (densidade, ruído, formatos não convexos), <strong>Apriori</strong> (suporte, confiança, lift), anomalias (Isolation Forest) e <strong>Sistemas de Recomendação</strong> (filtragem colaborativa × baseada em conteúdo).',
              curva: 'A',
              qCount: 19,
              driveRef: '03. IA/ML > 01. ML + 02.05 Mineração de Dados',
              fgvTip: '19 questões (líder de D6!) e Aposta Discursiva #7 (k-Means + padronização + cotovelo + silhueta caiu no MPES 2026!).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · G3 RLM — Geometria, Plano Cartesiano, Matrizes & Relações:</strong> Ângulos, triângulos, polígonos, perímetro/área, distância no plano cartesiano, problemas matriciais, <strong>relações arbitrárias (verdades/mentiras), raciocínio sequencial, orientação espacial/temporal e calendário</strong> + 12q FGV.',
              curva: 'B',
              qCount: 19
            }
          ]
        },
        {
          id: 'bacen-32',
          blockLabel: 'Bloco 32',
          topicTitle: 'Bloco Estendido: [D6] Validação Cruzada, Regularização L1/L2 & Viés-Variância + PCA/SVD',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30):</strong> 20q D6 (k-Means/DBSCAN/Apriori/Recomendação) + 15q G3 (Geometria/Matrizes/Sequências) — FGV.', curva: 'A', qCount: 19 },
            { id: 'w2', html: '10q Revisão D+7 (D4 + D1 erros críticos).' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D6 — Validação, Hiperparâmetros & Regularização:</strong> <strong>Validação cruzada (k-Fold, Estratificada, Temporal/TimeSeriesSplit)</strong>, Grid/Random/Bayesian Search, <strong>sobreajuste × subajuste, compromisso viés-variância</strong> e <strong>Regularização L1 (Lasso — gera esparsidade/zera pesos) × L2 (Ridge — encolhe pesos)</strong>.',
              curva: 'A',
              qCount: 12,
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML',
              fgvTip: 'Em séries temporais NUNCA faça k-Fold aleatório (vaza futuro no passado!) — use TimeSeriesSplit / walk-forward.'
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D6 — Redução de Dimensionalidade (PCA & SVD):</strong> <strong>PCA</strong> (componentes principais ortogonais, autovetores/autovalores, variância explicada acumulada, <strong>exige padronização prévia!</strong>) e <strong>SVD</strong> + 12q FGV.',
              curva: 'B',
              qCount: 10,
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML'
            }
          ]
        },
        {
          id: 'bacen-33',
          blockLabel: 'Bloco 33',
          topicTitle: '[D6] Métricas (Confusão, Precisão, Recall, F1, ROC/PR-AUC & RMSE) + Explicabilidade (SHAP/LIME)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): Validação cruzada, L1/L2, viés-variância e PCA/SVD (FGV).', curva: 'A', qCount: 12 },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Norma-padrão e coesão.', curva: 'A', qCount: 33 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Métricas & Classes Desbalanceadas:</strong> <strong>Matriz de Confusão, Acurácia, Precisão, Recall (Revocação), Especificidade, F1-Score, ROC-AUC, Curva PR-AUC</strong>; métricas de regressão (<strong>RMSE, MAE, R²</strong>) e técnicas para desbalanceamento (SMOTE, class weights, ajuste de limiar).',
              curva: 'A',
              qCount: 10,
              syncKey: 'ia-estatistica-eval',
              driveRef: '03. IA/ML > 01. ML + 02. Dados > BI/Lake/Gov/Pipeline',
              fgvTip: 'Aposta Discursiva #1 (TJDFT 2022 e TCE-GO 2024)! Em fraude (classe rara), acurácia engana — use PR-AUC, F1, Recall/Precisão e ajuste de threshold.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 — Explicabilidade (SHAP/LIME) & Robustez:</strong> Importância de atributos (permutation importance), <strong>SHAP (valores de Shapley — explicação global e local consistente) × LIME (substituto local linear)</strong>, estabilidade, generalização e mitigação de vieses.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões históricas FGV, mas explícito no edital e Aposta Discursiva #8! Saiba diferenciar SHAP (teoria dos jogos, global+local) × LIME (local).'
            }
          ]
        },
        {
          id: 'bacen-34',
          blockLabel: 'Bloco 34',
          topicTitle: '[D6] Redes Neurais & Deep Learning (CNN, RNN, Backprop, PyTorch) + MLOps/MLflow & Drift',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): Matriz de confusão, Precisão, Recall, F1, ROC/PR-AUC e RMSE (FGV).', curva: 'A', qCount: 10, relatedSyncKey: 'ia-estatistica-eval' },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Leitura rápida (T/F e vocabulário).', curva: 'A', qCount: 18 },
            { id: 'w3', html: '10q G3 RLM (revisão Contagem/Porcentagem).' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Redes Neurais & Deep Learning:</strong> Perceptron/MLP, <strong>funções de ativação (ReLU, Sigmoid, Tanh, Softmax)</strong>, gradiente descendente e <strong>Backpropagation</strong>, vanishing gradient, Dropout, Batch Norm, <strong>CNN (convolução/pooling — visão) × RNN/LSTM (sequências)</strong> e noções de PyTorch.',
              curva: 'A',
              qCount: 17,
              driveRef: '03. IA/ML > 06. Visão Computacional - Teoria.pdf',
              fgvTip: '3º maior assunto de D6 (17q)! Decore Softmax para multiclasse, Sigmoid para binária e ReLU reduzindo vanishing gradient.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 — MLOps, MLflow & Drift:</strong> Ciclo de vida de modelos (rastreamento de experimentos, registro/versionamento no <strong>MLflow</strong>, implantação canary/shadow, monitoramento) e <strong>Data Drift (muda distribuição de X) × Concept Drift (muda relação X→Y)</strong>.',
              curva: 'E',
              qCount: 1,
              noDrivePdf: true,
              fgvTip: 'Drift caiu na CVM 2024 e compõe a Aposta Discursiva #8!'
            }
          ]
        },
        {
          id: 'bacen-35',
          blockLabel: 'Bloco 35',
          topicTitle: '[D6] PLN (TF-IDF, NER, Stemming/Lematização — #1 empatado!) + Transformers & LLMs',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): Deep Learning (ativação, backprop, CNN/RNN) + MLOps/Drift (FGV).', curva: 'A', qCount: 17 },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Reescrita e interpretação.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — PLN Clássico (LÍDER empatado de D6!):</strong> Tokenização, stopwords, <strong>stemming (corte de sufixo) × lematização (forma canônica/dicionário)</strong>, n-gramas, <strong>Bag of Words (BoW), TF-IDF</strong>, classificação de texto, <strong>NER (Reconhecimento de Entidades)</strong> e Word2Vec.',
              curva: 'A',
              qCount: 19,
              driveRef: '03. IA/ML > 02. Processamento de Linguagem Natural (NLP) - Teoria.pdf',
              fgvTip: '19 questões reais! FGV ama cobrar stemming × lematização e o sentido do IDF (penaliza palavras que aparecem em muitos documentos).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 — Transformers & LLMs:</strong> Arquitetura <strong>Transformer (Self-Attention, Multi-Head, Encoder × Decoder)</strong>, tokenização subpalavra (<strong>BPE × WordPiece</strong>), <strong>pré-treinamento × fine-tuning (LoRA/SFT) × alinhamento (RLHF)</strong>, temperatura/top-p e custo/memória de pesos.',
              curva: 'E',
              qCount: 8,
              driveRef: '03. IA/ML > 03. IA Generativa - Teoria.pdf',
              fgvTip: 'Em forte alta (8q em 2024–26)! FGV já cobrou BPE × WordPiece e cálculo de memória dos pesos de um LLM.'
            }
          ]
        },
        {
          id: 'bacen-36',
          blockLabel: 'Bloco 36',
          topicTitle: '[D6] Embeddings, Vetoriais & RAG (4q em 24–26!) + Prompt Engineering & Segurança de IA',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): PLN (TF-IDF/NER/stemming) + Transformers e LLMs (FGV).', curva: 'A', qCount: 19 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e conectores.', curva: 'A', qCount: 18 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Embeddings, Vetoriais & RAG:</strong> <strong>Embeddings densos, similaridade de cosseno</strong>, busca semântica, bancos vetoriais (<strong>HNSW/IVF</strong>); <strong>RAG</strong> (ingestão, chunking, recuperação híbrida, reranking, grounding/geração fundamentada e avaliação de RAG).',
              curva: 'E',
              qCount: 9,
              syncKey: 'ia-agentes-rag',
              driveRef: '03. IA/ML > 05. RAG - Questões.pdf',
              fgvTip: 'Embeddings (5q) + RAG (4q em 2024/2026) = 9q recentes + Aposta Discursiva #2 (TCE-SC 2026)! Domine RAG × Fine-Tuning.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 — Prompts & Segurança de IA:</strong> <strong>Engenharia de Prompts</strong> (in-context learning, few-shot, Chain-of-Thought, structured outputs, critérios de verificação); <strong>alucinações, erros factuais, ataques adversariais, prompt injection, vazamento de dados, guardrails, supervisão humana e verificação independente de código gerado por IA</strong>.',
              curva: 'E',
              qCount: 3,
              syncKey: 'ia-llm-prompts',
              driveRef: '03. IA/ML > 03. IA Generativa + 04. Ética na IA - Teoria.pdf'
            }
          ]
        },
        {
          id: 'bacen-37',
          blockLabel: 'Bloco 37',
          topicTitle: '[D6] Agentes/Multiagentes + IA Multimodal/Difusão/Benchmarks + Esqueletos Discursivas #1 e #2',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D6 (D+1): Embeddings, RAG, Prompt Engineering e Segurança de IA (FGV/TCs 24–26).', curva: 'E', qCount: 9, relatedSyncKey: 'ia-agentes-rag' },
            { id: 'w2', html: '<strong>Almoço · G3 RLM FGV:</strong> 10q mistas (Contagem + Porcentagem + Equivalências).', curva: 'A', qCount: 15 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D6 — Agentes, Multimodal & Avaliação de IA Generativa:</strong> <strong>Agentes de IA</strong> (tool use/function calling, memória curta/longa, planejamento/ReAct, orquestração e sistemas multiagentes); <strong>IA multimodal e modelos de difusão</strong> (nível conceitual); <strong>benchmarks e limitações de avaliação automatizada (LLM-as-a-judge)</strong>.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões na amostra FGV — domínio conceitual limpo para eventuais questões inéditas ou discursiva.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · Revisão D6 + Esqueletos Discursivos:</strong> Revisar caderno de erros de D6 e rascunhar tópicos-chave das Apostas #1 (Fraude/Classes Raras) e #7 (k-Means/Cotovelo/Silhueta).'
            }
          ]
        },
        {
          id: 'bacen-38',
          blockLabel: 'Bloco 38',
          topicTitle: 'DESCANSO ESTRATÉGICO #3 · Todo o Bloco de D6 (ML/IA) + G3 (RLM) Concluído!',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Descanso pleno antes do Simulado 3 e da entrada em Engenharia de Dados (D3).' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-39',
          blockLabel: 'Bloco 39',
          topicTitle: 'SIMULADO FGV 3 (D6 Completo + G3 RLM + Revisão D4/D1) + DISCURSIVA #3 (Apostas #1 e #7)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 3 (3h00):</span> 60q FGV (12 G3 RLM + 8 G1/G2 + 28 D6 Completo + 12 Revisão D4/D1).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #3 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #1 (TOP 1):</strong> Classificador de fraude com classes raras. <strong>Aposta #7:</strong> Segmentação com padronização, k-Means, cotovelo e silhueta.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> atualizar <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'bacen-40',
          blockLabel: 'Bloco 40',
          topicTitle: '[D3] Computação em Nuvem pt. 1 & pt. 2 (Líder de D3: 31% das questões!)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q Revisão Erros Simulado 3 (D6 + G3).' },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Norma-padrão e pontuação.', curva: 'A', qCount: 33 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D3 — Nuvem pt. 1 (Modelos & Arquitetura):</strong> <strong>IaaS × PaaS × SaaS</strong> (modelo de responsabilidade compartilhada!), nuvem pública, privada, híbrida e multicloud, <strong>Multi-AZ (alta disponibilidade) × Multi-Region (DR)</strong>.',
              curva: 'A',
              qCount: 27,
              syncKey: 'cloud-virt',
              driveRef: '13. Outros tópicos > 02. Computação em Nuvem - Teoria.pdf',
              fgvTip: '27 de 87q em D3 (31%)! A FGV cobra muito quem cuida do SO/runtime em IaaS vs PaaS vs SaaS.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D3 — Nuvem pt. 2 (Serverless, Dados & Custos):</strong> Armazenamento (objeto/bloco/arquivo), bancos e serviços analíticos gerenciados, <strong>serverless e cold start</strong>, elasticidade × escalabilidade, custos/FinOps, continuidade, portabilidade e conformidade.',
              curva: 'A',
              qCount: 27,
              driveRef: '13. Outros tópicos > 02. Computação em Nuvem - Teoria.pdf'
            }
          ]
        },
        {
          id: 'bacen-41',
          blockLabel: 'Bloco 41',
          topicTitle: '[D3] Big Data (3Vs), Hadoop/HDFS/YARN/Hive + Apache Spark (Lazy, Shuffle & Skew)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D3 (D+1): Computação em Nuvem (IaaS/PaaS/SaaS, serverless, Multi-AZ) — FGV.', curva: 'A', qCount: 27, relatedSyncKey: 'cloud-virt' },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e T/F.', curva: 'A', qCount: 32 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D3 — Big Data & Ecossistema Hadoop:</strong> Conceito e os <strong>Vs do Big Data</strong> (volume, variedade, velocidade, veracidade, valor); <strong>Hadoop, HDFS (NameNode/DataNode/blocos/replicação), MapReduce, YARN e Apache Hive</strong>.',
              curva: 'A',
              qCount: 23,
              driveRef: '02. Dados > 04. Big Data - Teoria.pdf',
              fgvTip: 'Os 3Vs têm 4q (Curva C), mas o conjunto Spark + Hadoop soma 19q (22% de D3)!'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D3 — Apache Spark (Foco FGV!):</strong> Arquitetura (Driver, Executors, Cluster Manager), <strong>RDD × DataFrame × Dataset, Spark SQL</strong>, <strong>Lazy Evaluation (transformações narrow/wide × ações)</strong>, particionamento, <strong>shuffle (`groupByKey` × `reduceByKey`)</strong> e AQE/data skew.',
              curva: 'A',
              qCount: 19,
              syncKey: 'ia-dl-nlp-bigdata',
              driveRef: '02. Dados > 08. Big Data Avançado - Teoria.pdf',
              fgvTip: 'Clássico FGV: qual operação dispara execução (action: collect/count/save) vs transformação lazy (map/filter), e por que reduceByKey evita shuffle excessivo.'
            }
          ]
        },
        {
          id: 'bacen-42',
          blockLabel: 'Bloco 42',
          topicTitle: '[D3] APIs REST/GraphQL, JSON/XML & Scraping + ETL × ELT & Parquet',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '18q D3 (D+1): Spark (lazy/shuffle/skew) e Hadoop/HDFS/YARN/Hive (FGV).', curva: 'A', qCount: 19 },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Tipos textuais e reescrita.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D3 — APIs & Integração (Fast-Track Dev):</strong> <strong>APIs REST</strong> (métodos, idempotência GET/PUT/DELETE × POST, status 2xx/4xx/5xx, 401×403), <strong>GraphQL</strong> (over/underfetching), formatos <strong>CSV, JSON e XML</strong> e <strong>Web Scraping</strong>.',
              curva: 'A',
              qCount: 15,
              syncKey: 'dev-apis-ed',
              driveRef: '07. Eng. SW > 03. Web Services + 07. Web Scraping'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D3 — ETL × ELT & Formatos Analíticos (Parquet):</strong> Extração, transformação, carga, staging, validação e reconciliação; <strong>ETL vs ELT</strong>; <strong>Apache Parquet</strong> (armazenamento colunar, compressão, predicate pushdown e particionamento de arquivos).',
              curva: 'B',
              qCount: 6,
              driveRef: '02. Dados > 09. Pipeline de Dados - Teoria.pdf',
              fgvTip: 'Parquet tem 0q na amostra FGV, mas é trivial e cai fácil em discursiva de Lakehouse/Spark (colunar = lê só as colunas do SELECT!).'
            }
          ]
        },
        {
          id: 'bacen-43',
          blockLabel: 'Bloco 43',
          topicTitle: '[D3] Streaming, Apache Kafka & Lambda×Kappa + Apache Airflow & CDC',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D3 (D+1): APIs REST/GraphQL, JSON/XML, Scraping e ETL×ELT (FGV).', curva: 'A', qCount: 15, relatedSyncKey: 'dev-apis-ed' },
            { id: 'w2', html: '<strong>Almoço · G3 RLM FGV:</strong> 10q de Aritmética e Porcentagem.', curva: 'A', qCount: 15 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D3 — Streaming & Apache Kafka:</strong> Pipelines em lote vs tempo real/streaming; mensageria pub/sub, filas × tópicos; <strong>Apache Kafka</strong> (brokers, tópicos, <strong>partições, offsets, consumer groups</strong>, retenção) e <strong>Arquiteturas Lambda × Kappa</strong>.',
              curva: 'E',
              qCount: 9,
              driveRef: '07. Eng. SW > 05. Arq. Eventos (+ resumo Kafka)',
              fgvTip: '9q recentes na FGV + Aposta Discursiva #6! No Kafka, ordem só é garantida DENTRO de cada partição.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D3 — Apache Airflow & CDC:</strong> Orquestração, agendamento e dependências; <strong>Apache Airflow</strong> (DAGs, Tasks, Operators, Sensors, XComs, Schedules, Retries, Backfill); <strong>CDC (captura de alterações log-based)</strong>, idempotência e resiliência.',
              curva: 'E',
              qCount: 1,
              driveRef: '02. Dados > 09. Pipeline de Dados (+ resumo Airflow/CDC)',
              fgvTip: 'Caiu na CGE-SP 2025! Saiba o que é idempotência em pipeline (reprocessar o mesmo lote não gera duplicidade!).'
            }
          ]
        },
        {
          id: 'bacen-44',
          blockLabel: 'Bloco 44',
          topicTitle: '[D3] Observabilidade de Pipelines (Logs, Métricas/PromQL, Traces) & DataOps',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D3 (D+1): Kafka, Streaming, Lambda×Kappa, Airflow e CDC (FGV).', curva: 'E', qCount: 9 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Inferência e conectores.', curva: 'A', qCount: 9 },
            { id: 'w3', html: '10q Revisão D+7 (D6 PLN, LLMs & RAG).' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D3 — Observabilidade & DataOps:</strong> 3 pilares (<strong>Logs, Métricas e Traces</strong>), alertas, <strong>Prometheus/Grafana (PromQL e explosão de cardinalidade!)</strong>, repetição/backoff, recuperação, escalabilidade, disponibilidade e <strong>DataOps</strong>.',
              curva: 'E',
              qCount: 6,
              syncKey: 'devops-iac-obs',
              driveRef: '09. DevOps > 01. DevOps/CI-CD (+ resumo Observabilidade/DataOps)',
              fgvTip: 'Observabilidade com PromQL/cardinalidade caiu 6 vezes na FGV em 2025–26! Evite labels de alta cardinalidade (ex.: user_id) em métricas.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · Revisão D3 + Esqueleto Discursivo #6:</strong> 12q de Observabilidade/DataOps + rascunhar tópicos da Aposta #6 (Pipeline Pix: CDC + Kafka + Spark + idempotência + observabilidade).'
            }
          ]
        }
      ]
    },

    {
      id: 'bfase-3',
      title: 'FASE 3 — PESO 6 (24 pts Obj + Discursiva): #6 D8 Projetos/Decisão (5 blocos) + #8 D7 Gov/LGPD/Seg (5 blocos) + #10 D5 BI/EDA (3 blocos) + #12 D2 Prog/R (4 blocos)',
      range: 'Blocos 45 a 65 · Metas 4 meses: D8 (38h) · D7 (26h) · D5 (22h) · D2 (18h)',
      workColTitle: 'Trabalho & Almoço — Questões FGV (QConcursos)',
      homeColTitle: 'Manhã (05h30) & Noite (19h45) — 1 Fatia por Turno',
      days: [
        {
          id: 'bacen-45',
          blockLabel: 'Bloco 45',
          topicTitle: '[D8] Gestão de Projetos pt. 1 & pt. 2 (PMBOK, EAP, Caminho Crítico & CPI/SPI — 45% de D8!)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D3 (D+1): Observabilidade, PromQL e DataOps (FGV).', curva: 'E', qCount: 6, relatedSyncKey: 'devops-iac-obs' },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Interpretação e norma.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D8 — Projetos pt. 1 (PMBOK & EAP):</strong> <strong>PMBOK 6/7</strong> (ciclo de vida, grupos de processos, 12 princípios e 8 domínios de desempenho), termo de abertura, partes interessadas, escopo e <strong>EAP/WBS (regra dos 100%, pacote de trabalho)</strong>.',
              curva: 'A',
              qCount: 41,
              driveRef: '08. Governança > 02. PMBOK 7 (+ Infográfico)',
              fgvTip: 'MAIOR SURPRESA DO RAIO-X: 41 de 91q em D8 (45%!) são Gestão de Projetos — incluindo 2 discursivas no MPES 2026!'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D8 — Projetos pt. 2 (Caminho Crítico & Valor Agregado):</strong> Diagrama de rede (PERT/CPM), <strong>Caminho Crítico e Folga (=0 no crítico!)</strong>, <strong>GVA/EVM: VP, VA, CR, VC=VA-CR, VPR=VA-VP, IDC/CPI=VA/CR, IDP/SPI=VA/VP</strong> + 12 exercícios de cálculo.',
              curva: 'A',
              qCount: 41,
              driveRef: '08. Governança > 02. PMBOK 7',
              fgvTip: 'CPI < 1 = estourou custo; SPI < 1 = atrasado! A FGV cobra continha direta de CPI, SPI e duração do caminho crítico.'
            }
          ]
        },
        {
          id: 'bacen-46',
          blockLabel: 'Bloco 46',
          topicTitle: 'Bloco Estendido: [D8] Scrum/Ágil + Governo Digital + Gerenciamento de Processos (BPM/BPMN)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30):</strong> 25q D8 (PMBOK, EAP, Caminho Crítico e CPI/SPI) — FGV.', curva: 'A', qCount: 41 },
            { id: 'w2', html: '12q G4 (Revisão Leis 8.429/12.846/8.112).', curva: 'A', qCount: 29 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D8 — Scrum/Ágil & Governo Digital:</strong> <strong>Scrum</strong> (PO, Scrum Master, Developers; Product/Sprint Backlog, Incremento; Sprint, Planning, Daily, Review, Retro), Kanban/WIP, Ágil × Preditivo + <strong>Governo Digital (Lei 14.129/21, interoperabilidade/ePING)</strong>.',
              curva: 'A',
              qCount: 47,
              syncKey: 'gov-pmbok-digital',
              driveRef: '04. Ágil > 01. Scrum · 02. Kanban + 13.01 Serviços Públicos Digitais'
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D8 — BPM & BPMN:</strong> Ciclo BPM, mapeamento <strong>AS-IS × TO-BE</strong>, cadeia de valor; <strong>BPMN</strong> (eventos início/intermediário/fim, <strong>gateways exclusivo XOR, inclusivo OR, paralelo AND</strong>, pools/lanes, fluxo de sequência × mensagem).',
              curva: 'A',
              qCount: 8,
              driveRef: '07. Eng. SW > 06. BPM e BPMN - Teoria.pdf',
              fgvTip: 'Pegadinha FGV: linha tracejada com seta aberta = fluxo de MENSAGEM (entre pools diferentes); linha contínua = fluxo de SEQUÊNCIA.'
            }
          ]
        },
        {
          id: 'bacen-47',
          blockLabel: 'Bloco 47',
          topicTitle: '[D8] Administração Pública (Accountability/Governança) + Planejamento Estratégico (BSC/SWOT/OKR)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D8 (D+1): Scrum, Governo Digital e BPM/BPMN (FGV).', curva: 'A', qCount: 14, relatedSyncKey: 'gov-pmbok-digital' },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e T/F.', curva: 'A', qCount: 32 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D8 — Administração Pública & Governança:</strong> Modelos patrimonialista, burocrático e gerencial (<strong>NPM × Governança Pública</strong>), <strong>accountability (horizontal, vertical e societal)</strong>, participação social, <strong>gestão por resultados e geração de valor público</strong>.',
              curva: 'A',
              qCount: 13,
              noDrivePdf: true,
              fgvTip: '2º maior bloco de D8 (13q)! Accountability horizontal = freios/contrapesos entre órgãos (TCU/MP/Judiciário); vertical = eleições/cidadãos.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D8 — Planejamento Estratégico & Indicadores:</strong> Missão/visão/valores, <strong>Matriz SWOT</strong> (forças/fraquezas internas × oportunidades/ameaças externas), <strong>Balanced Scorecard — BSC (4 perspectivas: Financeira, Clientes, Processos Internos, Aprendizado/Crescimento)</strong>, <strong>OKR × KPI</strong> e monitoramento.',
              curva: 'A',
              qCount: 6,
              noDrivePdf: true,
              fgvTip: 'BSC/OKR/KPI já foi discursiva da FGV no TCE-PE!'
            }
          ]
        },
        {
          id: 'bacen-48',
          blockLabel: 'Bloco 48',
          topicTitle: '[D8] Políticas Públicas & Transparência (LAI) + Gestão de Riscos (COSO) & Cultura de Dados',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D8 (D+1): Administração Pública, accountability, BSC, SWOT e OKR (FGV).', curva: 'A', qCount: 19 },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Reescrita e coesão.', curva: 'A', qCount: 37 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D8 — Políticas Públicas & LAI:</strong> Ciclo de políticas públicas (agenda, formulação, implementação, monitoramento, avaliação baseada em evidências), <strong>eficácia (meta) × eficiência (recursos) × efetividade (impacto)</strong>; <strong>LAI (Lei 12.527/11: prazo 20+10 dias; sigilo 25/15/5 anos)</strong> e controle.',
              curva: 'B',
              qCount: 10,
              noDrivePdf: true,
              fgvTip: 'LAI prazos obrigatórios: Ultrassecreta = 25 anos, Secreta = 15 anos, Reservada = 5 anos; resposta em 20 dias (+10 prorrogáveis).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D8 — Gestão de Riscos & Cultura Orientada a Dados:</strong> Risco <strong>inerente × residual</strong>, apetite/tolerância, <strong>COSO ERM e Modelo das 3 Linhas</strong>; <strong>cultura orientada a dados (data-driven), colaboração multidisciplinar e gestão da mudança</strong>.',
              curva: 'C',
              qCount: 3,
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-49',
          blockLabel: 'Bloco 49',
          topicTitle: '[D8] Inteligência de Decisão, Análise Multicritério, Pesquisa Operacional & Contexto BCB',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D8 (D+1): Políticas Públicas, LAI e Gestão de Riscos/COSO (FGV).', curva: 'B', qCount: 10 },
            { id: 'w2', html: '<strong>Almoço · G3 RLM FGV:</strong> 10q de Contagem e Probabilidade.', curva: 'A', qCount: 15 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D8 — Inteligência de Decisão & Multicritério:</strong> Estruturação/decomposição de problemas, tradução de negócio em perguntas analíticas, hipóteses/premissas/restrições; análise de cenários e sensibilidade; <strong>Análise Multicritério (AHP/TOPSIS)</strong>; <strong>análises preditiva e prescritiva</strong>; decisão sob risco e incerteza; priorização de casos de uso e documentação.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões na amostra FGV — ótimo arcabouço conceitual para estruturar respostas da Prova Discursiva!'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D8 — Pesquisa Operacional & Aplicações no BCB:</strong> <strong>PO</strong> (Programação Linear, função objetivo/restrições/Simplex, teoria das filas, simulação Monte Carlo); <strong>uso de dados e IA em supervisão, regulação, fiscalização, riscos, estabilidade financeira e políticas públicas no BCB</strong>.',
              curva: 'B',
              qCount: 4,
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-50',
          blockLabel: 'Bloco 50',
          topicTitle: 'DESCANSO ESTRATÉGICO #4 · D3 e D8 Concluídos!',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Recarga completa antes de entrar em D7 (LGPD, Governança e Segurança).' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-51',
          blockLabel: 'Bloco 51',
          topicTitle: '[D7] LGPD pt. 1 & pt. 2 (Letra da Lei em Casos Práticos — Líder de D7: 24%!)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D8 (D+1): Pesquisa Operacional + Revisão Geral D8 (Projetos/BPMN/LAI).', curva: 'A' },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Interpretação.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D7 — LGPD pt. 1 (Princípios, Bases & Titulares):</strong> Lei 13.709/18 — princípios (art. 6º), dado pessoal/sensível/anonimizado, <strong>10 bases legais (art. 7º) × 8 bases de dado sensível (art. 11 — SEM legítimo interesse!)</strong> e direitos dos titulares (art. 18).',
              curva: 'A',
              qCount: 18,
              syncKey: 'lgpd-base',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 1)',
              fgvTip: '18 de 74q em D7 (24%)! FGV conta um caso concreto e pergunta se a base legal usada é válida (ex.: legítimo interesse em dado sensível = ERRADO!).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D7 — LGPD pt. 2 (Agentes, Incidentes & Sanções):</strong> Controlador × Operador × Encarregado (DPO), compartilhamento, registro de operações, RIPD, comunicação de incidentes à ANPD/titular, responsabilização, Poder Público e sanções (multa até 2% / R$ 50 mi).',
              curva: 'A',
              qCount: 18,
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 2)'
            }
          ]
        },
        {
          id: 'bacen-52',
          blockLabel: 'Bloco 52',
          topicTitle: '[D7] Privacy by Design & Anonimização + Dimensões da Qualidade de Dados',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D7 (D+1): LGPD casos práticos (bases legais, agentes, incidentes, sanções) — FGV.', curva: 'A', qCount: 18, relatedSyncKey: 'lgpd-base' },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e T/F.', curva: 'A', qCount: 32 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D7 — Privacidade & Técnicas de Proteção:</strong> <strong>Privacy by Design e by Default</strong>, necessidade/adequação/minimização; <strong>anonimização (irreversível → fora da LGPD) × pseudonimização (reversível → continua na LGPD!)</strong>, mascaramento, tokenização e proteção em modelos e ambientes de teste.',
              curva: 'C',
              qCount: 4,
              syncKey: 'lgpd-avancado',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 2)',
              fgvTip: 'Distinção obrigatória em objetiva e discursiva: pseudonimização continua sujeita à LGPD!'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D7 — Qualidade de Dados:</strong> <strong>8 dimensões</strong> (exatidão/acurácia, completude, consistência, validade, unicidade, integridade, atualidade, tempestividade); <strong>perfilamento, regras, limpeza, padronização, enriquecimento, reconciliação, causa-raiz, controles e trilhas de auditoria</strong>; qualidade em modelos de IA.',
              curva: 'B',
              qCount: 4,
              driveRef: '02. Dados > 06. Governança e Gestão de Dados - Teoria.pdf'
            }
          ]
        },
        {
          id: 'bacen-53',
          blockLabel: 'Bloco 53',
          topicTitle: 'Bloco Estendido: [D7] Governança (DAMA-DMBOK/MDM) + Governança de Modelos & IA Responsável',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30):</strong> 15q D7 (Anonimização/Privacidade/Qualidade) + 15q Revisão D+7 (D3 Nuvem/Spark/Kafka).', curva: 'B', relatedSyncKey: 'lgpd-avancado' },
            { id: 'w2', html: '12q G1 Português FGV (Norma e reescrita).', curva: 'A', qCount: 33 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D7 — DAMA-DMBOK & Governança de Dados:</strong> Princípios, estruturas e comitês; papéis (<strong>data owner, data steward, custodiante e usuário</strong>); fundamentos do <strong>DAMA-DMBOK</strong>; <strong>dados mestres e de referência (MDM)</strong>, catálogo/glossário/linhagem, ciclo de vida e produtos de dados.',
              curva: 'B',
              qCount: 6,
              driveRef: '02. Dados > 06. Governança e Gestão de Dados - Teoria.pdf',
              fgvTip: 'Aposta Discursiva #3 (caiu no TCE-PA 2024 e CGE-SP 2025)! Data Owner = responde pelo negócio/decisões; Data Steward = execução operacional da qualidade/políticas.'
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D7 — Governança de Modelos & IA Responsável:</strong> <strong>Risco de modelos</strong>, documentação (model cards), validação independente, monitoramento e prestação de contas; <strong>Ética e IA Responsável</strong> (justiça, equidade, não discriminação, transparência, explicabilidade ≠ responsabilidade, supervisão humana, <strong>Avaliação de Impacto Algorítmico</strong>).',
              curva: 'E',
              qCount: 1,
              driveRef: '03. IA/ML > 04. Ética na IA - Teoria.pdf',
              fgvTip: 'IA Responsável ≠ Explicável caiu na RFB 2023; Governança/risco de modelos tem 0q históricas mas compõe a Aposta Discursiva #8.'
            }
          ]
        },
        {
          id: 'bacen-54',
          blockLabel: 'Bloco 54',
          topicTitle: '[D7] Criptografia, Hash & Certificados (OCSP/LCR) + Segurança de APIs, Pipelines, Nuvem & Cadeia',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D7 (D+1): DAMA-DMBOK, Qualidade de Dados e IA Responsável (FGV).', curva: 'B', qCount: 6 },
            { id: 'w2', html: '<strong>Almoço · G3 RLM FGV:</strong> 10q de Lógica e Sequências.', curva: 'A', qCount: 10 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D7 — Segurança Base & Criptografia:</strong> <strong>CIDAN</strong> (confidencialidade, integridade, disponibilidade, autenticidade, não repúdio), classificação da informação; <strong>criptografia simétrica (AES) × assimétrica (RSA/ECC), envelope digital, hash (SHA-256), assinatura digital, certificados (OCSP × LCR)</strong> e gestão de chaves/segredos.',
              curva: 'A',
              qCount: 11,
              syncKey: 'seg-cripto-pki',
              driveRef: '06. Segurança > 01. Segurança da Informação - Teoria.pdf',
              fgvTip: 'Criptografia/PKI foi discursiva no TCE-PA 2024! Assinar = chave PRIVADA do remetente; Cifrar = chave PÚBLICA do destinatário; OCSP = consulta online.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D7 — Segurança em Ambientes de Dados:</strong> Segurança de <strong>APIs, bancos de dados, pipelines, nuvem, repositórios e cadeia de suprimentos (supply chain/SBOM)</strong>.',
              curva: 'A',
              qCount: 8,
              driveRef: '06. Segurança > 01. Segurança da Informação - Teoria.pdf'
            }
          ]
        },
        {
          id: 'bacen-55',
          blockLabel: 'Bloco 55',
          topicTitle: '[D7] IAM, Segregação & Zero Trust (NIST 800-207) + ISO 27001/27002/27005, Continuidade & Incidentes',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D7 (D+1): CIDAN, Criptografia, Hash, OCSP×LCR e Segurança em Nuvem/Pipelines (FGV).', curva: 'A', qCount: 19, relatedSyncKey: 'seg-cripto-pki' },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Conectores e inferência.', curva: 'A', qCount: 9 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D7 — IAM & Zero Trust:</strong> Gestão de identidades e acessos, <strong>RBAC × ABAC, princípio do privilégio mínimo, segregação de funções</strong> e arquitetura <strong>Zero Trust (NIST SP 800-207: nunca confie, sempre verifique)</strong>.',
              curva: 'A',
              qCount: 9,
              driveRef: '06. Segurança > 04. IAM · 05. Zero Trust - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D7 — ISO 27001/27002/27005, Continuidade & Incidentes:</strong> SGSI (<strong>ISO 27001</strong>), controles (<strong>ISO 27002</strong>), riscos (<strong>ISO 27005</strong>), <strong>cópias de segurança, continuidade de negócios (BCP/DRP) e resposta a incidentes</strong>.',
              curva: 'A',
              qCount: 13,
              syncKey: 'seg-iso-iam-zt',
              driveRef: '06. Segurança > 03. Continuidade · 07. ISO 27001/2 · 08. ISO 27005 · 09. Incidentes'
            }
          ]
        },
        {
          id: 'bacen-56',
          blockLabel: 'Bloco 56',
          topicTitle: 'SIMULADO FGV 4 (D3 + D8 + D7 + Gerais) + DISCURSIVA #4 (Apostas #2 RAG+LGPD e #3 DAMA+LGPD)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 4 (3h00):</span> 60q FGV (12 Gerais + 18 D3 + 15 D8 + 15 D7).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #4 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #2:</strong> Assistente LLM+RAG com guardrails e LGPD. <strong>Aposta #3:</strong> Governança/DAMA-DMBOK, qualidade de dados e LGPD.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> atualizar <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'bacen-57',
          blockLabel: 'Bloco 57',
          topicTitle: '[D5] Análise Exploratória — EDA (Líder de D5: 38,5%!) + Hipóteses Analíticas & KPIs',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D7 (D+1): IAM, Zero Trust, ISO 27001/2/5 e Incidentes (FGV).', curva: 'A', qCount: 22, relatedSyncKey: 'seg-iso-iam-zt' },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Interpretação e argumentação.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D5 — Análise Exploratória (EDA — #1 de D5!):</strong> Distribuições, padrões, tendências, segmentações, anomalias e análise temporal; tratamento de <strong>valores ausentes (MCAR/MAR/MNAR), extremos/outliers (IQR/Z-score), inválidos e duplicados</strong>; <strong>normalização Min-Max × padronização Z-Score</strong> e discretização.',
              curva: 'A',
              qCount: 10,
              noDrivePdf: true,
              fgvTip: '10 de 26q em D5 (38,5%) e cálculo de Min-Max × Z-Score caiu na discursiva da CVM 2024! Lembre que Min-Max é muito sensível a outliers.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D5 — Hipóteses Analíticas & KPIs:</strong> Formulação e verificação de hipóteses analíticas; construção e validação de <strong>indicadores e KPIs de resultado, processo, risco, eficácia, eficiência e efetividade</strong>.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões históricas FGV — estude de forma prática (como escolher KPI certo sem métrica de vaidade).'
            }
          ]
        },
        {
          id: 'bacen-58',
          blockLabel: 'Bloco 58',
          topicTitle: '[D5] Percepção Visual (Gestalt), Gráficos & Storytelling + Ferramentas BI & Painéis',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D5 (D+1): EDA (ausentes, outliers, Min-Max×Z-Score) — FGV.', curva: 'A', qCount: 10 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e T/F.', curva: 'A', qCount: 32 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D5 — Visualização & Storytelling:</strong> <strong>Princípios Gestalt</strong> (proximidade, semelhança, fechamento), <strong>seleção de gráficos</strong> (estatísticos, temporais e <strong>geográficos</strong>), escalas/eixos (evitar eixo Y truncado em barras!), cores/acessibilidade (daltonismo), prevenção de distorções, <strong>Storytelling com dados</strong> e comunicação de riscos/incertezas.',
              curva: 'A',
              qCount: 5,
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Noite · D5 — Conceitos de BI, Ferramentas & Tipos de Painéis:</strong> Self-service BI, <strong>Superset, Metabase, Excel e Power Query</strong>; <strong>painéis operacionais, táticos, executivos e estratégicos</strong>, interatividade/filtros/detalhamento (drill-through), <strong>carga cognitiva</strong> e avaliação crítica de produtos analíticos.',
              curva: 'A',
              qCount: 7,
              driveRef: '02. Dados > 02. Business Intelligence - Teoria.pdf'
            }
          ]
        },
        {
          id: 'bacen-59',
          blockLabel: 'Bloco 59',
          topicTitle: '[D5] Power BI & DAX (Medidas, Colunas Calculadas, CALCULATE & Time Intelligence)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D5 (D+1): Visualização/Gestalt, Storytelling e Ferramentas BI (FGV).', curva: 'A', qCount: 11 },
            { id: 'w2', html: '<strong>Almoço · G3 RLM FGV:</strong> 10q de Porcentagem e Proporcionalidade.', curva: 'A', qCount: 15 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D5 — Power BI:</strong> Modelagem em estrela no Power BI, relacionamentos (cardinalidade/direção de filtro), visuais, filtros/segmentação e publicação no Power BI Service.',
              curva: 'B',
              qCount: 4,
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Noite · D5 — DAX:</strong> <strong>Medidas (contexto de filtro, dinâmicas) × Colunas Calculadas (contexto de linha, consomem RAM)</strong>; <strong><code>SUM</code> × <code>SUMX</code>, <code>CALCULATE</code>, <code>FILTER</code>, <code>ALL</code>, <code>RELATED</code> e Time Intelligence (`TOTALYTD`/`SAMEPERIODLASTYEAR`)</strong>.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões históricas FGV, mas explícito no edital! Decore: SUM soma coluna; SUMX itera linha a linha; CALCULATE altera o contexto de filtro.'
            }
          ]
        },
        {
          id: 'bacen-60',
          blockLabel: 'Bloco 60',
          topicTitle: 'Bloco Estendido: [D2] Python Puro, POO/Funcional & Stack Dados (pandas, NumPy, SciPy, statsmodels, sklearn)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (2h30):</strong> 20q D2 Fast-Track Python (saída de código Python puro + pandas/NumPy/sklearn) — FGV.', curva: 'A', qCount: 26 },
            { id: 'w2', html: '10q D5 (Power BI) + 10q G1 Português FGV.', curva: 'B', qCount: 4 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D2 — Python Puro, POO & Funcional (Fast-Track Dev):</strong> Estruturas de dados (list/dict/set/tuple), compreensão de listas, funções/módulos/pacotes, <strong>POO e Programação Funcional (`map`/`filter`/`lambda`)</strong>, arquivos, consumo de APIs, exceções, depuração e otimização.',
              curva: 'A',
              qCount: 17,
              driveRef: '05. Programação > 02. Python - Teoria.pdf',
              fgvTip: 'Python puro tem 12q (e discursiva TCE-PA 2024 & TJDFT 2022); POO/Funcional tem 5q (Curva C).'
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D2 — Python Stack Dados:</strong> <strong><code>pandas</code> (`groupby`, `iloc`×`loc`, `merge`×`concat`, `dropna`/`fillna`, `inplace`), <code>NumPy</code> (broadcasting/slicing), <code>SciPy</code>, <code>statsmodels</code> e <code>scikit-learn</code> (`fit`×`transform`, `Pipeline`)</strong>.',
              curva: 'A',
              qCount: 14,
              driveRef: '05. Programação > 05. NumPy · 06. Pandas · 07. Matplotlib',
              fgvTip: '14q (líder empatado de D2)! FGV dá um trecho de código pandas/NumPy e pede a saída exata — atenção a iloc (posição, exclusivo no fim) × loc (rótulo, inclusivo!).'
            }
          ]
        },
        {
          id: 'bacen-61',
          blockLabel: 'Bloco 61',
          topicTitle: '[D2] Linguagem R Completa (tidyverse, data.table, ggplot2, Shiny & ML — Lacuna Crítica de Dev!)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D2 (D+1): Python puro e pandas/NumPy/sklearn (FGV).', curva: 'A', qCount: 26 },
            { id: 'w2', html: '<strong>Almoço · G2 Inglês FGV:</strong> 8q de Vocabulário e conectores.', curva: 'A', qCount: 18 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D2 — R pt. 1 (Base & Manipulação):</strong> Tipos/vetores/fatores/listas/data.frames (<strong>índice começa em 1!</strong>), <strong><code>tidyverse</code> (`dplyr`: filter, select, mutate, group_by, summarise, pipe `%>%`/`|>`; `tidyr`: pivot_longer/wider; `readr`; `purrr`)</strong> e <strong><code>data.table</code> (`DT[i, j, by]`)</strong>.',
              curva: 'A',
              qCount: 12,
              driveRef: '05. Programação > 03. Linguagem R - Teoria.pdf',
              fgvTip: 'R EMPATA com Python puro na FGV (12q cada)! Invista atenção real aqui porque costuma ser a maior lacuna de quem vem de Dev.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D2 — R pt. 2 (Visualização, Shiny & Modelagem):</strong> <strong><code>ggplot2</code></strong> (gramática de gráficos: `aes()`, `geom_*()`, `facet_wrap`/`facet_grid`), <strong><code>Shiny</code> (`ui`/`server`, `reactive` × `observe` × `eventReactive`)</strong>, arquivos/APIs/exceções + noções de <strong><code>caret</code>, <code>tidymodels</code>, <code>forecast</code>, <code>survival</code> e <code>mlr3</code></strong>.',
              curva: 'A',
              qCount: 12,
              syncKey: 'dev-linguagens',
              driveRef: '05. Programação > 03. Linguagem R - Teoria.pdf',
              fgvTip: 'FGV já cobrou Shiny: reactive() retorna valor com cache (lazy); observe() executa efeito colateral sem retorno; eventReactive() só dispara no evento!'
            }
          ]
        },
        {
          id: 'bacen-62',
          blockLabel: 'Bloco 62',
          topicTitle: '[D2] Docker & Kubernetes (14q!) + Git, CI/CD, IaC & Algoritmos/Complexidade',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D2 (D+1): Linguagem R (dplyr, tidyr, data.table, ggplot2, Shiny) — FGV.', curva: 'A', qCount: 12, relatedSyncKey: 'dev-linguagens' },
            { id: 'w2', html: '<strong>Almoço · G1 Português FGV:</strong> 10q de Interpretação e reescrita.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D2 — Docker & Kubernetes (Fast-Track Dev):</strong> <strong>Docker</strong> (imagens/layers, `COPY`×`ADD`, `CMD`×`ENTRYPOINT`, volumes, redes); <strong>Kubernetes</strong> (Pods, Deployments, Services, Ingress, <strong><code>livenessProbe</code> × <code>readinessProbe</code>, <code>kube-proxy</code></strong>).',
              curva: 'A',
              qCount: 14,
              syncKey: 'devops-k8s-cicd',
              driveRef: '09. DevOps > 02. Docker · 03. Kubernetes',
              fgvTip: 'Empatado em #1 de D2 (14q)! livenessProbe falha → reinicia o container; readinessProbe falha → remove o Pod do tráfego do Service.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D2 — Git, CI/CD & Algoritmos/ED:</strong> <strong>Git</strong> (commits, branches, merge × rebase, PR, code review, conflitos, <strong><code>git reset</code> × <code>git revert</code></strong>), CI/CD e IaC; <strong>algoritmos, complexidade Big-O, busca (binária O(log n)), ordenação e hashing</strong>.',
              curva: 'B',
              qCount: 13,
              driveRef: '05.08 Git + 09.01 DevOps/CI-CD'
            }
          ]
        },
        {
          id: 'bacen-63',
          blockLabel: 'Bloco 63',
          topicTitle: '[D2] Testes (TDD/pytest/Qualidade de Dados) + Reprodutibilidade, Ambientes & Notebooks',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D2 (D+1): Docker/K8s, Git, CI/CD e Algoritmos/Hashing (FGV).', curva: 'A', qCount: 14, relatedSyncKey: 'devops-k8s-cicd' },
            { id: 'w2', html: '<strong>Almoço · G4 Legislação FGV:</strong> 10q de Revisão (8.429, 12.846 e 8.112).', curva: 'A', qCount: 29 }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Manhã · D2 — Testes & Qualidade:</strong> <strong>Testes unitários, de integração, regressão e testes de qualidade de dados</strong> (Great Expectations/asserções de schema/distribuição), <strong>TDD</strong> (Red-Green-Refactor), mocks/fixtures e `pytest`.',
              curva: 'A',
              qCount: 10,
              syncKey: 'engsw-testes-uml',
              driveRef: '07. Eng. SW > 02. Testes de Software - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D2 — Reprodutibilidade & Organização:</strong> <strong>Ambientes virtuais (`venv`/`conda`), fixação de dependências (`requirements.txt`/`lockfiles`), notebooks vs scripts modulares</strong>, sementes aleatórias (`random_state`), organização e documentação de projetos.',
              curva: 'N',
              qCount: 0,
              noDrivePdf: true,
              fgvTip: '0 questões históricas FGV — conceito direto e excelente ponto extra em discursivas de ML/engenharia.'
            }
          ]
        },
        {
          id: 'bacen-64',
          blockLabel: 'Bloco 64',
          topicTitle: 'DESCANSO ESTRATÉGICO #5 · 100% DO EDITAL COBERTO! Recarga antes do 1º Simulado Completo (90q)',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Você fechou 100% das 12 disciplinas do Edital! Descanse bem para a simulação real de 9 horas.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-65',
          blockLabel: 'Bloco 65',
          topicTitle: 'SIMULADO FGV 5 COMPLETO (90q 5h + 2 Discursivas 4h — Apostas #6 e #8) + Diagnóstico (<65%)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 5 COMPLETO (Manhã 5h reais):</span> 90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #5 (Tarde 4h reais) + Diagnóstico:</span> <strong>Aposta #6:</strong> Pipeline batch/streaming Pix (CDC/Kafka/Spark/Observabilidade). <strong>Aposta #8:</strong> Modelo em produção (Drift/SHAP/risco/supervisão) + anotar suas <strong>3 piores matérias (&lt;65%)</strong> na aba Simulados!' }
          ]
        }
      ]
    },

    {
      id: 'bfase-4',
      title: 'FASE 4 — RETA FINAL & SEMANA DE OURO (Rumo a 11/04/2027): Baterias por Ranking + Ataque Cirúrgico + Simulado Final',
      range: 'Blocos 66 a 84 + Prova · Revisão de Alta Velocidade',
      workColTitle: 'Trabalho & Almoço — Baterias FGV & Erros',
      homeColTitle: 'Manhã & Noite — Revisão Ativa & Blindagem Discursiva',
      days: [
        {
          id: 'bacen-66',
          blockLabel: 'Bloco 66',
          topicTitle: 'Revisão #1 D4 Estatística (Descritiva, Distribuições, IC & Testes) + G1 Português',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — D4 Estatística:</strong> Distribuições (57q), Descritiva (28q), Testes/p-valor (26q) e IC/Amostra (24q).', curva: 'A', qCount: 135 },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e Argumentação).', curva: 'A', qCount: 78 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D4 pt. 1:</strong> Reler folha de fórmulas e refazer só as questões que errou em Distribuições e Testes.' },
            { id: 'h2', html: '<strong>Noite · Caderno de Erros:</strong> Atualizar regras-chave de Estatística e Português.' }
          ]
        },
        {
          id: 'bacen-67',
          blockLabel: 'Bloco 67',
          topicTitle: 'Revisão #1 D4 Econometria & Inferência (Regressão, Painel, ARIMA, Causal, EVT) + G2 Inglês',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — D4 Econometria:</strong> Regressão/MQO/Logística (21q), Bayes (19q), Amostragem (10q), ARIMA (8q) e Testes A/B.', curva: 'A', qCount: 58 },
            { id: 'w2', html: '10q G2 Inglês FGV (Vocabulário, T/F e Conectores).', curva: 'A', qCount: 41 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D4 pt. 2:</strong> Diagnósticos MQO (VIF/heterocedasticidade/autocorrelação), Hausman, Kaplan-Meier/Cox, DiD/PSM/RDD e GEV/GPD.' },
            { id: 'h2', html: '<strong>Noite · Esqueleto Discursivo (20 min):</strong> Revisar Aposta #5 (Regressão + DiD + Hipóteses).' }
          ]
        },
        {
          id: 'bacen-68',
          blockLabel: 'Bloco 68',
          topicTitle: 'Revisão #2 D6 ML Clássico (Agrupamento, Supervisionados, Validação, Métricas, Ensembles & PCA)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — D6 ML Clássico:</strong> k-Means/DBSCAN/Apriori (19q), Supervisionados (14q), CRISP-DM (14q), Validação/L1-L2 (12q), Métricas (10q) e PCA (10q).', curva: 'A', qCount: 79 },
            { id: 'w2', html: '10q G3 RLM FGV (Contagem e Porcentagem).', curva: 'A', qCount: 29 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D6 pt. 1:</strong> Tabela comparativa de algoritmos, leakage, L1×L2, PR-AUC/F1 em classes raras e k-Means/cotovelo/silhueta.' },
            { id: 'h2', html: '<strong>Noite · Esqueletos Discursivos (25 min):</strong> Revisar Apostas #1 (Fraude) e #7 (Segmentação k-Means).' }
          ]
        },
        {
          id: 'bacen-69',
          blockLabel: 'Bloco 69',
          topicTitle: 'Revisão #2 D6 DL, PLN, LLMs, RAG, MLOps & SHAP',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — D6 Moderno:</strong> PLN/TF-IDF/NER (19q), Deep Learning (17q), LLMs/Transformers (8q), Embeddings/RAG (9q), Guardrails e Drift.', curva: 'A', qCount: 53 },
            { id: 'w2', html: '10q G1 Português FGV (Norma-padrão e reescrita).', curva: 'A', qCount: 52 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D6 pt. 2:</strong> Stemming×lematização, ativação/CNN/RNN, BPE×WordPiece, RAG×Fine-Tuning, Drift e SHAP×LIME.' },
            { id: 'h2', html: '<strong>Noite · Esqueletos Discursivos (25 min):</strong> Revisar Apostas #2 (LLM+RAG+LGPD) e #8 (Drift/SHAP/Risco de Modelo).' }
          ]
        },
        {
          id: 'bacen-70',
          blockLabel: 'Bloco 70',
          topicTitle: 'Revisão #3 D1 Bancos de Dados, SQL Avançado, ACID, NoSQL & Dimensional/SCD',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — D1 Completo:</strong> SQL (32q), ER/Normalização (18q), ACID (16q), NoSQL/CAP (16q), Índices (15q), Dimensional (14q) e CTEs/Window (6q).', curva: 'A', qCount: 117 },
            { id: 'w2', html: '10q G2 Inglês FGV.', curva: 'A', qCount: 53 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D1:</strong> Pegadinhas SQL (NULL/HAVING/RANK/CTEs), 1FN–BCNF, isolamento ACID, NoSQL, DW×Lakehouse e SCD 1/2/3.' },
            { id: 'h2', html: '<strong>Noite · Esqueleto Discursivo (20 min):</strong> Revisar Aposta #4 (Arquitetura Analítica + Modelo Dimensional/SCD).' }
          ]
        },
        {
          id: 'bacen-71',
          blockLabel: 'Bloco 71',
          topicTitle: 'Revisão #4 D3 Engenharia de Dados (Nuvem, Spark/Hadoop, APIs, Kafka, Airflow & Observabilidade)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — D3 Completo:</strong> Nuvem (27q), Spark/Hadoop (19q), APIs (15q), Kafka/Lambda-Kappa (9q), Observabilidade/PromQL (6q) e ETL/ELT/Airflow.', curva: 'A', qCount: 76 },
            { id: 'w2', html: '10q G4 Legislação FGV (Improbidade 8.429, 12.846 e 8.112).', curva: 'A', qCount: 29 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D3:</strong> Responsabilidade compartilhada, serverless, Spark lazy/shuffle/skew, REST×GraphQL, Kafka partições, Airflow/CDC e PromQL.' },
            { id: 'h2', html: '<strong>Noite · Esqueleto Discursivo (20 min):</strong> Revisar Aposta #6 (Pipeline CDC + Kafka + Spark + Idempotência + Observabilidade).' }
          ]
        },
        {
          id: 'bacen-72',
          blockLabel: 'Bloco 72',
          topicTitle: 'Bloco Estendido — ATAQUE CIRÚRGICO #1: 60q FGV nas suas 3 Piores Matérias do Simulado 5!',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (3h) · Ataque Cirúrgico: 60q FGV filtradas EXCLUSIVAMENTE nas suas 3 piores disciplinas (&lt;65%) do Simulado 5!</strong>', curva: 'A' },
            { id: 'w2', html: '12q G1 Português + 8q G2 Inglês FGV (ritmo de prova).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Tarde · Fechar Lacunas:</strong> Corrigir cada erro do ataque cirúrgico voltando na teoria só onde errou.' },
            { id: 'h2', html: '<strong>Tarde · Consolidar Erros:</strong> Atualizar as 20 frases mais críticas no <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'bacen-73',
          blockLabel: 'Bloco 73',
          topicTitle: 'Revisão #6 D8 Projetos (PMBOK/Scrum/EAP/CPI-SPI — 45%!), BPMN, Adm. Pública, BSC & LAI',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — D8 Completo:</strong> Gestão de Projetos (41q), Adm. Pública (13q), BPMN (8q), BSC/SWOT/OKR (6q), Gov Digital (6q), Políticas Públicas (5q), LAI (5q) e PO (4q).', curva: 'A', qCount: 88 },
            { id: 'w2', html: '10q G3 RLM FGV (Aritmética e Lógica).', curva: 'A', qCount: 25 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D8:</strong> Contas rápidas de Caminho Crítico e CPI/SPI, Scrum, gateways BPMN, accountability, BSC e prazos LAI (25/15/5).' },
            { id: 'h2', html: '<strong>Noite · Esqueleto Reserva (20 min):</strong> EAP/Caminho Crítico (MPES 2026) e BSC/OKR/KPI (TCE-PE).' }
          ]
        },
        {
          id: 'bacen-74',
          blockLabel: 'Bloco 74',
          topicTitle: 'Revisão #8 D7 Governança, LGPD, Criptografia, IAM/Zero Trust, ISO 27001/2/5 & DAMA-DMBOK',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — D7 Completo:</strong> LGPD (18q), Cripto/OCSP (11q), IAM/Zero Trust (9q), CID/Nuvem (8q), ISO 27001/2/5 (8q), DAMA (6q), Incidentes (5q), Qualidade (4q) e Anonimização (4q).', curva: 'A', qCount: 73 },
            { id: 'w2', html: '10q G1 Português FGV.', curva: 'A', qCount: 39 }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão Ativa D7:</strong> Bases LGPD (art. 7º×11), Anonimização×Pseudonimização, OCSP×LCR, Zero Trust, ISO 27001/2/5, DAMA owner×steward e 8 dimensões da qualidade.' },
            { id: 'h2', html: '<strong>Noite · Esqueleto Discursivo (20 min):</strong> Revisar Aposta #3 (Governança/DAMA/Qualidade/LGPD).' }
          ]
        },
        {
          id: 'bacen-75',
          blockLabel: 'Bloco 75',
          topicTitle: 'Revisão #9 G4 (8.429/12.846/8.112) + #10 D5 (EDA/BI/DAX) + #11 G3 (RLM) + #12 D2 (R/Pandas/K8s)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — D5 & D2:</strong> EDA (Min-Max×Z-Score), BI/Gestalt/Power BI + R (dplyr/ggplot2/Shiny), Pandas, Docker/K8s e TDD.', curva: 'A' },
            { id: 'w2', html: '<strong>15q FGV — G4 & G3:</strong> Improbidade pós-2021, 12.846, 8.112 + RLM Contagem/Porcentagem/Equivalências.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Cola Mental D2 & D5:</strong> R (índice 1, dplyr, ggplot2, Shiny reactive×observe) vs Pandas (`iloc`×`loc`); DAX (`SUM`×`SUMX`, `CALCULATE`); K8s (`liveness`×`readiness`).' },
            { id: 'h2', html: '<strong>Noite · Quadro-Resumo G4:</strong> Dolo LIA × Resp. Objetiva LAC × PAD/Independência 8.112.' }
          ]
        },
        {
          id: 'bacen-76',
          blockLabel: 'Bloco 76',
          topicTitle: 'Oficina de Blindagem Discursiva (40 pts!): Todas as 8 Apostas Auditadas no Padrão 30 Linhas',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q "Questões FGV que Errei" (foco nos erros reincidentes de todas as disciplinas).' },
            { id: 'w2', html: '10q G2 Inglês FGV (velocidade).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Revisão das 8 Apostas Discursivas:</strong> Reler seus textos corrigidos dos Simulados 1–5 e montar 1 ficha-esqueleto por aposta (Fraude, RAG+LGPD, DAMA+LGPD, DW/SCD, Regressão/DiD, Pipeline Kafka/Spark, k-Means/Silhueta, Drift/SHAP).' },
            { id: 'h2', html: '<strong>Noite · Treino Rápido:</strong> Escrever 1 resposta inédita de 30 linhas cronometrada em 55 minutos (caneta azul/preta!).' }
          ]
        },
        {
          id: 'bacen-77',
          blockLabel: 'Bloco 77',
          topicTitle: 'DESCANSO ESTRATÉGICO #6 · Recarga antes do Ensaio Geral Final',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Sono cheio e descanso antes do Simulado Final de 9 horas.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-78',
          blockLabel: 'Bloco 78',
          topicTitle: 'SIMULADO FINAL GERAL FGV (90q 5h + 2 Discursivas Inéditas 4h) + Caderno Definitivo',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FINAL GERAL FGV (Manhã 5h reais):</span> 90q no peso EXATO (30 Gerais + 60 Específicas, cartão-resposta, sem celular!).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FINAL (Tarde 4h reais) + Consolidação:</span> 2 questões inéditas × 30 linhas + fechar o <strong>Caderno de Erros definitivo</strong> para a Semana de Ouro.' }
          ]
        },
        {
          id: 'bacen-79',
          blockLabel: 'Bloco 79',
          topicTitle: 'Semana de Ouro · Dia 1: Só Curva A — #1 D4 Estatística & Econometria + Erros G1',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros D4 (Distribuições, Descritiva, Testes/p-valor, IC e Regressão).', curva: 'A' },
            { id: 'w2', html: '10q G1 Português FGV (Interpretação e Reescrita).', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Folha Final D4:</strong> Revisar fórmulas-chave, tabela de testes paramétricos/não paramétricos e diagnósticos MQO.' },
            { id: 'h2', html: '<strong>Noite · Conceitos Rápidos:</strong> 20 min em Painel/Hausman, ARIMA, KM/Cox, DiD/PSM/RDD e GEV/GPD.' }
          ]
        },
        {
          id: 'bacen-80',
          blockLabel: 'Bloco 80',
          topicTitle: 'Semana de Ouro · Dia 2: Só Curva A — #2 D6 ML, PLN, DL + Emergentes RAG/Drift/SHAP + Erros G2',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros D6 (Agrupamento, PLN, DL, Supervisionados, Validação/L1-L2, Métricas, LLMs/RAG).', curva: 'A' },
            { id: 'w2', html: '10q G2 Inglês FGV (leitura rápida).', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Folha Final D6:</strong> Algoritmos, PR-AUC/F1/limiar, k-Means/silhueta, TF-IDF, BPE×WordPiece, RAG/Guardrails, Drift e SHAP.' },
            { id: 'h2', html: '<strong>Noite · Discursiva:</strong> Reler os 4 esqueletos discursivos de D6 (#1, #2, #7, #8).' }
          ]
        },
        {
          id: 'bacen-81',
          blockLabel: 'Bloco 81',
          topicTitle: 'Semana de Ouro · Dia 3: Só Curva A — #3 D1 BD/SQL + #4 D3 Eng. de Dados',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros D1 (SQL/NULL/HAVING/CTEs/Window, ER/Norm, ACID, NoSQL, Índices) + D3 (Nuvem, Spark, APIs, Kafka, PromQL).', curva: 'A' },
            { id: 'w2', html: '10q G3 RLM FGV (Contagem, Porcentagem e Equivalências).', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Folha Final D1:</strong> Pegadinhas SQL, 1FN–BCNF, isolamento ACID, NoSQL/CAP, Estrela/Floco/SCD e Lakehouse.' },
            { id: 'h2', html: '<strong>Noite · Folha Final D3:</strong> Nuvem (31%!), Spark lazy/shuffle/skew (22%!), REST/GraphQL, Kafka, Airflow/CDC e PromQL.' }
          ]
        },
        {
          id: 'bacen-82',
          blockLabel: 'Bloco 82',
          topicTitle: 'Semana de Ouro · Dia 4: Só Curva A — #6 D8 Projetos/BPMN/Adm.Pub + #8 D7 LGPD/Cripto/IAM/ISO/DAMA',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros D8 (PMBOK/Scrum/EAP/CPI-SPI, Adm.Pub, BPMN, BSC, LAI) + D7 (LGPD, Cripto/OCSP, IAM/ZT, ISO, DAMA).', curva: 'A' },
            { id: 'w2', html: '10q G1 Português FGV.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Folha Final D8:</strong> EAP 100%, Caminho Crítico, CPI/SPI, Scrum, gateways BPMN, BSC/OKR e LAI (25/15/5).' },
            { id: 'h2', html: '<strong>Noite · Folha Final D7:</strong> LGPD arts. 7º/11/18, Anonimização×Pseudonimização, OCSP×LCR, Zero Trust, ISO 27001/2/5 e DAMA.' }
          ]
        },
        {
          id: 'bacen-83',
          blockLabel: 'Bloco 83',
          topicTitle: 'Semana de Ouro · Dia 5: Fechamento Expresso — #9 G4 + #10 D5 + #11 G3 + #12 D2',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros G4 (8.429 pós-2021, 12.846, 8.112) + D5 (EDA Min-Max×Z-Score, Gestalt, DAX) + D2 (R/Shiny, Pandas, K8s).', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Manhã · Quadro Final G4/D5/D2:</strong> Prazos/sanções das 3 leis; Min-Max×Z-Score e DAX; R (dplyr/ggplot2/Shiny), Pandas e K8s.' },
            { id: 'h2', html: '<strong>Noite · Top 30 Erros FGV:</strong> Leitura calma das 30 pegadinhas mais importantes do seu Caderno de Erros.' }
          ]
        },
        {
          id: 'bacen-84',
          blockLabel: 'Bloco 84',
          topicTitle: 'Véspera (10/04/2027): Tabelas de Decoreba Curta (máx. 2h leves) + Descanso Total',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (máx. 2h leves):</strong> Só tabelas curtas (fórmulas D4, CPI/SPI, prazos 8.429/12.846/8.112/LGPD/LAI, equivalências G3, sintaxe R/Pandas/SQL/DAX).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>DESCANSO TOTAL tarde e noite:</strong> separar documento original com foto, canetas azul/preta transparentes, comprovante de inscrição, lanche leve para o intervalo 13h–15h30, hidratar e dormir 8h.' }
          ]
        },
        {
          id: 'bacen-prova',
          blockLabel: '★ PROVA 11/04',
          topicTitle: 'Estratégia de Prova — 11/04/2027 (Manhã 8h–13h: 90q | Tarde 16h–20h: 2 Discursivas)',
          type: 'exam',
          workItems: [
            { id: 'w1', html: '<strong>MANHÃ (8h–13h · 5h · 90q Obj):</strong> Começar pelas <strong>60 Específicas (desempate nº 1 · mín. 30!)</strong> com mente fresca (~3h00). Pular enunciados gigantes ou contas longas de D4 para a 2ª passada.' },
            { id: 'w2', html: '<strong>Conhecimentos Gerais (30q · mín. 15!):</strong> ~1h30 — garantir Inglês (8q) + Legislação/Ética (6q) + RLM (6q) + Português FGV (10q) sem travar >3 min em nenhuma questão.' },
            { id: 'w3', html: '<strong>Cartão-resposta (30 min):</strong> dupla conferência (5 alternativas A–E; permanência mín. 3h).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>INTERVALO (13h–15h30):</strong> almoço leve, zero correção de gabarito no celular, descansar a mente! Portões fecham às <strong>15h30</strong>.' },
            { id: 'h2', html: '<strong>TARDE (16h–20h · 4h · 2 Discursivas × 30 linhas · 40 pts):</strong> <strong>Mínimo 10/20 em CADA questão!</strong> Planejar estrutura (20 min) → Rascunho técnico objetivo respondendo cada tópico do comando (1h10/questão) → Transcrição legível na folha definitiva (30 min/questão), sem assinar ou identificar.' }
          ]
        }
      ]
    }
  ]
};
