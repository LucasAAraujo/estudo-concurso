window.SHARED_TOPICS = [
  { key: 'bd-sql', group: 'D1 · Banco de Dados & SQL (10 pts · #3 · 38h)', label: 'SQL Avançado: DDL/DML/DQL/DCL, JOINs, Agregações, Subconsultas, CTEs Recursivas, Window Functions e Views', driveRef: '01. BD > 06. SQL + 12. SQL Avançado' },
  { key: 'bd-sgbd-modelagem', group: 'D1 · Banco de Dados & SQL (10 pts · #3 · 38h)', label: 'Modelagem Conceitual, Lógica e Física (MER, Cardinalidade, Chaves, Normalização 1FN–BCNF e Desnormalização)', driveRef: '01. BD > 01–05 + 11. SGBDs > 01. Oracle' },
  { key: 'bd-acid-nosql', group: 'D1 · Banco de Dados & SQL (10 pts · #3 · 38h)', label: 'Transações (ACID), Isolamento/RPO-RTO, Índices/Particionamento + NoSQL (Neo4j, Cassandra, Redis, MongoDB, CAP)', driveRef: '01. BD > 11. ACID + 02.01 NoSQL/CAP + 11.02 Mongo DB' },
  { key: 'ia-ml', group: 'D6 · ML, Ciência de Dados & IA (8 pts · #2 · 56h)', label: 'Aprendizado de Máquina: Tipos, CRISP-DM/KDD + Supervisionados (k-NN, SVM, Árvores, NB, Logística, RF/XGBoost/LightGBM)', driveRef: '03. IA/ML > 01. Ciência de Dados/ML + 02.05 Mineração' },
  { key: 'ia-estatistica-eval', group: 'D5/D6 · BI, Dados & Métricas ML (#2/#10)', label: 'Validação Cruzada, Overfitting/L1-L2/Leakage, Métricas ML (Confusão, Precisão, Recall, F1, ROC/PR-AUC) + BI/Lake/Gov', driveRef: '02. Dados > 02. BI · 03. Data Lake · 06. Gov. · 07. Dados Abertos · 09. Pipeline' },
  { key: 'ia-dl-nlp-bigdata', group: 'D3/D6 · Big Data, Spark, DL & PLN (#4/#2)', label: 'Big Data (Apache Spark lazy/shuffle/skew, Hadoop/HDFS/MapReduce/YARN) + Deep Learning (CNN/RNN) + PLN (TF-IDF/NER)', driveRef: '03. IA/ML > 02. NLP · 06. Visão Comp. + 02.04/08 Big Data' },
  { key: 'ia-llm-prompts', group: 'D6/D7 · IA Generativa, LLMs & Prompts (#2/#8)', label: 'LLMs & Transformers (BPE/WordPiece, Atenção), Prompt Engineering (Few-Shot), Alucinações, Prompt Injection & Guardrails', driveRef: '03. IA/ML > 03. IA Generativa + 04. Ética na IA' },
  { key: 'ia-agentes-rag', group: 'D6 · RAG, Vetoriais & Agentes (#2 · 56h)', label: 'Embeddings, Similaridade de Cosseno, HNSW/Vetoriais, RAG (Chunking, Reranking, Grounding — 4q FGV 2024–26!) & Agentes', driveRef: '03. IA/ML > 05. RAG - Questões' },
  { key: 'devops-k8s-cicd', group: 'D2/D3 · Docker, K8s & CI/CD (#12/#4)', label: 'Docker & Kubernetes (liveness/readiness, kube-proxy, Pods/Services), Git (reset×revert), CI/CD e IaC', driveRef: '09. DevOps > 01. DevOps/CI-CD · 02. Docker · 03. Kubernetes' },
  { key: 'devops-iac-obs', group: 'D3 · Observabilidade, Airflow & DataOps (#4 · 36h)', label: 'Observabilidade (Logs, Métricas/PromQL, Cardinalidade, Traces), Apache Airflow/CDC, Idempotência e DataOps', driveRef: '09.01 DevOps/CI-CD (+ resumo Observabilidade/Airflow/DataOps)' },
  { key: 'cloud-virt', group: 'D3 · Computação em Nuvem (#4 · 31% de D3!)', label: 'Computação em Nuvem (IaaS/PaaS/SaaS, Serverless/Cold Start, Multi-AZ, Elasticidade, FinOps e Portabilidade)', driveRef: '13. Outros > 02. Computação em Nuvem' },
  { key: 'dev-linguagens', group: 'D2 · Programação Python & R (#12 · 18h)', label: 'Python (pandas/NumPy/scikit-learn + Python puro), Linguagem R (tidyverse, data.table, ggplot2, Shiny — 12q FGV!) & Git', driveRef: '05. Programação > 02. Python · 03. R · 05–08. NumPy/Pandas/Matplot/Git' },
  { key: 'dev-apis-ed', group: 'D2/D3 · APIs REST/GraphQL, Scraping & ED (#4/#12)', label: 'APIs REST/GraphQL, JSON/XML, Web Scraping, Algoritmos/Complexidade/Hash & Mensageria', driveRef: '07. Eng. SW > 03. Web Services + 07. Web Scraping' },
  { key: 'engsw-testes-uml', group: 'D2/D8 · Testes/TDD & BPM/BPMN (#12/#6)', label: 'Testes de Software (TDD/Unitário/Integração/pytest) & Modelagem de Processos (BPM/BPMN — Gateways, AS-IS×TO-BE)', driveRef: '07. Eng. SW > 02. Testes + 06. BPM e BPMN' },
  { key: 'lgpd-base', group: 'D7 · LGPD & Privacidade (#8 · 24% de D7!)', label: 'LGPD (Lei 13.709/18) — Princípios, bases legais, direitos dos titulares e agentes (letra da lei em casos práticos FGV)', driveRef: '10. Legislação > 01. LGPD' },
  { key: 'lgpd-avancado', group: 'D7 · LGPD Avançada & Anonimização (#8 · 26h)', label: 'LGPD pt. 2 — Privacy by Design/Default, DPO, Incidentes/ANPD, Anonimização, Pseudonimização, Mascaramento e Tokenização', driveRef: '10. Legislação > 01. LGPD (pt. 2)' },
  { key: 'seg-cripto-pki', group: 'D7 · Segurança & Criptografia (#8 · 26h)', label: 'Criptografia (Simétrica/Assimétrica/Hash/Assinatura/OCSP×LCR), CIDAN e Segurança em Nuvem/Pipelines', driveRef: '06. Segurança > 01. Segurança da Informação' },
  { key: 'seg-iso-iam-zt', group: 'D7 · IAM, Zero Trust & ISO 27001/2/5 (#8 · 26h)', label: 'IAM (RBAC/ABAC/Privilégio Mínimo), Zero Trust (NIST 800-207), ISO/IEC 27001/27002/27005, Continuidade e Incidentes', driveRef: '06. Segurança > 03. Continuidade · 04. IAM · 05. Zero Trust · 07. ISO 27001/2 · 09. Incidentes' },
  { key: 'gov-pmbok-digital', group: 'D8 · Projetos PMBOK/Scrum (45% de D8!) & Gov Digital (#6 · 38h)', label: 'Gestão de Projetos (PMBOK, Scrum, EAP regra 100%, Caminho Crítico, Valor Agregado CPI/SPI) + Governo Digital/ePING', driveRef: '08.02 PMBOK 7 + 04.01 Scrum + 13.01 Serviços Públicos Digitais' },
  { key: 'dir-adm-cf', group: 'G4/D8 · Improbidade, Ética & Adm. Pública (#9/#6)', label: 'Princípios Constitucionais, Moralidade, Improbidade (Lei 8.429 pós-2021 — dolo/rol taxativo) e Accountability', driveRef: '' },
  { key: 'ingles-tecnico', group: 'G2 · Língua Inglesa FGV (8 pts · #7 · 24h)', label: 'Língua Inglesa FGV — Vocabulário em contexto/falsos cognatos (34%), Informação explícita T/F (26%) e Conectores (17%)', driveRef: '' }
];

window.BACEN_SCHEDULE_DATA = {
  id: 'bacen',
  shortName: 'BACEN Perfil 3 (FGV)',
  meta: {
    title: 'Cronograma BACEN 2026/2027 — Auditor Perfil 3: Inteligência de Dados (FGV)',
    subtitle: 'Calibrado por Raio-X Auditado (1.158 questões reais FGV em 27 cadernos 2022–2026) · 450h (68% Esp · 22% Gerais · 10% Disc/Sim) · Prova: 11/04/2027 · 38 Vagas · R$ 20.000',
    badges: [
      'Raio-X Real: 1.158q FGV (27 provas 2022–2026)',
      'Top 3 Horas: #1 D4 (72h) · #2 D6 (56h) · #3 D1 (38h)',
      'Surpresa D8: Projetos/PMBOK/Scrum = 45% de D8 (38h)',
      'Protocolo Modo Guerra: 5h30–6h/dia útil + 12–14h FDS'
    ],
    examDateIso: '2027-04-11',
    footerNote:
      'Edital BCB nº 01/2026 (FGV) — Perfil 3: Inteligência de Dados. Calibrado com 1.158 questões reais da FGV (27 cadernos oficiais 2022–2026): #1 D4 Estatística (72h/197q), #2 D6 ML/IA (56h/138q), #3 D1 BD/SQL (38h/133q), #4 D3 Eng. Dados (36h/87q), #5 G1 Port (36h/167q), #6 D8 Decisão/Projetos (38h/91q), #7 G2 Inglês (24h/53q), #8 D7 Gov/LGPD/Seg (26h/74q), #9 G4 Leg/Ética (18h/38q), #10 D5 BI/EDA (22h/26q), #11 G3 RLM (21h/74q), #12 D2 Prog/R (18h/80q) + 45h Discursiva/Simulados = 450h.'
  },

  kpis: [
    { value: '1.158q FGV', label: '27 provas auditadas (22–26)' },
    { value: '450 horas', label: '68% Esp · 22% Ger · 10% Disc' },
    { value: '5h30–6h/dia', label: 'Modo Guerra (Antes/Dur/Dep)' },
    { value: '11/04/2027', label: '90q Obj + 2 Disc (40 pts)' },
    { value: '8 Apostas', label: 'Discursivas com histórico FGV' }
  ],

  dailyRoutine: [
    {
      id: 'rot-1',
      time: '05h30 – 07h20',
      block: 'ANTES DO TRABALHO · OURO',
      blockSub: '1h40 foco absoluto',
      tagType: 'amber',
      detailHtml:
        '<strong>TURNO MAIS NOBRE DO MODO GUERRA (cérebro 100% zerado):</strong> dedicado a <strong>#1 D4 Estatística/Econometria (72h)</strong> e <strong>#2 D6 ML/IA (56h)</strong> — onde há conta, demonstração e maior ganho marginal. Celular em outro cômodo, zero rede social.'
    },
    {
      id: 'rot-2',
      time: '07h20 – 07h55',
      block: 'Banho, café e trajeto',
      tagType: 'plain',
      detailHtml:
        '<em>Opcional no trajeto (passivo, sem pressão):</em> áudio-resumo da lei seca de <strong>Improbidade 8.429 pós-2021 (34% de G4!)</strong>, Lei 8.112, 12.846, LGPD ou DAMA-DMBOK.'
    },
    {
      id: 'rot-3',
      time: '08h00 – 12h00',
      block: 'TRABALHO · MANHÃ',
      blockSub: '~40 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>20 a 25 questões FGV no QConcursos</strong> da matéria do bloco anterior (<strong>D+1</strong>), em 2–3 tiros curtos entre PRs/reuniões. <em>Regra dos 60s:</em> errou ou chutou? Leia o comentário mais curtido e registre 1 linha no <code>erros_do_dia.md</code>.'
    },
    {
      id: 'rot-4',
      time: 'Almoço (35–40 min)',
      block: 'ARMA SECRETA · GERAIS FGV',
      tagType: 'amber',
      detailHtml:
        '<strong>12 a 15 questões de Gerais FGV (100h no plano!):</strong> revezar <strong>G1 Português (36h · 10 pts)</strong>, <strong>G2 Inglês (24h · 8 pts)</strong>, <strong>G3 RLM (21h — Contagem/Aritmética/Porcentagem!)</strong> e <strong>G4 Legislação (18h — 8.429/12.846/8.112)</strong>. Garante os 30 pts sem tocar na manhã/noite!'
    },
    {
      id: 'rot-5',
      time: '13h30 – 18h00',
      block: 'TRABALHO · TARDE',
      blockSub: '~40 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>20 questões de Revisão D+7 / "Questões FGV que Errei"</strong> ou <em>Fast-Track Dev</em> (<strong>D1 SQL 38h, D3 Nuvem/Spark 36h, D2 Python/R/Docker 18h</strong>). Nos últimos 5 min, consolidar as 5–10 frases no <code>erros_do_dia.md</code>.'
    },
    {
      id: 'rot-6',
      time: '18h30 – 19h30',
      block: 'CASAL & JANTAR PROTEGIDO',
      blockSub: '1h00 livre',
      tagType: 'green',
      detailHtml:
        'Banho, <strong>jantar com a esposa sem celular</strong> e descompressão do expediente. Essa 1h preserva seu casamento e evita burnout no ritmo de 4 meses.'
    },
    {
      id: 'rot-7',
      time: '19h30 – 19h45',
      block: 'AQUECIMENTO',
      blockSub: '15 min',
      tagType: 'blue',
      detailHtml:
        'Revisão ativa em voz baixa das pegadinhas FGV anotadas hoje no <code>erros_do_dia.md</code> (fórmulas D4, cláusulas SQL, R/Shiny, DAX, prazos 8.429/LGPD).'
    },
    {
      id: 'rot-8',
      time: '19h45 – 21h05',
      block: 'NOITE · BLOCO 1',
      blockSub: '1h20 foco profundo',
      tagType: 'blue',
      detailHtml:
        '<strong>Segunda disciplina prioritária do bloco:</strong> D1 BD/SQL, D3 Eng. Dados, <strong>D8 Projetos PMBOK/Scrum (45% de D8!)</strong>, D7 LGPD/Segurança/DAMA, D5 EDA/BI/DAX ou D2 Linguagem R. Onde já houver <code>🔗 Sincronizado</code> do TCE-GO, pule para lacunas e questões FGV!'
    },
    {
      id: 'rot-9',
      time: '21h05 – 21h15',
      block: 'Pausa real (10 min)',
      tagType: 'plain',
      detailHtml: 'Água, alongar as costas, falar com a esposa (zero tela/Instagram).'
    },
    {
      id: 'rot-10',
      time: '21h15 – 22h25',
      block: 'NOITE · BLOCO 2',
      blockSub: '1h10 fixação / disc.',
      tagType: 'blue',
      detailHtml:
        '<strong>Fechamento do bloco + 15q de fixação imediata</strong> OU <strong>25 min de esqueleto manuscrito de uma das 8 Apostas Discursivas</strong> (2× por semana — vale 40 pts!).'
    },
    {
      id: 'rot-11',
      time: '22h25 – 22h50',
      block: 'DESACELERAR + SONO',
      blockSub: '6h40–7h sono',
      tagType: 'green',
      detailHtml:
        '25 min sem telas com a esposa → <strong>dormir até 22h50</strong> para acordar inteiro às 05h30. <em>Regra inegociável: dormir <6h destrói Estatística e interpretação FGV.</em>'
    }
  ],

  weekendRoutine: {
    saturday: {
      title: 'Modo Guerra — Sábado (07h30 – 15h30 | 6h–7h líquidas)',
      items: [
        '<strong>07h30 – 10h30 (3h00):</strong> Bloco Manhã Pesado — baterias longas de <strong>D4 Estatística/Econometria</strong>, <strong>D6 ML/LLMs/RAG</strong> ou <strong>D1 SQL/Modelagem</strong>.',
        '<strong>10h30 – 11h00:</strong> Café reforçado e pausa real.',
        '<strong>11h00 – 13h30 (2h30):</strong> Bloco Tarde — fechar pontos cegos de Dev (<strong>R/Shiny, D8 Projetos/EAP/CPI-SPI, D5 EDA/DAX, D7 DAMA/LGPD</strong>) + PDFs densos do Drive.',
        '<strong>14h30 – 15h30 (1h00 opcional):</strong> Revisão semanal completa do <code>erros_do_dia.md</code> + 1 esqueleto discursivo.',
        '<strong>Após 15h30: FIM DE TARDE & NOITE 100% LIVRES</strong> para casal e recarga!'
      ]
    },
    sunday: {
      title: 'Modo Guerra — Domingo / Simulado FGV (07h30 – 15h00 | 6h+ líquidas)',
      items: [
        '<strong>Simulados 1, 2 e 3 (Parciais FGV):</strong> 07h30–10h30 Simulado FGV (A–E) → pausa → 11h00–13h00 <strong>2 Discursivas manuscritas (30 linhas cada, das 8 apostas auditadas!)</strong> → 13h30–15h00 Correção cirúrgica.',
        '<strong>Simulados 4 e 5 (Completos — padrão 11/04/2027!):</strong> 08h00–13h00 <strong>90q Objetiva (5h reais)</strong> → almoço sem celular → 14h30–17h30 <strong>2 Discursivas × 30 linhas</strong> + diagnóstico das 3 piores (<65%).',
        '<strong>Restante do domingo: LIVRE</strong> para descansar de verdade!'
      ]
    },
    goldenRulesHtml:
      '<strong>4 Leis do Raio-X Auditado (1.158q FGV · 450h):</strong> <strong>(1) Ataque onde dá mais ponto por hora:</strong> #1 D4 Estatística (72h/197q) + #2 D6 ML/IA (56h/138q) + #3 D1 BD (38h/133q) + #4 D3 Eng. Dados (36h/87q) = <strong>202h das 450h!</strong> <strong>(2) Não subestime as 3 surpresas do Raio-X:</strong> Gestão de Projetos/PMBOK/Scrum é <strong>45% de D8</strong> (41/91q!); <strong>Linguagem R empata com Python puro em D2</strong> (12q cada); e em G3 RLM, <strong>Contagem + Aritmética + Porcentagem = ~60%</strong> (mais que lógica pura!). <strong>(3) Treine as 8 apostas discursivas à mão:</strong> 2×20 pts (mín. 10 cada) só de Específicas. <strong>(4) Use os 21 tópicos sincronizados com o TCE-GO</strong> para pular teoria repetida e ir direto às pegadinhas FGV.'
  },

  qconcursosNotebooks: [
    {
      title: '01 – Gerais FGV (100h · 30 pts):',
      text: 'FGV 2022–2026 | G1 Português (Interpretação 23%, Tipos/Argumentação 23%, Norma-padrão 20%, Reescrita 11%) · G2 Inglês (Vocabulário/Falsos Cognatos 34%, T/F explícito 26%, Conectores 17%) · G3 RLM (Contagem/Prob 20%, Aritmética/Proporção 20%, Porcentagem 19%, Lógica 14%) · G4 Legislação (Improbidade 8.429 pós-2021 34%, 12.846 21%, 8.112 21%).'
    },
    {
      title: '02 – Núcleo Estatística, ML & Dados FGV (202h · 36 pts):',
      text: 'FGV 2022–2026 (CVM Perfil 7, TCE-PA/RR/GO/SC, CGE-SP, MPES 2026, STN, RFB, TJDFT, SEFAZ) | D4 Distribuições/Descritiva/Testes/IC/Regressão · D6 Agrupamento/PLN/DL/Supervisionados/Métricas/LLMs/RAG · D1 SQL/ER/ACID/NoSQL/Índices/CTEs · D3 Nuvem/Spark/APIs/Kafka/Observabilidade.'
    },
    {
      title: '03 – Projetos, Governança, BI & R FGV (104h · 24 pts):',
      text: 'FGV 2022–2026 | D8 Gestão de Projetos (PMBOK/Scrum/EAP/Caminho Crítico/CPI-SPI = 45%!), Adm. Pública, BPMN, BSC/OKR, LAI · D7 LGPD casos, Cripto/OCSP, IAM/Zero Trust, ISO 27001/2/5, DAMA-DMBOK · D5 EDA (min-max×z-score!), BI, Gestalt, Power BI/DAX · D2 Pandas/NumPy, Docker/K8s, R (tidyverse/ggplot2/Shiny), Testes/TDD.'
    }
  ],

  doubleCoverage: [
    {
      title: '100/130 pts nas Específicas (77% da nota!):',
      text: '60 pts Objetiva (critério nº 1 de desempate) + 40 pts nas 2 Discursivas (100% Específicas, mín. 10/20 em cada).'
    },
    {
      title: 'D4 Estatística (72h) + D6 ML/IA (56h) = Maior ROI:',
      text: 'Somam 335 questões auditadas na FGV e sustentam 5 das 8 principais apostas discursivas (Fraude/Classes Raras, RAG, Regressão/DiD, k-Means/Silhueta, Drift/SHAP).'
    },
    {
      title: 'D8 Projetos/PMBOK/Scrum (45% de D8!) + D7 LGPD/DAMA:',
      text: 'Projetos teve 41 questões (incluindo 2 discursivas no MPES 2026!) e DAMA/LGPD caiu nas discursivas do TCE-PA 2024 e CGE-SP 2025.'
    },
    {
      title: 'Estatística (D4) + RLM Contagem/Prob (G3) + EDA (D5):',
      text: 'Probabilidade, distribuição normal/desvio-padrão, padronização z-score e regressão pontuam simultaneamente em D4, G3, D5 e D6!'
    },
    {
      title: '15 subtópicos SEM_HISTORICO_FGV (Emergentes 2026):',
      text: 'Inferência Causal (DiD/PSM/RDD), Sobrevivência, EVT, SHAP/LIME, Agentes de IA, DAX, SCD, Parquet e Multicritério são novidades explícitas do Edital 01/2026 — estude com foco conceitual + aplicação em discursiva!'
    }
  ],

  subjects: [
    '#1 D4 · Estatística e Econometria (10 pts · 72h · 197q)',
    '#2 D6 · Aprendizado de Máquina e IA (8 pts · 56h · 138q)',
    '#3 D1 · Bancos de Dados e Modelagem (10 pts · 38h · 133q)',
    '#4 D3 · Engenharia de Dados (8 pts · 36h · 87q)',
    '#5 G1 · Português FGV (10 pts · 36h · 167q)',
    '#6 D8 · Decisão, Projetos & Setor Público (6 pts · 38h · 91q)',
    '#7 G2 · Inglês FGV (8 pts · 24h · 53q)',
    '#8 D7 · Governança, LGPD e Segurança (6 pts · 26h · 74q)',
    '#9 G4 · Legislação e Ética — 8.429/12.846/8.112 (6 pts · 18h · 38q)',
    '#10 D5 · BI, EDA e Visualização (6 pts · 22h · 26q)',
    '#11 G3 · Raciocínio Lógico FGV (6 pts · 21h · 74q)',
    '#12 D2 · Programação Python, R & K8s (6 pts · 18h · 80q)',
    'Prova Discursiva FGV (8 Apostas · 45h · 40 pts)'
  ],

  simuladosMeta: [
    {
      id: 'bsim-1',
      dayId: 'bacen-07',
      stageLabel: 'Bloco 07 · Fase 1 (#1 D4 + #3 D1 + G1/G2)',
      title: 'SIMULADO FGV 1 (Parcial — Pesos 10: D4 + D1)',
      scope: '50q FGV (10 G1 Port + 8 G2 Inglês + 18 D4 Distribuições/Descritiva/Testes/IC/Regressão + 14 D1 SQL/ER/ACID/NoSQL/Dimensional)',
      totalQuestions: 50,
      duration: '2h30 (sugestão: 07h30–10h00)',
      caseStudy: {
        id: 'bec-1',
        title: 'DISCURSIVA #1 — Apostas Auditadas #4 e #5 (2 × 30 linhas)',
        desc: 'Aposta #4 (D1+D3+D5 · MPES 2026 / CVM 2024): Arquitetura analítica OLTP × DW (Inmon/Kimball) × Lakehouse e modelo dimensional com SCD. Aposta #5 (D4+D8 · TJDFT 2022): Avaliação de impacto de medida regulatória com Regressão, DiD (tendências paralelas) e testes de hipóteses.'
      }
    },
    {
      id: 'bsim-2',
      dayId: 'bacen-14',
      stageLabel: 'Bloco 14 · Fase 1 (#1 D4 + #2 D6 + #3 D1 + G4)',
      title: 'SIMULADO FGV 2 (Parcial — Top 3 + Legislação)',
      scope: '55q FGV (15 G1/G2/G4 Improbidade-12.846-8.112 + 15 D4 Completo + 15 D6 Agrupamento/PLN/DL/Métricas/LLMs/RAG + 10 D1)',
      totalQuestions: 55,
      duration: '2h45 (sugestão: 07h30–10h15)',
      caseStudy: {
        id: 'bec-2',
        title: 'DISCURSIVA #2 — Apostas Auditadas #1 e #7 (2 × 30 linhas)',
        desc: 'Aposta #1 (D6+D4+D5 · TOP 1 — TJDFT 2022 & TCE-GO 2024): Classificador de fraude/risco com classes raras (cálculo de Precisão, Recall, F1, PR-AUC, escolha de limiar e validação sem leakage). Aposta #7 (D6+D5+D2 · MPES 2026 & CVM 2024): Segmentação/anomalias com padronização z-score, k-means, cotovelo e silhueta.'
      }
    },
    {
      id: 'bsim-3',
      dayId: 'bacen-21',
      stageLabel: 'Bloco 21 · Fase 2 (#4 D3 + #6 D8 + #2 D6 + Gerais)',
      title: 'SIMULADO FGV 3 (Parcial — Eng. Dados, Projetos/D8 & IA)',
      scope: '60q FGV (15 Gerais + 18 D3 Nuvem/Spark/APIs/Kafka/Observabilidade/Airflow + 15 D8 Projetos PMBOK-Scrum-EAP-CPI/Adm.Pub/BPMN/BSC + 12 D6 RAG/LLMs)',
      totalQuestions: 60,
      duration: '3h00 (sugestão: 07h30–10h30)',
      caseStudy: {
        id: 'bec-3',
        title: 'DISCURSIVA #3 — Apostas Auditadas #2 e #6 (2 × 30 linhas)',
        desc: 'Aposta #2 (D6+D7+D8 · TCE-SC 2026): LLM com RAG para consulta a normas do BCB (chunking, embeddings, reranking, mitigação de alucinação, guardrails e LGPD). Aposta #6 (D3+D2+D1 · Pix): Pipeline batch + streaming com CDC, Kafka, Spark, idempotência e observabilidade.'
      }
    },
    {
      id: 'bsim-4',
      dayId: 'bacen-28',
      stageLabel: 'Bloco 28 · Fase 2 (Simulação Real 11/04/2027)',
      title: 'SIMULADO FGV 4 COMPLETO (90q + Apostas #3 e #8)',
      scope: '90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8) + Diagnóstico das 3 piores (<65%)',
      totalQuestions: 90,
      duration: 'Manhã 5h (Obj) + Tarde 4h (2 Disc)',
      caseStudy: {
        id: 'bec-4',
        title: 'DISCURSIVA #4 — Apostas Auditadas #3 e #8 (2 × 30 linhas · 40 pts)',
        desc: 'Aposta #3 (D7+D1+D8 · TCE-PA 2024 & CGE-SP 2025): Governança e qualidade de dados com DAMA-DMBOK (owner×steward), catálogo/linhagem e LGPD. Aposta #8 (D6+D7+D8 · CVM 2024): Modelo em produção com data/concept drift, explicabilidade (SHAP), risco de modelo e supervisão humana.'
      }
    },
    {
      id: 'bsim-5',
      dayId: 'bacen-35',
      stageLabel: 'Bloco 35 · Fase 3 (Ensaio Geral Final)',
      title: 'SIMULADO FINAL GERAL FGV (90q + 2 Discursivas Inéditas)',
      scope: '90q no peso EXATO (30 Gerais + 60 Específicas) + 2 Discursivas inéditas com folha de respostas (incl. reserva EAP/Caminho Crítico ou BSC/OKR)',
      totalQuestions: 90,
      duration: 'Manhã 5h + Tarde 4h reais!',
      caseStudy: {
        id: 'bec-5',
        title: 'DISCURSIVA FINAL INÉDITA (2 × 30 linhas)',
        desc: 'Ensaio completo de resistência física e mental para 11/04/2027 + consolidação do Caderno de Erros definitivo.'
      }
    }
  ],

  phases: [
    {
      id: 'bfase-1',
      title: 'FASE 1 — TOP 3 DO RAIO-X (166h · 468q FGV): #1 D4 Estatística/Econometria (72h) + #2 D6 ML/IA (56h) + #3 D1 BD/SQL (38h) + G1/G2/G4',
      range: 'Blocos 01 a 14 · Prioridades #1, #2 e #3',
      workColTitle: 'Trabalho & Almoço — Questões FGV (QConcursos)',
      homeColTitle: 'Manhã (05h30) & Noite (19h45) — Foco Profundo',
      days: [
        {
          id: 'bacen-01',
          blockLabel: 'Bloco 01',
          topicTitle: '[#1 D4 · 72h] Estatística Descritiva (28q) & Distribuições pt. 1 (Normal, Binomial, Poisson, TCL — 57q!) + Diagnóstico G1/G2',
          type: 'normal',
          workItems: [
            {
              id: 'w1',
              html: '<strong>Almoço · #5 G1 Português FGV (36h · 10 pts):</strong> 12q FGV — Compreensão/interpretação (23%) e Tipos/Argumentação/Falácias (23%).',
              curva: 'A',
              fgvTip: 'Na FGV, interpretação + gêneros/argumentação somam 47% da prova (78/167q); não comece por decoreba gramatical isolada.'
            },
            {
              id: 'w2',
              html: '<strong>Trabalho · #7 G2 Inglês FGV (24h · 8 pts):</strong> 10q FGV — Vocabulário em contexto/falsos cognatos (34%) e T/F explícito (26%).',
              curva: 'A',
              fgvTip: 'Vocabulário em contexto + informação explícita = 60% de Inglês FGV (32/53q).'
            }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D4 Curva A — Estatística Descritiva (28q · 14,2%):</strong> População/amostra, escalas, média/mediana/moda/quartis, variância/desvio-padrão/CV, boxplot, assimetria, curtose, covariância e correlação de Pearson/Spearman.',
              curva: 'A',
              noDrivePdf: true,
              fgvTip: 'Cobra efeito de outliers e transformações lineares (Y = aX + b) em média/mediana/variância, leitura de boxplot e Pearson (linear) × Spearman (monotônica).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D4 Curva A — Distribuições pt. 1 (57q · 28,9% — MAIOR TEMA DE D4!):</strong> Variáveis aleatórias discretas e contínuas, <strong>Binomial, Poisson, Exponencial, Normal (padronização Z e regra 68-95-99,7)</strong> e <strong>Teorema Central do Limite (TCL)</strong>.',
              curva: 'A',
              noDrivePdf: true,
              fgvTip: 'Tema #1 disparado de D4 (57 de 197q!). Treine cálculo rápido de E(X), Var(X), Z = (x-μ)/σ, memória da Exponencial e uso da tabela Normal.'
            }
          ]
        },
        {
          id: 'bacen-02',
          blockLabel: 'Bloco 02',
          topicTitle: '[#1 D4 · 72h] Distribuições pt. 2 (t/Qui²/F) + Probabilidade/Bayes (19q) + Estimação Pontual & IC (24q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Estatística Descritiva + Distribuições Binomial, Poisson, Normal e TCL (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Tipos textuais, modos de organização e falácias)', curva: 'A' },
            { id: 'w3', html: '10q G2 Inglês FGV (Vocabulário em contexto e falsos cognatos)', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D4 Curva A/B — Distribuições t/Qui²/F + Probabilidade & Bayes (19q · 9,6%):</strong> Distribuições <strong>t de Student, Qui-quadrado e F</strong> (graus de liberdade); probabilidade condicional, independência, probabilidade total e <strong>Teorema de Bayes</strong>.',
              curva: 'B',
              noDrivePdf: true,
              fgvTip: 'FGV adora Bayes em problemas de teste diagnóstico/fraude (falso positivo vs valor preditivo positivo) e confusão entre eventos mutuamente exclusivos × independentes.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D4 Curva A — Estimação, Estimadores & Intervalo de Confiança (24q · 12,2%):</strong> Viés, consistência, eficiência, <strong>EMV/Momentos</strong>, <strong>Intervalo de Confiança (Z e t)</strong>, margem de erro e <strong>cálculo de tamanho amostral n</strong>.',
              curva: 'A',
              noDrivePdf: true,
              fgvTip: 'Pegadinha clássica: dobrar a precisão (metade da margem de erro) quadruplica n! E IC de 95% NÃO significa 95% de chance de o parâmetro estar lá (interpretação frequentista).'
            }
          ]
        },
        {
          id: 'bacen-03',
          blockLabel: 'Bloco 03',
          topicTitle: '[#1 D4 · 72h] Testes de Hipóteses/p-valor/Erros I-II/ANOVA/Não Param. (26q) + Amostragem & Testes A/B (14q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Probabilidade/Bayes + Estimação/IC/Tamanho de Amostra (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Norma-padrão: crase, concordância, regência e pontuação — 20%)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1 (D4 Descritiva & Distribuições)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D4 Curva A — Testes de Hipóteses (26q · 13,2%):</strong> Formulação H0/H1, <strong>p-valor, Erros Tipo I (α) e Tipo II (β), poder (1-β)</strong>; testes z, t (pareado/independente), <strong>ANOVA (tabela F)</strong>, Qui-quadrado (aderência/independência) e <strong>não paramétricos</strong> (Mann-Whitney, Wilcoxon, Kruskal-Wallis, KS).',
              curva: 'A',
              noDrivePdf: true,
              fgvTip: 'FGV testa a definição exata de p-valor (NÃO é P(H0 verdadeira)!), trade-off α × β e qual teste não paramétrico substitui t/ANOVA sem normalidade.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D4 Curva B — Amostragem (10q) + Experimentos, Testes A/B & Bootstrap (4q):</strong> Amostragem aleatória, estratificada, por conglomerados e sistemática; viés amostral; <strong>Testes A/B (MDE, múltiplas comparações/Bonferroni)</strong> e <strong>Bootstrap/Jackknife</strong>.',
              curva: 'B',
              emergente: true,
              noDrivePdf: true,
              fgvTip: 'Diferenciar estratificada (grupos homogêneos dentro, amostra de TODOS) × conglomerados (grupos heterogêneos dentro, sorteia ALGUNS blocos).'
            }
          ]
        },
        {
          id: 'bacen-04',
          blockLabel: 'Bloco 04',
          topicTitle: '[#1 D4 · 72h] Regressão Linear/Múltipla/Logística (21q) + GLMs/Painel + Inferência Causal DiD/PSM/RDD (Emergente A!)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Testes de Hipóteses, p-valor, ANOVA, Não Paramétricos e Amostragem (FGV)', curva: 'A' },
            { id: 'w2', html: '10q G2 Inglês FGV (Conectores e relações lógicas — 17%)', curva: 'A' },
            { id: 'w3', html: '10q G1 Português FGV (Reescrita mantendo sentido — 11,4%)', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D4 Curva A — Regressão Linear, Múltipla, Logística (21q · 10,7%) & GLMs/Painel:</strong> MQO, R² vs R² ajustado, teste F global vs t individual, <strong>multicolinearidade (VIF), heterocedasticidade (White/Breusch-Pagan), autocorrelação (Durbin-Watson)</strong>; <strong>Logística (odds ratio)</strong>, GLMs e <strong>Dados em Painel (FE vs RE, teste de Hausman)</strong>.',
              curva: 'A',
              noDrivePdf: true,
              fgvTip: 'Discursiva no TJDFT 2022! Saiba interpretar saída de regressão (coeficientes, p-valor, R² ajustado) e consequência de heterocedasticidade (MQO continua não viesado, mas perde eficiência e erros-padrão ficam errados).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D4 Curva A (Emergente BCB!) — Inferência Causal:</strong> Resultados potenciais/contrafactual (Rubin), viés de seleção/confundidores, <strong>Diferenças-em-Diferenças (DiD — pressuposto de tendências paralelas)</strong>, <strong>Propensity Score Matching (PSM)</strong>, <strong>RDD (Descontinuidade)</strong> e <strong>Controle Sintético</strong>.',
              curva: 'A',
              emergente: true,
              noDrivePdf: true,
              fgvTip: 'SEM_HISTORICO_FGV mas Aposta Discursiva #5! Domine a hipótese identificadora e quando escolher DiD vs PSM vs RDD vs Sintético.'
            }
          ]
        },
        {
          id: 'bacen-05',
          blockLabel: 'Bloco 05',
          topicTitle: '[#3 D1 · 38h] SQL Completo/Pegadinhas (32q) + CTEs/Window Functions (6q) + Modelagem ER & Normalização (18q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Regressão Linear/Logística/Diagnósticos MQO + Painel/Causal (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Significação/parônimos/ambiguidade + Coesão)', curva: 'B' },
            { id: 'w3', html: '10q Revisão D+7 (D4 Distribuições & IC)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D1 Curva A — SQL Completo (32q · 24,1% — #1 DE D1!) + SQL Avançado (6q):</strong> JOINs (INNER/LEFT/FULL), <strong>WHERE vs HAVING</strong>, lógica de 3 valores com <strong>NULL</strong>, subconsultas, <strong>TRUNCATE × DELETE</strong>, <strong>CASCADE × NO ACTION</strong>; <strong>CTEs (inclusive recursivas!), Window Functions (OVER/PARTITION BY/ROW_NUMBER/RANK/DENSE_RANK)</strong> e Views.',
              curva: 'A',
              syncKey: 'bd-sql',
              driveRef: '01. BD > 06. Modelagem Física (SQL) + 12. SQL Avançado - Teoria.pdf',
              fgvTip: 'CTEs caíram na CVM 2024 e TCE-SC 2026! Pegadinhas clássicas FGV: COUNT(*) × COUNT(col) com NULL, ordem lógica (FROM→WHERE→GROUP BY→HAVING→SELECT→ORDER BY), RANK × DENSE_RANK.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D1 Curva A — Modelagem ER, Chaves & Normalização (18q · 13,5%):</strong> Modelo conceitual/lógico/físico, cardinalidades, entidades fracas, superchaves/candidatas/estrangeiras, <strong>dependências funcionais e Normalização (1FN, 2FN, 3FN, BCNF)</strong> vs desnormalização.',
              curva: 'A',
              syncKey: 'bd-sgbd-modelagem',
              driveRef: '01. BD > 01–05. Conceitos, Projeto, Mod. Conceitual/Lógica, Normalização + 11.01 Oracle',
              fgvTip: 'FGV dá uma tabela pronta e pede qual FN foi violada (2FN = dependência parcial de chave composta; 3FN = dependência transitiva; BCNF = determinante não é superchave).'
            }
          ]
        },
        {
          id: 'bacen-06',
          blockLabel: 'Bloco 06',
          topicTitle: 'Bloco Estendido: [#3 D1 · 38h] ACID/Isolamento (16q) + NoSQL/CAP (16q) + Índices (15q) + DW/Dimensional/SCD/Lakehouse (23q)',
          type: 'weekend',
          workItems: [
            {
              id: 'w1',
              html: '<strong>Manhã (3h) · Baterias D1:</strong> 25q SQL (JOINs/NULL/HAVING/CTEs/Window) + 15q Modelagem ER/Normalização (FGV CVM/TCEs)',
              curva: 'A',
              relatedSyncKey: 'bd-sql'
            },
            { id: 'w2', html: '15q G1 Português FGV + 10q G2 Inglês FGV (ritmo de prova)', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D1 Curva A — ACID (16q), NoSQL/CAP (16q) & Índices/Planos (15q):</strong> ACID, <strong>níveis de isolamento (dirty/non-repeatable/phantom read)</strong>, <strong>RPO × RTO</strong>, backup/WAL; <strong>NoSQL (MongoDB, Redis, Cassandra, Neo4j) + Teorema CAP</strong>; <strong>Índices B-Tree/Hash/Bitmap, particionamento e planos de execução (EXPLAIN)</strong>.',
              curva: 'A',
              syncKey: 'bd-acid-nosql',
              driveRef: '01. BD > 11. ACID + 02.01 NoSQL/CAP + 11.02 Mongo DB',
              fgvTip: 'Estes 3 subtópicos somam 47q (35% de D1!). Decore a matriz de anomalias por nível de isolamento e o caso de uso exato de cada família NoSQL.'
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D1 Curva B — Dimensional/OLAP (14q), DW×Lake×Lakehouse/Data Mesh (9q), Metadados & SCD:</strong> Estrela × Floco de Neve, Inmon × Kimball, operações OLAP (drill/roll-up/slice/dice), <strong>SCD Tipos 1/2/3</strong>, Data Lakehouse, Data Mesh e linhagem/catálogo.',
              curva: 'B',
              emergente: true,
              driveRef: '02. Dados > 02. BI · 03. Data Lake · 06. Governança · 07. Dados Abertos',
              fgvTip: 'Aposta Discursiva #4! DW segundo Inmon caiu na discursiva do MPES 2026 e Estrela na discursiva da CVM 2024.'
            }
          ]
        },
        {
          id: 'bacen-07',
          blockLabel: 'Bloco 07',
          topicTitle: 'SIMULADO FGV 1 (D4 + D1 + G1/G2) + DISCURSIVA #1 — Apostas Auditadas #4 (DW/SCD) e #5 (Regressão/DiD)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 1 (2h30):</span> 50q FGV (10 Port + 8 Inglês + 18 D4 Estatística/Regressão + 14 D1 SQL/Modelagem/ACID/NoSQL/DW).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #1 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #4:</strong> OLTP × DW × Lakehouse + Modelo Dimensional com SCD. <strong>Aposta #5:</strong> Avaliação de impacto de política com Regressão, DiD e testes de hipóteses.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> alimentar <code>erros_do_dia.md</code> com cada pegadinha FGV.' }
          ]
        },
        {
          id: 'bacen-08',
          blockLabel: 'Bloco 08',
          topicTitle: '[#1 D4] Séries Temporais/ARIMA (8q), Sobrevivência & EVT + [#2 D6 · 56h] CRISP-DM/KDD (14q) & Supervisionados (14q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D1: ACID, NoSQL/CAP, Índices e Modelagem Dimensional/DW (FGV)', curva: 'A', relatedSyncKey: 'bd-acid-nosql' },
            { id: 'w2', html: '12q G1 Português FGV (Compreensão e reescrita)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros Simulado 1' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D4 Curva B/C — Séries Temporais (8q), Sobrevivência & EVT:</strong> Decomposição, <strong>estacionariedade (ADF), FAC/FACP, ARIMA/SARIMA</strong>; <strong>Sobrevivência</strong> (censura à direita, <strong>Kaplan-Meier</strong>, log-rank, <strong>Cox</strong>); <strong>Valores Extremos (GEV: Gumbel/Fréchet/Weibull e POT/GPD)</strong>.',
              curva: 'B',
              emergente: true,
              noDrivePdf: true,
              fgvTip: 'Séries Temporais tem 8q e ganha peso no BCB (macro/crédito). Sobrevivência e EVT estão como SEM_HISTORICO_FGV — foque nos conceitos-chave sem se perder em demonstrações.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 Curva A — Tipos de Aprendizado/CRISP-DM/KDD (14q) + Supervisionados (14q):</strong> Supervisionado/Não Sup./Semissup./Reforço; fases <strong>CRISP-DM e KDD</strong>; <strong>k-NN, Naive Bayes, SVM (margem/kernel), Árvores (entropia/Gini/ganho de informação) e Regressão Logística</strong>.',
              curva: 'A',
              syncKey: 'ia-ml',
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML + 02.05 Mineração de Dados',
              fgvTip: 'Ganho de informação/entropia em árvore de decisão caiu na discursiva da CVM 2024! Domine diferenças entre k-NN (lazy/sensível à escala), SVM e Naive Bayes.'
            }
          ]
        },
        {
          id: 'bacen-09',
          blockLabel: 'Bloco 09',
          topicTitle: '[#2 D6 · 56h] Agrupamento/Anomalias (19q — #1 de D6!) + Validação/L1-L2/Leakage (12q) & Métricas F1/ROC/PR-AUC (10q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D6: CRISP-DM/KDD e Supervisionados (k-NN, SVM, Árvores, Naive Bayes) — FGV', curva: 'A', relatedSyncKey: 'ia-ml' },
            { id: 'w2', html: '10q D4: Séries Temporais (ARIMA) + Revisão D+7 Testes de Hipóteses', curva: 'C' },
            { id: 'w3', html: '10q G2 Inglês FGV (Ideia principal, inferência e modais/pronomes)', curva: 'B' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D6 Curva A — Agrupamento, Associação & Anomalias (19q · 13,8% — LÍDER DE D6!):</strong> <strong>k-Means</strong> (centróide, padronização, <strong>cotovelo e silhueta</strong>), Hierárquico (dendrograma), <strong>DBSCAN</strong> (densidade, ruído, formas não convexas), Regras de Associação (<strong>Apriori: suporte, confiança, lift</strong>) e detecção de anomalias (Isolation Forest).',
              curva: 'A',
              driveRef: '03. IA/ML > 01. Ciência de Dados/ML + 02.05 Mineração de Dados',
              fgvTip: 'Aposta Discursiva #7 (caiu no MPES 2026: k-means + padronização + cotovelo + silhueta!). Saiba calcular suporte/confiança/lift e diferenciar k-Means × DBSCAN.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 Curva A — Validação/Regularização (12q) & Métricas (10q):</strong> k-Fold/Estratificada/Temporal, <strong>overfitting × underfitting, viés-variância, L1 (Lasso/zera pesos) × L2 (Ridge), data leakage</strong>; <strong>Matriz de Confusão, Precisão, Recall, Especificidade, F1, ROC-AUC vs PR-AUC</strong> em classes raras.',
              curva: 'A',
              syncKey: 'ia-estatistica-eval',
              driveRef: '03. IA/ML > 01. ML + 02. Dados > BI/Lake/Gov/Pipeline',
              fgvTip: 'Aposta Discursiva #1 (TJDFT 2022 & TCE-GO 2024)! Em fraude (classe rara), acurácia engana — use PR-AUC, F1, Recall/Precisão e ajuste de limiar; nunca normalize antes do split (leakage)!'
            }
          ]
        },
        {
          id: 'bacen-10',
          blockLabel: 'Bloco 10',
          topicTitle: '[#2 D6 · 56h] PLN/TF-IDF/NER (19q — #1 empatado!) + Deep Learning CNN/RNN (17q) + Ensembles RF/XGBoost/LightGBM & PCA (12q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D6: k-Means/DBSCAN/Apriori + Validação/L1-L2/Leakage + Matriz de Confusão/F1/ROC (FGV)', curva: 'A', relatedSyncKey: 'ia-estatistica-eval' },
            { id: 'w2', html: '12q G1 Português FGV (Norma-padrão e pontuação com mudança de sentido)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+7 (D1 SQL & Normalização)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D6 Curva A — PLN (19q · 13,8%!) & Redes Neurais/Deep Learning (17q · 12,3%):</strong> <strong>PLN</strong>: tokenização, stopwords, <strong>stemming × lematização</strong>, BoW, <strong>TF-IDF</strong>, n-gramas, NER, Word2Vec; <strong>DL</strong>: perceptron, funções de ativação (ReLU/Sigmoid/Softmax), <strong>backpropagation</strong>, dropout, batch norm, <strong>CNN (convolução/pooling) × RNN/LSTM</strong> e noções de PyTorch.',
              curva: 'A',
              driveRef: '03. IA/ML > 02. NLP · 06. Visão Computacional',
              fgvTip: 'PLN + DL somam 36 questões em D6 (26%)! Clássicos FGV: stemming (corte bruto de sufixo) × lematização (dicionário/morfologia), cálculo intuitivo de TF-IDF e papel de ReLU contra vanishing gradient.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 Curva A/B — Ensembles (Bagging vs Boosting) & Redução de Dimensionalidade (10q):</strong> <strong>Random Forest (bagging — reduz variância)</strong> vs <strong>Gradient Boosting / XGBoost / LightGBM (boosting sequencial — reduz viés)</strong>; <strong>PCA (variância explicada/autovetores, requer padronização!)</strong>, SVD e One-Hot Encoding.',
              curva: 'A',
              emergente: true,
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML',
              fgvTip: 'Decore: Bagging = paralelo, reduz variância; Boosting = sequencial focado nos erros, reduz viés (risco de overfitting se taxa alta). PCA é não supervisionado e sensível à escala!'
            }
          ]
        },
        {
          id: 'bacen-11',
          blockLabel: 'Bloco 11',
          topicTitle: '[#2 D6 · 56h] LLMs/Transformers/BPE (8q) + Embeddings/HNSW (5q) + RAG (4q em 24–26!) + Prompt Injection/Guardrails & Agentes',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D6: PLN (TF-IDF/NER/stemming), Deep Learning (CNN/RNN/ativação), Ensembles e PCA (FGV)', curva: 'A' },
            { id: 'w2', html: '10q G2 Inglês FGV (Vocabulário e T/F em textos técnicos)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D6 Curva A (Emergente!) — LLMs/Transformers (8q), Prompts & Segurança de IA:</strong> Arquitetura <strong>Transformer (self-attention, encoder×decoder)</strong>, tokenização <strong>BPE × WordPiece</strong>, pré-treinamento × fine-tuning (LoRA/RLHF), temperatura/top-p, <strong>Prompt Engineering (zero/few-shot, CoT, structured outputs)</strong>, alucinações, <strong>Prompt Injection e Guardrails</strong>.',
              curva: 'A',
              emergente: true,
              syncKey: 'ia-llm-prompts',
              driveRef: '03. IA/ML > 03. IA Generativa + 04. Ética na IA - Teoria.pdf',
              fgvTip: 'FGV 2024–26 já cobrou BPE × WordPiece, custo/memória de pesos de LLM e diferença entre pré-treinamento, fine-tuning e prompting!'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D6 Curva A (Emergente!) — Embeddings/HNSW (5q), RAG (4q em 24–26!) & Agentes:</strong> <strong>Embeddings densos, similaridade de cosseno, busca vetorial (HNSW/IVF)</strong>; <strong>RAG</strong> (ingestão, chunking, recuperação híbrida, reranking, grounding, avaliação); <strong>Agentes/Multiagentes</strong> (tool use, memória, planejamento).',
              curva: 'A',
              emergente: true,
              syncKey: 'ia-agentes-rag',
              driveRef: '03. IA/ML > 05. RAG - Questões.pdf (+ resumo Agentes/Multiagentes)',
              fgvTip: 'Aposta Discursiva #2 (TCE-SC 2026 usou assistente RAG de normas!). RAG já caiu 4 vezes na FGV em 2024 e 2026 — domine quando usar RAG × Fine-Tuning.'
            }
          ]
        },
        {
          id: 'bacen-12',
          blockLabel: 'Bloco 12',
          topicTitle: '[#2 D6] MLOps/MLflow/Drift & SHAP/LIME + [#9 G4 · 18h] Improbidade 8.429 pós-2021 (13q — 34%!) & Anticorrupção 12.846 (8q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D6: LLMs, Transformers, Embeddings/HNSW, RAG, Prompt Injection e Guardrails (FGV 2024–26)', curva: 'A', relatedSyncKey: 'ia-agentes-rag' },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e Coesão)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D4 Regressão & Causal)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D6 Curva A (Emergente!) — MLOps/MLflow/Drift (1q CVM 2024) & Explicabilidade SHAP/LIME:</strong> Ciclo de vida de modelos, registro/versionamento (<strong>MLflow</strong>), <strong>data drift × concept drift</strong>, monitoramento; <strong>SHAP (valores de Shapley — global e local) × LIME (local)</strong> e mitigação de vieses.',
              curva: 'A',
              emergente: true,
              noDrivePdf: true,
              fgvTip: 'Aposta Discursiva #8! Data drift = muda distribuição de X; Concept drift = muda relação X→Y (caiu na CVM 2024!).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · #9 G4 Curva A — Improbidade 8.429 pós-2021 (13q · 34,2%!) & Anticorrupção 12.846 (8q · 21,1%):</strong> <strong>LIA (Lei 14.230/21): exigência de DOLO específico (fim da culpa!), rol TAXATIVO no art. 11, prescrição 8 anos (intercorrente 4), legitimidade MP</strong> + <strong>LAC: responsabilidade OBJETIVA de PJs</strong>, multa 0,1%–20%, acordo de leniência (CGU) e integridade.',
              curva: 'A',
              syncKey: 'dir-adm-cf',
              fgvTip: 'Improbidade + Anticorrupção = 55% de G4 (21/38q)! FGV adora testar se existe improbidade culposa (NÃO existe mais!) e quem sofre a Lei 12.846 (Pessoas Jurídicas, resp. objetiva).'
            }
          ]
        },
        {
          id: 'bacen-13',
          blockLabel: 'Bloco 13',
          topicTitle: 'Bloco Estendido: Consolidação Fase 1 (#1 D4 + #2 D6 + #3 D1) + [#9 G4] Lei 8.112/90 (8q) & Resp. Civil/Ética',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (3h):</strong> 25q D4 (Distribuições/Testes/IC/Regressão) + 25q D6 (Agrupamento/PLN/DL/Métricas/LLMs/RAG) + 15q D1 (SQL/ACID/NoSQL)', curva: 'A' },
            { id: 'w2', html: '15q G4: Improbidade (Lei 8.429 pós-2021) + Lei Anticorrupção (12.846) — FGV', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · #9 G4 Curva A/B — Lei 8.112/90 (8q · 21,1%), Resp. Civil Estado (4q) & Ética/Conflito (5q):</strong> Deveres/vedações (arts. 116–117), <strong>independência das instâncias (exceto absolvição penal por inexistência do fato ou negativa de autoria!)</strong>, penalidades/demissão art. 132, PAD/Sindicância; <strong>CF art. 37 §6º (resp. objetiva Estado + regresso subjetivo)</strong>; Ética e Lei 12.813/13.',
              curva: 'A',
              fgvTip: 'Pegadinha clássica FGV na 8.112: absolvição penal por FALTA DE PROVAS NÃO afasta punição administrativa!'
            },
            { id: 'h2', html: '<strong>Tarde · Caderno de Erros Fase 1:</strong> Revisar todas as fórmulas de D4, métricas de D6 e consultas SQL de D1 + 15q cronometradas G1/G2.' }
          ]
        },
        {
          id: 'bacen-14',
          blockLabel: 'Bloco 14',
          topicTitle: 'SIMULADO FGV 2 (D4 + D6 + D1 + G4) + DISCURSIVA #2 — Apostas Auditadas #1 (Fraude) e #7 (k-Means/Silhueta)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 2 (2h45):</span> 55q FGV (15 G1/G2/G4 + 15 D4 + 15 D6 + 10 D1).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #2 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #1 (TOP 1!):</strong> Classificador de fraude com classes raras (Precisão/Recall/F1/PR-AUC/limiar/leakage). <strong>Aposta #7:</strong> Segmentação com padronização, k-Means, cotovelo e silhueta.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> atualizar <code>erros_do_dia.md</code>.' }
          ]
        }
      ]
    },

    {
      id: 'bfase-2',
      title: 'FASE 2 — #4 D3 Eng. Dados (36h) + #6 D8 Projetos/Decisão (38h!) + #8 D7 Gov/LGPD/Seg (26h) + #10 D5 BI (22h) + #11 G3 RLM (21h) + #12 D2 Prog/R (18h)',
      range: 'Blocos 15 a 28 · Prioridades #4 a #12',
      workColTitle: 'Trabalho & Almoço — Questões FGV (QConcursos)',
      homeColTitle: 'Manhã (05h30) & Noite (19h45) — Foco Profundo',
      days: [
        {
          id: 'bacen-15',
          blockLabel: 'Bloco 15',
          topicTitle: '[#4 D3 · 36h] Computação em Nuvem (27q — 31% de D3!) + Spark/Hadoop/HDFS/YARN/Skew (19q — 22%)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G4: Lei 8.112/90, Resp. Civil Estado e Ética (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e Reescrita)', curva: 'A' },
            { id: 'w3', html: '15q Revisão D+7 (D6 Agrupamento, Métricas & LLMs/RAG)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D3 Curva A — Computação em Nuvem (27q · 31,0% — LÍDER DE D3!):</strong> <strong>IaaS × PaaS × SaaS</strong> (modelo de responsabilidade compartilhada!), nuvem pública/privada/híbrida, <strong>serverless & cold start</strong>, <strong>Multi-AZ × Multi-Region</strong>, elasticidade/escalabilidade horizontal×vertical, serviços analíticos gerenciados, FinOps e portabilidade.',
              curva: 'A',
              syncKey: 'cloud-virt',
              driveRef: '13. Outros tópicos > 02. Computação em Nuvem - Teoria.pdf',
              fgvTip: 'Quase 1/3 de toda Engenharia de Dados na FGV! Cuidado com responsabilidade compartilhada (quem patcheia SO em IaaS vs PaaS) e cold start em serverless.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D3 Curva A — Apache Spark & Ecossistema Hadoop (19q · 21,8%):</strong> <strong>Spark</strong> (Driver/Executor, RDD vs DataFrame, <strong>lazy evaluation: transformações vs ações</strong>, narrow vs wide/<strong>shuffle</strong>, <code>groupByKey</code> × <code>reduceByKey</code>, <strong>AQE/data skew</strong>); <strong>Hadoop, HDFS (blocos/NameNode/DataNode), MapReduce e YARN</strong>.',
              curva: 'A',
              syncKey: 'ia-dl-nlp-bigdata',
              driveRef: '02. Dados > 04. Big Data + 08. Big Data Avançado (+ 03.02 NLP · 03.06 Visão)',
              fgvTip: 'Nuvem + Spark/Hadoop = 53% de D3 (46/87q)! FGV adora perguntar por que groupByKey gera mais shuffle que reduceByKey e qual operação dispara execução (action).'
            }
          ]
        },
        {
          id: 'bacen-16',
          blockLabel: 'Bloco 16',
          topicTitle: '[#4 D3 · 36h] APIs REST/GraphQL/Scraping (15q — 17%) + Streaming/Kafka/Lambda×Kappa (9q) + ETL×ELT/Parquet',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D3: Nuvem (IaaS/PaaS/Serverless/Multi-AZ) + Spark/Hadoop/HDFS/YARN (FGV)', curva: 'A', relatedSyncKey: 'cloud-virt' },
            { id: 'w2', html: '10q G2 Inglês FGV (Vocabulário e Conectores)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D3 Curva A — APIs REST/GraphQL, JSON/XML & Web Scraping (15q · 17,2%):</strong> REST (verbos HTTP, <strong>idempotência de GET/PUT/DELETE × POST</strong>, status 2xx/4xx/5xx, paginação, rate limit), <strong>GraphQL</strong> (over/underfetching), JSON × XML, Web Scraping (ética/robots.txt) e estruturas de dados/hashing.',
              curva: 'A',
              syncKey: 'dev-apis-ed',
              driveRef: '07. Eng. SW > 03. Web Services + 07. Web Scraping (+ 05. Arq. Eventos)',
              fgvTip: 'Fast-Track Dev: foque nas pegadinhas teóricas de REST (idempotência de PUT×PATCH×POST, 401 Unauthorized × 403 Forbidden) e GraphQL.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D3 Curva A/B — Streaming/Kafka (9q · 10,3%) + ETL×ELT & Parquet (6q):</strong> <strong>Apache Kafka</strong> (tópicos, partições, offsets, <strong>consumer groups</strong>, retenção, garantia de entrega); <strong>Arquitetura Lambda × Kappa</strong>; <strong>ETL × ELT</strong>, staging, carga incremental e <strong>Parquet (colunar, compressão, predicate pushdown)</strong>.',
              curva: 'A',
              emergente: true,
              driveRef: '02. Dados > 09. Pipeline de Dados - Teoria.pdf (+ resumo Kafka/Parquet)',
              fgvTip: 'Aposta Discursiva #6! No Kafka, a ordem das mensagens só é garantida DENTRO de uma mesma partição, e cada partição é lida por no máximo 1 consumidor do mesmo consumer group.'
            }
          ]
        },
        {
          id: 'bacen-17',
          blockLabel: 'Bloco 17',
          topicTitle: '[#4 D3] Observabilidade/PromQL (6q) + Airflow/CDC/DataOps + [#11 G3 · 21h] Contagem (15q), Aritmética (15q) & Porcentagem (14q) = 60% de G3!',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D3: APIs REST/GraphQL, Kafka/Streaming, Lambda×Kappa, ETL×ELT e Parquet (FGV)', curva: 'A', relatedSyncKey: 'dev-apis-ed' },
            { id: 'w2', html: '12q G1 Português FGV (Tipos textuais e argumentação)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D6 Ensembles/PLN/DL)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D3 Curva A (Emergente 25–26!) — Observabilidade/PromQL (6q) + Airflow/CDC/Idempotência (1q):</strong> 3 pilares (<strong>Logs, Métricas, Traces</strong>), <strong>PromQL e explosão de cardinalidade</strong>; <strong>Apache Airflow</strong> (DAGs, Operators, Sensors, XComs, Backfill, Retries), <strong>CDC</strong> (Debezium/log-based), <strong>idempotência de pipelines</strong> e DataOps.',
              curva: 'A',
              emergente: true,
              syncKey: 'devops-iac-obs',
              driveRef: '09. DevOps > 01. DevOps/CI-CD (+ resumo Observabilidade/Airflow/CDC)',
              fgvTip: 'Observabilidade com PromQL/cardinalidade caiu 6 vezes em 2025–26! E Airflow/CDC caiu na CGE-SP 2025.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · #11 G3 Curva A — Núcleo Numérico FGV (44 de 74q = 60% de G3!):</strong> <strong>(1) Contagem e Probabilidade (15q · 20,3%)</strong>: PFC, permutação, arranjo, combinação, Casa dos Pombos; <strong>(2) Problemas Aritméticos e Proporcionalidade (15q · 20,3%)</strong>; <strong>(3) Porcentagem, Juros e Variação Sucessiva (14q · 18,9%)</strong>.',
              curva: 'A',
              fgvTip: 'SURPRESA DO RAIO-X EM G3: Contagem + Aritmética + Porcentagem representam 60% de RLM na FGV — muito mais que lógica proposicional pura (13,5%)!'
            }
          ]
        },
        {
          id: 'bacen-18',
          blockLabel: 'Bloco 18',
          topicTitle: '[#6 D8 · 38h — SURPRESA!] Gestão de Projetos: PMBOK, Scrum, EAP, Caminho Crítico & CPI/SPI (41q — 45% de D8!) + BPM/BPMN (8q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q G3 RLM FGV: Contagem/Probabilidade, Aritmética/Proporção e Porcentagem/Juros', curva: 'A' },
            { id: 'w2', html: '15q D3: Observabilidade/PromQL, Airflow/CDC e DataOps (FGV)', curva: 'A', relatedSyncKey: 'devops-iac-obs' },
            { id: 'w3', html: '10q G2 Inglês FGV (T/F explícito e conectores)', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · #6 D8 Curva A — Gestão de Projetos (41q · 45,1% DE D8! + 2 Discursivas MPES 2026!):</strong> <strong>PMBOK 6/7</strong> (grupos de processos, domínios de desempenho, <strong>EAP/WBS e regra dos 100%</strong>, <strong>Caminho Crítico/Folga</strong>, <strong>Gerenciamento do Valor Agregado: VP, VA, CR, IDC/CPI, IDP/SPI</strong>) + <strong>Scrum</strong> (papéis, artefatos, eventos, velocity) + <strong>Governo Digital/ePING (6q)</strong>.',
              curva: 'A',
              syncKey: 'gov-pmbok-digital',
              driveRef: '08.02 PMBOK 7 (+ Infográfico) + 04.01 Scrum + 13.01 Serviços Públicos Digitais',
              fgvTip: 'MAIOR DESCOBERTA DO RAIO-X: 41 das 91q de D8 foram Gestão de Projetos! Saiba calcular CPI = VA/CR, SPI = VA/VP e Caminho Crítico na ponta do lápis (caiu em 2 discursivas no MPES 2026!).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D8 Curva A — BPM/BPMN (8q · 8,8%) + D2 Testes/TDD (10q · 12,5%):</strong> <strong>BPMN</strong> (eventos início/intermediário/fim, <strong>gateways exclusivo XOR, inclusivo OR, paralelo AND</strong>, pools/lanes, AS-IS × TO-BE, cadeia de valor) + <strong>Testes de software (TDD, pirâmide, unitário/integração/regressão, pytest)</strong>.',
              curva: 'A',
              syncKey: 'engsw-testes-uml',
              driveRef: '07. Eng. SW > 02. Testes de Software + 06. BPM e BPMN - Teoria.pdf',
              fgvTip: 'FGV adora pegadinha de BPMN: troca símbolo de gateway exclusivo (X) × inclusivo (O) × paralelo (+), e confunde fluxo de sequência (linha contínua) com fluxo de mensagem (tracejada entre pools).'
            }
          ]
        },
        {
          id: 'bacen-19',
          blockLabel: 'Bloco 19',
          topicTitle: 'DESCANSO ESTRATÉGICO · Pausa de Recarga Mental #1 (Evitar Burnout no Modo Guerra!)',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Dia livre para sono extra (8h+), família e consolidar memória de longo prazo.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: máx. 20 min leves lendo o Caderno de Erros no celular).</em>' }
          ]
        },
        {
          id: 'bacen-20',
          blockLabel: 'Bloco 20',
          topicTitle: 'Bloco Estendido: [#6 D8 · 38h] Adm. Pública (13q) + BSC/SWOT/OKR (6q) + Políticas/LAI (10q) + Multicritério/PO/Contexto BCB',
          type: 'weekend',
          workItems: [
            {
              id: 'w1',
              html: '<strong>Manhã (3h) · Baterias D8:</strong> 30q Gestão de Projetos (PMBOK/Scrum/EAP/Caminho Crítico/CPI-SPI) + 15q BPM/BPMN (FGV CVM/MPES/TCEs)',
              curva: 'A',
              relatedSyncKey: 'gov-pmbok-digital'
            },
            { id: 'w2', html: '15q G1 Português FGV (Provas recentes CVM/STN/MPES)', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · D8 Curva A/B — Adm. Pública (13q), Planejamento (6q), Políticas Públicas (5q) & LAI (5q):</strong> <strong>Accountability (horizontal/vertical/societal)</strong>, modelos patrimonialista/burocrático/gerencial (NPM × governança pública); <strong>BSC (4 perspectivas), SWOT, OKR × KPI</strong>; ciclo de políticas públicas, <strong>eficácia × eficiência × efetividade</strong>; <strong>LAI (Lei 12.527: prazos 20+10d, sigilo 25/15/5 anos)</strong>.',
              curva: 'A',
              noDrivePdf: true,
              fgvTip: 'BSC/OKR/KPI foi discursiva no TCE-PE! Na LAI, decore 25 anos (ultrassecreta), 15 (secreta), 5 (reservada) e prazo de resposta 20 dias (+10 prorrogáveis).'
            },
            {
              id: 'h2',
              html: '<strong>Tarde · D8 Curva A/B (Emergente!) — Decisão Multicritério, Pesquisa Operacional (4q), COSO (3q) & Supervisão BCB:</strong> <strong>Análise multicritério (AHP/TOPSIS)</strong>, cenários/sensibilidade, decisão sob incerteza; <strong>PO (Programação Linear, Simplex, Teoria das Filas, Monte Carlo)</strong>; COSO/3 Linhas; uso de dados/IA em <strong>supervisão, regulação e estabilidade financeira no BCB</strong>.',
              curva: 'A',
              emergente: true,
              noDrivePdf: true,
              fgvTip: 'Multicritério e Contexto BCB são SEM_HISTORICO_FGV — ótimos argumentos de repertório para enriquecer as 2 Discursivas!'
            }
          ]
        },
        {
          id: 'bacen-21',
          blockLabel: 'Bloco 21',
          topicTitle: 'SIMULADO FGV 3 (D3 + D8 + D6 + Gerais) + DISCURSIVA #3 — Apostas #2 (LLM+RAG+LGPD) e #6 (Pipeline Kafka+Spark)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 3 (3h00):</span> 60q FGV (15 Gerais + 18 D3 Eng. Dados + 15 D8 Projetos/Adm.Pub/BPMN/BSC + 12 D6 LLMs/RAG).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #3 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #2:</strong> Assistente LLM+RAG de normas (arquitetura, alucinação, guardrails e LGPD). <strong>Aposta #6:</strong> Pipeline batch/streaming (Pix) com CDC, Kafka, Spark, idempotência e observabilidade.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> registrar erros no <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'bacen-22',
          blockLabel: 'Bloco 22',
          topicTitle: '[#8 D7 · 26h] LGPD Letra da Lei em Casos (18q — 24% de D7!) + LGPD pt. 2 Privacy by Design & Anonimização (Drive 10.01)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D8: Adm. Pública, BSC/SWOT/OKR, Políticas Públicas, LAI e Pesquisa Operacional (FGV)', curva: 'A' },
            { id: 'w2', html: '15q G3 RLM FGV (Contagem/Probabilidade e Porcentagem)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D3 Nuvem & Spark)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · #8 D7 Curva A — LGPD pt. 1 (18q · 24,3% — LÍDER DE D7!):</strong> Princípios (art. 6º), dado pessoal vs sensível vs anonimizado, <strong>10 bases legais (art. 7º) vs 8 bases sensíveis (art. 11 — NÃO existe legítimo interesse para dado sensível!)</strong>, direitos do titular (art. 18), controlador × operador × encarregado (DPO) e tratamento pelo Poder Público.',
              curva: 'A',
              syncKey: 'lgpd-base',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 1)',
              fgvTip: 'FGV conta historinha prática para aplicar a letra da lei: base legal errada para dado sensível, quem responde solidariamente (controlador/operador) e sanções da ANPD (2% até R$ 50 mi).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D7 Curva A/C — LGPD pt. 2, Privacy by Design & Anonimização (4q):</strong> <strong>Privacy by Design/Default</strong>, RIPD, comunicação de incidentes à ANPD/titular, <strong>anonimização (irreversível com meios razoáveis — sai da LGPD!) × pseudonimização (reversível com chave separada — continua na LGPD!)</strong>, mascaramento e tokenização.',
              curva: 'A',
              emergente: true,
              syncKey: 'lgpd-avancado',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 2)',
              fgvTip: 'Distinção obrigatória em objetiva e discursiva: dado pseudonimizado CONTINUA sendo dado pessoal sob a LGPD; anonimizado não (salvo se usado para formação de perfil comportamental).'
            }
          ]
        },
        {
          id: 'bacen-23',
          blockLabel: 'Bloco 23',
          topicTitle: '[#8 D7 · 26h] Cripto/Hash/OCSP (11q) + IAM/Zero Trust (9q) + ISO 27001/2/5 (16q) + DAMA-DMBOK/Qualidade/IA Resp. (Drive 02/06)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D7: LGPD (casos práticos, bases legais, sanções, anonimização × pseudonimização) — FGV', curva: 'A', relatedSyncKey: 'lgpd-base' },
            { id: 'w2', html: '12q G1 Português FGV (Reescrita e Norma-padrão)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · D7 Curva A — Criptografia/Hash/OCSP (11q) & CID/Segurança em Nuvem (8q):</strong> Simétrica (AES) × Assimétrica (RSA/ECC), envelope digital, hash (SHA-256), assinatura digital (autenticidade/integridade/irretratabilidade), <strong>OCSP × LCR (revogação de certificados!)</strong>, CIDAN e segurança em pipelines/APIs/nuvem.',
              curva: 'A',
              syncKey: 'seg-cripto-pki',
              driveRef: '06. Segurança > 01. Segurança da Informação - Teoria.pdf',
              fgvTip: 'Criptografia/PKI foi discursiva no TCE-PA 2024! FGV adora testar quem assina (chave PRIVADA do remetente) vs quem cifra (chave PÚBLICA do destinatário) e OCSP (online/tempo real) × LCR (lista).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D7 Curva A/B — IAM/Zero Trust (9q), ISO 27001/2/5 (8q), Incidentes (5q), DAMA-DMBOK (6q) & IA Responsável:</strong> <strong>IAM (RBAC/ABAC, privilégio mínimo)</strong>, <strong>Zero Trust (NIST 800-207)</strong>, <strong>ISO 27001/27002/27005</strong>, Continuidade/Incidentes; <strong>DAMA-DMBOK (data owner × data steward)</strong>, 8 dimensões da qualidade e <strong>IA Responsável ≠ Explicável</strong> + risco de modelos.',
              curva: 'A',
              syncKey: 'seg-iso-iam-zt',
              driveRef: '06. Segurança > 03–09 + 02.06 Governança de Dados',
              fgvTip: 'Aposta Discursiva #3 (DAMA no TCE-PA 2024 e CGE-SP 2025)! E IA Responsável ≠ Explicável já caiu na RFB 2023.'
            }
          ]
        },
        {
          id: 'bacen-24',
          blockLabel: 'Bloco 24',
          topicTitle: '[#10 D5 · 22h] EDA Ausentes/Outliers/Min-Max×Z-Score (10q — 38,5%!) + Ferramentas BI (6q) + Gestalt/Gráficos (5q) + Power BI & DAX',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D7: Cripto/OCSP, IAM/Zero Trust, ISO 27001/2/5, DAMA-DMBOK e Qualidade de Dados (FGV)', curva: 'A', relatedSyncKey: 'seg-iso-iam-zt' },
            { id: 'w2', html: '10q G2 Inglês FGV (Vocabulário e Inferência)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D8 Gestão de Projetos/EAP/CPI-SPI)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · #10 D5 Curva A — EDA (10q · 38,5% — LÍDER DE D5!), Ferramentas BI (6q) & Gestalt/Storytelling (5q):</strong> Tratamento de <strong>ausentes (MCAR/MAR/MNAR), outliers (IQR/Z-score), normalização Min-Max × padronização Z-Score</strong>, discretização; <strong>Superset/Metabase/Excel/Power Query</strong>; <strong>escolha de gráficos (evitar pizza >5 fatias, eixo Y truncado), princípios Gestalt</strong>, acessibilidade e storytelling.',
              curva: 'A',
              driveRef: '02. Dados > 02. Business Intelligence (+ resumo EDA/Gestalt/Storytelling)',
              fgvTip: 'EDA (normalização Min-Max vs Z-Score com cálculo!) caiu na discursiva da CVM 2024! Domine exatamente quando usar cada gráfico e o impacto de outliers em Min-Max.'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D5 Curva A/B (Emergente!) — Power BI (4q), DAX & KPIs:</strong> Relacionamentos (estrela), <strong>medidas (contexto de filtro, dinâmicas) × colunas calculadas (contexto de linha, consomem RAM)</strong>, <strong>DAX (<code>SUM</code> × <code>SUMX</code>, <code>CALCULATE</code>, <code>FILTER</code>, <code>ALL</code>, Time Intelligence)</strong> e KPIs (eficácia, eficiência, efetividade, carga cognitiva).',
              curva: 'A',
              emergente: true,
              noDrivePdf: true,
              fgvTip: 'DAX e KPIs estão como SEM_HISTORICO_FGV mas explícitos no Edital 01/2026: saiba diferenciar SUM (coluna) × SUMX (iterador linha a linha) e como CALCULATE modifica o contexto de filtro.'
            }
          ]
        },
        {
          id: 'bacen-25',
          blockLabel: 'Bloco 25',
          topicTitle: '[#12 D2 · 18h — Lacuna R + Fast-Track Dev] R tidyverse/ggplot2/Shiny (12q!) + Python Pandas/NumPy/Puro (26q) + Docker & K8s (14q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D5: EDA (Min-Max/Z-Score/outliers), BI/Power Query, Gestalt/Gráficos e Power BI/DAX (FGV)', curva: 'A' },
            {
              id: 'w2',
              html: '12q #7 G2 Inglês FGV (Leitura cronometrada — 8 pts na prova!)',
              curva: 'A',
              syncKey: 'ingles-tecnico',
              fgvTip: 'Treine leitura direta sem traduzir palavra por palavra: foco em falsos cognatos e conectores (however, although, whereas, provided that).'
            }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>05h30 · #12 D2 Curva A — Linguagem R (12q · 15% — LACUNA DE DEV!) + Python/Pandas/NumPy/sklearn (26q · 32,5%):</strong> <strong>R</strong>: vetores/data.frames (índice começa em 1!), <strong>tidyverse (<code>dplyr</code>: filter/select/mutate/group_by/summarise, <code>tidyr</code>), <code>data.table</code>, <code>ggplot2</code> (<code>aes</code>/<code>geom_*</code>/<code>facet_wrap</code>) e <code>Shiny</code> (<code>reactive</code> × <code>observe</code> × <code>eventReactive</code>)</strong>; <strong>Python</strong>: saída de código <code>pandas</code> (<code>groupby+iloc</code>, <code>merge×concat</code>, <code>inplace</code>), NumPy, <code>fit×transform</code> no sklearn.',
              curva: 'A',
              syncKey: 'dev-linguagens',
              driveRef: '05. Programação > 02. Python · 03. R · 05–08. NumPy/Pandas/Matplot/Git',
              fgvTip: 'R EMPATA com Python puro na FGV (12q cada)! FGV cobra saída exata de código Pandas (inplace, iloc×loc) e Shiny (reactive retorna valor com cache × observe só efeito colateral).'
            },
            {
              id: 'h2',
              html: '<strong>Noite · D2 Curva A/B — Docker & Kubernetes (14q · 17,5%) + Git/CI-CD/Algoritmos (13q):</strong> <strong>Docker</strong> (layers, COPY×ADD, CMD×ENTRYPOINT, volumes/networks), <strong>Kubernetes</strong> (Pods, Deployments, Services, <strong><code>livenessProbe</code> × <code>readinessProbe</code>, <code>kube-proxy</code></strong>); <strong>Git (<code>reset</code> × <code>revert</code>, rebase×merge)</strong>, CI/CD e complexidade/hash.',
              curva: 'A',
              syncKey: 'devops-k8s-cicd',
              driveRef: '09. DevOps > 01. DevOps/CI-CD · 02. Docker · 03. Kubernetes',
              fgvTip: 'Fast-Track Dev: Docker/K8s empatam com Pandas no topo de D2 (14q cada)! Decore liveness (reinicia container) × readiness (tira do tráfego do Service).'
            }
          ]
        },
        {
          id: 'bacen-26',
          blockLabel: 'Bloco 26',
          topicTitle: 'DESCANSO ESTRATÉGICO · Pausa de Recarga Mental #2 (Antes do Simulado Completo 90q!)',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Sono cheio e descanso antes de fechar RLM/Gerais e fazer a 1ª simulação completa de 9h.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-27',
          blockLabel: 'Bloco 27',
          topicTitle: 'Bloco Estendido: [#11 G3 · 21h] Lógica Proposicional/Geometria/Sequências (29q) + [#5 G1 & #7 G2] Treino Cronometrado + D2 R/Pandas',
          type: 'weekend',
          workItems: [
            {
              id: 'w1',
              html: '<strong>Manhã (3h) · D2 & G3:</strong> 25q D2 (R tidyverse/ggplot2/Shiny, Pandas/NumPy saída de código, Docker/K8s, TDD/Git) + 20q G3 (Contagem/Aritmética/Porcentagem)',
              curva: 'A',
              relatedSyncKey: 'dev-linguagens'
            },
            { id: 'w2', html: '15q G1 Português FGV + 10q G2 Inglês FGV (cronometrado em 50 min!)', curva: 'A' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Tarde · #11 G3 Curva A/B — Lógica (10q), Geometria/Matrizes (10q) & Sequências (9q):</strong> Tabela-verdade, <strong>equivalências da condicional (contrapositiva & disjunção)</strong>, <strong>negações (De Morgan + Todo/Algum/Nenhum)</strong>, conjuntos; áreas/volumes/cartesiano/matrizes; sequências e calendário.',
              curva: 'A',
              fgvTip: 'Equivalências clássicas FGV: (P→Q) ≡ (~Q→~P) ≡ (~P∨Q). Negação de (P→Q) é (P∧~Q) — "mantém a primeira E nega a segunda"!'
            },
            { id: 'h2', html: '<strong>Tarde · Revisão Fase 2:</strong> Consolidar erros de D3, D8, D7, D5, D2 e G3 para chegar voando no Simulado 4 Completo.' }
          ]
        },
        {
          id: 'bacen-28',
          blockLabel: 'Bloco 28',
          topicTitle: 'SIMULADO FGV 4 COMPLETO (90q 5h + 2 Discursivas 4h) — Apostas #3 (DAMA/LGPD) e #8 (Drift/SHAP) + Diagnóstico (<65%)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 4 COMPLETO (Manhã 5h reais):</span> 90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #4 (Tarde 4h reais) + Diagnóstico:</span> <strong>Aposta #3:</strong> Governança/DAMA/Qualidade/LGPD. <strong>Aposta #8:</strong> Modelo em produção (Drift, SHAP, risco e supervisão humana) + anotar suas <strong>3 piores matérias (&lt;65%)</strong> na aba Simulados!' }
          ]
        }
      ]
    },

    {
      id: 'bfase-3',
      title: 'FASE 3 — Alta Velocidade FGV por Ranking Auditado (1–12) + Ataque Cirúrgico às 3 Piores Matérias',
      range: 'Blocos 29 a 35 · Reta Final',
      workColTitle: 'Trabalho & Almoço — Baterias Dirigidas FGV',
      homeColTitle: 'Manhã & Noite — Revisão Ativa + 8 Esqueletos Discursivos',
      days: [
        {
          id: 'bacen-29',
          blockLabel: 'Bloco 29',
          topicTitle: 'Bateria Prioridade #1: D4 Estatística & Econometria (72h · 197q) + #5 G1 Português FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — #1 D4 (10 pts):</strong> Distribuições (57q), Descritiva (28q), Testes/p-valor (26q), IC/Amostra (24q), Regressão (21q), Bayes, ARIMA e Causal.', curva: 'A' },
            { id: 'w2', html: '15q #5 G1 Português FGV (Interpretação, Argumentação, Norma e Reescrita)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D4:</strong> Folha de fórmulas + matriz de testes paramétricos/não paramétricos + pressupostos MQO/ARIMA/DiD-PSM-RDD.' },
            { id: 'h2', html: '<strong>Esqueleto Discursivo (20 min):</strong> revisar Aposta #5 (Avaliação de política: Regressão + DiD + Hipóteses).' }
          ]
        },
        {
          id: 'bacen-30',
          blockLabel: 'Bloco 30',
          topicTitle: 'Bateria Prioridade #2: D6 ML, PLN, DL, LLMs & RAG (56h · 138q) + #7 G2 Inglês FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — #2 D6 (8 pts):</strong> Agrupamento/Anomalias (19q), PLN (19q), DL (17q), Supervisionados (14q), CRISP-DM (14q), Validação/L1-L2/Métricas, LLMs/RAG/MLOps/SHAP.', curva: 'A' },
            { id: 'w2', html: '12q #7 G2 Inglês FGV (Vocabulário, T/F e Conectores)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D6:</strong> Métricas desbalanceadas (F1/PR-AUC), k-Means/silhueta/DBSCAN, BPE×WordPiece, RAG×Fine-Tuning, Drift e SHAP.' },
            { id: 'h2', html: '<strong>Esqueletos Discursivos (25 min):</strong> revisar Apostas #1 (Fraude), #2 (RAG+LGPD), #7 (k-Means) e #8 (Drift/SHAP).' }
          ]
        },
        {
          id: 'bacen-31',
          blockLabel: 'Bloco 31',
          topicTitle: 'Bateria Prioridades #3 e #4: D1 BD/SQL (38h · 133q) + D3 Eng. Dados/Nuvem/Spark/Kafka (36h · 87q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — #3 D1 (10 pts):</strong> SQL (JOINs/NULL/HAVING/CTEs/Window), ER/Normalização, ACID/Isolamento, NoSQL/CAP, Índices e Dimensional/SCD.', curva: 'A' },
            { id: 'w2', html: '<strong>25q FGV — #4 D3 (8 pts):</strong> Nuvem (IaaS/PaaS/Serverless/Multi-AZ), Spark/Hadoop, APIs REST/GraphQL, Kafka/Streaming, PromQL e Airflow/CDC.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D1 & D3:</strong> Armadilhas SQL FGV, matriz de isolamento ACID, Spark lazy/shuffle/skew, Kafka partições e idempotência.' },
            { id: 'h2', html: '<strong>Esqueletos Discursivos (20 min):</strong> revisar Apostas #4 (DW/Lakehouse/SCD) e #6 (Pipeline CDC/Kafka/Spark/Observabilidade).' }
          ]
        },
        {
          id: 'bacen-32',
          blockLabel: 'Bloco 32',
          topicTitle: 'Bateria Prioridades #6 e #8: D8 Projetos/Adm.Pub/BPM (38h · 91q) + D7 LGPD/Cripto/IAM/DAMA (26h · 74q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — #6 D8 (6 pts):</strong> Gestão de Projetos (PMBOK/Scrum/EAP/Caminho Crítico/CPI-SPI — 45%!), Adm. Pública, BPMN, BSC/OKR, LAI e PO.', curva: 'A' },
            { id: 'w2', html: '<strong>25q FGV — #8 D7 (6 pts):</strong> LGPD casos, Cripto/OCSP, IAM/Zero Trust, ISO 27001/2/5, DAMA-DMBOK, Qualidade e Anonimização.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D8 & D7:</strong> Fórmulas CPI/SPI/Caminho Crítico, gateways BPMN, prazos LAI (25/15/5), bases LGPD, OCSP×LCR e DAMA owner×steward.' },
            { id: 'h2', html: '<strong>Esqueleto Discursivo (20 min):</strong> revisar Aposta #3 (Governança/DAMA/Qualidade/LGPD) + reserva EAP/BSC.' }
          ]
        },
        {
          id: 'bacen-33',
          blockLabel: 'Bloco 33',
          topicTitle: 'Bateria Prioridades #9–#12: G4 Improbidade/12.846/8.112 + D5 EDA/BI/DAX + G3 RLM + D2 R/Pandas/K8s',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — #9 G4 & #11 G3:</strong> Improbidade 8.429 pós-2021, 12.846, 8.112 + RLM Contagem/Aritmética/Porcentagem/Lógica.', curva: 'A' },
            { id: 'w2', html: '<strong>25q FGV — #10 D5 & #12 D2:</strong> EDA (Min-Max×Z-Score/outliers), BI/Gestalt/DAX + R (tidyverse/ggplot2/Shiny), Pandas, Docker/K8s e TDD.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Quadros-Resumo:</strong> Dolo LIA × Resp. Objetiva LAC × PAD 8.112; Pandas × dplyr/Shiny; SUM × SUMX/CALCULATE; liveness × readiness.' },
            { id: 'h2', html: 'Revisar todos os erros acumulados de G4, D5, G3 e D2.' }
          ]
        },
        {
          id: 'bacen-34',
          blockLabel: 'Bloco 34',
          topicTitle: 'Ataque Cirúrgico FGV (3 Piores do Simulado 4) + Revisão dos 8 Esqueletos Discursivos Auditados',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (Ataque Cirúrgico · 3h): 60q FGV filtradas EXCLUSIVAMENTE nas suas 3 piores disciplinas do Simulado 4</strong>', curva: 'A' },
            { id: 'w2', html: '15q G1 Português FGV + 10q G2 Inglês FGV (ritmo de prova)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Tarde · Lacunas:</strong> Fechar 100% dos erros do ataque cirúrgico.' },
            { id: 'h2', html: '<strong>Blindagem Discursiva (40 pts!):</strong> Revisar todas as 8 apostas auditadas (+ reserva EAP/BSC) no padrão 30 linhas: <em>(1) Resposta direta ao comando → (2) Fundamentação técnica/estatística/normativa → (3) Trade-offs, riscos e governança no BCB</em>.' }
          ]
        },
        {
          id: 'bacen-35',
          blockLabel: 'Bloco 35',
          topicTitle: 'SIMULADO FINAL GERAL FGV (90q Obj 5h + 2 Discursivas Inéditas 4h) + Caderno Definitivo',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FINAL GERAL FGV (Manhã 5h reais):</span> 90q no peso EXATO (30 Gerais + 60 Específicas, sem celular, cartão-resposta!).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FINAL (Tarde 4h reais) + Consolidação:</span> 2 questões inéditas × 30 linhas + consolidar o <strong>Caderno de Erros definitivo</strong> para a Semana de Ouro.' }
          ]
        }
      ]
    },

    {
      id: 'bfase-4',
      title: 'FASE 4 — Semana de Ouro (Rumo a 11/04/2027): Só Curva A Auditada (1.158q), Decoreba e Confiança',
      range: 'Blocos 36 a 41 + Prova',
      workColTitle: 'Trabalho & Almoço — "Questões FGV que Errei" + Gerais',
      homeColTitle: 'Manhã & Noite — Revisão Curva A Cirúrgica',
      days: [
        {
          id: 'bacen-36',
          blockLabel: 'Bloco 36',
          topicTitle: 'Revisão Curva A — #1 D4 Estatística & Econometria (197q auditadas · 72h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D4 (Distribuições 57q, Descritiva 28q, Testes 26q, IC 24q, Regressão 21q, Causal)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e Reescrita)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D4 (10 pts):</strong> Reler folha final de fórmulas (Binomial/Poisson/Normal/TCL, IC/tamanho amostra, tabela de testes, diagnósticos MQO, ARIMA e DiD/PSM/RDD).' },
            { id: 'h2', html: 'Revisar os 15 erros mais críticos de D4.' }
          ]
        },
        {
          id: 'bacen-37',
          blockLabel: 'Bloco 37',
          topicTitle: 'Revisão Curva A — #2 D6 Aprendizado de Máquina, DL, PLN, LLMs & RAG (138q · 56h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D6 (k-Means/DBSCAN, PLN/TF-IDF, DL, Métricas F1/PR-AUC, LLMs/RAG, MLOps/Drift, SHAP)', curva: 'A' },
            { id: 'w2', html: '10q G2 Inglês FGV (8 pts — leitura rápida)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D6 (8 pts):</strong> Reler matriz de algoritmos, L1×L2, leakage, métricas em classes raras, BPE×WordPiece, RAG/HNSW/Guardrails, Drift e SHAP.' },
            { id: 'h2', html: 'Revisar esqueletos das Apostas Discursivas #1, #2, #7 e #8.' }
          ]
        },
        {
          id: 'bacen-38',
          blockLabel: 'Bloco 38',
          topicTitle: 'Revisão Curva A — #3 D1 BD/SQL (133q · 38h) + #4 D3 Eng. Dados (87q · 36h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D1 (SQL/NULL/HAVING/CTEs/Window, ER/Normalização, ACID/Isolamento, NoSQL/CAP, Índices) + D3 (Nuvem/Spark/APIs/Kafka/PromQL)', curva: 'A' },
            { id: 'w2', html: '12q G3 RLM FGV (Contagem, Aritmética, Porcentagem e Equivalências)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D1 (10 pts):</strong> Pegadinhas SQL FGV, 1FN–BCNF, níveis de isolamento ACID, NoSQL/CAP, SCD e Lakehouse.' },
            { id: 'h2', html: '<strong>Curva A · D3 (8 pts):</strong> Nuvem (31%!), Spark lazy/shuffle/skew (22%!), REST/GraphQL, Kafka, PromQL e Airflow/CDC.' }
          ]
        },
        {
          id: 'bacen-39',
          blockLabel: 'Bloco 39',
          topicTitle: 'Revisão Curva A — #6 D8 Projetos/Adm.Pub/BPM (91q · 38h) + #8 D7 Gov/LGPD/Seg (74q · 26h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D8 (Projetos PMBOK/Scrum/EAP/CPI-SPI — 45%!, Adm.Pub, BPMN, BSC, LAI) + D7 (LGPD, Cripto/OCSP, IAM/ZT, ISO, DAMA)', curva: 'A' },
            { id: 'w2', html: '10q G1 Português FGV', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D8 (6 pts):</strong> EAP regra 100%, Caminho Crítico, CPI/SPI, Scrum, gateways BPMN, BSC/OKR e prazos LAI (25/15/5).' },
            { id: 'h2', html: '<strong>Curva A · D7 (6 pts):</strong> Bases LGPD (art. 7º×11), Anonimização×Pseudonimização, OCSP×LCR, Zero Trust NIST 800-207, ISO 27001/2/5 e DAMA.' }
          ]
        },
        {
          id: 'bacen-40',
          blockLabel: 'Bloco 40',
          topicTitle: 'Fechamento Expresso Curva A: #9 G4 (8.429/12.846/8.112) + #10 D5 (EDA/BI/DAX) + #12 D2 (R/Pandas/K8s)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros G4 (Improbidade 8.429 pós-2021, 12.846, 8.112) + D5 (EDA Min-Max×Z-Score, Gestalt, DAX) + D2 (R/Shiny, Pandas, K8s)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Fechamento Expresso:</strong> Dolo/prescrição 8.429, multas 12.846, PAD 8.112; fórmulas Min-Max×Z-Score, DAX (SUM×SUMX/CALCULATE); R (dplyr/ggplot2/Shiny reactive×observe), Pandas e K8s liveness×readiness.' },
            { id: 'h2', html: 'Reler os <strong>30 erros mais críticos FGV</strong> + revisão leve dos 8 esqueletos discursivos.' }
          ]
        },
        {
          id: 'bacen-41',
          blockLabel: 'Bloco 41',
          topicTitle: 'Véspera (10/04/2027): Tabelas de Decoreba Curta (Curva A) + Descanso Total',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (máx. 2h leves):</strong> Só tabelas de decoreba curta (fórmulas D4, CPI/SPI, prazos 8.429/12.846/8.112/LGPD/LAI, equivalências G3, sintaxe R/Pandas/SQL/DAX).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>DESCANSO TOTAL tarde e noite:</strong> separar documento original com foto, canetas azul/preta transparentes, comprovante de inscrição, lanche/almoço leve para o intervalo 13h–15h30, hidratar e dormir 8h.' }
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
            { id: 'h2', html: '<strong>TARDE (16h–20h · 4h · 2 Discursivas × 30 linhas · 40 pts):</strong> <strong>Mínimo 10/20 em CADA questão!</strong> Planejar estrutura (20 min) → Rascunho objetivo item a item respondendo cada tópico do comando (1h10/questão) → Transcrição legível para folha definitiva (30 min/questão), sem assinar ou identificar.' }
          ]
        }
      ]
    }
  ]
};
