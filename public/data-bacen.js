window.SHARED_TOPICS = [
  { key: 'bd-sql', group: 'D1 · Banco de Dados & SQL (10 pts BACEN)', label: 'SQL Avançado: DDL/DML/DQL/DCL, Junções, Subconsultas, CTEs, Window Functions, Views e Planos de Execução', driveRef: '01. BD > 06. SQL + 12. SQL Avançado' },
  { key: 'bd-sgbd-modelagem', group: 'D1 · Banco de Dados & SQL (10 pts BACEN)', label: 'Modelagem Conceitual, Lógica e Física (MER, Cardinalidade, Normalização 1FN–BCNF e Desnormalização)', driveRef: '01. BD > 01–05 + 11. SGBDs > 01. Oracle' },
  { key: 'bd-acid-nosql', group: 'D1 · Banco de Dados & SQL (10 pts BACEN)', label: 'Transações (ACID), Concorrência/Bloqueios, Índices/Particionamento + NoSQL (Documentos, Chave-Valor, Colunar, Grafos, CAP)', driveRef: '01. BD > 11. ACID + 02.01 NoSQL/CAP + 11.02 Mongo DB' },
  { key: 'ia-ml', group: 'D6 · ML, Ciência de Dados & IA (8 pts BACEN)', label: 'Aprendizado de Máquina (Supervisionado, Não Supervisionado, Semissupervisionado, Reforço) + Algoritmos (RF, XGBoost, LightGBM, DBSCAN, PCA)', driveRef: '03. IA/ML > 01. Ciência de Dados/ML + 02.05 Mineração' },
  { key: 'ia-estatistica-eval', group: 'D5/D6 · BI, Dados & Métricas ML (14 pts BACEN)', label: 'Business Intelligence, Data Lake, Pipeline, Governança de Dados + Métricas ML (Matriz de Confusão, F1, ROC-AUC, PR-AUC, RMSE, Overfitting)', driveRef: '02. Dados > 02. BI · 03. Data Lake · 06. Gov. · 07. Dados Abertos · 09. Pipeline' },
  { key: 'ia-dl-nlp-bigdata', group: 'D3/D6 · Big Data, Deep Learning & NLP (16 pts BACEN)', label: 'Big Data (Spark/Hadoop/HDFS/YARN/Hive) + Deep Learning (CNN/RNN) + NLP (TF-IDF, NER, Transformer)', driveRef: '03. IA/ML > 02. NLP · 06. Visão Comp. + 02.04/08 Big Data' },
  { key: 'ia-llm-prompts', group: 'D6/D7 · IA Generativa, Prompts & Ética (14 pts BACEN)', label: 'LLMs (Pré-treinamento, Fine-Tuning), Engenharia de Prompts (Few-Shot), Alucinações, Guardrails & Ética / IA Responsável', driveRef: '03. IA/ML > 03. IA Generativa + 04. Ética na IA' },
  { key: 'ia-agentes-rag', group: 'D6 · RAG, Vetoriais & Agentes (8 pts BACEN)', label: 'Embeddings, Similaridade de Cosseno, Bancos Vetoriais, RAG (Chunking, Reranking, Grounding) & Agentes / Multiagentes', driveRef: '03. IA/ML > 05. RAG - Questões' },
  { key: 'devops-k8s-cicd', group: 'D2/D3 · Engenharia & DataOps (14 pts BACEN)', label: 'CI/CD, Contêineres Docker e Orquestração com Kubernetes', driveRef: '09. DevOps > 01. DevOps/CI-CD · 02. Docker · 03. Kubernetes' },
  { key: 'devops-iac-obs', group: 'D3 · Engenharia & DataOps (8 pts BACEN)', label: 'Observabilidade de Pipelines (Logs, Métricas, Alertas, Rastreamento), Resiliência e DataOps', driveRef: '09.01 DevOps/CI-CD (+ resumo Observabilidade/DataOps)' },
  { key: 'cloud-virt', group: 'D3 · Engenharia & DataOps (8 pts BACEN)', label: 'Computação em Nuvem (IaaS/PaaS/SaaS, Serverless, Serviços Analíticos Gerenciados, Elasticidade e Portabilidade)', driveRef: '13. Outros > 02. Computação em Nuvem' },
  { key: 'dev-linguagens', group: 'D2 · Programação Aplicada a Dados (6 pts BACEN)', label: 'Python (NumPy, pandas, scikit-learn), Linguagem R (tidyverse, ggplot2), POO/Funcional & Git', driveRef: '05. Programação > 02. Python · 03. R · 05–08. NumPy/Pandas/Matplot/Git' },
  { key: 'dev-apis-ed', group: 'D2/D3 · Programação & Integração (14 pts BACEN)', label: 'Algoritmos, Estruturas de Dados (Busca, Ordenação, Hashing) & Integração por APIs REST', driveRef: '07. Eng. SW > 03. Web Services + 07. Web Scraping' },
  { key: 'engsw-testes-uml', group: 'D2/D8 · Qualidade & Processos (12 pts BACEN)', label: 'Testes (Unitário, Integração, Regressão, Qualidade de Dados) & Gerenciamento de Processos (BPM/BPMN)', driveRef: '07. Eng. SW > 02. Testes + 06. BPM e BPMN' },
  { key: 'lgpd-base', group: 'D7 · Privacidade, Segurança & Governança (6 pts BACEN)', label: 'LGPD (Lei 13.709/18) — Princípios, bases legais, direitos dos titulares e agentes de tratamento', driveRef: '10. Legislação > 01. LGPD' },
  { key: 'lgpd-avancado', group: 'D7 · Privacidade, Segurança & Governança (6 pts BACEN)', label: 'LGPD pt. 2 — Privacy by Design/Default, Encarregado, Incidentes, Anonimização, Pseudonimização, Mascaramento e Tokenização', driveRef: '10. Legislação > 01. LGPD (pt. 2)' },
  { key: 'seg-cripto-pki', group: 'D7 · Privacidade, Segurança & Governança (6 pts BACEN)', label: 'Segurança: CIDAN, Classificação da Informação, Criptografia, Gestão de Chaves e Segredos', driveRef: '06. Segurança > 01. Segurança da Informação' },
  { key: 'seg-iso-iam-zt', group: 'D7 · Privacidade, Segurança & Governança (6 pts BACEN)', label: 'ISO/IEC 27001 e 27002, Backup/Continuidade/Incidentes, IAM (RBAC/ABAC/Privilégio Mínimo) e Zero Trust', driveRef: '06. Segurança > 03. Continuidade · 04. IAM · 05. Zero Trust · 07. ISO 27001/2 · 09. Incidentes' },
  { key: 'gov-pmbok-digital', group: 'D8 · Setor Público & Gestão (6 pts BACEN)', label: 'Governo Digital (Serviços Públicos Digitais), Gestão de Projetos e Planejamento Estratégico', driveRef: '08.02 PMBOK 7 + 13.01 Serviços Públicos Digitais' },
  { key: 'dir-adm-cf', group: 'G4/D8 · Legislação, Ética & Adm. Pública (12 pts BACEN)', label: 'Princípios Constitucionais da Administração Pública, Moralidade, Probidade e Interesse Público' },
  { key: 'ingles-tecnico', group: 'G2 · Língua Inglesa FGV (8 pts BACEN)', label: 'Língua Inglesa — Compreensão, interpretação e inferências em textos técnicos/avançados' }
];

window.BACEN_SCHEDULE_DATA = {
  id: 'bacen',
  shortName: 'BACEN Perfil 3 (FGV)',
  meta: {
    title: 'Cronograma BACEN 2026/2027 — Auditor Perfil 3: Inteligência de Dados (FGV)',
    subtitle: 'Edital nº 01/2026 (28/12/2026) · 38 Vagas (26 BSB, 7 SP, 5 RJ) · R$ 20.000 · Prova: 11/04/2027 (90q Obj + 2 Discursivas 30 linhas · Só Específicas na Discursiva!)',
    badges: [
      'Prova: 11/04/2027 (8h–13h Obj | 16h–20h Disc)',
      'Ordenado por Peso Oficial (D1 10q + D4 10q primeiro!)',
      'Sem Economia/SFN/COBIT/ITIL — 100% Foco Perfil 3',
      '21 Tópicos Sincronizados com TCE-GO + Drive TI'
    ],
    examDateIso: '2027-04-11',
    footerNote:
      'Edital BCB nº 01/2026 (Banca FGV) — Perfil 3: Inteligência de Dados. Objetiva (90 pts, mín. 15 Gerais + 30 Específicas): Gerais 30 pts (Port 10, Inglês 8, RLM 6, Leg/Ética 6) + Específicas 60 pts (D1 BD/Arq 10, D4 Prob/Est/Econ 10, D3 Eng. Dados 8, D6 ML/IA 8, D2 Prog 6, D5 BI/Vis 6, D7 Gov/Seg/LGPD 6, D8 Decisão/Público 6). Discursiva: 2 questões × 20 pts (mín. 10 cada). Títulos: até 10 pts (5 acadêmico + 5 experiência).'
  },

  kpis: [
    { value: '11/04/2027', label: 'Obj (90q) + 2 Disc (40 pts)' },
    { value: '38 Vagas', label: '26 BSB · 7 SP · 5 RJ' },
    { value: '77% Nota', label: 'Específicas (60 Obj + 40 Disc)' },
    { value: '21 Tópicos', label: 'Sincronizados com TCE-GO' },
    { value: 'Mín. 50%', label: '15 Gerais · 30 Esp · 10/Disc' }
  ],

  dailyRoutine: [
    {
      id: 'rot-1',
      time: '06h00 – 07h35',
      block: 'Acordar, banho e trajeto',
      tagType: 'plain',
      detailHtml:
        '<strong>Não tente acordar às 5h.</strong> Sono >7h consolida estatística, SQL complexo e leitura densa da FGV. <em>(Opcional no trajeto: áudio-resumo de LGPD, DAMA-DMBOK ou Leis 8.112/8.429/12.846).</em>'
    },
    {
      id: 'rot-2',
      time: '07h40 – 12h00',
      block: 'TRABALHO · MANHÃ',
      blockSub: '~30 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>15 a 20 questões FGV no QConcursos</strong> da matéria estudada no <strong>bloco anterior (D+1)</strong>, feitas em 2–3 pausas curtas entre tarefas/PRs.'
    },
    {
      id: 'rot-3',
      time: 'Almoço (25–30 min)',
      block: 'ARMA SECRETA · GERAIS FGV',
      tagType: 'amber',
      detailHtml:
        '<strong>10 questões de Português FGV (10 pts), Inglês FGV (8 pts) ou RLM/Legislação FGV (12 pts).</strong> Garante com folga o mínimo de 15/30 nos Gerais sem roubar tempo da noite!'
    },
    {
      id: 'rot-4',
      time: '13h30 – 18h00',
      block: 'TRABALHO · TARDE',
      blockSub: '~25 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>10 a 15 questões de Revisão (D+7 / "Questões que errei") ou Fast-Track SQL/Python/Docker.</strong> Nos últimos 5 min, salve 5–10 frases-chave no <code>erros_do_dia.md</code>.'
    },
    {
      id: 'rot-5',
      time: '18h30 – 19h45',
      block: 'CASAL PROTEGIDO',
      blockSub: '1h15 livre',
      tagType: 'green',
      detailHtml:
        'Banho, <strong>jantar junto com a esposa</strong>, conversar sem celular e sem apostila. Desliga o cérebro do código para chegar renovado às 19h45.'
    },
    {
      id: 'rot-6',
      time: '19h45 – 19h55',
      block: 'AQUECIMENTO',
      blockSub: '10 min',
      tagType: 'blue',
      detailHtml:
        'Revisão rápida das 5–10 linhas anotadas no <code>erros_do_dia.md</code> (pegadinhas FGV em SQL, Estatística, Pandas, DAX e Português).'
    },
    {
      id: 'rot-7',
      time: '19h55 – 21h05',
      block: 'BLOCO PRINCIPAL · ESPECÍFICAS',
      blockSub: '1h10 foco total',
      tagType: 'blue',
      detailHtml:
        '<strong>Matéria de Peso Máximo do Perfil 3</strong> (D4 Prob/Estatística/Econometria 10q, D1 BD/Arq/SQL 10q, D3 Eng. Dados 8q, D6 ML/IA 8q). Se já sincronizou do TCE-GO, pule direto para lacunas e questões FGV!'
    },
    {
      id: 'rot-8',
      time: '21h05 – 21h15',
      block: 'Pausa real (10 min)',
      tagType: 'plain',
      detailHtml: 'Água, esticar o corpo, falar com a esposa (sem rolar redes sociais).'
    },
    {
      id: 'rot-9',
      time: '21h15 – 22h15',
      block: 'BLOCO SECUNDÁRIO',
      blockSub: '1h00 teoria/prática',
      tagType: 'blue',
      detailHtml:
        '<strong>Segundo tópico do bloco</strong> (D2 R/Python, D5 Power BI/DAX, D7 Governança/LGPD/Segurança, D8 Decisão/Setor Público ou Leis 8.112/8.429/12.846).'
    },
    {
      id: 'rot-10',
      time: '22h15 – 22h45',
      block: 'CASAL + SONO',
      tagType: 'green',
      detailHtml:
        '30 min tranquilos juntos, longe de telas → <strong>dormir até 22h45/23h00</strong> (~7h15 de sono até 06h00).'
    }
  ],

  weekendRoutine: {
    saturday: {
      title: 'Bloco Estendido — Tipo Sábado (08h00 – 13h30 | ~5h líquidas)',
      items: [
        '<strong>08h00 – 10h30 (2h30):</strong> Bloco Manhã (baterias FGV mais pesadas: Estatística/Econometria, SQL/Window Functions, Spark/Airflow, ML/LLMs).',
        '<strong>10h30 – 11h00:</strong> Café e pausa real.',
        '<strong>11h00 – 13h30 (2h30):</strong> Bloco Tarde (PDFs mais densos do Drive / aprofundamento de pontos cegos).',
        '<strong>Após 13h30/14h00: TARDE/NOITE 100% LIVRE</strong> para casal e descanso!'
      ]
    },
    sunday: {
      title: 'Bloco de Simulado FGV — Tipo Domingo (08h00 – 13h30 | ~5h líquidas)',
      items: [
        '<strong>Simulados 1, 2 e 3 (Parciais FGV):</strong> 08h00–10h30 Simulado FGV (A–E) → pausa → 11h00–13h30 <strong>2 Questões Discursivas manuscritas (30 linhas cada, 1h30)</strong> + Correção (1h).',
        '<strong>Simulados 4 e 5 (Completos — padrão 11/04/2027!):</strong> 08h00–13h00 <strong>90q Objetiva (5h)</strong> → almoço → 14h30–17h30 <strong>2 Discursivas (até 30 linhas cada)</strong> + diagnóstico.',
        '<strong>Restante do domingo: LIVRE</strong> para descansar!'
      ]
    },
    goldenRulesHtml:
      '<strong>3 Regras de Ouro — BACEN Perfil 3 (Inteligência de Dados · FGV):</strong> <strong>(1) Respeite os pesos oficiais:</strong> D1 (10q) + D4 (10q) + D3 (8q) + D6 (8q) = <strong>36 das 60 específicas</strong> e o núcleo da Discursiva (40 pts)! Comece por eles. <strong>(2) Aproveite os 21 tópicos sincronizados com TCE-GO:</strong> onde já aparecer <code>🔗 Sincronizado</code>, vá direto para questões <strong>FGV (CVM Perfil 7, STN, RFB, TCU)</strong>. <strong>(3) Não deixe os Gerais eliminarem você:</strong> mínimo é 15/30, e <strong>Inglês (8 pts) + Português (10 pts) = 18/30</strong>!'
  },

  qconcursosNotebooks: [
    {
      title: '01 – Gerais FGV (30 pts):',
      text: 'Banca FGV | 2021–2026 | Português FGV (Interpretação/Semântica/Reescrita), Inglês FGV (textos avançados), RLM FGV (Equivalências/Negações/Sequências/Contagem) e Legislação/Ética (Leis 8.112/90, 8.429/92 pós-2021 e 12.846/13).'
    },
    {
      title: '02 – Núcleo Dados FGV (D1, D2, D3, D5, D6):',
      text: 'Banca FGV | 2022–2026 | CVM 2024 (Perfil 7 Ciência de Dados), STN 2024, RFB 2023, TCU 2022, CGU 2022, SEFAZ/TCEs — SQL/CTEs/Window Functions, DW/Lakehouse, Spark/Airflow/Kafka, Python/Pandas/R, Power BI/DAX, ML/NLP/LLMs/RAG.'
    },
    {
      title: '03 – Estatística, Econometria & Governança (D4, D7, D8):',
      text: 'Banca FGV + Cebraspe (BACEN 2024 / IPEA / IBGE) | 2021–2026 | Probabilidade/Bayes, Testes de Hipóteses, Regressão/ARIMA/Painel, Inferência Causal (DiD/PSM/RDD), DAMA-DMBOK, LGPD, ISO 27001/27002, Pesquisa Operacional e Políticas Públicas.'
    }
  ],

  doubleCoverage: [
    {
      title: 'Conhecimentos Específicos = 77% da Prova (100/130 pts):',
      text: '60 pts na Objetiva (desempate nº 1!) + 40 pts nas 2 Discursivas (APENAS conteúdo especializado!).'
    },
    {
      title: 'D1 (10q) + D4 (10q) = 1/3 das Específicas:',
      text: 'SQL/Modelagem/Arquiteturas de Dados (muitos PDFs no Drive!) + Estatística/Econometria/Inferência (maior diferencial entre candidatos de TI).'
    },
    {
      title: '21 Tópicos Sincronizados (TCE-GO ⇄ BACEN Perfil 3):',
      text: 'BD/SQL/NoSQL, BI/Data Lake/Big Data, ML/NLP/LLMs/RAG, Python/R/Git, Docker/K8s/Cloud, LGPD, ISO 27001/27002, Zero Trust, BPMN, Governo Digital e Inglês.'
    },
    {
      title: 'Estatística (D4) + ML (D6) + RLM (G3):',
      text: 'Probabilidade, Bayes, distribuições, regressão linear/logística, correlação e amostragem pontuam em 3 disciplinas ao mesmo tempo!'
    },
    {
      title: 'Títulos (até 10 pts extras!):',
      text: 'Lembre de separar comprovação de experiência profissional na área após graduação (1 pt/ano até 5 pts) e eventual Pós Lato Sensu ≥360h (1 pt), Mestrado (3 pts) ou Doutorado (5 pts).'
    }
  ],

  subjects: [
    'D1 · Arquitetura, Modelagem & BD/SQL (10 pts)',
    'D4 · Probabilidade, Estatística & Econometria (10 pts)',
    'D3 · Engenharia de Dados, Spark, Airflow & Kafka (8 pts)',
    'D6 · ML, Ciência de Dados, NLP & LLMs/RAG (8 pts)',
    'D2 · Programação Python, R, Git & Docker/K8s (6 pts)',
    'D5 · Análise, BI, Power BI/DAX & Visualização (6 pts)',
    'D7 · Qualidade, DAMA-DMBOK, LGPD, Seg. & IA Resp. (6 pts)',
    'D8 · Inteligência de Decisão, PO & Setor Público (6 pts)',
    'G1 · Língua Portuguesa FGV (10 pts)',
    'G2 · Língua Inglesa FGV (8 pts)',
    'G3 · Raciocínio Lógico Matemático FGV (6 pts)',
    'G4 · Legislação e Ética — 8.112/8.429/12.846 (6 pts)',
    'Prova Discursiva FGV (2 × 30 linhas · 40 pts)'
  ],

  simuladosMeta: [
    {
      id: 'bsim-1',
      dayId: 'bacen-07',
      stageLabel: 'Bloco 07 · Fase 1 (D1 + D4 + Port/Inglês)',
      title: 'SIMULADO FGV 1 (Parcial — Pesos Máximos)',
      scope: '50q FGV (10 Port + 8 Inglês + 16 D1 BD/SQL/Modelagem + 16 D4 Prob/Estatística/Testes)',
      totalQuestions: 50,
      duration: '2h30 (sugestão: 08h00–10h30)',
      caseStudy: {
        id: 'bec-1',
        title: 'DISCURSIVA FGV #1 (2 questões × 30 linhas)',
        desc: 'Q1 (D1): Arquitetura Lakehouse/Data Mesh + Modelagem Dimensional (SCD) + Otimização SQL. Q2 (D4): Desenho de Teste A/B, p-valor, Erros Tipo I/II e Viés Amostral.'
      }
    },
    {
      id: 'bsim-2',
      dayId: 'bacen-14',
      stageLabel: 'Bloco 14 · Fase 1 (D1 + D4 Completo + Gerais)',
      title: 'SIMULADO FGV 2 (Parcial — Econometria & Dados)',
      scope: '55q FGV (15 Port/Inglês/RLM + 20 D4 Econometria/ARIMA/Causal/Sobrevivência + 20 D1/D7)',
      totalQuestions: 55,
      duration: '2h45 (sugestão: 08h00–10h45)',
      caseStudy: {
        id: 'bec-2',
        title: 'DISCURSIVA FGV #2 (2 questões × 30 linhas)',
        desc: 'Q1 (D4): Inferência Causal (DiD / PSM) ou Séries Temporais (ARIMA) em avaliação de política pública. Q2 (D7): Governança DAMA-DMBOK + LGPD (Anonimização/Privacy by Design) + Qualidade de Dados.'
      }
    },
    {
      id: 'bsim-3',
      dayId: 'bacen-21',
      stageLabel: 'Bloco 21 · Fase 2 (D3 Eng. Dados + D6 ML/IA)',
      title: 'SIMULADO FGV 3 (Parcial — Engenharia & ML/IA)',
      scope: '60q FGV (15 Gerais FGV + 22 D3 Spark/Airflow/Kafka/Cloud + 23 D6 ML/SHAP/MLOps/LLMs/RAG)',
      totalQuestions: 60,
      duration: '3h00 (sugestão: 08h00–11h00)',
      caseStudy: {
        id: 'bec-3',
        title: 'DISCURSIVA FGV #3 (2 questões × 30 linhas)',
        desc: 'Q1 (D3): Pipeline Streaming/Batch resiliente (Kafka + Airflow + Spark + Parquet + Observabilidade/Idempotência). Q2 (D6): Modelo de ML desbalanceado (XGBoost, Data Leakage, PR-AUC, SHAP, Drift/MLOps) ou Sistema RAG com Guardrails.'
      }
    },
    {
      id: 'bsim-4',
      dayId: 'bacen-28',
      stageLabel: 'Bloco 28 · Fase 2 (Simulação Real 11/04/2027)',
      title: 'SIMULADO FGV 4 COMPLETO (90q + 2 Discursivas)',
      scope: '90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8) + Diagnóstico das 3 piores (<65%)',
      totalQuestions: 90,
      duration: 'Manhã 5h (Obj) + Tarde 4h (2 Disc)',
      caseStudy: {
        id: 'bec-4',
        title: 'DISCURSIVA FGV #4 (2 questões × 30 linhas · 40 pts)',
        desc: 'Simulação real vespertina (16h–20h): 2 questões inéditas de Conhecimentos Especializados (até 30 linhas cada, sem consulta, mínimo 10/20 em cada).'
      }
    },
    {
      id: 'bsim-5',
      dayId: 'bacen-35',
      stageLabel: 'Bloco 35 · Fase 3 (Ensaio Geral Final)',
      title: 'SIMULADO FINAL GERAL FGV (90q + 2 Discursivas)',
      scope: '90q no peso EXATO (30 Gerais + 60 Específicas) + 2 Discursivas inéditas com folha de respostas (sem celular!)',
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
      title: 'FASE 1 — PESO MÁXIMO (20 pts Obj + Discursiva): D1 BD/Arquitetura/SQL (10q) + D4 Prob/Estatística/Econometria (10q) + Port/Inglês FGV (18q)',
      range: 'Blocos 01 a 14 · Prioridade #1',
      workColTitle: 'No Trabalho — Questões FGV (QConcursos)',
      homeColTitle: 'Em Casa — Foco Profundo (D1 + D4 + PDFs Drive)',
      days: [
        {
          id: 'bacen-01',
          blockLabel: 'Bloco 01',
          topicTitle: '[D1 · 10q] Arquiteturas de Dados (DW, Data Lake, Lakehouse, Data Mesh) + Diagnóstico Port/Inglês FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>Diagnóstico Português FGV (10 pts):</strong> 12q FGV (CVM/STN/TCU) — interpretação, inferência e reescrita.' },
            { id: 'w2', html: '<strong>Diagnóstico Inglês FGV (8 pts):</strong> 10q FGV (CVM/TCU/RFB) — leitura técnica e falsos cognatos.' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D1 (10q) — Fundamentos & Arquiteturas de Dados:</strong> Dado/informação/conhecimento/evidência/inteligência; estruturados/semi/não estruturados; ciclo de vida; dados abertos; metadados (catálogo, glossário, dicionário, linhagem); <strong>DW, Data Mart, Data Lake, Lakehouse e Data Mesh</strong>; OLTP vs OLAP.',
              driveRef: '02. Dados > 02. BI · 03. Data Lake · 06. Governança · 07. Dados Abertos'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D4 (10q) — Estatística Descritiva:</strong> População, amostra, tipos de variáveis e escalas; medidas de posição (média, mediana, moda, separatrizes), dispersão (variância, desvio-padrão, CV), forma (assimetria/curtose) e associação (covariância/correlação).',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-02',
          blockLabel: 'Bloco 02',
          topicTitle: '[D1 · 10q] Modelagem Relacional, Normalização & Dimensional (Estrela/Floco/SCD) + [D4] Probabilidade & Bayes',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D1: DW, Data Lake, Lakehouse, Data Mesh e Metadados (FGV CVM/STN)' },
            { id: 'w2', html: '12q D4: Estatística Descritiva (FGV)' },
            { id: 'w3', html: '10q Português FGV (Interpretação e Ideias Implícitas)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D1 (10q) — Modelagem Relacional & Dimensional:</strong> Modelagem conceitual/lógica/física, MER, cardinalidade, integridade referencial, <strong>Normalização (1FN–BCNF) e desnormalização</strong> + <strong>Modelagem Dimensional</strong> (fatos, dimensões, estrela, floco de neve, <strong>SCD — dimensões lentamente mutáveis</strong>).',
              syncKey: 'bd-sgbd-modelagem',
              driveRef: '01. BD > 01–05. Conceitos, Projeto, Mod. Conceitual/Lógica, Normalização + 02.02 BI'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D4 (10q) — Probabilidade & Teorema de Bayes:</strong> Espaço amostral, probabilidade condicionada, independência, <strong>Teorema de Bayes</strong>, esperança matemática e variância.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-03',
          blockLabel: 'Bloco 03',
          topicTitle: '[D1 · 10q] SQL Avançado (CTEs, Window Functions, Otimização) + [D4] Distribuições de Probabilidade',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D1: Modelagem Relacional, Normalização e Dimensional/SCD (FGV)', relatedSyncKey: 'bd-sgbd-modelagem' },
            { id: 'w2', html: '15q D4: Probabilidade Condicionada e Teorema de Bayes (FGV)' },
            { id: 'w3', html: '8q Inglês FGV (Inferências e Referenciação)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D1 (10q) — SQL Completo & Avançado (Foco FGV!):</strong> DDL/DML/DQL/DCL; junções (INNER/LEFT/RIGHT/FULL), agregações, subconsultas, <strong>CTEs (WITH)</strong>, operações de conjunto, <strong>funções de janela (ROW_NUMBER, RANK, OVER, PARTITION BY)</strong>, views, procedures/functions, <strong>planos de execução e otimização</strong>.',
              syncKey: 'bd-sql',
              driveRef: '01. BD > 06. Modelagem Física (SQL) + 12. SQL Avançado - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D4 (10q) — Variáveis Aleatórias & Distribuições:</strong> Discretas e contínuas — <strong>Binomial, Poisson, Normal, t de Student e Qui-quadrado</strong> (propriedades, parâmetros e uso em testes).',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-04',
          blockLabel: 'Bloco 04',
          topicTitle: '[D1 · 10q] Transações ACID, Índices/Particionamento & NoSQL + [D4] Amostragem, Estimação & IC',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D1: SQL prático FGV (JOINs, GROUP BY/HAVING, CTEs e Window Functions)', relatedSyncKey: 'bd-sql' },
            { id: 'w2', html: '15q D4: Distribuições Normal, Binomial, Poisson, t e Qui-quadrado (FGV)' },
            { id: 'w3', html: '10q Português FGV (Semântica e Substituição de Termos)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D1 (10q) — ACID, Desempenho & NoSQL:</strong> Transações, <strong>ACID</strong>, concorrência, bloqueios, recuperação, <strong>índices e particionamento</strong> + <strong>NoSQL</strong> (documentos/MongoDB, chave-valor, colunar, grafos, <strong>séries temporais</strong>, distribuídos/em memória e Teorema CAP).',
              syncKey: 'bd-acid-nosql',
              driveRef: '01. BD > 11. ACID + 02.01 NoSQL + CAP + 11.02 Mongo DB'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D4 (10q) — Amostragem & Estimação:</strong> Métodos de amostragem, viés e erro amostral, Teorema Central do Limite, <strong>estimação pontual e intervalar e Intervalos de Confiança (IC)</strong>.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-05',
          blockLabel: 'Bloco 05',
          topicTitle: '[D4 · 10q] Testes de Hipóteses (Paramétricos/Não Paramétricos, p-valor, Erros I/II) + Testes A/B',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D1: ACID, Bloqueios, Índices e NoSQL (FGV)', relatedSyncKey: 'bd-acid-nosql' },
            { id: 'w2', html: '15q D4: Amostragem, Estimadores e Intervalos de Confiança (FGV)' },
            { id: 'w3', html: '8q Inglês FGV (Textos jornalísticos — The Economist/Guardian)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D4 (10q) — Testes de Hipóteses (ALTÍSSIMA INCIDÊNCIA FGV!):</strong> Formulação H0/H1, <strong>p-valor, Erros Tipo I (α) e Tipo II (β), nível de significância e poder do teste</strong>; testes paramétricos (z, t, ANOVA, Qui-quadrado) e <strong>não paramétricos</strong> (Mann-Whitney, Wilcoxon, Kruskal-Wallis, KS).',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D4 (10q) — Experimentos & Reamostragem:</strong> Desenho de experimentos, <strong>Testes A/B</strong> (tamanho amostral, MDE, múltiplas comparações), <strong>Bootstrap/Jackknife</strong> e comunicação de incertezas.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-06',
          blockLabel: 'Bloco 06',
          topicTitle: 'Bloco Estendido: [D4 · 10q] Econometria (Regressão Linear/Múltipla, Logística, GLMs & Dados em Painel)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (2h30):</strong> 25q D4: Testes de Hipóteses, p-valor, Erros I/II, ANOVA e Testes A/B (FGV CVM/STN/IBGE)' },
            { id: 'w2', html: '15q Português FGV (Reescrita de frases e coesão/conectivos)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco Tarde (1h30) · D4 — Econometria Aplicada:</strong> <strong>Regressão Linear Simples e Múltipla (MQO)</strong>, pressupostos clássicos, análise de resíduos, <strong>heterocedasticidade, autocorrelação, multicolinearidade (VIF)</strong> e diagnósticos; <strong>Regressão Logística e GLMs</strong>.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco Tarde (1h00) · D4 — Dados em Painel:</strong> Modelos Pooled, <strong>Efeitos Fixos (FE) e Efeitos Aleatórios (RE)</strong>, teste de Hausman e 15q FGV de Econometria.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-07',
          blockLabel: 'Bloco 07',
          topicTitle: 'SIMULADO FGV 1 (D1 + D4 + Port/Inglês) + DISCURSIVA #1 (2 questões × 30 linhas)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 1 (2h30):</span> 50q FGV (10 Port + 8 Inglês + 16 D1 BD/SQL/Arq + 16 D4 Prob/Estatística/Testes).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FGV #1 (1h30 · 2×30 linhas):</span> Q1 (D1): Lakehouse/Modelagem Dimensional (SCD)/Otimização SQL. Q2 (D4): Teste A/B, p-valor, Erros I/II e Viés.' },
            { id: 'h2', html: '<strong>Correção do Simulado 1 (1h):</strong> anotar pegadinhas FGV no <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'bacen-08',
          blockLabel: 'Bloco 08',
          topicTitle: '[D4 · 10q] Séries Temporais (ARIMA) + Análise de Sobrevivência (Kaplan-Meier & Cox)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4: Regressão Linear/Logística/GLMs e Dados em Painel (FGV)' },
            { id: 'w2', html: '10q Português FGV (Morfologia — valor semântico de advérbios/adjetivos/pronomes)' },
            { id: 'w3', html: '10q Revisão D+7 (D1 SQL & Modelagem)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D4 (10q) — Séries Temporais:</strong> Decomposição (tendência, sazonalidade, ciclo, ruído), <strong>estacionariedade</strong> (ADF/raiz unitária), FAC/FACP e <strong>modelos ARIMA / SARIMA</strong>.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D4 (10q) — Análise de Sobrevivência:</strong> Dados censurados (censura à direita/esquerda), função de sobrevivência e risco, estimador de <strong>Kaplan-Meier</strong>, teste log-rank e <strong>Modelo de Riscos Proporcionais de Cox</strong>.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-09',
          blockLabel: 'Bloco 09',
          topicTitle: '[D4 · 10q] Inferência Causal (PSM, DiD, RDD, Synthetic Control) + Teoria de Valores Extremos (GEV/Pareto)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4: Séries Temporais (ARIMA/Estacionariedade) e Sobrevivência (FGV/IPEA/Cebraspe)' },
            { id: 'w2', html: '10q Inglês FGV (Vocabulário em contexto e Inferência)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D4 (10q) — Inferência Causal (DIFERENCIAL DO EDITAL!):</strong> Contrafactual/Rubin, viés de seleção, <strong>Propensity Score Matching (PSM)</strong>, <strong>Diferenças-em-Diferenças (DiD — tendências paralelas)</strong>, <strong>Regression Discontinuity Design (RDD)</strong> e <strong>Synthetic Control</strong>.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D4 (10q) — Teoria de Valores Extremos (EVT):</strong> Máximos por bloco — <strong>Distribuição Generalizada de Valores Extremos (GEV: Gumbel, Fréchet, Weibull)</strong>; Excessos acima de limiar (POT) — <strong>Distribuição Generalizada de Pareto (GPD)</strong> e escolha do limiar.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-10',
          blockLabel: 'Bloco 10',
          topicTitle: '[G4 · 6q] Legislação e Ética FGV (Princípios, Conflito de Interesses, Lei 8.429 Improbidade & Lei 12.846 Anticorrupção)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q D4: Inferência Causal (DiD/PSM/RDD) + EVT + Revisão Geral D4' },
            { id: 'w2', html: '10q Português FGV (Pontuação e Concordância aplicadas ao sentido)' },
            { id: 'w3', html: '10q Revisão D+7 (D1 ACID & NoSQL)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · G4 (6q) — Ética + Improbidade (Lei 8.429/92 pós-2021):</strong> Princípios constitucionais da Adm. Pública, moralidade, probidade, conflito de interesses + <strong>LIA: exigência de DOLO, rol taxativo (arts. 9º/10/11), legitimidade do MP e prescrição (8 anos)</strong>.',
              syncKey: 'dir-adm-cf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · G4 (6q) — Lei Anticorrupção (Lei 12.846/2013):</strong> <strong>Responsabilidade objetiva de PJs</strong>, atos lesivos (art. 5º), multas (0,1% a 20% faturamento bruto), <strong>Acordo de Leniência (CGU)</strong> e Programas de Integridade.'
            }
          ]
        },
        {
          id: 'bacen-11',
          blockLabel: 'Bloco 11',
          topicTitle: '[G4 · 6q] Lei 8.112/90 (Regime Disciplinar, Deveres, Vedações & PAD) + [G3 · 6q] RLM FGV (pt. 1)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G4: Improbidade (Lei 8.429) e Lei Anticorrupção (Lei 12.846) — FGV' },
            { id: 'w2', html: '10q G2: Inglês FGV (Provas recentes FGV)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · G4 (6q) — Lei nº 8.112/1990 (Foco FGV!):</strong> Deveres e vedações (arts. 116–117), <strong>responsabilização administrativa/civil/penal (independência das instâncias)</strong>, penalidades (advertência, suspensão, demissão art. 132) e <strong>PAD/Sindicância</strong> (prazos, SV 5).'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · G3 (6q) — RLM FGV (Tema #1 da banca!):</strong> Proposições, conectivos, tabela-verdade, <strong>Equivalências Lógicas (condicional!) e Negações (Leis de Morgan + Quantificadores Todo/Algum/Nenhum)</strong>.'
            }
          ]
        },
        {
          id: 'bacen-12',
          blockLabel: 'Bloco 12',
          topicTitle: '[G3 · 6q] RLM FGV (Sequências, Verdades/Mentiras, Contagem & Geometria) + [D7] LGPD Base (Drive 10.01)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q G4: Lei 8.112/90 (Regime Disciplinar, PAD e Responsabilidades) — FGV' },
            { id: 'w2', html: '15q G3: Equivalências Lógicas e Negações (FGV)' },
            { id: 'w3', html: '10q Português FGV (Coesão e Referenciação)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · G3 (6q) — RLM FGV (pt. 2):</strong> Raciocínio sequencial, verdades e mentiras, conjuntos/diagramas, porcentagem/juros/proporcionalidade, <strong>problemas de contagem/Casa dos Pombos</strong>, geometria básica e plano cartesiano.'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D7 (6q) — LGPD (Lei 13.709/18) pt. 1:</strong> Princípios, conceitos, bases legais, direitos dos titulares e agentes de tratamento.',
              syncKey: 'lgpd-base',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 1)'
            }
          ]
        },
        {
          id: 'bacen-13',
          blockLabel: 'Bloco 13',
          topicTitle: 'Bloco Estendido: Consolidação Fase 1 (D1 10q + D4 10q + Todos os Gerais FGV 30q)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (2h30):</strong> 20q D1 (SQL/CTEs/Window + Modelagem) + 20q D4 (Testes/Regressão/ARIMA/Causal)' },
            { id: 'w2', html: '15q G3 (RLM FGV) + 10q G4 (Leis 8.112/8.429/12.846 FGV)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Bloco Tarde (1h30):</strong> Revisão completa do Caderno de Erros da Fase 1 (fórmulas de D4 + consultas SQL FGV).' },
            { id: 'h2', html: '<strong>Bloco Tarde (1h00):</strong> Treino cronometrado de 10q Português FGV + 8q Inglês FGV (tempo-alvo: 50 min).' }
          ]
        },
        {
          id: 'bacen-14',
          blockLabel: 'Bloco 14',
          topicTitle: 'SIMULADO FGV 2 (D4 Completo + D1 + Gerais) + DISCURSIVA #2 (2 questões × 30 linhas)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 2 (2h45):</span> 55q FGV (15 Gerais + 20 D4 Econometria/ARIMA/Causal/Sobrevivência + 20 D1/LGPD).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FGV #2 (1h30 · 2×30 linhas):</span> Q1 (D4): Inferência Causal (DiD/PSM) ou ARIMA em política pública. Q2 (D7): Governança DAMA-DMBOK + LGPD + Qualidade de Dados.' },
            { id: 'h2', html: '<strong>Correção do Simulado 2 (1h):</strong> atualizar <code>erros_do_dia.md</code>.' }
          ]
        }
      ]
    },

    {
      id: 'bfase-2',
      title: 'FASE 2 — SEGUNDO ESCALÃO (16 pts Obj + Discursiva): D3 Engenharia de Dados (8q) + D6 ML, Ciência de Dados & IA (8q)',
      range: 'Blocos 15 a 28 · Prioridade #2',
      workColTitle: 'No Trabalho — Questões FGV (QConcursos)',
      homeColTitle: 'Em Casa — Foco Profundo (D3 + D6 + PDFs Drive)',
      days: [
        {
          id: 'bacen-15',
          blockLabel: 'Bloco 15',
          topicTitle: '[D3 · 8q] Pipelines ETL/ELT/CDC, Apache Airflow (DAGs) & Mensageria Apache Kafka / Parquet',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q Revisão D+7 (D1 SQL & D4 Testes de Hipóteses)' },
            { id: 'w2', html: '10q Português FGV (Reescrita e Paralelismo)' },
            { id: 'w3', html: '8q Inglês FGV (Texto técnico/econômico)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D3 (8q) — ETL/ELT, CDC & Apache Airflow:</strong> Extração, transformação, carga, reconciliação, <strong>CDC (captura de alterações)</strong>; batch vs streaming; <strong>Apache Airflow</strong> (DAGs, Tasks, Operators, Sensors, XComs, Schedules, dependências e retries).',
              driveRef: '02. Dados > 09. Pipeline de Dados - Teoria.pdf (+ resumo Apache Airflow)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D3 (8q) — Integração, Formatos & Apache Kafka:</strong> Formatos <strong>CSV, JSON, XML e Parquet (colunar/compressão)</strong>; APIs REST; mensageria pub/sub, filas, tópicos, partições e consumer groups no <strong>Apache Kafka</strong>.',
              syncKey: 'dev-apis-ed',
              driveRef: '07. Eng. SW > 03. Web Services + 05. Arq. Eventos (+ resumo Kafka/Parquet)'
            }
          ]
        },
        {
          id: 'bacen-16',
          blockLabel: 'Bloco 16',
          topicTitle: '[D3 · 8q] Big Data: Apache Spark (RDD/DataFrame/Shuffle/Lazy), Hadoop/HDFS/Hive & Cloud (Drive 02/13)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D3: ETL/ELT, Airflow (DAGs), Kafka e Parquet (FGV CVM/STN/TCU)' },
            { id: 'w2', html: '10q RLM FGV (Problemas aritméticos/matriciais/gráficos)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D3 (8q) — Apache Spark & Ecossistema Hadoop:</strong> 3Vs; <strong>Apache Spark</strong> (Driver/Executor, <strong>RDD, DataFrame, Spark SQL, particionamento, shuffle, transformações vs ações e lazy evaluation</strong>); Hadoop, HDFS, MapReduce, YARN e Hive.',
              syncKey: 'ia-dl-nlp-bigdata',
              driveRef: '02. Dados > 04. Big Data + 08. Big Data Avançado (e 03.02 NLP · 03.06 Visão)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D3 (8q) — Computação em Nuvem para Dados:</strong> IaaS/PaaS/SaaS, pública/privada/híbrida, <strong>armazenamento/bancos/serviços analíticos gerenciados, serverless</strong>, elasticidade, custos, continuidade e portabilidade.',
              syncKey: 'cloud-virt',
              driveRef: '13. Outros tópicos > 02. Computação em Nuvem - Teoria.pdf'
            }
          ]
        },
        {
          id: 'bacen-17',
          blockLabel: 'Bloco 17',
          topicTitle: '[D3 · 8q] Observabilidade de Pipelines & DataOps + [D6 · 8q] Fundamentos ML, Leakage & Modelos (Drive 03.01)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D3: Apache Spark, Hadoop/HDFS/Hive e Cloud (FGV CVM/STN)', relatedSyncKey: 'cloud-virt' },
            { id: 'w2', html: '10q Português FGV (Interpretação longa — textos argumentativos)' },
            { id: 'w3', html: '10q Revisão D+7 (Legislação e Ética 8.112/8.429/12.846)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D3 (8q) — Observabilidade de Pipelines & DataOps:</strong> Logs, métricas, alertas, rastreamento; <strong>idempotência</strong>, repetição, recuperação, escalabilidade, resiliência e <strong>DataOps</strong>.',
              syncKey: 'devops-iac-obs',
              driveRef: '09. DevOps > 01. DevOps/CI-CD (+ resumo Observabilidade/DataOps)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D6 (8q) — Aprendizado de Máquina & Algoritmos:</strong> Supervisionado, não supervisionado, semissupervisionado, reforço; feature engineering/selection, <strong>prevenção de data leakage</strong>; <strong>k-NN, Naive Bayes, SVM, Árvores, Random Forest, Gradient Boosting, XGBoost, LightGBM; k-Means, Hierárquico, DBSCAN; PCA</strong>.',
              syncKey: 'ia-ml',
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML + 02.05 Mineração de Dados'
            }
          ]
        },
        {
          id: 'bacen-18',
          blockLabel: 'Bloco 18',
          topicTitle: '[D6 · 8q] Validação, L1/L2, Métricas (F1/ROC/PR-AUC/RMSE), SHAP & MLOps/MLflow',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D6: Algoritmos ML (XGBoost/LightGBM/RF/SVM/k-Means/DBSCAN/PCA) — FGV', relatedSyncKey: 'ia-ml' },
            { id: 'w2', html: '10q D3: Observabilidade de Pipelines & DataOps (FGV)', relatedSyncKey: 'devops-iac-obs' },
            { id: 'w3', html: '8q Inglês FGV' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D6 (8q) — Validação, Regularização & Métricas:</strong> Train/Val/Test, <strong>validação cruzada</strong>, hiperparâmetros, <strong>L1 (Lasso) vs L2 (Ridge)</strong>, viés-variância; <strong>Matriz de Confusão, Precisão, Recall, Especificidade, F1, ROC-AUC, Curva PR-AUC, RMSE</strong> e desbalanceamento de classes.',
              syncKey: 'ia-estatistica-eval',
              driveRef: '03. IA/ML > 01. ML + 02. Dados > BI/Lake/Gov/Pipeline'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D6 (8q) — Explicabilidade (SHAP) & MLOps / MLflow:</strong> Feature importance e <strong>SHAP</strong>, mitigação de vieses; ciclo de vida de modelos, versionamento, <strong>data drift e concept drift</strong>, <strong>MLflow e MLOps</strong>.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-19',
          blockLabel: 'Bloco 19',
          topicTitle: 'DESCANSO ESTRATÉGICO · Pausa de Recarga Mental #1',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Dia livre para família e recarga mental.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves lendo o Caderno de Erros no celular).</em>' }
          ]
        },
        {
          id: 'bacen-20',
          blockLabel: 'Bloco 20',
          topicTitle: 'Bloco Estendido — [D6 · 8q] Deep Learning/PyTorch, NLP/Transformer, LLMs, RAG, Agentes & Guardrails (Drive 03)',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (2h30):</strong> 25q D6: Validação, Regularização L1/L2, Métricas, SHAP e MLOps/Drift (FGV CVM Perfil 7 / TCs)', relatedSyncKey: 'ia-estatistica-eval' },
            { id: 'w2', html: '15q D6: Deep Learning, NLP, Transformers e LLMs (FGV/TCs 2024–26)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco Tarde (1h15) · Deep Learning, NLP & LLMs:</strong> Backpropagation, funções de ativação, CNN/RNN, noções de PyTorch; <strong>NLP</strong> (tokenização, BoW, TF-IDF, NER, <strong>Transformer e Atenção</strong>); <strong>LLMs</strong> (pré-treinamento, fine-tuning, alinhamento), <strong>Prompt Engineering (few-shot, structured outputs)</strong>, multimodal/difusão, <strong>alucinações, prompt injection e guardrails</strong>.',
              syncKey: 'ia-llm-prompts',
              driveRef: '03. IA/ML > 02. NLP · 03. IA Generativa · 04. Ética · 06. Visão Comp.'
            },
            {
              id: 'h2',
              html: '<strong>Bloco Tarde (1h15) · RAG, Vetoriais & Agentes de IA:</strong> <strong>Embeddings, similaridade de cosseno, busca semântica, bancos vetoriais</strong>; <strong>RAG</strong> (chunking, recuperação, reranking, grounding, avaliação); <strong>Agentes e Multiagentes</strong> (tool use, memória, planejamento, orquestração).',
              syncKey: 'ia-agentes-rag',
              driveRef: '03. IA/ML > 05. RAG - Questões.pdf (+ resumo Agentes/Multiagentes)'
            }
          ]
        },
        {
          id: 'bacen-21',
          blockLabel: 'Bloco 21',
          topicTitle: 'SIMULADO FGV 3 (D3 Eng. Dados + D6 ML/IA + Gerais) + DISCURSIVA #3 (2 × 30 linhas)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 3 (3h00):</span> 60q FGV (15 Gerais + 22 D3 Spark/Airflow/Kafka/Cloud + 23 D6 ML/SHAP/MLOps/LLMs/RAG).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FGV #3 (1h30 · 2×30 linhas):</span> Q1 (D3): Pipeline Kafka + Airflow + Spark + Parquet + Observabilidade/Idempotência. Q2 (D6): ML desbalanceado (XGBoost/Leakage/PR-AUC/SHAP/Drift) ou RAG + Guardrails.' },
            { id: 'h2', html: '<strong>Correção do Simulado 3 (1h):</strong> registrar erros no <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'bacen-22',
          blockLabel: 'Bloco 22',
          topicTitle: '[D2 · 6q] Python (NumPy, pandas, SciPy, statsmodels, scikit-learn) + R (tidyverse, data.table, ggplot2, Shiny, mlr3)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D6: RAG, Embeddings, LLMs, Prompt Injection e Guardrails (TCs/FGV 2025–26)', relatedSyncKey: 'ia-agentes-rag' },
            { id: 'w2', html: '15q D2: <em>Fast-Track Python/Pandas FGV</em> (código: groupby, merge, dropna/fillna, NumPy, scikit-learn)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D2 (6q) — Python & R Aplicados a Dados:</strong> Python (<strong>NumPy, pandas, SciPy, statsmodels, scikit-learn</strong>, APIs, exceções) + <strong>R (ponto cego de Dev! tidyverse: dplyr, tidyr, readr, purrr; data.table, ggplot2, Shiny, caret, tidymodels, forecast, survival, mlr3)</strong> + Git.',
              syncKey: 'dev-linguagens',
              driveRef: '05. Programação > 02. Python · 03. R · 05. NumPy · 06. Pandas · 07. Matplot · 08. Git'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D2 (6q) — Reprodutibilidade, CI/CD, Docker & Kubernetes:</strong> Ambientes virtuais, notebooks vs scripts, testes de qualidade de dados, <strong>CI/CD, Docker e Kubernetes</strong>.',
              syncKey: 'devops-k8s-cicd',
              driveRef: '09. DevOps > 01. DevOps/CI-CD · 02. Docker · 03. Kubernetes'
            }
          ]
        },
        {
          id: 'bacen-23',
          blockLabel: 'Bloco 23',
          topicTitle: '[D5 · 6q] EDA, KPIs, Percepção Visual, Power BI / DAX & Storytelling com Dados',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D2: Python/Pandas, Linguagem R (dplyr/ggplot2), Git e Docker/K8s (FGV)', relatedSyncKey: 'dev-linguagens' },
            { id: 'w2', html: '10q Português FGV (Tipologia e Coesão)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D5 (6q) — EDA, KPIs & Visualização/Storytelling:</strong> Análise exploratória (ausentes, outliers, duplicados, normalização), <strong>KPIs (resultado, processo, risco, eficácia, eficiência, efetividade)</strong>, seleção de gráficos, escalas, acessibilidade, prevenção de distorções e <strong>Storytelling com dados</strong>.',
              driveRef: '02. Dados > 02. Business Intelligence (+ resumo Visualização/Storytelling)'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D5 (6q) — Power BI & DAX (CLÁSSICO FGV!):</strong> Modelagem, relacionamentos, <strong>medidas vs colunas calculadas, DAX (CALCULATE, FILTER, ALL, Time Intelligence: TOTALYTD/SAMEPERIODLASTYEAR)</strong>, Power Query/M e painéis operacionais/táticos/estratégicos.',
              noDrivePdf: true
            }
          ]
        },
        {
          id: 'bacen-24',
          blockLabel: 'Bloco 24',
          topicTitle: '[D7 · 6q] Dimensões da Qualidade, DAMA-DMBOK, Governança de IA + LGPD Avançada (Drive 02/10)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D5: Power BI, DAX, KPIs e Visualização/Storytelling (FGV CVM/STN/SEFAZ)' },
            { id: 'w2', html: '10q RLM FGV (Contagem, Probabilidade e Geometria)' },
            { id: 'w3', html: '10q Revisão D+7 (D3 Spark/Airflow/Kafka)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D7 (6q) — Qualidade & DAMA-DMBOK:</strong> <strong>Dimensões da qualidade</strong> (acurácia, completude, consistência, validade, unicidade, integridade, atualidade, tempestividade); <strong>DAMA-DMBOK</strong> (data owner, data steward, custodiante, comitês, MDM, catálogo/glossário/linhagem, produtos de dados) e Governança/Risco de Modelos de IA.',
              driveRef: '02. Dados > 06. Governança e Gestão de Dados - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D7 (6q) — LGPD pt. 2 & Proteção em Dados/IA:</strong> Privacy by Design/Default, minimização, <strong>anonimização, pseudonimização, mascaramento e tokenização</strong> em modelos e ambientes de teste.',
              syncKey: 'lgpd-avancado',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 2)'
            }
          ]
        },
        {
          id: 'bacen-25',
          blockLabel: 'Bloco 25',
          topicTitle: '[D7 · 6q] Segurança (CIDAN, Cripto, IAM, Zero Trust, ISO 27001/27002) & Ética/Impacto Algorítmico (Drive 06)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q D7: Qualidade de Dados, DAMA-DMBOK e LGPD (FGV)', relatedSyncKey: 'lgpd-avancado' },
            { id: 'w2', html: '12q G2: Inglês FGV (Leitura cronometrada — 8 pts na prova!)', syncKey: 'ingles-tecnico' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · D7 (6q) — Segurança Base & Criptografia:</strong> CIDAN, classificação da informação, <strong>criptografia, gestão de chaves e segredos</strong>, segurança de APIs/pipelines/nuvem/repositórios.',
              syncKey: 'seg-cripto-pki',
              driveRef: '06. Segurança > 01. Segurança da Informação - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · D7 (6q) — IAM, Zero Trust, ISO 27001/27002 & IA Responsável:</strong> Backup/continuidade/incidentes, <strong>RBAC/ABAC, privilégio mínimo</strong>, Zero Trust, <strong>ISO 27001/27002</strong> + <strong>Avaliação de Impacto Algorítmico</strong> e supervisão humana.',
              syncKey: 'seg-iso-iam-zt',
              driveRef: '06. Segurança > 03. Continuidade · 04. IAM · 05. Zero Trust · 07. ISO 27001/2 · 09. Incidentes'
            }
          ]
        },
        {
          id: 'bacen-26',
          blockLabel: 'Bloco 26',
          topicTitle: 'DESCANSO ESTRATÉGICO · Pausa de Recarga Mental #2',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Recarga completa antes de fechar D8 e entrar na reta final FGV.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves lendo o Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'bacen-27',
          blockLabel: 'Bloco 27',
          topicTitle: 'Bloco Estendido — [D8 · 6q] Inteligência de Decisão, Pesquisa Operacional, Políticas Públicas, Governo Digital & Projetos/Processos',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (2h30):</strong> 20q D7 (Segurança/ISO 27001/Zero Trust/Ética IA) + 15q D2 (Testes/Qualidade de Dados/BPM-BPMN)', syncKey: 'engsw-testes-uml', driveRef: '07. Eng. SW > 02. Testes + 06. BPM e BPMN' },
            { id: 'w2', html: '15q Português FGV (Provas completas CVM/STN)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco Tarde (1h15) · D8 (6q) — Inteligência de Decisão & Pesquisa Operacional:</strong> Estruturação de problemas, cenários/sensibilidade, <strong>análise multicritério (AHP/TOPSIS)</strong>, <strong>Pesquisa Operacional (Programação Linear, Otimização, Simulação Monte Carlo)</strong>, análises preditiva e prescritiva, decisão sob risco e incerteza.',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco Tarde (1h15) · D8 (6q) — Setor Público, Políticas Públicas, Governo Digital & Gestão:</strong> Políticas públicas (ciclo, evidências, eficácia/eficiência/efetividade), <strong>Governo Digital</strong>, aplicações de dados/IA em supervisão/regulação/estabilidade financeira, <strong>Gestão de Projetos (PMBOK 7), Processos e Planejamento Estratégico</strong>.',
              syncKey: 'gov-pmbok-digital',
              driveRef: '08.02 PMBOK 7 (+ Infográfico) + 13.01 Serviços Públicos Digitais'
            }
          ]
        },
        {
          id: 'bacen-28',
          blockLabel: 'Bloco 28',
          topicTitle: 'SIMULADO FGV 4 COMPLETO (90q Obj 5h + 2 Discursivas 4h) + Diagnóstico (<65%)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FGV 4 COMPLETO (Manhã 5h):</span> 90q no peso EXATO do Edital 01/2026 (30 Gerais + 60 Específicas D1–D8).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FGV #4 (Tarde 4h) + Diagnóstico:</span> Escrever 2 questões (30 linhas cada) + calcular nota por disciplina e registrar suas <strong>3 piores matérias (&lt;65%)</strong> na aba Simulados para o Ataque Cirúrgico.' }
          ]
        }
      ]
    },

    {
      id: 'bfase-3',
      title: 'FASE 3 — Alta Velocidade FGV por Peso + Ataque Cirúrgico às 3 Piores Matérias',
      range: 'Blocos 29 a 35 · Reta Final',
      workColTitle: 'No Trabalho — Baterias Dirigidas FGV',
      homeColTitle: 'Em Casa — Revisão Ativa & Treino Discursiva',
      days: [
        {
          id: 'bacen-29',
          blockLabel: 'Bloco 29',
          topicTitle: 'Bateria Peso Máximo #1: D1 (10q) BD/SQL/Modelagem/Arquiteturas + Português FGV (10q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — D1 (10 pts):</strong> SQL (JOINs/CTEs/Window Functions/Planos), Modelagem Dimensional/SCD, Normalização, Lakehouse/Data Mesh, ACID e NoSQL.' },
            { id: 'w2', html: '12q Português FGV (Caderno de Erros)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D1:</strong> Revisar sintaxe SQL avançada (Window Functions/CTEs), tipos de SCD e diferenças DW vs Data Lake vs Lakehouse vs Data Mesh.' },
            { id: 'h2', html: 'Treino rápido de esqueleto discursivo (15 min): tópico D1.' }
          ]
        },
        {
          id: 'bacen-30',
          blockLabel: 'Bloco 30',
          topicTitle: 'Bateria Peso Máximo #2: D4 (10q) Probabilidade, Estatística, Econometria & Causal + Inglês FGV (8q)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>30q FGV — D4 (10 pts):</strong> Bayes, Distribuições, Testes de Hipóteses/p-valor, Regressão/GLMs/Painel, ARIMA, Sobrevivência (Cox/KM), Inferência Causal (DiD/PSM/RDD) e EVT.' },
            { id: 'w2', html: '10q Inglês FGV (Leitura rápida)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D4:</strong> Folha de fórmulas + tabela de escolha de testes (paramétricos vs não paramétricos) + pressupostos de MQO, ARIMA e Inferência Causal.' },
            { id: 'h2', html: 'Revisar todos os erros de Estatística e Econometria.' }
          ]
        },
        {
          id: 'bacen-31',
          blockLabel: 'Bloco 31',
          topicTitle: 'Bateria Peso Alto #3: D3 (8q) Spark/Airflow/Kafka/Cloud + D6 (8q) ML/SHAP/MLOps/LLMs/RAG',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — D3 (8 pts):</strong> ETL/ELT/CDC, Airflow DAGs, Kafka, Parquet, Spark (RDD/DataFrame/Shuffle/Lazy), DataOps e Cloud.' },
            { id: 'w2', html: '<strong>20q FGV — D6 (8 pts):</strong> XGBoost/LightGBM/DBSCAN/PCA, Métricas, SHAP, MLflow/Drift, NLP/Transformer, LLMs, RAG e Agentes.' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D3 & D6:</strong> Revisar armadilhas de Spark (lazy/shuffle), Airflow, Data Leakage, Regularização L1/L2, Métricas desbalanceadas e RAG/Guardrails.' },
            { id: 'h2', html: 'Treino rápido de esqueleto discursivo (15 min): tópico D3/D6.' }
          ]
        },
        {
          id: 'bacen-32',
          blockLabel: 'Bloco 32',
          topicTitle: 'Bateria D2 (Python/R/Git/Docker) + D5 (Power BI/DAX/Visualização) + RLM FGV',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — D2 (6 pts):</strong> Código Python (Pandas/NumPy/scikit-learn), R (dplyr/tidyr/ggplot2/tidymodels), Git e Docker/K8s.' },
            { id: 'w2', html: '<strong>20q FGV — D5 (6 pts):</strong> Power BI/DAX (CALCULATE/Time Intelligence), EDA, KPIs e Storytelling + 10q RLM FGV.' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D2 & D5:</strong> Cola mental de funções Pandas vs dplyr (R) + funções DAX mais cobradas pela FGV + regras de visualização sem distorção.' },
            { id: 'h2', html: 'Revisar erros acumulados de D2, D5 e RLM.' }
          ]
        },
        {
          id: 'bacen-33',
          blockLabel: 'Bloco 33',
          topicTitle: 'Bateria D7 (Qualidade/DMBOK/LGPD/Segurança) + D8 (Decisão/PO/Público) + G4 (8.112/8.429/12.846)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>20q FGV — D7 (6 pts):</strong> Dimensões da qualidade, DAMA-DMBOK, LGPD/Anonimização, ISO 27001/27002, IAM/Zero Trust e IA Responsável.' },
            { id: 'w2', html: '<strong>20q FGV — D8 (6 pts) + G4 (6 pts):</strong> Pesquisa Operacional/Multicritério/Políticas Públicas/Governo Digital + Leis 8.112, 8.429 e 12.846.' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · D7, D8 & G4:</strong> Reler quadro-resumo das 3 leis federais (dolo LIA vs responsabilidade objetiva LAC vs PAD 8.112) + DAMA-DMBOK + LGPD.' },
            { id: 'h2', html: 'Revisar erros acumulados de D7, D8 e G4.' }
          ]
        },
        {
          id: 'bacen-34',
          blockLabel: 'Bloco 34',
          topicTitle: 'Ataque Cirúrgico FGV (3 Piores Matérias do Simulado 4) + Esqueleto-Coringa Discursiva',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (Ataque Cirúrgico): 60q FGV filtradas EXCLUSIVAMENTE nas suas 3 piores disciplinas do Simulado 4</strong>' },
            { id: 'w2', html: '10q Inglês FGV + 10q Português FGV (ritmo de prova)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Bloco Tarde · Lacunas:</strong> Fechar todos os erros do ataque cirúrgico.' },
            { id: 'h2', html: '<strong>Revisão Discursiva FGV (40 pts!):</strong> Revisar todas as questões manuscritas montando seu <em>esqueleto-coringa de 30 linhas</em> (Resposta objetiva ao comando → Fundamentação técnica/estatística/normativa → Riscos, limitações e governança).' }
          ]
        },
        {
          id: 'bacen-35',
          blockLabel: 'Bloco 35',
          topicTitle: 'SIMULADO FINAL GERAL FGV (90q Obj + 2 Discursivas Inéditas) + Caderno Definitivo',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FINAL GERAL FGV (Manhã 5h):</span> 90q no peso EXATO (30 Gerais + 60 Específicas, sem celular, cartão-resposta!).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">DISCURSIVA FINAL (Tarde 4h) + Consolidação:</span> 2 questões inéditas × 30 linhas + consolidar o <strong>Caderno de Erros definitivo</strong> para a Semana de Ouro.' }
          ]
        }
      ]
    },

    {
      id: 'bfase-4',
      title: 'FASE 4 — Semana de Ouro (Rumo a 11/04/2027): Curva A por Peso, Decoreba e Confiança',
      range: 'Blocos 36 a 41 + Prova',
      workColTitle: 'No Trabalho — "Questões FGV que Errei" + Gerais',
      homeColTitle: 'Em Casa — Revisão Curva A',
      days: [
        {
          id: 'bacen-36',
          blockLabel: 'Bloco 36',
          topicTitle: 'Revisão Curva A — Peso Máximo: D1 (10q) BD, Modelagem Dimensional & SQL Avançado',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (D1: SQL, CTEs, Window Functions, SCD, Lakehouse, ACID, NoSQL)' },
            { id: 'w2', html: '10q Português FGV (Padrões de interpretação e reescrita)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · D1 (10 pts):</strong> Reler resumos de SQL Avançado, Normalização, Estrela/Floco/SCD, DW/Lakehouse/Data Mesh, ACID e NoSQL.' },
            { id: 'h2', html: 'Checar principais pegadinhas SQL da FGV.' }
          ]
        },
        {
          id: 'bacen-37',
          blockLabel: 'Bloco 37',
          topicTitle: 'Revisão Curva A — Peso Máximo: D4 (10q) Probabilidade, Estatística, Econometria & Causal',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (D4: Bayes, Distribuições, Testes/p-valor, Regressão, ARIMA, Cox/KM, DiD/PSM/RDD, EVT)' },
            { id: 'w2', html: '10q Inglês FGV (8 pts — leitura rápida)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · D4 (10 pts):</strong> Folha final de fórmulas, tabela de testes paramétricos/não paramétricos, pressupostos de regressão/painel/ARIMA e identificação causal.' },
            { id: 'h2', html: 'Revisar 15 erros mais críticos de D4.' }
          ]
        },
        {
          id: 'bacen-38',
          blockLabel: 'Bloco 38',
          topicTitle: 'Revisão Curva A — Peso Alto: D3 (8q) Eng. Dados + D6 (8q) ML, Deep Learning, LLMs & RAG',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (D3 Spark/Airflow/Kafka/Cloud + D6 ML/SHAP/MLOps/LLMs/RAG)' },
            { id: 'w2', html: '10q RLM FGV (Equivalências, Negações e Sequências)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · D3 (8 pts):</strong> ETL/ELT/CDC, Airflow, Kafka, Parquet, Spark (lazy/shuffle), DataOps e Cloud.' },
            { id: 'h2', html: '<strong>Revisão Curva A · D6 (8 pts):</strong> Modelos, L1/L2, Métricas, SHAP, Drift/MLOps, Transformer, Embeddings, RAG, Agentes e Guardrails.' }
          ]
        },
        {
          id: 'bacen-39',
          blockLabel: 'Bloco 39',
          topicTitle: 'Revisão Curva A: D2 (Python/R/Docker) + D5 (Power BI/DAX/Visualização)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (D2 Python/Pandas/R/Git/Docker + D5 Power BI/DAX/KPIs)' },
            { id: 'w2', html: '10q Português FGV' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · D2 (6 pts):</strong> Sintaxe-chave Pandas/NumPy/scikit-learn, dplyr/tidyr/ggplot2/tidymodels, Git e Docker/K8s.' },
            { id: 'h2', html: '<strong>Revisão Curva A · D5 (6 pts):</strong> Fórmulas DAX (CALCULATE/Time Intelligence), escolha de gráficos e KPIs.' }
          ]
        },
        {
          id: 'bacen-40',
          blockLabel: 'Bloco 40',
          topicTitle: 'Fechamento Expresso: D7 (Qualidade/DMBOK/LGPD/Seg.) + D8 (Decisão/PO/Público) + G4 (8.112/8.429/12.846)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros (D7 + D8 + G4 Leis 8.112, 8.429 e 12.846)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Fechamento Expresso:</strong> 8 dimensões da qualidade, DAMA-DMBOK, LGPD/Anonimização, ISO 27001/Zero Trust, PO/Multicritério/Políticas Públicas e prazos/penalidades das Leis 8.112, 8.429 e 12.846.' },
            { id: 'h2', html: 'Revisar os <strong>30 erros mais críticos FGV</strong> + checklist dos esqueletos da Discursiva.' }
          ]
        },
        {
          id: 'bacen-41',
          blockLabel: 'Bloco 41',
          topicTitle: 'Véspera (10/04/2027): Tabelas de Decoreba Curta + Descanso Total',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (máx. 2h leves):</strong> Só tabelas de decoreba curta (prazos 8.112/8.429/12.846/LGPD, fórmulas D4, equivalências RLM, DAX/Window Functions, dimensões da qualidade).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>DESCANSO TOTAL tarde e noite:</strong> separar documento original com foto, canetas azul/preta transparentes, comprovante de inscrição, lanche para o intervalo entre 13h e 16h, hidratar e dormir 8h.' }
          ]
        },
        {
          id: 'bacen-prova',
          blockLabel: '★ PROVA 11/04',
          topicTitle: 'Estratégia de Prova — 11/04/2027 (Manhã 8h–13h: 90q | Tarde 16h–20h: 2 Discursivas)',
          type: 'exam',
          workItems: [
            { id: 'w1', html: '<strong>MANHÃ (8h–13h · 5h · 90q Obj):</strong> Começar pelas <strong>60 Específicas (desempate nº 1 · mín. 30!)</strong> com mente fresca (~3h00). Pular enunciados gigantes para a 2ª passada.' },
            { id: 'w2', html: '<strong>Conhecimentos Gerais (30q · mín. 15!):</strong> ~1h30 — garantir Inglês (8q) + Legislação/Ética (6q) + RLM (6q) + Português FGV (10q) sem travar >3 min em nenhuma questão.' },
            { id: 'w3', html: '<strong>Cartão-resposta (30 min):</strong> dupla conferência (5 alternativas A–E; permanência mín. 3h).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>INTERVALO (13h–15h30):</strong> almoço leve, zero correção de gabarito no celular, descansar a mente! Portões fecham às <strong>15h30</strong>.' },
            { id: 'h2', html: '<strong>TARDE (16h–20h · 4h · 2 Discursivas × 30 linhas · 40 pts):</strong> <strong>Mínimo 10/20 em CADA questão!</strong> Planejar estrutura (20 min) → Rascunho técnico objetivo item a item (1h10/questão) → Transcrição legível para folha definitiva (30 min/questão), sem assinar ou identificar.' }
          ]
        }
      ]
    }
  ]
};
