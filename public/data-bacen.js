window.SHARED_TOPICS = [
<<<<<<< Updated upstream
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
=======
  { key: 'lgpd-base', group: '10. Legislação & Privacidade (Drive)', label: 'LGPD (Lei 13.709/18) — Princípios, conceitos, bases legais e direitos dos titulares', driveRef: '10. Legislação > 01. LGPD' },
  { key: 'lgpd-avancado', group: '10. Legislação & Privacidade (Drive)', label: 'LGPD pt. 2 (Agentes, Encarregado/DPO, compartilhamento, incidentes, Privacy by Design/Default)', driveRef: '10. Legislação > 01. LGPD' },
  { key: 'dir-adm-cf', group: 'Conhecimentos Gerais Comuns', label: 'Princípios Constitucionais da Administração Pública, Moralidade, Ética e Integridade' },
  { key: 'ingles-tecnico', group: 'Conhecimentos Gerais Comuns', label: 'Língua Inglesa (leitura, interpretação e inferências — 8q no BACEN Perfil 3!)' },
  { key: 'bd-sql', group: '01. Banco de Dados & 11. SGBDs (Drive)', label: 'SQL Completo & Avançado (DDL/DML/DQL/DCL, JOINs, CTEs, Window Functions, Views, Índices e Otimização)', driveRef: '01. BD > 06. SQL + 12. SQL Avançado' },
  { key: 'bd-sgbd-modelagem', group: '01. Banco de Dados & 11. SGBDs (Drive)', label: 'Modelagem Conceitual, Lógica e Física (MER, Cardinalidade, Normalização e Desnormalização)', driveRef: '01. BD > 01–05' },
  { key: 'bd-acid-nosql', group: '01. Banco de Dados & 11. SGBDs (Drive)', label: 'Transações (ACID), Concorrência/Bloqueios, Particionamento & Bancos NoSQL (Documentos, KV, Colunar, Grafos, Séries Temporais)', driveRef: '01. BD > 11. ACID + 02. Dados > 01. NoSQL/CAP + 11. Mongo DB' },
  { key: 'ia-ml', group: '02–03. Dados, BI, Big Data & IA/ML (Drive)', label: 'Aprendizado de Máquina, Ciência de Dados, Feature Engineering, XGBoost/LightGBM, DBSCAN/PCA & SHAP', driveRef: '03. IA/ML > 01. Ciência de Dados/ML + 02.05 Mineração' },
  { key: 'ia-estatistica-eval', group: '02–03. Dados, BI, Big Data & IA/ML (Drive)', label: 'Business Intelligence (BI/Power BI/DAX), Data Lake, Pipeline, Governança de Dados, Dados Abertos & Métricas ML', driveRef: '02. Dados > 02. BI · 03. Data Lake · 06. Gov. · 07. Dados Abertos · 09. Pipeline' },
  { key: 'ia-dl-nlp-bigdata', group: '02–03. Dados, BI, Big Data & IA/ML (Drive)', label: 'NLP, Deep Learning (CNN/RNN/PyTorch/Transformers) & Big Data Distribuído (Spark, Hadoop, HDFS, MapReduce, YARN, Hive)', driveRef: '03. IA/ML > 02. NLP + 02.04/08 Big Data' },
  { key: 'ia-llm-prompts', group: '02–03. Dados, BI, Big Data & IA/ML (Drive)', label: 'LLMs, Engenharia de Prompts, Alucinações, Guardrails, Prompt Injection & Ética / IA Responsável', driveRef: '03. IA/ML > 03. IA Generativa + 04. Ética na IA' },
  { key: 'ia-agentes-rag', group: '02–03. Dados, BI, Big Data & IA/ML (Drive)', label: 'RAG (Chunking, Reranking, Grounding), Embeddings/Bancos Vetoriais & Agentes / Sistemas Multiagentes', driveRef: '03. IA/ML > 05. RAG - Questões' },
  { key: 'dev-linguagens', group: '05. Programação & Stack Dados (Drive)', label: 'Python (NumPy, pandas, SciPy, statsmodels, scikit-learn), R (tidyverse, data.table, ggplot2, Shiny, caret/tidymodels) & Git', driveRef: '05. Programação > 02. Python · 03. R · 05–07. NumPy/Pandas/Matplot · 08. Git' },
  { key: 'dev-apis-ed', group: '05. Programação & 07. Eng. SW (Drive)', label: 'Algoritmos, Estruturas de Dados, Complexidade, Busca/Ordenação/Hashing & Integração por APIs REST', driveRef: '07. Eng. SW > 03. Web Services' },
  { key: 'engsw-testes-uml', group: '07. Eng. de Software & Processos (Drive)', label: 'Testes Unitários, Integração, Regressão e Qualidade de Dados + Gerenciamento de Processos (BPM)', driveRef: '07. Eng. SW > 02. Testes + 06. BPM e BPMN' },
  { key: 'seg-cripto-pki', group: '06. Segurança da Informação (Drive)', label: 'Segurança Base (CIDAN), Classificação da Informação, Criptografia, Gestão de Chaves e Segredos', driveRef: '06. Segurança > 01. Segurança da Informação' },
  { key: 'seg-iso-iam-zt', group: '06. Segurança da Informação (Drive)', label: 'ISO/IEC 27001 e 27002, Continuidade/Backup, Resposta a Incidentes, IAM (RBAC/ABAC) & Zero Trust', driveRef: '06. Segurança > 03. Continuidade · 04. IAM · 05. Zero Trust · 07–09. ISO/Incidentes' },
  { key: 'gov-pmbok-digital', group: '08. Gestão & 13. Governo Digital (Drive)', label: 'Gestão de Projetos (PMBOK 7), Planejamento Estratégico, Indicadores & Governo Digital', driveRef: '08.02 PMBOK 7 + 13.01 Serviços Públicos Digitais' },
  { key: 'devops-k8s-cicd', group: '09. DevOps, Containers & CI/CD (Drive)', label: 'Noções de CI/CD, Contêineres Docker e Orquestração com Kubernetes', driveRef: '09. DevOps > 01. DevOps/CI-CD · 02. Docker · 03. Kubernetes' },
  { key: 'devops-iac-obs', group: '09. DevOps & DataOps (Drive)', label: 'Observabilidade de Pipelines (Logs, Métricas, Alertas, Rastreamento), Resiliência e DataOps', driveRef: '09.01 DevOps/CI-CD (+ resumo Observabilidade/DataOps)' },
  { key: 'cloud-virt', group: '13. Computação em Nuvem (Drive)', label: 'Computação em Nuvem (Serviços Analíticos Gerenciados, Serverless, Elasticidade, Custos, Portabilidade)', driveRef: '13. Outros > 02. Computação em Nuvem' }
>>>>>>> Stashed changes
];

window.BACEN_SCHEDULE_DATA = {
  id: 'bacen',
<<<<<<< Updated upstream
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
=======
  shortName: 'BACEN · Dados (FGV)',
  meta: {
    title: 'Cronograma por Conteúdo — BACEN 2026/2027 (Auditor · Perfil 3: Inteligência de Dados)',
    subtitle: 'Edital BCB nº 1/2026 (DOU 28/12/2026 · Banca FGV) — 38 vagas (BSB 26, SP 7, RJ 5) · Remuneração R$ 20.000 · Prova em 11/04/2027',
    badges: [
      'Prova: 11/04/2027 · Manhã 90q (8h–13h) + Tarde 2 Discursivas (16h–20h)',
      'Específicos = 100/130 pts das provas (60 Obj + 40 Disc · 76,9%!)',
      'Corte: mín. 15/30 Gerais + 30/60 Específicos + 10/20 em CADA Discursiva',
      'Sincronizado com TCE-GO (21 tópicos em comum)'
    ],
    examDateIso: '2027-04-11',
    footerNote:
      'Planejamento atualizado para o Edital BCB nº 1/2026 (24/12/2026, DOU 28/12/2026 · Banca FGV) — Cargo: Auditor do Banco Central do Brasil · Perfil 3 - Inteligência de Dados (30q Gerais + 60q Específicos + 2 Discursivas de 30 linhas/20pts + 10pts Títulos). Inscrições: 04/01 a 04/02/2027.'
  },

  kpis: [
    { value: '11/04/2027', label: 'Data da Prova (Obj + Disc)' },
    { value: '90q + 2 Disc', label: '30 Gerais + 60 Esp. + 40 pts' },
    { value: '20q Topo', label: 'BD/Arq (10) + Est/Econ (10)' },
    { value: '5 Simulados FGV', label: '+ 10 Discursivas (30 linhas)' },
    { value: '21 Sincroniz.', label: 'Aproveitados do TCE-GO' }
>>>>>>> Stashed changes
  ],

  dailyRoutine: [
    {
      id: 'rot-1',
      time: '05h30 – 07h20',
      block: 'ANTES DO TRABALHO · OURO',
      blockSub: '1h40 foco absoluto',
      tagType: 'amber',
      detailHtml:
<<<<<<< Updated upstream
        '<strong>TURNO MAIS NOBRE DO MODO GUERRA (cérebro 100% zerado):</strong> dedicado a <strong>#1 D4 Estatística/Econometria (72h)</strong> e <strong>#2 D6 ML/IA (56h)</strong> — onde há conta, demonstração e maior ganho marginal. Celular em outro cômodo, zero rede social.'
=======
        '<strong>Não tente acordar às 5h.</strong> Sono >7h é indispensável para aguentar <strong>9 horas de prova no dia 11/04/2027</strong> (5h manhã + 4h tarde) e leitura densa da FGV. <em>(Opcional no trajeto: áudio-resumo de LGPD, DAMA-DMBOK ou Leis 8.112/8.429/12.846).</em>'
>>>>>>> Stashed changes
    },
    {
      id: 'rot-2',
      time: '07h20 – 07h55',
      block: 'Banho, café e trajeto',
      tagType: 'plain',
      detailHtml:
<<<<<<< Updated upstream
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
=======
        '<strong>15 a 20 questões FGV no QConcursos</strong> da matéria estudada no <strong>bloco anterior (D+1)</strong> — priorizando Eixo 4 (Estatística/Econometria), Eixo 1 (BD/SQL/Arquitetura), Eixo 3 (Engenharia de Dados) e Eixo 6 (ML/IA).'
    },
    {
      id: 'rot-3',
      time: 'Almoço (25–30 min)',
      block: 'ARMA SECRETA · GERAIS FGV',
      tagType: 'amber',
      detailHtml:
        '<strong>Alternar Português FGV (10q) e Inglês FGV (8q!) / RLM FGV (6q).</strong> São 30q de Gerais com corte eliminatório de 15/30 — manter 10 questões/dia no almoço garante 22–25/30 sem roubar tempo da noite dos Específicos!'
>>>>>>> Stashed changes
    },
    {
      id: 'rot-4',
      time: 'Almoço (35–40 min)',
      block: 'ARMA SECRETA · GERAIS FGV',
      tagType: 'amber',
      detailHtml:
<<<<<<< Updated upstream
        '<strong>12 a 15 questões de Gerais FGV (100h no plano!):</strong> revezar <strong>G1 Português (36h · 10 pts)</strong>, <strong>G2 Inglês (24h · 8 pts)</strong>, <strong>G3 RLM (21h — Contagem/Aritmética/Porcentagem!)</strong> e <strong>G4 Legislação (18h — 8.429/12.846/8.112)</strong>. Garante os 30 pts sem tocar na manhã/noite!'
=======
        '<strong>10 a 15 questões de Revisão (D+7 / "Questões que errei") ou Fast-Track SQL / Python / R.</strong> Nos últimos 5 min, salve 5–10 frases-chave ou fórmulas erradas no <code>erros_do_dia.md</code>.'
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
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
=======
        'Revisão rápida das 5–10 linhas/fórmulas anotadas no <code>erros_do_dia.md</code> (especialmente pressupostos econométricos, funções SQL/R/DAX e pegadinhas FGV).'
    },
    {
      id: 'rot-7',
      time: '19h55 – 21h05',
      block: 'BLOCO PRINCIPAL · PERFIL 3',
      blockSub: '1h10 foco total',
      tagType: 'blue',
      detailHtml:
        '<strong>Núcleo Duro de Inteligência de Dados</strong> (Estatística/Econometria/Causalidade, SQL/Arquitetura, Airflow/Kafka/Spark, ML/RAG/LLMs ou Power BI/DAX). Se o item já estiver <code>🔗 Sincronizado com TCE-GO</code>, pule direto para lacunas novas e questões FGV!'
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
      time: '21h05 – 21h15',
      block: 'Pausa real (10 min)',
      tagType: 'plain',
      detailHtml: 'Água, alongar as costas, falar com a esposa (zero tela/Instagram).'
=======
      time: '21h15 – 22h15',
      block: 'BLOCO SECUNDÁRIO',
      blockSub: '1h00 teoria/leis/prática',
      tagType: 'blue',
      detailHtml:
        '<strong>Legislação & Ética</strong> (8.112/90, 8.429/92, 12.846/13, Conflito de Interesses), <strong>Qualidade/DAMA-DMBOK/LGPD</strong>, <strong>Inteligência de Decisão</strong> ou fechamento do PDF/prática do bloco.'
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
        '<strong>07h30 – 10h30 (3h00):</strong> Bloco Manhã Pesado — baterias longas de <strong>D4 Estatística/Econometria</strong>, <strong>D6 ML/LLMs/RAG</strong> ou <strong>D1 SQL/Modelagem</strong>.',
        '<strong>10h30 – 11h00:</strong> Café reforçado e pausa real.',
        '<strong>11h00 – 13h30 (2h30):</strong> Bloco Tarde — fechar pontos cegos de Dev (<strong>R/Shiny, D8 Projetos/EAP/CPI-SPI, D5 EDA/DAX, D7 DAMA/LGPD</strong>) + PDFs densos do Drive.',
        '<strong>14h30 – 15h30 (1h00 opcional):</strong> Revisão semanal completa do <code>erros_do_dia.md</code> + 1 esqueleto discursivo.',
        '<strong>Após 15h30: FIM DE TARDE & NOITE 100% LIVRES</strong> para casal e recarga!'
=======
        '<strong>08h00 – 10h30 (2h30):</strong> Bloco Manhã (baterias maiores FGV de Estatística/Econometria, SQL/Arquitetura, Python/R ou Inglês/Português FGV).',
        '<strong>10h30 – 11h00:</strong> Café e pausa real.',
        '<strong>11h00 – 13h30 (2h30):</strong> Bloco Tarde (temas densos do Perfil 3 sem PDF no Drive: Séries Temporais/Sobrevivência, Stack R/Python, DAMA-DMBOK ou Pesquisa Operacional).',
        '<strong>Após 13h30/14h00: TARDE/NOITE 100% LIVRE</strong> para casal e descanso!'
>>>>>>> Stashed changes
      ]
    },
    sunday: {
      title: 'Modo Guerra — Domingo / Simulado FGV (07h30 – 15h00 | 6h+ líquidas)',
      items: [
<<<<<<< Updated upstream
        '<strong>Simulados 1, 2 e 3 (Parciais FGV):</strong> 07h30–10h30 Simulado FGV (A–E) → pausa → 11h00–13h00 <strong>2 Discursivas manuscritas (30 linhas cada, das 8 apostas auditadas!)</strong> → 13h30–15h00 Correção cirúrgica.',
        '<strong>Simulados 4 e 5 (Completos — padrão 11/04/2027!):</strong> 08h00–13h00 <strong>90q Objetiva (5h reais)</strong> → almoço sem celular → 14h30–17h30 <strong>2 Discursivas × 30 linhas</strong> + diagnóstico das 3 piores (<65%).',
        '<strong>Restante do domingo: LIVRE</strong> para descansar de verdade!'
      ]
    },
    goldenRulesHtml:
      '<strong>4 Leis do Raio-X Auditado (1.158q FGV · 450h):</strong> <strong>(1) Ataque onde dá mais ponto por hora:</strong> #1 D4 Estatística (72h/197q) + #2 D6 ML/IA (56h/138q) + #3 D1 BD (38h/133q) + #4 D3 Eng. Dados (36h/87q) = <strong>202h das 450h!</strong> <strong>(2) Não subestime as 3 surpresas do Raio-X:</strong> Gestão de Projetos/PMBOK/Scrum é <strong>45% de D8</strong> (41/91q!); <strong>Linguagem R empata com Python puro em D2</strong> (12q cada); e em G3 RLM, <strong>Contagem + Aritmética + Porcentagem = ~60%</strong> (mais que lógica pura!). <strong>(3) Treine as 8 apostas discursivas à mão:</strong> 2×20 pts (mín. 10 cada) só de Específicas. <strong>(4) Use os 21 tópicos sincronizados com o TCE-GO</strong> para pular teoria repetida e ir direto às pegadinhas FGV.'
=======
        '<strong>Simulados 1, 2 e 3 (Parciais FGV):</strong> 08h00–10h30 Simulado FGV (A–E) → pausa → 11h00–13h30 <strong>2 Questões Discursivas manuscritas (máx. 30 linhas cada!)</strong> + Correção.',
        '<strong>Simulados 4 e 5 (Completos FGV — modelo 11/04/2027):</strong> Manhã <strong>90q em 5h (8h–13h)</strong> → almoço → Tarde <strong>2 Discursivas de 30 linhas (até 4h)</strong> + diagnóstico.',
        '<strong>Restante do domingo: LIVRE</strong> para descansar!'
      ]
    },
    goldenRulesHtml:
      '<strong>3 Regras de Ouro para o Novo Edital BCB 2026 (Perfil 3 — Inteligência de Dados):</strong> <strong>(1) Respeite os pesos reais:</strong> Específicos valem <strong>76,9% das provas</strong> (60 Obj + 40 Disc), com <strong>BD/Arquitetura (10q)</strong> e <strong>Estatística/Econometria/Inferência (10q)</strong> liderando, seguidos por <strong>Engenharia de Dados (8q)</strong> e <strong>ML/IA (8q)</strong>. <strong>(2) Aproveite os 21 tópicos sincronizados do TCE-GO:</strong> tudo o que já estiver marcado como <code>🔗 Sincronizado</code> não precisa ser relido do zero — foque nas <em>novidades do Perfil 3</em> (Econometria, Causalidade, Sobrevivência, EVT, Airflow, Kafka, Spark, R avançado, Power BI/DAX, DMBOK e Otimização). <strong>(3) Treine 2 Discursivas de 30 linhas:</strong> tirar menos de 10/20 em <em>qualquer uma</em> das duas elimina!'
>>>>>>> Stashed changes
  },

  qconcursosNotebooks: [
    {
<<<<<<< Updated upstream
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
=======
      title: '01 – Gerais FGV (30q — Corte 15/30):',
      text: 'Banca FGV | 2022–2026 | Português FGV (10q), Inglês FGV (8q — CVM, STN, BNDES, RFB), RLM FGV (6q) e Legislação & Ética (6q — 8.112/90, 8.429/92, 12.846/13 Anticorrupção e Ética/Conflito de Interesses).'
    },
    {
      title: '02 – Núcleo de Dados & Estatística FGV (Eixos 1, 3, 4 e 5 — 34q!):',
      text: 'Banca FGV | 2022–2026 | CVM (Perfil 7 Ciência de Dados), STN, RFB, TCU, CGU, SEFAZ, IBGE, IPEA e BNDES — BD/SQL/Window/Dimensional/NoSQL, Estatística/Econometria/ARIMA/Sobrevivência/Causalidade, ETL/Airflow/Kafka/Spark/Cloud e Power BI/DAX/EDA.'
    },
    {
      title: '03 – IA/ML, Programação, Gov. Dados & Decisão FGV (Eixos 2, 6, 7 e 8 — 26q!):',
      text: 'Banca FGV (+ Cebraspe recente para temas novíssimos 2024–26) | Python/R/Git/Docker/K8s/Testes, ML/XGBoost/SHAP/MLOps/DL/Transformers/LLMs/RAG/Agentes, Qualidade/DAMA-DMBOK/LGPD/Segurança/ISO 27001-02/Ética IA, Pesquisa Operacional/Multicritério e Políticas Públicas.'
>>>>>>> Stashed changes
    }
  ],

  doubleCoverage: [
    {
<<<<<<< Updated upstream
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
=======
      title: '21 Tópicos Compartilhados (TCE-GO ⇄ BACEN Perfil 3):',
      text: 'LGPD, SQL/Modelagem/NoSQL/ACID, Python/R/Git, APIs/ED, Testes/BPM, Big Data/DL/NLP, ML, LLMs/Ética IA, RAG/Agentes, BI/Data Lake/Gov., Segurança (CIDAN/ISO 27001-02/IAM/Zero Trust), Docker/K8s/CI-CD, Observabilidade, Cloud, Gestão Projetos/Governo Digital, Ética/CF e Inglês!'
    },
    {
      title: 'Eixos 1 + 3 + 5 (24q Obj + Discursiva):',
      text: 'Arquitetura (DW/Lakehouse/Mesh), Modelagem Dimensional/SCD, SQL/Window, ETL/ELT/CDC/Airflow/Kafka/Spark e Power BI/DAX formam um único fluxo ponta a ponta de Engenharia & Analytics.'
    },
    {
      title: 'Eixos 4 + 6 + 2 (24q Obj + Discursiva):',
      text: 'Estatística/Econometria/Inferência Causal (10q) + ML/DL/LLMs/RAG/MLOps (8q) + Python/R (statsmodels, scikit-learn, tidymodels, forecast, survival — 6q) se reforçam mutuamente!'
    },
    {
      title: 'Eixo 7 + Legislação/Ética (12q Obj + Discursiva):',
      text: 'Qualidade de Dados, DAMA-DMBOK, Governança de IA, LGPD, Privacy by Design, Segurança (ISO 27001/02, IAM, Zero Trust) e Ética/IA Responsável.'
    },
    {
      title: 'Atenção aos Títulos (até 10 pts extras!):',
      text: 'Separe desde já comprovantes: Pós Lato Sensu 360h (+1), Mestrado (+3) ou Doutorado (+5) + Experiência profissional comprovada na área de Dados após a graduação (+1 pt/ano completo, até 5 pts).'
>>>>>>> Stashed changes
    }
  ],

  subjects: [
<<<<<<< Updated upstream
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
=======
    'Português FGV (10q)',
    'Inglês FGV (8q)',
    'RLM FGV (6q)',
    'Legislação & Ética (6q)',
    '1. Fundamentos, Arq., Modelagem & BD (10q)',
    '2. Programação Python/R, Git, Testes & Docker/K8s (6q)',
    '3. Engenharia, Integração, Airflow/Kafka/Spark & Cloud (8q)',
    '4. Probabilidade, Estatística, Econometria & Inferência (10q)',
    '5. Análise, BI, Power BI/DAX & Storytelling (6q)',
    '6. ML, Ciência de Dados, DL, LLMs, RAG & Agentes (8q)',
    '7. Qualidade, DMBOK, LGPD, Segurança & IA Responsável (6q)',
    '8. Inteligência de Decisão, PO, Políticas Públicas & Projetos (6q)',
    'Prova Discursiva FGV (2×30 linhas / 40 pts)'
>>>>>>> Stashed changes
  ],

  simuladosMeta: [
    {
      id: 'bsim-1',
      dayId: 'bacen-07',
<<<<<<< Updated upstream
      stageLabel: 'Bloco 07 · Fase 1 (#1 D4 + #3 D1 + G1/G2)',
      title: 'SIMULADO FGV 1 (Parcial — Pesos 10: D4 + D1)',
      scope: '50q FGV (10 G1 Port + 8 G2 Inglês + 18 D4 Distribuições/Descritiva/Testes/IC/Regressão + 14 D1 SQL/ER/ACID/NoSQL/Dimensional)',
      totalQuestions: 50,
      duration: '2h30 (sugestão: 07h30–10h00)',
      caseStudy: {
        id: 'bec-1',
        title: 'DISCURSIVA #1 — Apostas Auditadas #4 e #5 (2 × 30 linhas)',
        desc: 'Aposta #4 (D1+D3+D5 · MPES 2026 / CVM 2024): Arquitetura analítica OLTP × DW (Inmon/Kimball) × Lakehouse e modelo dimensional com SCD. Aposta #5 (D4+D8 · TJDFT 2022): Avaliação de impacto de medida regulatória com Regressão, DiD (tendências paralelas) e testes de hipóteses.'
=======
      stageLabel: 'Bloco 07 · Fase 1',
      title: 'SIMULADO FGV 1 (Parcial)',
      scope: '50q FGV (10 Port + 8 Inglês + 6 RLM + 6 Legislação/Ética + 20 Estatística/Econometria/Séries Temporais/Sobrevivência + LGPD)',
      totalQuestions: 50,
      duration: '2h45 (sugestão: 08h00–10h45)',
      caseStudy: {
        id: 'bec-1',
        title: 'DISCURSIVA FGV #1 (2 questões · 30 linhas cada)',
        desc: 'Q1: Diagnóstico econométrico (regressão/painel/ARIMA) ou análise de sobrevivência em dados financeiros · Q2: Privacidade, LGPD (bases legais, anonimização/pseudonimização, incidentes) em projetos analíticos no BCB'
>>>>>>> Stashed changes
      }
    },
    {
      id: 'bsim-2',
      dayId: 'bacen-14',
<<<<<<< Updated upstream
      stageLabel: 'Bloco 14 · Fase 1 (#1 D4 + #2 D6 + #3 D1 + G4)',
      title: 'SIMULADO FGV 2 (Parcial — Top 3 + Legislação)',
      scope: '55q FGV (15 G1/G2/G4 Improbidade-12.846-8.112 + 15 D4 Completo + 15 D6 Agrupamento/PLN/DL/Métricas/LLMs/RAG + 10 D1)',
      totalQuestions: 55,
      duration: '2h45 (sugestão: 07h30–10h15)',
      caseStudy: {
        id: 'bec-2',
        title: 'DISCURSIVA #2 — Apostas Auditadas #1 e #7 (2 × 30 linhas)',
        desc: 'Aposta #1 (D6+D4+D5 · TOP 1 — TJDFT 2022 & TCE-GO 2024): Classificador de fraude/risco com classes raras (cálculo de Precisão, Recall, F1, PR-AUC, escolha de limiar e validação sem leakage). Aposta #7 (D6+D5+D2 · MPES 2026 & CVM 2024): Segmentação/anomalias com padronização z-score, k-means, cotovelo e silhueta.'
=======
      stageLabel: 'Bloco 14 · Fase 1',
      title: 'SIMULADO FGV 2 (Parcial)',
      scope: '55q FGV (15 Gerais FGV + 15 Inferência Causal/A-B/EVT + 15 Fundamentos/Arquitetura/Modelagem/SQL/NoSQL + 10 Qualidade/DMBOK/Segurança)',
      totalQuestions: 55,
      duration: '3h00 (sugestão: 08h00–11h00)',
      caseStudy: {
        id: 'bec-2',
        title: 'DISCURSIVA FGV #2 (2 questões · 30 linhas cada)',
        desc: 'Q1: Arquitetura Lakehouse/Data Mesh + Modelagem Dimensional (SCD) + Otimização SQL · Q2: Avaliação de Impacto de Política Pública com Inferência Causal (DiD / PSM / RDD / Controle Sintético)'
>>>>>>> Stashed changes
      }
    },
    {
      id: 'bsim-3',
      dayId: 'bacen-21',
<<<<<<< Updated upstream
      stageLabel: 'Bloco 21 · Fase 2 (#4 D3 + #6 D8 + #2 D6 + Gerais)',
      title: 'SIMULADO FGV 3 (Parcial — Eng. Dados, Projetos/D8 & IA)',
      scope: '60q FGV (15 Gerais + 18 D3 Nuvem/Spark/APIs/Kafka/Observabilidade/Airflow + 15 D8 Projetos PMBOK-Scrum-EAP-CPI/Adm.Pub/BPMN/BSC + 12 D6 RAG/LLMs)',
      totalQuestions: 60,
      duration: '3h00 (sugestão: 07h30–10h30)',
      caseStudy: {
        id: 'bec-3',
        title: 'DISCURSIVA #3 — Apostas Auditadas #2 e #6 (2 × 30 linhas)',
        desc: 'Aposta #2 (D6+D7+D8 · TCE-SC 2026): LLM com RAG para consulta a normas do BCB (chunking, embeddings, reranking, mitigação de alucinação, guardrails e LGPD). Aposta #6 (D3+D2+D1 · Pix): Pipeline batch + streaming com CDC, Kafka, Spark, idempotência e observabilidade.'
=======
      stageLabel: 'Bloco 21 · Fase 2',
      title: 'SIMULADO FGV 3 (Parcial)',
      scope: '60q FGV (15 Gerais FGV + 25 Engenharia de Dados/Airflow/Kafka/Spark/DataOps/Cloud + 20 Programação Python/R/Git/Algoritmos)',
      totalQuestions: 60,
      duration: '3h15 (sugestão: 08h00–11h15)',
      caseStudy: {
        id: 'bec-3',
        title: 'DISCURSIVA FGV #3 (2 questões · 30 linhas cada)',
        desc: 'Q1: Pipeline híbrido Batch + Streaming (CDC, Kafka, Spark, Airflow, Parquet, Observabilidade e DataOps em Nuvem) · Q2: Reprodutibilidade, Qualidade de Dados e Engenharia de Software Analítica (Python/R, Git, Testes, Docker/K8s)'
>>>>>>> Stashed changes
      }
    },
    {
      id: 'bsim-4',
      dayId: 'bacen-28',
<<<<<<< Updated upstream
      stageLabel: 'Bloco 28 · Fase 2 (Simulação Real 11/04/2027)',
      title: 'SIMULADO FGV 4 COMPLETO (90q + Apostas #3 e #8)',
      scope: '90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8) + Diagnóstico das 3 piores (<65%)',
      totalQuestions: 90,
      duration: 'Manhã 5h (Obj) + Tarde 4h (2 Disc)',
      caseStudy: {
        id: 'bec-4',
        title: 'DISCURSIVA #4 — Apostas Auditadas #3 e #8 (2 × 30 linhas · 40 pts)',
        desc: 'Aposta #3 (D7+D1+D8 · TCE-PA 2024 & CGE-SP 2025): Governança e qualidade de dados com DAMA-DMBOK (owner×steward), catálogo/linhagem e LGPD. Aposta #8 (D6+D7+D8 · CVM 2024): Modelo em produção com data/concept drift, explicabilidade (SHAP), risco de modelo e supervisão humana.'
=======
      stageLabel: 'Bloco 28 · Fase 2',
      title: 'SIMULADO FGV 4 COMPLETO (Padrão 11/04/2027)',
      scope: '90q no peso EXATO do Edital 01/2026 (30 Gerais: 10 Port + 8 Ing + 6 RLM + 6 Leg/Ética | 60 Específicos: 10+6+8+10+6+8+6+6) + Diagnóstico (<65%)',
      totalQuestions: 90,
      duration: '5h00 Manhã (Objetiva) + 4h00 Tarde (Discursiva)!',
      caseStudy: {
        id: 'bec-4',
        title: 'DISCURSIVA FGV #4 COMPLETA (2 questões · 40 pts)',
        desc: 'Q1: Ciclo de vida de modelo ML/IA Generativa (XGBoost/SHAP ou RAG/Agentes, Data/Concept Drift, MLOps/MLflow, Guardrails e Avaliação de Impacto Algorítmico) · Q2: Inteligência de Decisão, KPIs/Power BI/Storytelling e Gestão por Evidências no BCB'
>>>>>>> Stashed changes
      }
    },
    {
      id: 'bsim-5',
      dayId: 'bacen-35',
<<<<<<< Updated upstream
      stageLabel: 'Bloco 35 · Fase 3 (Ensaio Geral Final)',
      title: 'SIMULADO FINAL GERAL FGV (90q + 2 Discursivas Inéditas)',
      scope: '90q no peso EXATO (30 Gerais + 60 Específicas) + 2 Discursivas inéditas com folha de respostas (incl. reserva EAP/Caminho Crítico ou BSC/OKR)',
      totalQuestions: 90,
      duration: 'Manhã 5h + Tarde 4h reais!',
      caseStudy: {
        id: 'bec-5',
        title: 'DISCURSIVA FINAL INÉDITA (2 × 30 linhas)',
        desc: 'Ensaio completo de resistência física e mental para 11/04/2027 + consolidação do Caderno de Erros definitivo.'
=======
      stageLabel: 'Bloco 35 · Fase 3',
      title: 'SIMULADO FINAL GERAL FGV (Simulação 2 Turnos)',
      scope: '90q FGV completas (30 Gerais + 60 Específicos) com cartão-resposta (8h–13h) + 2 Discursivas inéditas de 30 linhas (16h–20h) — sem celular!',
      totalQuestions: 90,
      duration: '5h00 + 4h00 (2 turnos reais!)',
      caseStudy: {
        id: 'bec-5',
        title: 'DISCURSIVA INÉDITA FGV (FINAL — 2 questões · 40 pts)',
        desc: 'Simulação integral do dia 11/04/2027: gestão de fadiga em 2 turnos, conferência de mínimo 10/20 em CADA questão, folha de 30 linhas e consolidação do Caderno de Erros definitivo'
>>>>>>> Stashed changes
      }
    }
  ],

  phases: [
    {
      id: 'bfase-1',
<<<<<<< Updated upstream
      title: 'FASE 1 — TOP 3 DO RAIO-X (166h · 468q FGV): #1 D4 Estatística/Econometria (72h) + #2 D6 ML/IA (56h) + #3 D1 BD/SQL (38h) + G1/G2/G4',
      range: 'Blocos 01 a 14 · Prioridades #1, #2 e #3',
      workColTitle: 'Trabalho & Almoço — Questões FGV (QConcursos)',
      homeColTitle: 'Manhã (05h30) & Noite (19h45) — Foco Profundo',
=======
      title: 'FASE 1 — Maiores Pesos: Estatística/Econometria (10q) + BD/Arquitetura (10q) + Gerais FGV (30q) & Eixo 7',
      range: 'Blocos 01 a 14',
      workColTitle: 'No Trabalho — Questões FGV (QConcursos)',
      homeColTitle: 'Em Casa — Núcleo Pesado Perfil 3 & PDFs "Domine TI"',
>>>>>>> Stashed changes
      days: [
        {
          id: 'bacen-01',
          blockLabel: 'Bloco 01',
<<<<<<< Updated upstream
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
=======
          topicTitle: 'Diagnóstico FGV (Port. + Inglês) + Ética/CF & LGPD pt. 1 (Drive 10.01)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>Diagnóstico Português FGV (10q):</strong> interpretação, coesão, morfossintaxe e reescrita (FGV CVM/STN/TCU).' },
            { id: 'w2', html: '<strong>Diagnóstico Língua Inglesa FGV (8q!):</strong> leitura e inferências em inglês — <em>vale 8 pontos nos Gerais!</em>' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Legislação & Ética (6q — pt. 1):</strong> Princípios éticos e constitucionais da Adm. Pública, moralidade, interesse público, probidade, integridade e <strong>conflito de interesses</strong>.',
              syncKey: 'dir-adm-cf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Eixo 7 — LGPD (Lei nº 13.709/2018):</strong> princípios, conceitos, bases legais, direitos dos titulares e agentes de tratamento.',
              syncKey: 'lgpd-base',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 1)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-02',
          blockLabel: 'Bloco 02',
<<<<<<< Updated upstream
          topicTitle: '[#1 D4 · 72h] Distribuições pt. 2 (t/Qui²/F) + Probabilidade/Bayes (19q) + Estimação Pontual & IC (24q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Estatística Descritiva + Distribuições Binomial, Poisson, Normal e TCL (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Tipos textuais, modos de organização e falácias)', curva: 'A' },
            { id: 'w3', html: '10q G2 Inglês FGV (Vocabulário em contexto e falsos cognatos)', curva: 'A' }
=======
          topicTitle: 'Legislação Federal (8.112, 8.429 & 12.846 Anticorrupção) + LGPD pt. 2 & Privacy by Design',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q Ética na Adm. Pública & Princípios Constitucionais (FGV)', relatedSyncKey: 'dir-adm-cf' },
            { id: 'w2', html: '15q LGPD (FGV 2023–26)', relatedSyncKey: 'lgpd-base' },
            { id: 'w3', html: '10q Português FGV (Tipos/gêneros textuais e coesão/referenciação)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Legislação & Ética (6q — pt. 2):</strong> <strong>Lei nº 8.112/90</strong> (deveres, vedações, resp. adm./civil/penal, PAD e sanções), <strong>Lei nº 8.429/92</strong> (Improbidade atualizada) e <strong>Lei nº 12.846/13 (Anticorrupção</strong>: resp. objetiva, atos lesivos, acordo de leniência e programas de integridade).',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Eixo 7 — LGPD pt. 2 & Privacidade:</strong> Encarregado (DPO), compartilhamento, registro de operações, incidentes, responsabilização + <strong>Privacy by Design/Default</strong> (necessidade, adequação, minimização, <strong>anonimização, pseudonimização, mascaramento e tokenização</strong> em modelos/testes).',
              syncKey: 'lgpd-avancado',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 2)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-03',
          blockLabel: 'Bloco 03',
<<<<<<< Updated upstream
          topicTitle: '[#1 D4 · 72h] Testes de Hipóteses/p-valor/Erros I-II/ANOVA/Não Param. (26q) + Amostragem & Testes A/B (14q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Probabilidade/Bayes + Estimação/IC/Tamanho de Amostra (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Norma-padrão: crase, concordância, regência e pontuação — 20%)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1 (D4 Descritiva & Distribuições)' }
=======
          topicTitle: 'Eixo 4 (10q!): Estatística Descritiva, Probabilidade, Bayes & Distribuições + RLM FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q Leis 8.112/90, 8.429/92 e 12.846/13 Anticorrupção (FGV)' },
            { id: 'w2', html: '10q Língua Inglesa FGV (Ideias principais, vocabulário e inferências)' },
            { id: 'w3', html: '10q RLM FGV (Proposições, conectivos, equivalências, quantificadores e predicados)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Estatística Descritiva & Probabilidade (Eixo 4):</strong> População, amostra, parâmetros, tipos de variáveis e escalas; medidas de posição, dispersão, forma e associação; distribuições de frequência; <strong>probabilidade condicionada, independência, Teorema de Bayes, esperança e variância</strong>.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Variáveis Aleatórias & Distribuições:</strong> <strong>Normal, Binomial, Poisson, t de Student e Qui-quadrado</strong> (propriedades, parâmetros, aplicações e leitura de tabelas).',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-04',
          blockLabel: 'Bloco 04',
<<<<<<< Updated upstream
          topicTitle: '[#1 D4 · 72h] Regressão Linear/Múltipla/Logística (21q) + GLMs/Painel + Inferência Causal DiD/PSM/RDD (Emergente A!)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Testes de Hipóteses, p-valor, ANOVA, Não Paramétricos e Amostragem (FGV)', curva: 'A' },
            { id: 'w2', html: '10q G2 Inglês FGV (Conectores e relações lógicas — 17%)', curva: 'A' },
            { id: 'w3', html: '10q G1 Português FGV (Reescrita mantendo sentido — 11,4%)', curva: 'A' }
=======
          topicTitle: 'Eixo 4 (10q!): Amostragem, Estimação, IC & Testes de Hipóteses + RLM FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Estatística Descritiva, Bayes & Distribuições (FGV CVM/STN/RFB/IBGE)' },
            { id: 'w2', html: '10q Português FGV (Morfossintaxe: coordenação, subordinação, pontuação e concordância)' },
            { id: 'w3', html: '10q RLM FGV (Conjuntos, porcentagem, juros, proporcionalidade e gráficos/tabelas)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Amostragem & Estimação:</strong> Técnicas de amostragem, <strong>viés e erro amostral</strong>, estimação pontual e intervalar, <strong>intervalos de confiança</strong> (média, proporção e variância).',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Testes de Hipóteses:</strong> <strong>Testes paramétricos e não paramétricos</strong> (z, t, Qui-quadrado, ANOVA, Mann-Whitney, Wilcoxon, Kruskal-Wallis, Kolmogorov-Smirnov), <strong>p-valor, erros tipos I e II, nível de significância e poder do teste</strong>.',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-05',
          blockLabel: 'Bloco 05',
<<<<<<< Updated upstream
          topicTitle: '[#3 D1 · 38h] SQL Completo/Pegadinhas (32q) + CTEs/Window Functions (6q) + Modelagem ER & Normalização (18q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D4: Regressão Linear/Logística/Diagnósticos MQO + Painel/Causal (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Significação/parônimos/ambiguidade + Coesão)', curva: 'B' },
            { id: 'w3', html: '10q Revisão D+7 (D4 Distribuições & IC)' }
=======
          topicTitle: 'Eixo 4 (10q!): Econometria Aplicada — Regressão, Logística, GLM & Dados em Painel',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Amostragem, IC e Testes de Hipóteses (FGV)' },
            { id: 'w2', html: '10q Língua Inglesa FGV (Relações entre ideias e informações implícitas)' },
            { id: 'w3', html: '10q Revisão Erros D+1 (Leis 8.112/8.429/12.846 + RLM)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Regressão Linear & Diagnóstico:</strong> <strong>Regressão linear simples e múltipla (MQO)</strong>, pressupostos clássicos, análise de <strong>resíduos, heterocedasticidade, autocorrelação, multicolinearidade (VIF)</strong> e diagnóstico de modelos.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Regressão Logística, GLM & Dados em Painel:</strong> <strong>Regressão logística</strong> (odds ratio, máxima verossimilhança), <strong>Modelos Lineares Generalizados (GLM</strong>: função de ligação, família exponencial) e <strong>Dados em Painel</strong> (efeitos fixos, efeitos aleatórios e teste de Hausman).',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-06',
          blockLabel: 'Bloco 06',
<<<<<<< Updated upstream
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
=======
          topicTitle: 'Bloco Estendido: Séries Temporais (ARIMA) + Análise de Sobrevivência + Inglês FGV (8q)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (1h30):</strong> 25q Econometria, Regressão Linear/Logística, GLM e Dados em Painel (FGV CVM/STN/IPEA/BCB)' },
            {
              id: 'w2',
              html: '<strong>Bloco Manhã (1h00) · Língua Inglesa FGV (8q!):</strong> 20q cronometradas de compreensão/interpretação de textos técnicos e econômicos em inglês.',
              syncKey: 'ingles-tecnico'
            }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco Tarde (1h15) · Séries Temporais (Eixo 4):</strong> Decomposição (<strong>tendência, sazonalidade</strong>, ciclo, ruído), <strong>estacionariedade</strong> (ADF/KPSS, diferenciação), FAC/FACP e <strong>modelos ARIMA / SARIMA</strong>.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco Tarde (1h15) · Análise de Sobrevivência (Eixo 4):</strong> Conceito de <strong>censura</strong> (à direita, à esquerda, intervalar), função de sobrevivência e risco (hazard), estimador de <strong>Kaplan-Meier</strong> (teste log-rank) e <strong>modelo de riscos proporcionais de Cox</strong>.',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-07',
          blockLabel: 'Bloco 07',
<<<<<<< Updated upstream
          topicTitle: 'SIMULADO FGV 1 (D4 + D1 + G1/G2) + DISCURSIVA #1 — Apostas Auditadas #4 (DW/SCD) e #5 (Regressão/DiD)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 1 (2h30):</span> 50q FGV (10 Port + 8 Inglês + 18 D4 Estatística/Regressão + 14 D1 SQL/Modelagem/ACID/NoSQL/DW).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #1 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #4:</strong> OLTP × DW × Lakehouse + Modelo Dimensional com SCD. <strong>Aposta #5:</strong> Avaliação de impacto de política com Regressão, DiD e testes de hipóteses.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> alimentar <code>erros_do_dia.md</code> com cada pegadinha FGV.' }
=======
          topicTitle: 'SIMULADO FGV 1 + DISCURSIVA #1 (2 questões 30 linhas: Econometria & LGPD)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 1 (2h45):</span> 50q FGV (10 Port + 8 Inglês + 6 RLM + 6 Legislação/Ética + 20 Estatística/Econometria/ARIMA/Sobrevivência + LGPD).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FGV #1 (2h00 — 2×30 linhas):</span> Escrever à mão Q1 (Diagnóstico econométrico / séries temporais / sobrevivência) + Q2 (LGPD, anonimização e privacidade em projeto de dados).' },
            { id: 'h2', html: '<strong>Correção do Simulado 1 (1h):</strong> anotar erros e fórmulas no <code>erros_do_dia.md</code>.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-08',
          blockLabel: 'Bloco 08',
<<<<<<< Updated upstream
          topicTitle: '[#1 D4] Séries Temporais/ARIMA (8q), Sobrevivência & EVT + [#2 D6 · 56h] CRISP-DM/KDD (14q) & Supervisionados (14q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D1: ACID, NoSQL/CAP, Índices e Modelagem Dimensional/DW (FGV)', curva: 'A', relatedSyncKey: 'bd-acid-nosql' },
            { id: 'w2', html: '12q G1 Português FGV (Compreensão e reescrita)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros Simulado 1' }
=======
          topicTitle: 'Eixo 4 (10q!): Inferência Causal (PSM/DiD/RDD/SC) + Testes A/B & Valores Extremos (EVT)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Séries Temporais (ARIMA) e Análise de Sobrevivência (Kaplan-Meier/Cox)' },
            { id: 'w2', html: '10q Português FGV (Regência, crase, colocação pronominal e reescrita)' },
            { id: 'w3', html: '10q RLM FGV (Problemas geométricos, matriciais, contagem e plano cartesiano)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Inferência Causal (Foco Alto BCB!):</strong> Contrafactual, viés de seleção, <strong>Propensity Score Matching (PSM)</strong>, <strong>Diferenças-em-Diferenças (DiD</strong> — tendências paralelas), <strong>Regression Discontinuity Design (RDD)</strong> e <strong>Synthetic Control</strong>.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Experimentos, Reamostragem & Teoria de Valores Extremos (EVT):</strong> Desenho de experimentos, <strong>testes A/B</strong>, reamostragem (bootstrap/jackknife), comunicação de incertezas + <strong>EVT: distribuições GEV e de Pareto Generalizada (GPD), excessos acima de um limiar (POT) e escolha do limiar</strong>.',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-09',
          blockLabel: 'Bloco 09',
<<<<<<< Updated upstream
          topicTitle: '[#2 D6 · 56h] Agrupamento/Anomalias (19q — #1 de D6!) + Validação/L1-L2/Leakage (12q) & Métricas F1/ROC/PR-AUC (10q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D6: CRISP-DM/KDD e Supervisionados (k-NN, SVM, Árvores, Naive Bayes) — FGV', curva: 'A', relatedSyncKey: 'ia-ml' },
            { id: 'w2', html: '10q D4: Séries Temporais (ARIMA) + Revisão D+7 Testes de Hipóteses', curva: 'C' },
            { id: 'w3', html: '10q G2 Inglês FGV (Ideia principal, inferência e modais/pronomes)', curva: 'B' }
=======
          topicTitle: 'Eixo 1 (10q!) + Eixo 7: Fundamentos, Arquiteturas (Lakehouse/Data Mesh), Qualidade & DAMA-DMBOK',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Inferência Causal (PSM/DiD/RDD), Testes A/B, Bootstrap e Teoria de Valores Extremos' },
            { id: 'w2', html: '10q Língua Inglesa FGV (Interpretação de textos de ciência de dados/economia)' },
            { id: 'w3', html: '10q Revisão D+7 (Leis 8.112/8.429/12.846 + LGPD)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Eixo 1 — Fundamentos & Arquiteturas de Dados:</strong> Dado/info/conhecimento/evidência/inteligência; estruturados/semi/não estruturados; cadastrais, transacionais, analíticos, geoespaciais, temporais, mestres e de referência; ciclo de vida; dados abertos/restritos; <strong>Data Warehouse, Data Mart, Data Lake, Lakehouse e Data Mesh</strong>; OLTP vs OLAP; arquiteturas híbridas/nuvem.',
              driveRef: '02. Dados/BI/Big Data > 03. Data Lake + 07. Dados Abertos (+ resumo Lakehouse/Data Mesh)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Eixo 7 — Qualidade de Dados, DAMA-DMBOK & Governança de Modelos:</strong> <strong>8 dimensões da qualidade</strong> (exatidão, completude, consistência, validade, unicidade, integridade, atualidade, tempestividade), perfilamento, causa-raiz, trilhas; <strong>DAMA-DMBOK</strong>, papéis (<em>data owner, data steward, custodiante, usuário</em>), metadados, catálogo, glossário, linhagem, MDM, <strong>produtos de dados</strong> e <strong>governança/risco de modelos analíticos e de IA</strong>.',
              driveRef: '02. Dados/BI/Big Data > 06. Governança e Gestão de Dados (+ resumo DMBOK/8 Dimensões)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-10',
          blockLabel: 'Bloco 10',
<<<<<<< Updated upstream
          topicTitle: '[#2 D6 · 56h] PLN/TF-IDF/NER (19q — #1 empatado!) + Deep Learning CNN/RNN (17q) + Ensembles RF/XGBoost/LightGBM & PCA (12q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D6: k-Means/DBSCAN/Apriori + Validação/L1-L2/Leakage + Matriz de Confusão/F1/ROC (FGV)', curva: 'A', relatedSyncKey: 'ia-estatistica-eval' },
            { id: 'w2', html: '12q G1 Português FGV (Norma-padrão e pontuação com mudança de sentido)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+7 (D1 SQL & Normalização)' }
=======
          topicTitle: 'Eixo 1 (10q!): Modelagem Conceitual/Lógica/Física (Drive 01) + Modelagem Dimensional & SCD',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Arquiteturas de Dados (DW/Lakehouse/Mesh), Qualidade (8 Dimensões) e DAMA-DMBOK (FGV)' },
            { id: 'w2', html: '10q RLM FGV (Relações arbitrárias, dedução e raciocínio sequencial/espacial)' },
            { id: 'w3', html: '10q Revisão Erros (Estatística/Econometria)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Modelagem Relacional (Drive 01):</strong> Modelagem conceitual, lógica e física; MER (entidades, atributos, relacionamentos, cardinalidade, integridade referencial); <strong>normalização (1FN–BCNF) e desnormalização</strong>.',
              syncKey: 'bd-sgbd-modelagem',
              driveRef: '01. Banco de Dados > 01–05. Conceitos, Projeto, Mod. Conceitual/Lógica, Normalização'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Modelagem Dimensional Avançada:</strong> Tabelas <strong>fato</strong> (aditivas, semiaditivas, não aditivas; grão) e <strong>dimensões</strong>, esquemas <strong>estrela e floco de neve</strong>, <strong>Dimensões Lentamente Mutáveis (SCD Tipos 0, 1, 2, 3, 4 e 6)</strong> e indicadores.',
              driveRef: '02. Dados/BI/Big Data > 02. Business Intelligence (+ resumo SCD Tipos 0–6)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-11',
          blockLabel: 'Bloco 11',
<<<<<<< Updated upstream
          topicTitle: '[#2 D6 · 56h] LLMs/Transformers/BPE (8q) + Embeddings/HNSW (5q) + RAG (4q em 24–26!) + Prompt Injection/Guardrails & Agentes',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D6: PLN (TF-IDF/NER/stemming), Deep Learning (CNN/RNN/ativação), Ensembles e PCA (FGV)', curva: 'A' },
            { id: 'w2', html: '10q G2 Inglês FGV (Vocabulário e T/F em textos técnicos)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1' }
=======
          topicTitle: 'Eixo 1 (10q!): SQL Completo, CTEs, Window Functions & Otimização de Consultas (Drive 01.06/12)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Modelagem Relacional, Normalização e Modelagem Dimensional/SCD (FGV)', relatedSyncKey: 'bd-sgbd-modelagem' },
            { id: 'w2', html: '10q Português FGV (Semântica, substituição de trechos e formalidade)' },
            { id: 'w3', html: '10q Revisão D+7 (Inferência Causal & EVT)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · SQL Completo & Funções de Janela:</strong> DDL, DML, DQL e DCL; filtragem, agregação (<code>GROUP BY/HAVING/ROLLUP/CUBE</code>), junções, subconsultas, <strong>CTEs (recursivas/não recursivas)</strong>, operações de conjunto (<code>UNION/INTERSECT/EXCEPT</code>), funções de texto/data/conversão e <strong>Window Functions</strong> (<code>ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, OVER/PARTITION BY</code>).',
              syncKey: 'bd-sql',
              driveRef: '01. Banco de Dados > 06. Modelagem Física (SQL) + 12. SQL Avançado - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Views, Procedures & Planos de Execução:</strong> Views (comuns e materializadas), tabelas temporárias, procedimentos/funções + <strong>planos de execução (EXPLAIN), índices (B-Tree, Hash, Bitmap, compostos) e otimização de consultas SQL</strong>.',
              driveRef: '01. Banco de Dados > 12. SQL Avançado (+ resumo EXPLAIN / Tuning SQL)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-12',
          blockLabel: 'Bloco 12',
<<<<<<< Updated upstream
          topicTitle: '[#2 D6] MLOps/MLflow/Drift & SHAP/LIME + [#9 G4 · 18h] Improbidade 8.429 pós-2021 (13q — 34%!) & Anticorrupção 12.846 (8q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D6: LLMs, Transformers, Embeddings/HNSW, RAG, Prompt Injection e Guardrails (FGV 2024–26)', curva: 'A', relatedSyncKey: 'ia-agentes-rag' },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e Coesão)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D4 Regressão & Causal)' }
=======
          topicTitle: 'Eixo 1 (10q!): Bancos NoSQL (6 tipos), ACID, Concorrência, Índices & Particionamento (Drive 01/02/11)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '30q SQL Avançado, CTEs, Window Functions e Planos de Execução (FGV CVM/STN/TCU)', relatedSyncKey: 'bd-sql' },
            { id: 'w2', html: '10q Língua Inglesa FGV (Questões de prova completa)' },
            { id: 'w3', html: '10q Revisão Erros' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Bancos Relacionais & NoSQL + ACID:</strong> <strong>Documentos, chave-valor, colunar, grafos, séries temporais, bancos distribuídos e em memória</strong>; transações, <strong>propriedades ACID</strong>, níveis de isolamento, concorrência, bloqueios (locks/MVCC), recuperação (WAL/checkpoints), índices e <strong>particionamento (horizontal/vertical/sharding)</strong>.',
              syncKey: 'bd-acid-nosql',
              driveRef: '01. BD > 11. ACID + 02. Dados > 01. NoSQL/CAP + 11. SGBDs > 02. Mongo DB'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Fixação Prática Eixo 1:</strong> 15q mistas de NoSQL (grafos/colunar/séries temporais), ACID, bloqueios e particionamento.',
              relatedSyncKey: 'bd-acid-nosql'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-13',
          blockLabel: 'Bloco 13',
<<<<<<< Updated upstream
          topicTitle: 'Bloco Estendido: Consolidação Fase 1 (#1 D4 + #2 D6 + #3 D1) + [#9 G4] Lei 8.112/90 (8q) & Resp. Civil/Ética',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (3h):</strong> 25q D4 (Distribuições/Testes/IC/Regressão) + 25q D6 (Agrupamento/PLN/DL/Métricas/LLMs/RAG) + 15q D1 (SQL/ACID/NoSQL)', curva: 'A' },
            { id: 'w2', html: '15q G4: Improbidade (Lei 8.429 pós-2021) + Lei Anticorrupção (12.846) — FGV', curva: 'A' }
=======
          topicTitle: 'Bloco Estendido — Eixo 7 (6q): Segurança p/ Dados (CIDAN, ISO 27001/02, IAM, Zero Trust) + Revisão Fase 1',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (1h30):</strong> 25q Segurança da Informação p/ Dados (CIDAN, Cripto/Chaves, IAM RBAC/ABAC, Zero Trust, ISO 27001/27002, Incidentes — FGV)', relatedSyncKey: 'seg-iso-iam-zt' },
            { id: 'w2', html: '<strong>Bloco Manhã (1h00):</strong> Revisão ativa de erros da Fase 1 (Estatística/Econometria + BD/SQL + Gerais FGV).' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
              html: '<strong>Tarde · #9 G4 Curva A/B — Lei 8.112/90 (8q · 21,1%), Resp. Civil Estado (4q) & Ética/Conflito (5q):</strong> Deveres/vedações (arts. 116–117), <strong>independência das instâncias (exceto absolvição penal por inexistência do fato ou negativa de autoria!)</strong>, penalidades/demissão art. 132, PAD/Sindicância; <strong>CF art. 37 §6º (resp. objetiva Estado + regresso subjetivo)</strong>; Ética e Lei 12.813/13.',
              curva: 'A',
              fgvTip: 'Pegadinha clássica FGV na 8.112: absolvição penal por FALTA DE PROVAS NÃO afasta punição administrativa!'
            },
            { id: 'h2', html: '<strong>Tarde · Caderno de Erros Fase 1:</strong> Revisar todas as fórmulas de D4, métricas de D6 e consultas SQL de D1 + 15q cronometradas G1/G2.' }
=======
              html: '<strong>Bloco Tarde (1h15) · Segurança Base (Eixo 7):</strong> CIDAN (confidencialidade, integridade, disponibilidade, autenticidade, não repúdio), classificação da informação, <strong>criptografia, gestão de chaves e segredos</strong>.',
              syncKey: 'seg-cripto-pki',
              driveRef: '06. Segurança > 01. Segurança da Informação - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco Tarde (1h15) · Controles, IAM, Zero Trust & ISO 27001/27002:</strong> Cópias de segurança, continuidade, resposta a incidentes, <strong>RBAC, ABAC, privilégio mínimo, segregação de funções</strong>, segurança de APIs/bancos/pipelines/nuvem/repositórios/cadeia de suprimentos, <strong>Zero Trust e ISO/IEC 27001 e 27002</strong>.',
              syncKey: 'seg-iso-iam-zt',
              driveRef: '06. Segurança > 03. Continuidade · 04. IAM · 05. Zero Trust · 07–09. ISO/Incidentes'
            }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-14',
          blockLabel: 'Bloco 14',
<<<<<<< Updated upstream
          topicTitle: 'SIMULADO FGV 2 (D4 + D6 + D1 + G4) + DISCURSIVA #2 — Apostas Auditadas #1 (Fraude) e #7 (k-Means/Silhueta)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 2 (2h45):</span> 55q FGV (15 G1/G2/G4 + 15 D4 + 15 D6 + 10 D1).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #2 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #1 (TOP 1!):</strong> Classificador de fraude com classes raras (Precisão/Recall/F1/PR-AUC/limiar/leakage). <strong>Aposta #7:</strong> Segmentação com padronização, k-Means, cotovelo e silhueta.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> atualizar <code>erros_do_dia.md</code>.' }
=======
          topicTitle: 'SIMULADO FGV 2 + DISCURSIVA #2 (2 questões 30 linhas: Lakehouse/SQL & Inferência Causal)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 2 (3h00):</span> 55q FGV (15 Gerais FGV + 15 Inferência Causal/A-B/EVT + 15 Arquitetura/Modelagem/SQL/NoSQL + 10 Qualidade/DMBOK/Segurança).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FGV #2 (2h00 — 2×30 linhas):</span> Escrever à mão Q1 (Lakehouse/Data Mesh, SCD e otimização SQL) + Q2 (Avaliação de política pública com DiD / PSM / RDD / Controle Sintético).' },
            { id: 'h2', html: '<strong>Correção do Simulado 2 (1h):</strong> atualizar <code>erros_do_dia.md</code>.' }
>>>>>>> Stashed changes
          ]
        }
      ]
    },

    {
      id: 'bfase-2',
<<<<<<< Updated upstream
      title: 'FASE 2 — #4 D3 Eng. Dados (36h) + #6 D8 Projetos/Decisão (38h!) + #8 D7 Gov/LGPD/Seg (26h) + #10 D5 BI (22h) + #11 G3 RLM (21h) + #12 D2 Prog/R (18h)',
      range: 'Blocos 15 a 28 · Prioridades #4 a #12',
      workColTitle: 'Trabalho & Almoço — Questões FGV (QConcursos)',
      homeColTitle: 'Manhã (05h30) & Noite (19h45) — Foco Profundo',
=======
      title: 'FASE 2 — Eng. de Dados (8q), ML/IA/LLMs (8q), Python/R (6q), Power BI/DAX (6q) & Inteligência de Decisão (6q)',
      range: 'Blocos 15 a 28',
      workColTitle: 'No Trabalho — Questões FGV (QConcursos)',
      homeColTitle: 'Em Casa — Stack Dados/IA/Engenharia & PDFs "Domine TI"',
>>>>>>> Stashed changes
      days: [
        {
          id: 'bacen-15',
          blockLabel: 'Bloco 15',
<<<<<<< Updated upstream
          topicTitle: '[#4 D3 · 36h] Computação em Nuvem (27q — 31% de D3!) + Spark/Hadoop/HDFS/YARN/Skew (19q — 22%)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G4: Lei 8.112/90, Resp. Civil Estado e Ética (FGV)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e Reescrita)', curva: 'A' },
            { id: 'w3', html: '15q Revisão D+7 (D6 Agrupamento, Métricas & LLMs/RAG)' }
=======
          topicTitle: 'Eixo 3 (8q!): Engenharia de Dados — ETL/ELT, CDC, Pipelines Batch/Streaming & Apache Airflow',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Qualidade de Dados, DAMA-DMBOK, LGPD e Segurança (FGV)' },
            { id: 'w2', html: '10q Português FGV (Interpretação argumentativa e reescrita)' },
            { id: 'w3', html: '10q Revisão D+7 (SQL/Window/Otimização)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · ETL, ELT & CDC:</strong> Extração, transformação, carga, validação, reconciliação e <strong>CDC (Change Data Capture — captura de alterações)</strong>; pipelines em lote (batch), tempo real e streaming (arquiteturas Lambda e Kappa).',
              driveRef: '02. Dados/BI/Big Data > 09. Pipeline de Dados (+ resumo CDC/Lambda/Kappa)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Orquestração & Apache Airflow:</strong> DAGs, operadores, sensores, agendamento, dependências, XComs, backfill, idempotência de tarefas e boas práticas de orquestração.',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-16',
          blockLabel: 'Bloco 16',
<<<<<<< Updated upstream
          topicTitle: '[#4 D3 · 36h] APIs REST/GraphQL/Scraping (15q — 17%) + Streaming/Kafka/Lambda×Kappa (9q) + ETL×ELT/Parquet',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D3: Nuvem (IaaS/PaaS/Serverless/Multi-AZ) + Spark/Hadoop/HDFS/YARN (FGV)', curva: 'A', relatedSyncKey: 'cloud-virt' },
            { id: 'w2', html: '10q G2 Inglês FGV (Vocabulário e Conectores)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1' }
=======
          topicTitle: 'Eixo 3 (8q!) + Eixo 2 (6q): Formatos (Parquet/JSON), APIs REST, Kafka & Algoritmos/ED',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q ETL/ELT, CDC, Pipelines e Apache Airflow (FGV / TCs 2023–26)' },
            { id: 'w2', html: '10q Língua Inglesa FGV (Vocabulário e inferências)' },
            { id: 'w3', html: '10q RLM FGV (Problemas aritméticos, lógica e estatística básica)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Integração, Formatos & Apache Kafka (Eixo 3):</strong> Integração por arquivos, APIs REST, mensageria e eventos; formatos <strong>CSV, JSON, XML e Parquet</strong> (armazenamento colunar e compressão); filas, tópicos, pub/sub; <strong>Apache Kafka</strong> (brokers, partições, consumer groups, offsets, retenção e garantias de entrega).',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Algoritmos, Estruturas de Dados & APIs REST (Eixo 2):</strong> Lógica, algoritmos e <strong>complexidade (Big-O)</strong>, estruturas de dados (listas, pilhas, filas, árvores, grafos, tabelas hash), <strong>busca, ordenação e hashing</strong>, OO e programação funcional + consumo de APIs REST.',
              syncKey: 'dev-apis-ed',
              driveRef: '07. Eng. de Software > 03. Web Services (+ resumo Algoritmos/ED/Big-O)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-17',
          blockLabel: 'Bloco 17',
<<<<<<< Updated upstream
          topicTitle: '[#4 D3] Observabilidade/PromQL (6q) + Airflow/CDC/DataOps + [#11 G3 · 21h] Contagem (15q), Aritmética (15q) & Porcentagem (14q) = 60% de G3!',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D3: APIs REST/GraphQL, Kafka/Streaming, Lambda×Kappa, ETL×ELT e Parquet (FGV)', curva: 'A', relatedSyncKey: 'dev-apis-ed' },
            { id: 'w2', html: '12q G1 Português FGV (Tipos textuais e argumentação)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D6 Ensembles/PLN/DL)' }
=======
          topicTitle: 'Eixo 3 (8q!): Big Data Distribuído — Apache Spark, Hadoop/HDFS/YARN/Hive + NLP/DL (Drive 02–03)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Kafka, Mensageria, Parquet/JSON, APIs REST e Algoritmos/ED (FGV)', relatedSyncKey: 'dev-apis-ed' },
            { id: 'w2', html: '10q Português FGV (Coesão, conectivos e tempos verbais)' },
            { id: 'w3', html: '10q Revisão Erros (Estatística/Econometria)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Big Data, Spark & Ecossistema Hadoop + NLP/DL:</strong> 3Vs/5Vs; <strong>Apache Spark</strong> (<strong>RDD, DataFrame, Spark SQL, particionamento, shuffle e avaliação preguiçosa / lazy evaluation</strong>); <strong>Hadoop, HDFS, MapReduce, YARN e Hive</strong> + base de NLP e Deep Learning.',
              syncKey: 'ia-dl-nlp-bigdata',
              driveRef: '02. Dados > 04. Big Data · 08. Big Data Avançado + 03. IA/ML > 02. NLP'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Aprofundamento Apache Spark:</strong> Transformações (narrow vs wide) vs Ações, DAG Scheduler, broadcast join, data skew, cache/persist e tuning de partições.',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-18',
          blockLabel: 'Bloco 18',
<<<<<<< Updated upstream
          topicTitle: '[#6 D8 · 38h — SURPRESA!] Gestão de Projetos: PMBOK, Scrum, EAP, Caminho Crítico & CPI/SPI (41q — 45% de D8!) + BPM/BPMN (8q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q G3 RLM FGV: Contagem/Probabilidade, Aritmética/Proporção e Porcentagem/Juros', curva: 'A' },
            { id: 'w2', html: '15q D3: Observabilidade/PromQL, Airflow/CDC e DataOps (FGV)', curva: 'A', relatedSyncKey: 'devops-iac-obs' },
            { id: 'w3', html: '10q G2 Inglês FGV (T/F explícito e conectores)', curva: 'A' }
=======
          topicTitle: 'Eixo 3 (8q!): Observabilidade de Pipelines & DataOps + Computação em Nuvem p/ Dados (Drive 09/13)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Apache Spark, Hadoop, HDFS, YARN e Hive (FGV / TCs 2023–26)', relatedSyncKey: 'ia-dl-nlp-bigdata' },
            { id: 'w2', html: '10q Língua Inglesa FGV (Questões de interpretação)' },
            { id: 'w3', html: '10q Revisão D+7 (NoSQL/ACID/Particionamento)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Observabilidade de Pipelines & DataOps:</strong> Logs, métricas, alertas e rastreamento (tracing); <strong>idempotência, repetição (retry), recuperação, escalabilidade, disponibilidade e resiliência</strong>; <strong>DataOps</strong> e operação segura em escala.',
              syncKey: 'devops-iac-obs',
              driveRef: '09. DevOps > 01. DevOps/CI-CD (+ resumo Observabilidade de Pipelines & DataOps)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Computação em Nuvem Aplicada a Dados:</strong> Modelos de serviço (IaaS/PaaS/SaaS) e implantação, armazenamento de objetos, bancos e serviços analíticos gerenciados, <strong>serverless, elasticidade, custos (FinOps), continuidade, portabilidade e conformidade</strong>.',
              syncKey: 'cloud-virt',
              driveRef: '13. Outros tópicos > 02. Computação em Nuvem - Teoria.pdf'
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
            { id: 'h1', html: '<em>(Opcional: máx. 20 min leves lendo o Caderno de Erros no celular).</em>' }
=======
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando fórmulas no Caderno de Erros).</em>' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-20',
          blockLabel: 'Bloco 20',
<<<<<<< Updated upstream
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
=======
          topicTitle: 'Bloco Estendido — Eixo 2 (6q): Python (Stack Dados) + R Avançado (tidyverse/tidymodels/Shiny) + Git',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (1h30):</strong> 25q Observabilidade/DataOps + Cloud + Python/Pandas/NumPy/Scikit-learn (FGV CVM/STN/TCU)', relatedSyncKey: 'cloud-virt' },
            { id: 'w2', html: '<strong>Bloco Manhã (1h00):</strong> 15q Linguagem R e Git (branches, merges, PRs, code review, conflitos — FGV).' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco Tarde (1h15) · Python p/ Dados & Git (Drive 05):</strong> <strong>NumPy, pandas, SciPy, statsmodels e scikit-learn</strong>; arquivos, APIs, automação, exceções, depuração, otimização (vetorização) + <strong>Git</strong> (commits, branches, merges, PRs, code review, resolução de conflitos).',
              syncKey: 'dev-linguagens',
              driveRef: '05. Programação > 02. Python · 03. R · 05–07. NumPy/Pandas/Matplot · 08. Git'
            },
            {
              id: 'h2',
              html: '<strong>Bloco Tarde (1h15) · Programação em R Avançada (Foco Edital BCB!):</strong> <strong>tidyverse (dplyr, tidyr, readr, purrr)</strong>, <strong>data.table</strong>, <strong>ggplot2</strong>, <strong>Shiny</strong>, <strong>caret, tidymodels, forecast, survival e mlr3</strong>; leitura/gravação, APIs, exceções e otimização.',
              driveRef: '05. Programação > 03. Linguagem R (+ resumo tidyverse/Shiny/tidymodels/forecast/survival/mlr3)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-21',
          blockLabel: 'Bloco 21',
<<<<<<< Updated upstream
          topicTitle: 'SIMULADO FGV 3 (D3 + D8 + D6 + Gerais) + DISCURSIVA #3 — Apostas #2 (LLM+RAG+LGPD) e #6 (Pipeline Kafka+Spark)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 3 (3h00):</span> 60q FGV (15 Gerais + 18 D3 Eng. Dados + 15 D8 Projetos/Adm.Pub/BPMN/BSC + 12 D6 LLMs/RAG).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #3 (2h00 · 2×30 linhas à mão):</span> <strong>Aposta #2:</strong> Assistente LLM+RAG de normas (arquitetura, alucinação, guardrails e LGPD). <strong>Aposta #6:</strong> Pipeline batch/streaming (Pix) com CDC, Kafka, Spark, idempotência e observabilidade.' },
            { id: 'h2', html: '<strong>Correção cirúrgica (1h30):</strong> registrar erros no <code>erros_do_dia.md</code>.' }
=======
          topicTitle: 'SIMULADO FGV 3 + DISCURSIVA #3 (2 questões 30 linhas: Pipeline Streaming & Eng. SW Dados)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 3 (3h15):</span> 60q FGV (15 Gerais FGV + 25 Engenharia de Dados/Airflow/Kafka/Spark/DataOps/Cloud + 20 Programação Python/R/Git/Algoritmos).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FGV #3 (2h00 — 2×30 linhas):</span> Escrever à mão Q1 (Pipeline Batch/Streaming: CDC, Kafka, Spark, Airflow, DataOps e Cloud) + Q2 (Reprodutibilidade, Python/R, Git, Testes e Qualidade de Dados).' },
            { id: 'h2', html: '<strong>Correção do Simulado 3 (1h):</strong> registrar erros no <code>erros_do_dia.md</code>.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-22',
          blockLabel: 'Bloco 22',
<<<<<<< Updated upstream
          topicTitle: '[#8 D7 · 26h] LGPD Letra da Lei em Casos (18q — 24% de D7!) + LGPD pt. 2 Privacy by Design & Anonimização (Drive 10.01)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D8: Adm. Pública, BSC/SWOT/OKR, Políticas Públicas, LAI e Pesquisa Operacional (FGV)', curva: 'A' },
            { id: 'w2', html: '15q G3 RLM FGV (Contagem/Probabilidade e Porcentagem)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D3 Nuvem & Spark)' }
=======
          topicTitle: 'Eixo 2 (6q): Testes, Qualidade de Dados, Reprodutibilidade & BPM + Docker, Kubernetes & CI/CD',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Python (pandas/scikit-learn/statsmodels), R (dplyr/ggplot2/data.table) e Git (FGV)', relatedSyncKey: 'dev-linguagens' },
            { id: 'w2', html: '10q Português FGV (Pontuação, paralelismo e clareza)' },
            { id: 'w3', html: '10q Revisão Erros (Simulado 3)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Testes, Qualidade de Dados, Reprodutibilidade & Processos:</strong> <strong>Testes unitários, de integração, regressão e qualidade de dados</strong> (pytest, Great Expectations/dbt tests); ambientes virtuais, dependências, notebooks vs scripts, reprodutibilidade + noções de <strong>Gerenciamento de Processos (BPM/BPMN)</strong>.',
              syncKey: 'engsw-testes-uml',
              driveRef: '07. Eng. de Software > 02. Testes de Software + 06. BPM e BPMN'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · CI/CD, Docker & Kubernetes (Eixo 2):</strong> Noções de <strong>integração e entrega contínuas (CI/CD)</strong>, <strong>contêineres Docker</strong> (Dockerfile, imagens, volumes, redes) e <strong>orquestração com Kubernetes</strong> (Pods, Deployments, Services, Jobs/CronJobs).',
              syncKey: 'devops-k8s-cicd',
              driveRef: '09. DevOps > 01. DevOps/CI-CD · 02. Docker · 03. Kubernetes'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-23',
          blockLabel: 'Bloco 23',
<<<<<<< Updated upstream
          topicTitle: '[#8 D7 · 26h] Cripto/Hash/OCSP (11q) + IAM/Zero Trust (9q) + ISO 27001/2/5 (16q) + DAMA-DMBOK/Qualidade/IA Resp. (Drive 02/06)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D7: LGPD (casos práticos, bases legais, sanções, anonimização × pseudonimização) — FGV', curva: 'A', relatedSyncKey: 'lgpd-base' },
            { id: 'w2', html: '12q G1 Português FGV (Reescrita e Norma-padrão)', curva: 'A' },
            { id: 'w3', html: '10q Revisão Erros D+1' }
=======
          topicTitle: 'Eixo 5 (6q): EDA, KPIs, Visualização de Dados, Power BI/DAX & Storytelling (Drive 02)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Testes, Qualidade de Dados, CI/CD, Docker e Kubernetes (FGV)', relatedSyncKey: 'devops-k8s-cicd' },
            { id: 'w2', html: '10q Língua Inglesa FGV (Questões de interpretação)' },
            { id: 'w3', html: '10q Revisão D+7 (Airflow/Kafka/Spark)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · EDA, KPIs & Business Intelligence (Drive 02):</strong> Análise exploratória (distribuições, padrões, segmentações, anomalias, temporal); tratamento de ausentes, outliers, inválidos e duplicados; normalização/padronização; hipóteses analíticas; <strong>KPIs (resultado, processo, risco, eficácia, eficiência e efetividade)</strong> + avaliação de modelos.',
              syncKey: 'ia-estatistica-eval',
              driveRef: '02. Dados/BI/Big Data > 02. Business Intelligence · 03. Data Lake · 06. Gov. · 07. Dados Abertos · 09. Pipeline'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Power BI, DAX, Percepção Visual & Storytelling (Foco Edital BCB!):</strong> <strong>Power BI</strong> (modelagem, relacionamentos, <strong>medidas e funções DAX</strong> — <code>CALCULATE, FILTER, ALL, SUMX, RELATED, Time Intelligence</code>; painéis operacionais/táticos/executivos/estratégicos); <strong>percepção visual</strong> (escolha de gráficos, escalas, cores, acessibilidade, prevenção de distorções) e <strong>Storytelling com dados</strong>.',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-24',
          blockLabel: 'Bloco 24',
<<<<<<< Updated upstream
          topicTitle: '[#10 D5 · 22h] EDA Ausentes/Outliers/Min-Max×Z-Score (10q — 38,5%!) + Ferramentas BI (6q) + Gestalt/Gráficos (5q) + Power BI & DAX',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q D7: Cripto/OCSP, IAM/Zero Trust, ISO 27001/2/5, DAMA-DMBOK e Qualidade de Dados (FGV)', curva: 'A', relatedSyncKey: 'seg-iso-iam-zt' },
            { id: 'w2', html: '10q G2 Inglês FGV (Vocabulário e Inferência)', curva: 'A' },
            { id: 'w3', html: '10q Revisão D+7 (D8 Gestão de Projetos/EAP/CPI-SPI)' }
=======
          topicTitle: 'Eixo 6 (8q!): Machine Learning Clássico, XGBoost/LightGBM, Métricas, SHAP & MLOps/MLflow',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Power BI/DAX, EDA, KPIs, Visualização e Storytelling (FGV CVM/STN/TCU)', relatedSyncKey: 'ia-estatistica-eval' },
            { id: 'w2', html: '10q RLM FGV (Contagem, probabilidade e dedução)' },
            { id: 'w3', html: '10q Revisão Erros' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · ML, Feature Engineering, Algoritmos, Métricas & SHAP (Drive 03.01):</strong> Supervisionado, não sup., semissup. e reforço; <strong>prevenção de data leakage</strong>; reg. linear/logística, k-NN, Naive Bayes, SVM, árvores, Random Forest, Gradient Boosting, <strong>XGBoost, LightGBM</strong>, k-means, hierárquico, <strong>DBSCAN e PCA</strong>; validação cruzada, <strong>L1/L2</strong>, viés-variância; matriz confusão, F1, <strong>ROC-AUC, PR-curve, RMSE</strong>, desbalanceamento; <strong>SHAP e explicabilidade</strong>.',
              syncKey: 'ia-ml',
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML + 02. Dados > 05. Mineração de Dados'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · Ciclo de Vida de Modelos, Drift, MLflow & MLOps:</strong> Rastreamento de experimentos, versionamento (modelos/dados), implantação, monitoramento em produção, <strong>drift de dados (data drift) e de conceito (concept drift)</strong>; <strong>conceitos de MLflow e MLOps</strong>.',
              noDrivePdf: true
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-25',
          blockLabel: 'Bloco 25',
<<<<<<< Updated upstream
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
=======
          topicTitle: 'Eixo 6 (8q!): Deep Learning/PyTorch, Transformers, LLMs, RAG, Agentes, Guardrails & IA Responsável',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Machine Learning, XGBoost/LightGBM, Métricas, SHAP e MLOps/Drift (FGV)', relatedSyncKey: 'ia-ml' },
            { id: 'w2', html: '10q Português FGV (Questões de interpretação longa e reescrita)' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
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
=======
              html: '<strong>Bloco 1 · Deep Learning, Transformers, LLMs, Prompts & Ética/IA Responsável:</strong> Redes neurais, backpropagation, ativações, CNN, RNN, <strong>noções de PyTorch</strong>; NLP (BoW, TF-IDF, NER, <strong>Transformer e atenção</strong>); <strong>LLMs</strong> (pré-treino, fine-tuning, alinhamento); prompts (in-context, few-shot, saídas estruturadas); IA multimodal e difusão (conceitual); <strong>alucinações, prompt injection, vazamento, guardrails, supervisão humana e avaliação de impacto algorítmico</strong>.',
              syncKey: 'ia-llm-prompts',
              driveRef: '03. IA/ML > 03. IA Generativa + 04. Ética na IA (+ resumo PyTorch/Transformers/Guardrails)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · RAG, Bancos Vetoriais & Agentes/Multiagentes:</strong> Embeddings, similaridade de cosseno, busca semântica, <strong>bancos vetoriais</strong>; <strong>RAG (chunking, recuperação, reranking, grounding e avaliação)</strong>; <strong>agentes de IA</strong> (ferramentas, memória, planejamento, orquestração e <strong>sistemas multiagentes</strong>) e benchmarks.',
              syncKey: 'ia-agentes-rag',
              driveRef: '03. IA/ML > 05. RAG - Questões.pdf (+ resumo Agentes/Multiagentes/Avaliação RAG)'
>>>>>>> Stashed changes
            }
          ]
        },
        {
          id: 'bacen-26',
          blockLabel: 'Bloco 26',
          topicTitle: 'DESCANSO ESTRATÉGICO · Pausa de Recarga Mental #2 (Antes do Simulado Completo 90q!)',
          type: 'rest',
          workItems: [
<<<<<<< Updated upstream
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Sono cheio e descanso antes de fechar RLM/Gerais e fazer a 1ª simulação completa de 9h.' }
=======
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Última recarga antes do fechamento do edital e dos Simulados Completos de 2 turnos!' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves revisando o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-27',
          blockLabel: 'Bloco 27',
<<<<<<< Updated upstream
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
=======
          topicTitle: 'Bloco Estendido — Eixo 8 (6q): Inteligência de Decisão, Pesquisa Operacional, Políticas Públicas & Projetos',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (1h30):</strong> 25q Deep Learning, Transformers, LLMs, RAG, Agentes, Guardrails e Ética IA (FGV / TCs 2024–26)', relatedSyncKey: 'ia-agentes-rag' },
            { id: 'w2', html: '<strong>Bloco Manhã (1h00):</strong> 15q Gestão de Projetos, Planejamento Estratégico, Políticas Públicas e Pesquisa Operacional (FGV).' }
>>>>>>> Stashed changes
          ],
          homeItems: [
            {
              id: 'h1',
<<<<<<< Updated upstream
              html: '<strong>Tarde · #11 G3 Curva A/B — Lógica (10q), Geometria/Matrizes (10q) & Sequências (9q):</strong> Tabela-verdade, <strong>equivalências da condicional (contrapositiva & disjunção)</strong>, <strong>negações (De Morgan + Todo/Algum/Nenhum)</strong>, conjuntos; áreas/volumes/cartesiano/matrizes; sequências e calendário.',
              curva: 'A',
              fgvTip: 'Equivalências clássicas FGV: (P→Q) ≡ (~Q→~P) ≡ (~P∨Q). Negação de (P→Q) é (P∧~Q) — "mantém a primeira E nega a segunda"!'
            },
            { id: 'h2', html: '<strong>Tarde · Revisão Fase 2:</strong> Consolidar erros de D3, D8, D7, D5, D2 e G3 para chegar voando no Simulado 4 Completo.' }
=======
              html: '<strong>Bloco Tarde (1h15) · Inteligência de Decisão & Pesquisa Operacional (Eixo 8):</strong> Decomposição de problemas e tradução em perguntas analíticas; hipóteses/premissas/restrições; <strong>análise de cenários, sensibilidade e multicritério (AHP/TOPSIS)</strong>; <strong>pesquisa operacional (programação linear/otimização), simulação (Monte Carlo)</strong>, análises preditiva/prescritiva, decisão sob risco/incerteza e priorização de casos de uso.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco Tarde (1h15) · Setor Público, Políticas Públicas, Contexto BCB & Projetos:</strong> Transparência, prestação de contas, controle, <strong>governo digital</strong>, gestão de riscos e gestão por resultados/valor público; <strong>ciclo de políticas públicas baseadas em evidências</strong> (eficácia, eficiência, efetividade); aplicações de dados/IA em supervisão, regulação e estabilidade financeira; <strong>Gestão de Projetos (PMBOK 7), Processos e Planejamento Estratégico (BSC/OKR/Indicadores)</strong>.',
              syncKey: 'gov-pmbok-digital',
              driveRef: '08. Governança > 02. PMBOK 7 (+ Infográfico) + 13. Outros > 01. Serviços Públicos Digitais'
            }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-28',
          blockLabel: 'Bloco 28',
<<<<<<< Updated upstream
          topicTitle: 'SIMULADO FGV 4 COMPLETO (90q 5h + 2 Discursivas 4h) — Apostas #3 (DAMA/LGPD) e #8 (Drift/SHAP) + Diagnóstico (<65%)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 4 COMPLETO (Manhã 5h reais):</span> 90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #4 (Tarde 4h reais) + Diagnóstico:</span> <strong>Aposta #3:</strong> Governança/DAMA/Qualidade/LGPD. <strong>Aposta #8:</strong> Modelo em produção (Drift, SHAP, risco e supervisão humana) + anotar suas <strong>3 piores matérias (&lt;65%)</strong> na aba Simulados!' }
=======
          topicTitle: 'SIMULADO FGV 4 COMPLETO (90q Manhã + 2 Discursivas Tarde) + Diagnóstico (<65%)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 4 COMPLETO — TURNO MANHÃ (5h00 reais: 8h–13h!):</span> 90q no peso exato do Edital 01/2026 (30 Gerais + 60 Específicos Perfil 3) + cartão-resposta.' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA #4 — TURNO TARDE (até 4h00):</span> 2 questões manuscritas de 30 linhas (Q1: ML/RAG/MLOps/Guardrails/Impacto Algorítmico · Q2: Inteligência de Decisão/KPIs/Power BI/Valor Público) + <strong>Diagnóstico das 3 piores matérias (&lt;65%)</strong> na aba Simulados.' }
>>>>>>> Stashed changes
          ]
        }
      ]
    },

    {
      id: 'bfase-3',
<<<<<<< Updated upstream
      title: 'FASE 3 — Alta Velocidade FGV por Ranking Auditado (1–12) + Ataque Cirúrgico às 3 Piores Matérias',
      range: 'Blocos 29 a 35 · Reta Final',
      workColTitle: 'Trabalho & Almoço — Baterias Dirigidas FGV',
      homeColTitle: 'Manhã & Noite — Revisão Ativa + 8 Esqueletos Discursivos',
=======
      title: 'FASE 3 — Alta Velocidade FGV por Peso Real + Ataque Cirúrgico às Lacunas',
      range: 'Blocos 29 a 35',
      workColTitle: 'No Trabalho — Baterias Dirigidas FGV',
      homeColTitle: 'Em Casa — Revisão Ativa & Fórmulas/Prática',
>>>>>>> Stashed changes
      days: [
        {
          id: 'bacen-29',
          blockLabel: 'Bloco 29',
<<<<<<< Updated upstream
          topicTitle: 'Bateria Prioridade #1: D4 Estatística & Econometria (72h · 197q) + #5 G1 Português FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — #1 D4 (10 pts):</strong> Distribuições (57q), Descritiva (28q), Testes/p-valor (26q), IC/Amostra (24q), Regressão (21q), Bayes, ARIMA e Causal.', curva: 'A' },
            { id: 'w2', html: '15q #5 G1 Português FGV (Interpretação, Argumentação, Norma e Reescrita)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D4:</strong> Folha de fórmulas + matriz de testes paramétricos/não paramétricos + pressupostos MQO/ARIMA/DiD-PSM-RDD.' },
            { id: 'h2', html: '<strong>Esqueleto Discursivo (20 min):</strong> revisar Aposta #5 (Avaliação de política: Regressão + DiD + Hipóteses).' }
=======
          topicTitle: 'Bateria Peso Máximo #1: Estatística, Econometria, Causalidade & EVT (10q) + Inglês FGV (8q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — Eixo 4 (10q!)</strong>: Probabilidade, Distribuições, Testes de Hipóteses, Regressão/GLM/Painel, ARIMA, Sobrevivência (Cox/KM), Inferência Causal (DiD/PSM/RDD/SC), A/B e EVT.' },
            { id: 'w2', html: '<strong>15q FGV — Língua Inglesa (8q!)</strong>: interpretação rápida cronometrada.' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Eixo 4:</strong> Tabela de fórmulas, pressupostos MQO/GLM/Painel, testes de estacionariedade/raiz unitária, hazards proporcionais e condições de validade causal.' },
            { id: 'h2', html: 'Revisar todos os erros acumulados de Estatística/Econometria no <code>erros_do_dia.md</code>.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-30',
          blockLabel: 'Bloco 30',
<<<<<<< Updated upstream
          topicTitle: 'Bateria Prioridade #2: D6 ML, PLN, DL, LLMs & RAG (56h · 138q) + #7 G2 Inglês FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — #2 D6 (8 pts):</strong> Agrupamento/Anomalias (19q), PLN (19q), DL (17q), Supervisionados (14q), CRISP-DM (14q), Validação/L1-L2/Métricas, LLMs/RAG/MLOps/SHAP.', curva: 'A' },
            { id: 'w2', html: '12q #7 G2 Inglês FGV (Vocabulário, T/F e Conectores)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D6:</strong> Métricas desbalanceadas (F1/PR-AUC), k-Means/silhueta/DBSCAN, BPE×WordPiece, RAG×Fine-Tuning, Drift e SHAP.' },
            { id: 'h2', html: '<strong>Esqueletos Discursivos (25 min):</strong> revisar Apostas #1 (Fraude), #2 (RAG+LGPD), #7 (k-Means) e #8 (Drift/SHAP).' }
=======
          topicTitle: 'Bateria Peso Máximo #2: Arquitetura, Modelagem/SCD, SQL/Window & NoSQL (10q) + Português FGV (10q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — Eixo 1 (10q!)</strong>: Lakehouse/Data Mesh, Modelagem Relacional/Dimensional/SCD, SQL (CTEs, Window Functions, EXPLAIN/Tuning), NoSQL (6 tipos) e ACID.' },
            { id: 'w2', html: '<strong>15q FGV — Língua Portuguesa (10q!)</strong>: caderno de erros FGV (interpretação, coesão e reescrita).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Eixo 1:</strong> Revisar destaques dos PDFs 01 e 02 + quadro comparativo DW vs Data Lake vs Lakehouse vs Data Mesh + SCD Tipos 0–6.' },
            { id: 'h2', html: 'Revisar sintaxe de Window Functions, níveis de isolamento ACID e tipos de índices/particionamento.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-31',
          blockLabel: 'Bloco 31',
<<<<<<< Updated upstream
          topicTitle: 'Bateria Prioridades #3 e #4: D1 BD/SQL (38h · 133q) + D3 Eng. Dados/Nuvem/Spark/Kafka (36h · 87q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — #3 D1 (10 pts):</strong> SQL (JOINs/NULL/HAVING/CTEs/Window), ER/Normalização, ACID/Isolamento, NoSQL/CAP, Índices e Dimensional/SCD.', curva: 'A' },
            { id: 'w2', html: '<strong>25q FGV — #4 D3 (8 pts):</strong> Nuvem (IaaS/PaaS/Serverless/Multi-AZ), Spark/Hadoop, APIs REST/GraphQL, Kafka/Streaming, PromQL e Airflow/CDC.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D1 & D3:</strong> Armadilhas SQL FGV, matriz de isolamento ACID, Spark lazy/shuffle/skew, Kafka partições e idempotência.' },
            { id: 'h2', html: '<strong>Esqueletos Discursivos (20 min):</strong> revisar Apostas #4 (DW/Lakehouse/SCD) e #6 (Pipeline CDC/Kafka/Spark/Observabilidade).' }
=======
          topicTitle: 'Bateria Peso Alto #3: Engenharia de Dados — Airflow, Kafka, Spark, DataOps & Cloud (8q) + RLM (6q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — Eixo 3 (8q!)</strong>: ETL/ELT/CDC, Apache Airflow, Parquet/JSON/REST, Apache Kafka, Spark (RDD/DF/Shuffle/Lazy), Hadoop/HDFS/YARN/Hive, Observabilidade/DataOps e Cloud.' },
            { id: 'w2', html: '<strong>12q FGV — RLM (6q!)</strong>: proposições, equivalências, quantificadores, contagem, geometria e matrizes.' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Eixo 3:</strong> Arquiteturas batch/streaming, garantias de entrega Kafka (at-least-once / exactly-once), transformações narrow vs wide no Spark e padrões DataOps.' },
            { id: 'h2', html: 'Revisar erros acumulados de Engenharia de Dados e RLM FGV.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-32',
          blockLabel: 'Bloco 32',
<<<<<<< Updated upstream
          topicTitle: 'Bateria Prioridades #6 e #8: D8 Projetos/Adm.Pub/BPM (38h · 91q) + D7 LGPD/Cripto/IAM/DAMA (26h · 74q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q FGV — #6 D8 (6 pts):</strong> Gestão de Projetos (PMBOK/Scrum/EAP/Caminho Crítico/CPI-SPI — 45%!), Adm. Pública, BPMN, BSC/OKR, LAI e PO.', curva: 'A' },
            { id: 'w2', html: '<strong>25q FGV — #8 D7 (6 pts):</strong> LGPD casos, Cripto/OCSP, IAM/Zero Trust, ISO 27001/2/5, DAMA-DMBOK, Qualidade e Anonimização.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D8 & D7:</strong> Fórmulas CPI/SPI/Caminho Crítico, gateways BPMN, prazos LAI (25/15/5), bases LGPD, OCSP×LCR e DAMA owner×steward.' },
            { id: 'h2', html: '<strong>Esqueleto Discursivo (20 min):</strong> revisar Aposta #3 (Governança/DAMA/Qualidade/LGPD) + reserva EAP/BSC.' }
=======
          topicTitle: 'Bateria Peso Alto #4: ML, SHAP, MLOps, DL/Transformers, LLMs, RAG & Agentes (8q) + Legislação/Ética (6q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — Eixo 6 (8q!)</strong>: Feature Eng./Data Leakage, XGBoost/LightGBM/DBSCAN/PCA, Métricas/Desbalanceamento, SHAP, MLflow/Drift, PyTorch/Transformers, LLMs, RAG, Agentes e Guardrails.' },
            { id: 'w2', html: '<strong>15q FGV — Legislação & Ética (6q!)</strong>: Ética, Conflito de Interesses, 8.112/90, 8.429/92 e 12.846/13 Anticorrupção.' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Eixo 6:</strong> Quadro-resumo de algoritmos, métricas (quando usar PR-AUC vs ROC-AUC), data vs concept drift, pipeline RAG e riscos de IA Generativa.' },
            { id: 'h2', html: '<strong>Revisão Lei Seca:</strong> Principais artigos das Leis 8.112/90 (deveres/proibições/penalidades), 8.429/92 (dolo/sanções) e 12.846/13 (multa/leniência/integridade).' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-33',
          blockLabel: 'Bloco 33',
<<<<<<< Updated upstream
          topicTitle: 'Bateria Prioridades #9–#12: G4 Improbidade/12.846/8.112 + D5 EDA/BI/DAX + G3 RLM + D2 R/Pandas/K8s',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — #9 G4 & #11 G3:</strong> Improbidade 8.429 pós-2021, 12.846, 8.112 + RLM Contagem/Aritmética/Porcentagem/Lógica.', curva: 'A' },
            { id: 'w2', html: '<strong>25q FGV — #10 D5 & #12 D2:</strong> EDA (Min-Max×Z-Score/outliers), BI/Gestalt/DAX + R (tidyverse/ggplot2/Shiny), Pandas, Docker/K8s e TDD.', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Quadros-Resumo:</strong> Dolo LIA × Resp. Objetiva LAC × PAD 8.112; Pandas × dplyr/Shiny; SUM × SUMX/CALCULATE; liveness × readiness.' },
            { id: 'h2', html: 'Revisar todos os erros acumulados de G4, D5, G3 e D2.' }
=======
          topicTitle: 'Bateria Eixos 2, 5, 7 e 8 (24q!): Python/R/K8s + Power BI/DAX + Qualidade/DMBOK/LGPD/Seg. + Decisão/PO',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — Eixos 2 e 5 (12q):</strong> Python/R (pandas, scikit-learn, tidyverse, data.table, Shiny, tidymodels), Git, Testes, Docker/K8s + EDA, KPIs, Power BI/DAX e Storytelling.' },
            { id: 'w2', html: '<strong>20q FGV — Eixos 7 e 8 (12q):</strong> 8 Dimensões da Qualidade, DAMA-DMBOK, LGPD/Privacidade, Segurança/ISO 27001-02/Zero Trust, Ética IA + PO/Otimização, Multicritério, Políticas Públicas e Projetos.' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Python/R & DAX:</strong> Revisar funções-chave de pandas, dplyr/tidyr/ggplot2/tidymodels e DAX (contexto de linha vs filtro, CALCULATE).' },
            { id: 'h2', html: '<strong>Revisão Ativa · Eixos 7 e 8:</strong> DAMA-DMBOK (papéis), 8 dimensões de qualidade, LGPD, Pesquisa Operacional/Multicritério e ciclo de políticas públicas.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-34',
          blockLabel: 'Bloco 34',
<<<<<<< Updated upstream
          topicTitle: 'Ataque Cirúrgico FGV (3 Piores do Simulado 4) + Revisão dos 8 Esqueletos Discursivos Auditados',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (Ataque Cirúrgico · 3h): 60q FGV filtradas EXCLUSIVAMENTE nas suas 3 piores disciplinas do Simulado 4</strong>', curva: 'A' },
            { id: 'w2', html: '15q G1 Português FGV + 10q G2 Inglês FGV (ritmo de prova)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Tarde · Lacunas:</strong> Fechar 100% dos erros do ataque cirúrgico.' },
            { id: 'h2', html: '<strong>Blindagem Discursiva (40 pts!):</strong> Revisar todas as 8 apostas auditadas (+ reserva EAP/BSC) no padrão 30 linhas: <em>(1) Resposta direta ao comando → (2) Fundamentação técnica/estatística/normativa → (3) Trade-offs, riscos e governança no BCB</em>.' }
=======
          topicTitle: 'Ataque Cirúrgico FGV (3 Piores Disciplinas) + Esqueleto-Coringa para as 2 Discursivas (30 linhas)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (Ataque Cirúrgico): 55q FGV filtradas EXCLUSIVAMENTE nas suas 3 piores disciplinas do Simulado 4!</strong>' },
            { id: 'w2', html: '15q Língua Inglesa + Português FGV (25 min cronometrados).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Bloco Tarde · Lacunas:</strong> Fechar todos os erros do ataque cirúrgico com revisão focada.' },
            { id: 'h2', html: '<strong>Revisão Discursiva FGV (40 pts · mín. 10/20 em CADA!):</strong> Revisar suas 8 questões manuscritas montando <em>esqueletos-coringa de 30 linhas</em> (Introdução objetiva 3 linhas → Resposta estruturada item a item 22 linhas com termos técnicos/normas/métricas → Síntese/Mitigação 5 linhas).' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-35',
          blockLabel: 'Bloco 35',
<<<<<<< Updated upstream
          topicTitle: 'SIMULADO FINAL GERAL FGV (90q Obj 5h + 2 Discursivas Inéditas 4h) + Caderno Definitivo',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FINAL GERAL FGV (Manhã 5h reais):</span> 90q no peso EXATO (30 Gerais + 60 Específicas, sem celular, cartão-resposta!).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FINAL (Tarde 4h reais) + Consolidação:</span> 2 questões inéditas × 30 linhas + consolidar o <strong>Caderno de Erros definitivo</strong> para a Semana de Ouro.' }
=======
          topicTitle: 'SIMULADO FINAL GERAL FGV (2 Turnos Reais: 90q Manhã + 2 Discursivas Tarde)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FINAL — MANHÃ (5h00: 8h–13h):</span> 90q FGV completas (30 Gerais + 60 Específicos) com cartão-resposta, sem celular e respeitando 3h mínimas de permanência!' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">SIMULADO FINAL — TARDE (4h00: 16h–20h):</span> 2 Discursivas inéditas de 30 linhas (Específicos Perfil 3) + <strong>Correção e consolidação do Caderno de Erros definitivo</strong> para a Semana de Ouro.' }
>>>>>>> Stashed changes
          ]
        }
      ]
    },

    {
      id: 'bfase-4',
<<<<<<< Updated upstream
      title: 'FASE 4 — Semana de Ouro (Rumo a 11/04/2027): Só Curva A Auditada (1.158q), Decoreba e Confiança',
      range: 'Blocos 36 a 41 + Prova',
      workColTitle: 'Trabalho & Almoço — "Questões FGV que Errei" + Gerais',
      homeColTitle: 'Manhã & Noite — Revisão Curva A Cirúrgica',
=======
      title: 'FASE 4 — Semana de Ouro BACEN Perfil 3 (FGV): Curva A, Fórmulas, Normas e Confiança',
      range: 'Blocos 36 a 41 + Prova (11/04/2027)',
      workColTitle: 'No Trabalho — "Questões FGV que Errei" + Gerais',
      homeColTitle: 'Em Casa — Revisão Curva A',
>>>>>>> Stashed changes
      days: [
        {
          id: 'bacen-36',
          blockLabel: 'Bloco 36',
<<<<<<< Updated upstream
          topicTitle: 'Revisão Curva A — #1 D4 Estatística & Econometria (197q auditadas · 72h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D4 (Distribuições 57q, Descritiva 28q, Testes 26q, IC 24q, Regressão 21q, Causal)', curva: 'A' },
            { id: 'w2', html: '12q G1 Português FGV (Interpretação e Reescrita)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D4 (10 pts):</strong> Reler folha final de fórmulas (Binomial/Poisson/Normal/TCL, IC/tamanho amostra, tabela de testes, diagnósticos MQO, ARIMA e DiD/PSM/RDD).' },
            { id: 'h2', html: 'Revisar os 15 erros mais críticos de D4.' }
=======
          topicTitle: 'Revisão Curva A: Estatística, Econometria, ARIMA, Sobrevivência, Causalidade & EVT + Legislação/Ética',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (Eixo 4 — Estatística, Econometria, Séries Temporais, Causalidade e EVT)' },
            { id: 'w2', html: '12q Erros (Legislação & Ética — 8.112, 8.429, 12.846 e Conflito de Interesses)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Eixo 4 (10q!):</strong> Distribuições, p-valor/erros I-II, pressupostos MQO/GLM/Painel, ARIMA, Kaplan-Meier/Cox, DiD/PSM/RDD/Controle Sintético, A/B e GEV/Pareto.' },
            { id: 'h2', html: '<strong>Revisão Curva A · Legislação & Ética (6q):</strong> Releitura rápida de pontos quentes das Leis 8.112/90, 8.429/92 e 12.846/13.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-37',
          blockLabel: 'Bloco 37',
<<<<<<< Updated upstream
          topicTitle: 'Revisão Curva A — #2 D6 Aprendizado de Máquina, DL, PLN, LLMs & RAG (138q · 56h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D6 (k-Means/DBSCAN, PLN/TF-IDF, DL, Métricas F1/PR-AUC, LLMs/RAG, MLOps/Drift, SHAP)', curva: 'A' },
            { id: 'w2', html: '10q G2 Inglês FGV (8 pts — leitura rápida)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D6 (8 pts):</strong> Reler matriz de algoritmos, L1×L2, leakage, métricas em classes raras, BPE×WordPiece, RAG/HNSW/Guardrails, Drift e SHAP.' },
            { id: 'h2', html: 'Revisar esqueletos das Apostas Discursivas #1, #2, #7 e #8.' }
=======
          topicTitle: 'Revisão Curva A: Arquitetura (Lakehouse/Mesh), Modelagem/SCD, SQL/Window & NoSQL + Português FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (Eixo 1 — Arquitetura, Dimensional/SCD, SQL/Window/Otimização e NoSQL/ACID)' },
            { id: 'w2', html: '12q Português FGV (Revisão de padrões de interpretação e reescrita)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Eixo 1 (10q!):</strong> DW/Data Lake/Lakehouse/Data Mesh, Normalização vs Dimensional/SCD, CTEs, Window Functions, Planos de Execução, 6 tipos NoSQL e ACID.' },
            { id: 'h2', html: '<strong>Revisão Curva A · Inglês FGV (8q!):</strong> 10q rápidas de leitura para manter o ritmo.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-38',
          blockLabel: 'Bloco 38',
<<<<<<< Updated upstream
          topicTitle: 'Revisão Curva A — #3 D1 BD/SQL (133q · 38h) + #4 D3 Eng. Dados (87q · 36h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D1 (SQL/NULL/HAVING/CTEs/Window, ER/Normalização, ACID/Isolamento, NoSQL/CAP, Índices) + D3 (Nuvem/Spark/APIs/Kafka/PromQL)', curva: 'A' },
            { id: 'w2', html: '12q G3 RLM FGV (Contagem, Aritmética, Porcentagem e Equivalências)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D1 (10 pts):</strong> Pegadinhas SQL FGV, 1FN–BCNF, níveis de isolamento ACID, NoSQL/CAP, SCD e Lakehouse.' },
            { id: 'h2', html: '<strong>Curva A · D3 (8 pts):</strong> Nuvem (31%!), Spark lazy/shuffle/skew (22%!), REST/GraphQL, Kafka, PromQL e Airflow/CDC.' }
=======
          topicTitle: 'Revisão Curva A: Engenharia de Dados (Airflow/Kafka/Spark/DataOps/Cloud) + Python/R/Git/Docker/K8s',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (Eixo 3 — ETL/ELT/CDC, Airflow, Kafka, Spark, Hadoop, DataOps e Cloud)' },
            { id: 'w2', html: '12q Erros (Eixo 2 — Python, R, Algoritmos/ED, Git, Testes, Docker e Kubernetes)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Eixo 3 (8q):</strong> CDC, DAGs Airflow, Kafka partições/offsets, Spark RDD/DF/shuffle/lazy eval, Observabilidade/DataOps e modelos Cloud/Serverless.' },
            { id: 'h2', html: '<strong>Revisão Curva A · Eixo 2 (6q):</strong> Bibliotecas Python/R, comandos Git, pirâmide de testes/qualidade de dados e Docker/K8s.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-39',
          blockLabel: 'Bloco 39',
<<<<<<< Updated upstream
          topicTitle: 'Revisão Curva A — #6 D8 Projetos/Adm.Pub/BPM (91q · 38h) + #8 D7 Gov/LGPD/Seg (74q · 26h)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros D8 (Projetos PMBOK/Scrum/EAP/CPI-SPI — 45%!, Adm.Pub, BPMN, BSC, LAI) + D7 (LGPD, Cripto/OCSP, IAM/ZT, ISO, DAMA)', curva: 'A' },
            { id: 'w2', html: '10q G1 Português FGV', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Curva A · D8 (6 pts):</strong> EAP regra 100%, Caminho Crítico, CPI/SPI, Scrum, gateways BPMN, BSC/OKR e prazos LAI (25/15/5).' },
            { id: 'h2', html: '<strong>Curva A · D7 (6 pts):</strong> Bases LGPD (art. 7º×11), Anonimização×Pseudonimização, OCSP×LCR, Zero Trust NIST 800-207, ISO 27001/2/5 e DAMA.' }
=======
          topicTitle: 'Revisão Curva A: ML, SHAP, MLOps, DL/Transformers, LLMs, RAG/Agentes + Power BI/DAX & Storytelling',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (Eixo 6 — ML, XGBoost, Métricas, SHAP, MLOps/Drift, DL/NLP, LLMs, RAG, Agentes e Guardrails)' },
            { id: 'w2', html: '12q Erros (Eixo 5 — EDA, KPIs, Visualização, Power BI/DAX e Storytelling)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Eixo 6 (8q):</strong> Data leakage, L1/L2, viés-variância, métricas/desbalanceamento, SHAP, data/concept drift, Transformers, RAG (chunking/reranking/grounding), Agentes e Guardrails.' },
            { id: 'h2', html: '<strong>Revisão Curva A · Eixo 5 (6q):</strong> Tratamento de dados/outliers, KPIs, boas práticas de visualização, funções DAX e storytelling executivo.' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-40',
          blockLabel: 'Bloco 40',
<<<<<<< Updated upstream
          topicTitle: 'Fechamento Expresso Curva A: #9 G4 (8.429/12.846/8.112) + #10 D5 (EDA/BI/DAX) + #12 D2 (R/Pandas/K8s)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros G4 (Improbidade 8.429 pós-2021, 12.846, 8.112) + D5 (EDA Min-Max×Z-Score, Gestalt, DAX) + D2 (R/Shiny, Pandas, K8s)', curva: 'A' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Fechamento Expresso:</strong> Dolo/prescrição 8.429, multas 12.846, PAD 8.112; fórmulas Min-Max×Z-Score, DAX (SUM×SUMX/CALCULATE); R (dplyr/ggplot2/Shiny reactive×observe), Pandas e K8s liveness×readiness.' },
            { id: 'h2', html: 'Reler os <strong>30 erros mais críticos FGV</strong> + revisão leve dos 8 esqueletos discursivos.' }
=======
          topicTitle: 'Fechamento Expresso: Eixo 7 (Qualidade/DMBOK/LGPD/Segurança/IA Resp.) + Eixo 8 (Decisão/PO/Políticas) + 30 Erros',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros (Eixo 7 + Eixo 8 + RLM FGV)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Fechamento Expresso · Eixos 7 e 8 (12q):</strong> 8 dimensões de qualidade, DAMA-DMBOK, LGPD, Privacy by Design, CIDAN/IAM/Zero Trust/ISO 27001-02, IA Responsável/Impacto Algorítmico + PO/Otimização, Multicritério, Políticas Públicas, Governo Digital e Projetos.' },
            { id: 'h2', html: 'Revisar os <strong>30 erros mais críticos FGV</strong> + checklist dos esqueletos das 2 Discursivas (30 linhas).' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-41',
          blockLabel: 'Bloco 41',
<<<<<<< Updated upstream
          topicTitle: 'Véspera (10/04/2027): Tabelas de Decoreba Curta (Curva A) + Descanso Total',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (máx. 2h leves):</strong> Só tabelas de decoreba curta (fórmulas D4, CPI/SPI, prazos 8.429/12.846/8.112/LGPD/LAI, equivalências G3, sintaxe R/Pandas/SQL/DAX).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>DESCANSO TOTAL tarde e noite:</strong> separar documento original com foto, canetas azul/preta transparentes, comprovante de inscrição, lanche/almoço leve para o intervalo 13h–15h30, hidratar e dormir 8h.' }
=======
          topicTitle: 'Véspera (10/04/2027): Tabelas de Decoreba Curta + Descanso Total',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (máx. 2h leves):</strong> Só tabelas de decoreba curta (fórmulas Estatística/Econometria/Distribuições, métricas ML, 8 dimensões da qualidade, papéis DMBOK, funções DAX/SQL/R, prazos/sanções Leis 8.112/8.429/12.846/LGPD).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>DESCANSO TOTAL tarde e noite:</strong> separar RG original, 2 canetas transparentes (azul/preta), comprovante de inscrição, lanche leve para o intervalo entre 13h e 15h30, conferir local de prova e dormir 8h!' }
>>>>>>> Stashed changes
          ]
        },
        {
          id: 'bacen-prova',
<<<<<<< Updated upstream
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
=======
          blockLabel: '★ PROVA FGV (11/04/2027)',
          topicTitle: 'Estratégia de Prova em 2 Turnos — Objetiva 90q (8h–13h) + 2 Discursivas (16h–20h)',
          type: 'exam',
          workItems: [
            { id: 'w1', html: '(1) <strong>MANHÃ — Objetiva (8h–13h · portões fecham 7h30):</strong> Começar pelos <strong>Conhecimentos Específicos (60q · mín. 30 acertos)</strong> com a mente fresca — resolver primeiro as diretas de BD/SQL, Eng. Dados, ML/IA, BI e Gov.; deixar contas longas de Estatística/Econometria para a 2ª passada.' },
            { id: 'w2', html: '(2) <strong>Conhecimentos Gerais (30q · mín. 15 acertos):</strong> Garantir pontos em <strong>Inglês (8q)</strong> e <strong>Legislação/Ética (6q)</strong>, depois <strong>Português (10q)</strong> e <strong>RLM (6q)</strong> — nunca travar >3 min numa questão FGV!' },
            { id: 'w3', html: '(3) <strong>Cartão-resposta com dupla conferência (25–30 min):</strong> atenção nas 5 alternativas (A–E). Sair com caderno só nos últimos 30 min (12h30). <strong>Pausa 13h–15h30:</strong> almoço leve, hidratar, ZERO discussão de gabarito!' }
          ],
          homeItems: [
            { id: 'h1', html: '(4) <strong>TARDE — Discursiva (16h–20h · portões fecham 15h30):</strong> <strong>2 questões de Específicos (máx. 30 linhas, 20 pts cada · mín. 10/20 em CADA!)</strong>. Dividir em 1h45 por questão: 20 min rascunho estruturado item a item + 45 min redação definitiva limpa + 15 min revisão técnica/ortográfica.' },
            { id: 'h2', html: '(5) <strong>Checklist Discursiva:</strong> responder TODOS os subitens pedidos, usar terminologia exata do edital (ex: Lakehouse, SCD, DiD/PSM, SHAP, drift, DMBOK, LGPD), zero identificação/rubrica na folha definitiva e letra legível!' }
>>>>>>> Stashed changes
          ]
        }
      ]
    }
  ]
};
