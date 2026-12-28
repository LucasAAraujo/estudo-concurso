window.DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1tK_KkyENu5S_0tM6EYRbMvS2wURqYvz3';

window.SCHEDULE_DATA = {
  id: 'tce',
  shortName: 'TCE-GO (FCC)',
  meta: {
    title: 'Cronograma por Conteúdo — TCE-GO 2026/2027 (TI)',
    subtitle: 'Técnico de Controle Externo – Especialidade: Tecnologia da Informação (Edital nº 01/2026 + Ret. 02/2026 | Banca FCC · TI alinhada aos PDFs do Drive "Domine TI")',
    badges: [
      '41 Blocos de Conteúdo + Estratégia de Prova',
      'TI alinhada aos 66 PDFs do Drive (Domine TI)',
      'Gerais mantidos no padrão FCC/TCE-GO',
      'Sincronizado com BACEN (FGV)'
    ],
    examDateIso: '2027-01-17',
    footerNote:
      'Planejamento baseado no Edital TCE-GO nº 01/2026 (consolidado c/ Retificação nº 02/2026) + Raio X auditado + Material de TI da pasta "Domine TI para concursos" (66 PDFs mapeados bloco a bloco).'
  },

  kpis: [
    { value: '3h45 – 4h00', label: 'Estudo líquido/dia útil' },
    { value: '35 – 50 q/dia', label: 'Questões no expediente' },
    { value: '66 PDFs TI', label: 'Mapeados do Drive' },
    { value: '5 Simulados', label: '+ 4 Estudos de Caso' },
    { value: '>7h Sono', label: '+ 1h45/noite em casal' }
  ],

  dailyRoutine: [
    {
      id: 'rot-1',
      time: '06h00 – 07h35',
      block: 'Acordar, banho e trajeto',
      tagType: 'plain',
      detailHtml:
        '<strong>Não tente acordar às 5h.</strong> Sono >7h consolida lei seca e evita queda no rendimento. <em>(Opcional no trajeto: áudio-leitura de LGPD / CF arts. 70–75, sem cobrança).</em>'
    },
    {
      id: 'rot-2',
      time: '07h40 – 12h00',
      block: 'TRABALHO · MANHÃ',
      blockSub: '~30 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>20 a 25 questões no QConcursos</strong> da matéria estudada no <strong>bloco anterior (D+1)</strong>, feitas em 2 ou 3 pausas curtas entre tarefas/PRs.'
    },
    {
      id: 'rot-3',
      time: 'Almoço (25–30 min)',
      block: 'ARMA SECRETA · CG',
      tagType: 'amber',
      detailHtml:
        '<strong>10 a 15 questões de Português ou Matemática/RLM FCC.</strong> Momento calmo sem interrupções de trabalho — mata todo o Bloco de Conhecimentos Gerais antes de ir para casa.'
    },
    {
      id: 'rot-4',
      time: '13h30 – 18h00',
      block: 'TRABALHO · TARDE',
      blockSub: '~25 min diluídos',
      tagType: 'blue',
      detailHtml:
        '<strong>10 a 15 questões de Revisão (D+7 / "Questões que errei") ou Fast-Track Dev.</strong> Nos últimos 5 min, salve 5–10 frases-chave dos erros no arquivo <code>erros_do_dia.md</code>.'
    },
    {
      id: 'rot-5',
      time: '18h30 – 19h45',
      block: 'CASAL PROTEGIDO',
      blockSub: '1h15 livre',
      tagType: 'green',
      detailHtml:
        'Banho, <strong>jantar junto com a esposa</strong>, conversar sem celular e sem apostila. Desliga o cérebro do código para chegar renovado às 19h45. <em>(Se exausto: cochilo de 20 min antes do jantar).</em>'
    },
    {
      id: 'rot-6',
      time: '19h45 – 19h55',
      block: 'AQUECIMENTO',
      blockSub: '10 min',
      tagType: 'blue',
      detailHtml:
        'Revisão rápida em voz baixa das 5–10 linhas anotadas no <code>erros_do_dia.md</code> durante o expediente.'
    },
    {
      id: 'rot-7',
      time: '19h55 – 21h05',
      block: 'BLOCO PRINCIPAL CE',
      blockSub: '1h10 foco total',
      tagType: 'blue',
      detailHtml:
        '<strong>PDF de TI do Drive ("Domine TI")</strong> conforme indicado em cada bloco (Segurança, BD, IA/ML, Eng. SW, DevOps, Governança, Cloud/Redes). Celular em outro cômodo.'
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
      blockSub: '1h00 lei seca/lacunas',
      tagType: 'blue',
      detailHtml:
        '<strong>Lei Seca / Normativos TCE-GO</strong> (CF 70–75, CE-GO, Lei 16.168/07, RI 22/08, Lei 20.756/20, Resoluções 2024–25) ou fechamento de lacunas do <em>Fast-Track Dev</em>.'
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
        '<strong>08h00 – 10h30 (2h30):</strong> Bloco Manhã (baterias maiores de questões / Fast-Track).',
        '<strong>10h30 – 11h00:</strong> Café e pausa real.',
        '<strong>11h00 – 13h30 (2h30):</strong> Bloco Tarde (PDFs mais densos do Drive ou revisão da fase).',
        '<strong>Após 13h30/14h00: TARDE/NOITE 100% LIVRE</strong> para casal e descanso!'
      ]
    },
    sunday: {
      title: 'Bloco de Simulado — Tipo Domingo (08h00 – 13h30 | ~5h líquidas)',
      items: [
        '<strong>Simulados 1, 2 e 3 (Parciais):</strong> 08h00–10h30 Simulado Parcial → pausa → 11h00–13h30 <strong>Estudo de Caso manuscrito (1h30)</strong> + Correção (1h).',
        '<strong>Simulados 4 e 5 (Completos):</strong> 08h00–12h30 <strong>Prova completa 4h30min</strong> → almoço → 14h00–15h30 correção.',
        '<strong>Restante do domingo: LIVRE</strong> para descansar!'
      ]
    },
    goldenRulesHtml:
      '<strong>3 Regras de Execução para Dev (3 anos):</strong> <strong>(1) Regra dos 60s no trabalho:</strong> errou ou chutou? Leia só o comentário mais curtido (30–60s), copie 1 linha em <code>erros_do_dia.md</code> e siga. <strong>(2) Uso esperto dos PDFs do Drive:</strong> em Dev, Ágil, DevOps e SQL vá direto às questões e abra o PDF do Drive só nos pontos de erro; em Segurança, IA/ML, Dados/BI, Governança e Legislação leia o PDF antes das questões. <strong>(3) Dia corrido ou sem conseguir estudar?</strong> Sem culpa — apenas retome do próximo bloco pendente.'
  },

  qconcursosNotebooks: [
    {
      title: '01 – CG FCC:',
      text: 'Banca FCC | 2020–2026 | Área: Tribunal + TC | Só Curva A (sem Redação Oficial, sem Combinatória/Prob./Tabela-Verdade).'
    },
    {
      title: '02 – TI Padrão FCC:',
      text: 'Banca FCC | 2020–2026 | Cargos: Analista/Técnico Judiciário TI + ACE-TI (Dev, BD/Oracle, Redes, Linux, Seg., Eng. SW, Gov.).'
    },
    {
      title: '03 – TI Moderno TCs:',
      text: 'Bancas FGV + Cebraspe | 2024–2026 | Área: Tribunal de Contas (IA/ML, IA Generativa/RAG, Cloud, Docker/K8s/Podman, 14.133/TIC, LGPD).'
    }
  ],

  doubleCoverage: [
    {
      title: 'RA 17/2024 (PSI) + RA 14/2025 (DTI):',
      text: 'Leg. Institucional + Leg. de TI.'
    },
    {
      title: 'LGPD + RN 5/2024:',
      text: 'Leg. de TI + IA (Ética na IA) + Leg. Institucional (PDF 10.01 no Drive).'
    },
    {
      title: 'IA Generativa, NLP, RAG & Dados:',
      text: 'PDFs 03.01–03.06 + 02.01–02.09 no Drive pontuam em IA/Dados, Eng. IA e BD.'
    },
    {
      title: 'DevOps, Docker, Kubernetes & Podman:',
      text: 'PDFs 09.01–09.04 + 05.08 Git cobrem Dev + DevOps + Infra.'
    },
    {
      title: 'Segurança (11 PDFs no Drive):',
      text: 'ISO 27001/27002/27005, IAM, Zero Trust, Firewall, Incidentes, Continuidade, OWASP e Forense.'
    }
  ],

  subjects: [
    'Português FCC',
    'Mat/RLM FCC',
    'Inglês Técnico',
    'LGPD / Marco Civil / Leg. TI',
    'Leg. Institucional / TCE-GO',
    'Segurança da Info (Drive 06)',
    'Redes, SO & Nuvem (Drive 12/13)',
    'Governança & Projetos (Drive 08/13)',
    'Dados, BI & Big Data (Drive 02)',
    'Ciência de Dados, IA & ML (Drive 03)',
    'Programação & Git (Drive 05)',
    'Banco de Dados & SGBDs (Drive 01/11)',
    'DevOps, Docker, K8s & Podman (Drive 09)',
    'Eng. de Software & Ágil (Drive 04/07)',
    'Estudo de Caso'
  ],

  simuladosMeta: [
    {
      id: 'sim-1',
      dayId: 'dia-07',
      stageLabel: 'Bloco 07 · Fase 1',
      title: 'SIMULADO 1 (Parcial)',
      scope: '45q reais (15 Port/RLM FCC + 30 LGPD/Segurança/IA Generativa/RAG/Redes)',
      totalQuestions: 45,
      duration: '2h30 (sugestão: 08h00–10h30)',
      caseStudy: {
        id: 'ec-1',
        title: 'ESTUDO DE CASO #1',
        desc: 'Cenário Ransomware + Vazamento de Dados no TCE-GO (LGPD, ISO 27001/27002/27005, RA 17/24 PSI, Zero Trust, Continuidade, Incidentes, OWASP)'
      }
    },
    {
      id: 'sim-2',
      dayId: 'dia-14',
      stageLabel: 'Bloco 14 · Fase 1',
      title: 'SIMULADO 2 (Parcial)',
      scope: '50q reais (15 CG FCC + 35 Redes/SO/Cloud/Governança ITIL/PMBOK 7/14.133/Leg. Inst.)',
      totalQuestions: 50,
      duration: '2h30 (sugestão: 08h00–10h30)',
      caseStudy: {
        id: 'ec-2',
        title: 'ESTUDO DE CASO #2',
        desc: 'Cenário Contratação de TIC (Lei 14.133/21) + PDTI 2025–2026 + COBIT 2019 + ITIL v4 + PMBOK 7'
      }
    },
    {
      id: 'sim-3',
      dayId: 'dia-21',
      stageLabel: 'Bloco 21 · Fase 2',
      title: 'SIMULADO 3 (Parcial)',
      scope: '50q reais (15 CG FCC + 35 IA/ML/Big Data/BI/Programação/Leg. Inst.)',
      totalQuestions: 50,
      duration: '2h30 (sugestão: 08h00–10h30)',
      caseStudy: {
        id: 'ec-3',
        title: 'ESTUDO DE CASO #3',
        desc: 'Cenário Assistente IA Generativa + RAG + Governança de Dados no TCE-GO (Ética na IA, LGPD, Pipeline de Dados e RA 24/24)'
      }
    },
    {
      id: 'sim-4',
      dayId: 'dia-28',
      stageLabel: 'Bloco 28 · Fase 2',
      title: 'SIMULADO 4 COMPLETO',
      scope: '70q no peso exato TCE-GO (25 CG + 45 CE) + Diagnóstico das 3 piores matérias (<65%)',
      totalQuestions: 70,
      duration: '4h30min reais!',
      caseStudy: {
        id: 'ec-4',
        title: 'ESTUDO DE CASO #4',
        desc: 'Modernização Legado → Arquitetura Orientada a Eventos/DDD/Web Services + Docker/K8s/CI-CD + Oracle/MongoDB'
      }
    },
    {
      id: 'sim-5',
      dayId: 'dia-35',
      stageLabel: 'Bloco 35 · Fase 3',
      title: 'SIMULADO FINAL GERAL',
      scope: '70q (25 CG + 45 CE no peso real) + 1 Estudo de Caso inédito (sem celular, folha de respostas!)',
      totalQuestions: 70,
      duration: '4h30min reais!',
      caseStudy: {
        id: 'ec-5',
        title: 'ESTUDO DE CASO INÉDITO (FINAL)',
        desc: 'Simulação real completa com folha de respostas, sem celular + consolidação do Caderno de Erros definitivo'
      }
    }
  ],

  phases: [
    {
      id: 'fase-1',
      title: 'FASE 1 — Blindagem: Legislação TI, IA Generativa/RAG, Segurança (11 PDFs), Redes/Nuvem & Governança',
      range: 'Blocos 01 a 14',
      workColTitle: 'No Trabalho — Questões QConcursos',
      homeColTitle: 'Em Casa — PDFs "Domine TI" (Drive) & Lei Seca',
      days: [
        {
          id: 'dia-01',
          blockLabel: 'Bloco 01',
          topicTitle: 'Diagnóstico Inicial + LGPD (Drive 10.01) + CF/88 Controle Externo',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>Diagnóstico (sem teoria prévia):</strong> 10q Port. gramatical FCC (vozes/concordância/conectivos)' },
            { id: 'w2', html: '15q <em>Fast-Track Dev</em> FCC (Java/JS/Python ou Web Services/Git)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Leg. TI — LGPD (Lei 13.709/18):</strong> princípios, conceitos (dado pessoal/sensível/anonimizado), bases legais (arts. 7º/11), direitos.',
              syncKey: 'lgpd-base',
              driveRef: '10. Legislação > 01. LGPD - Teoria.pdf (pt. 1)'
            },
            { id: 'h2', html: '<strong>Bloco 2 · Leg. Inst. — CF/88 arts. 70–75</strong> (Controle Externo) lei seca.' }
          ]
        },
        {
          id: 'dia-02',
          blockLabel: 'Bloco 02',
          topicTitle: 'LGPD pt. 2 + Marco Civil (Drive 10.02) + IA Generativa & Ética na IA (Drive 03.03–04)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q LGPD (FCC + TCs 2024–26)', relatedSyncKey: 'lgpd-base' },
            { id: 'w2', html: '15q CF/88 arts. 70–75 (FCC/TCs)' },
            { id: 'w3', html: '10q Port. FCC (Vírgula + Pronomes)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · LGPD pt. 2 + Marco Civil da Internet:</strong> Controlador/Operador/DPO, segurança, incidentes, ANPD, <em>privacy by design/default</em> + <strong>Marco Civil (Lei 12.965/14)</strong>.',
              syncKey: 'lgpd-avancado',
              driveRef: '10. Legislação > 01. LGPD (pt. 2) + 02. Marco Civil - Teoria.pdf'
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · IA Generativa & Ética na IA (4q×2):</strong> LLMs, Prompts/Contexto, Alucinações, Governança e <strong>Ética na IA</strong>.',
              syncKey: 'ia-llm-prompts',
              driveRef: '03. Ciência de Dados/IA > 03. IA Generativa + 04. Ética na IA - Teoria.pdf'
            }
          ]
        },
        {
          id: 'dia-03',
          blockLabel: 'Bloco 03',
          topicTitle: 'RAG & Sistemas Agentivos (Drive 03.05) + RA 17/2024 (PSI TCE-GO)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q LGPD pt. 2 + Marco Civil', relatedSyncKey: 'lgpd-avancado' },
            { id: 'w2', html: '10q Revisão Erros D+1 (LGPD/CF)' },
            { id: 'w3', html: '10q Mat/RLM FCC (Aritmética/Frações/MMC)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · RAG, Embeddings & Sistemas Agentivos:</strong> <strong>RAG</strong> (bateria comentada do Drive), Bancos Vetoriais, MCP, Skills/Tool Use e Ciclo Agentivo.',
              syncKey: 'ia-agentes-rag',
              driveRef: '03. Ciência de Dados/IA > 05. RAG - Questões.pdf (+ resumo Agentes/MCP)'
            },
            { id: 'h2', html: '<strong>Bloco 2 (Dupla cobrança!) ·</strong> Lei seca <strong>RA nº 17/2024 (PSI TCE-GO)</strong>.' }
          ]
        },
        {
          id: 'dia-04',
          blockLabel: 'Bloco 04',
          topicTitle: 'Segurança Base, Ameaças/Malwares & Forense (Drive 06.01/06/11) + RA 14/2025',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q IA Generativa/LLMs/Prompts/RAG (TCs 25–26)', relatedSyncKey: 'ia-agentes-rag' },
            { id: 'w2', html: '10q Port. FCC (Sintaxe: subordinação/conectivos)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Segurança da Info (4q×2):</strong> Princípios (CIDAN), Criptografia/Hash/PKI/Assinatura Digital + <strong>Ameaças, Ataques e Malwares</strong> + noções de <strong>Computação Forense</strong>.',
              syncKey: 'seg-cripto-pki',
              driveRef: '06. Segurança > 01. Segurança + 06. Ameaças/Malwares + 11. Comp. Forense'
            },
            { id: 'h2', html: '<strong>Bloco 2 (Dupla cobrança!) ·</strong> Lei seca <strong>RA nº 14/2025 (Estrutura/DTI TCE-GO)</strong>.' }
          ]
        },
        {
          id: 'dia-05',
          blockLabel: 'Bloco 05',
          topicTitle: 'ISO 27001/27002/27005, Continuidade, Incidentes, IAM & Zero Trust (Drive 06)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Criptografia/PKI/Ameaças/Malwares (FCC/TCs)', relatedSyncKey: 'seg-cripto-pki' },
            { id: 'w2', html: '10q Mat/RLM FCC (Porcentagem: acrésc./desc.)' },
            { id: 'w3', html: '10q Revisão Erros acumulados' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Normas ISO, Continuidade, Incidentes & IAM/Zero Trust:</strong> <strong>ISO 27001/27002 + ISO 27005</strong> (Riscos), <strong>Gestão de Continuidade (BCP/DRP)</strong>, <strong>Gestão de Incidentes</strong> + <strong>IAM e Zero Trust</strong>.',
              syncKey: 'seg-iso-iam-zt',
              driveRef: '06. Segurança > 03. Continuidade · 04. IAM · 05. Zero Trust · 07. ISO 27001/2 · 08. ISO 27005 · 09. Incidentes'
            },
            { id: 'h2', html: '<strong>Bloco 2 · Normativos TCE-GO:</strong> Lei seca <strong>RN nº 13/2016 (CETI)</strong> + <strong>RA nº 14/2024 (PGO)</strong>.' }
          ]
        },
        {
          id: 'dia-06',
          blockLabel: 'Bloco 06',
          topicTitle: 'Bloco Estendido: Firewall & OWASP (Drive 06.02/10) + Redes DNS/VLAN (Drive 12)',
          type: 'weekend',
          workItems: [
            {
              id: 'w1',
              html: '<strong>Bloco Manhã (2h30):</strong> Estudar <strong>Firewall</strong> + <strong>Desenvolvimento Seguro (OWASP)</strong> e resolver 30q Segurança (ISO, IAM/Zero Trust, Firewall/IDS/IPS, OWASP, DevSecOps).',
              syncKey: 'seg-owasp-sec',
              driveRef: '06. Segurança > 02. Firewall + 10. Desenv. Seguro (OWASP) - Teoria.pdf'
            },
            { id: 'w2', html: '15q Port. FCC (Interpretação/Reescrita TCE-GO 2022)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco Tarde (2h30) · Redes de Computadores (5q×2):</strong> <strong>DNS</strong> e <strong>VLAN</strong> (PDFs do Drive) + revisão enxuta de TCP/IP, OSI, IPv4/IPv6 (CIDR), DHCP, HTTP/2-3, TLS, VPN e Proxy.',
              syncKey: 'redes-tcpip',
              driveRef: '12. Redes > 01. DNS + 03. VLAN - Teoria.pdf (+ resumo TCP/IP geral)'
            },
            { id: 'h2', html: '25q Redes FCC para fixação imediata.', relatedSyncKey: 'redes-tcpip' }
          ]
        },
        {
          id: 'dia-07',
          blockLabel: 'Bloco 07',
          topicTitle: 'SIMULADO 1 + ESTUDO DE CASO #1 (Ransomware, ISO 27001/27005 & LGPD)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO 1 (2h30):</span> 45q reais (15 Port/RLM FCC + 30 LGPD/Segurança/Redes/IA Generativa).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">ESTUDO DE CASO #1 (1h30):</span> Escrever à mão cenário <em>Ransomware + Vazamento de Dados no TCE-GO</em> (LGPD, ISO 27001/27002/27005, Continuidade, Incidentes, RA 17/24 PSI, Zero Trust, OWASP).' },
            { id: 'h2', html: '<strong>Correção do Simulado 1 (1h):</strong> anotar erros no <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'dia-08',
          blockLabel: 'Bloco 08',
          topicTitle: 'SO (Linux, Shell, Windows/AD/LDAP) + PDTI 2025–2026 & LC 205/2025',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Redes FCC (DNS, VLAN, TCP/IP + erros Simulado 1)', relatedSyncKey: 'redes-tcpip' },
            { id: 'w2', html: '10q Mat/RLM FCC (Razão, Proporção, Div. Prop.)' },
            { id: 'w3', html: '10q Revisão D+7 (LGPD + CF 70–75)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Sistemas Operacionais: Linux e Comandos Shell</strong> (<code>chmod, chown, grep, ps, kill, tar, systemctl</code>), Processos/Memória + <strong>Windows, PowerShell, Active Directory e LDAP</strong>.',
              syncKey: 'so-linux-win',
              noDrivePdf: true
            },
            { id: 'h2', html: '<strong>Bloco 2 ·</strong> <strong>PDTI 2025–2026 (OS 001/25)</strong> + <strong>LC Estadual nº 205/2025</strong>.' }
          ]
        },
        {
          id: 'dia-09',
          blockLabel: 'Bloco 09',
          topicTitle: 'Computação em Nuvem (Drive 13.02) + Constituição de Goiás (CE-GO)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '30q Linux/Comandos/Windows/AD/LDAP (FCC)', relatedSyncKey: 'so-linux-win' },
            { id: 'w2', html: '10q Port. FCC (Verbos: vozes, tempos, modos)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Computação em Nuvem & Virtualização:</strong> IaaS, PaaS, SaaS, Serverless, Escalabilidade, Alta Disponibilidade, Nuvem Híbrida/Multi-cloud e Virtualização.',
              syncKey: 'cloud-virt',
              driveRef: '13. Outros tópicos > 02. Computação em Nuvem - Teoria.pdf'
            },
            { id: 'h2', html: '<strong>Bloco 2 · Leg. Inst. — Constituição do Estado de Goiás</strong> (TCE-GO — #1 em Leg. GO no TCE-GO 2022).' }
          ]
        },
        {
          id: 'dia-10',
          blockLabel: 'Bloco 10',
          topicTitle: 'Governança: COBIT 2019 & ISO 38500 + Lei Orgânica TCE-GO (pt. 1)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Computação em Nuvem (TCs 24–26 + FCC)', relatedSyncKey: 'cloud-virt' },
            { id: 'w2', html: '10q CE-GO / Controle Externo (TCE-GO 22/24)' },
            { id: 'w3', html: '10q Mat/RLM FCC (Regra de Três Simples)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Governança de TI (4q×2): COBIT 2019</strong> (EDM vs APO/BAI/DSS/MEA, 7 componentes, fatores de desenho, cascata) + <strong>ISO/IEC 38500:2024</strong>.',
              syncKey: 'gov-cobit-38500',
              noDrivePdf: true
            },
            { id: 'h2', html: '<strong>Bloco 2 · Lei Orgânica TCE-GO (Lei 16.168/07) pt. 1</strong> (competências, contas, parecer prévio).' }
          ]
        },
        {
          id: 'dia-11',
          blockLabel: 'Bloco 11',
          topicTitle: 'Governança: ITIL v4 (Drive 08.01) + Lei Orgânica TCE-GO (pt. 2)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q COBIT 2019 e ISO 38500 (FCC/TCs)', relatedSyncKey: 'gov-cobit-38500' },
            { id: 'w2', html: '10q Port. FCC (Concordância Verbal/Nominal)' },
            { id: 'w3', html: '10q Revisão D+7 (Segurança da Info)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Governança de TI: ITIL v4</strong> (SVS, 4 dimensões, 7 princípios, Cadeia de Valor, Catálogo, <strong>Incidentes vs Problemas vs Mudanças vs Configuração</strong>, Ativos, Continuidade).',
              syncKey: 'gov-itil4',
              driveRef: '08. Governança de TI > 01. ITIL v4 - Teoria.pdf'
            },
            { id: 'h2', html: '<strong>Bloco 2 · Lei Orgânica TCE-GO (Lei 16.168/07) pt. 2</strong> (deliberações, recursos, sanções).' }
          ]
        },
        {
          id: 'dia-12',
          blockLabel: 'Bloco 12',
          topicTitle: 'Contratações TIC (14.133) + PMBOK 7 & Serviços Públicos Digitais (Drive 08.02 / 13.01)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q ITIL v4 e Gestão de Serviços (FCC/TCs)', relatedSyncKey: 'gov-itil4' },
            { id: 'w2', html: '10q Lei Orgânica TCE-GO (TCE-GO 22/24)' },
            { id: 'w3', html: '10q Mat/RLM FCC (Problemas Lógicos/Dedução)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Contratações de TIC (Lei 14.133/21 aplicada a TIC):</strong> ETP, TR, matriz de riscos, técnica e preço, fiscalização, requisitos de SI.',
              syncKey: 'gov-tic-14133',
              noDrivePdf: true
            },
            {
              id: 'h2',
              html: '<strong>Bloco 2 · PMBOK 7 (+ Infográfico) + Serviços Públicos Digitais</strong> (Lei 14.129/21 + ENGD 2024–2027 / Dec. 12.069/24).',
              syncKey: 'gov-pmbok-digital',
              driveRef: '08. Governança > 02. PMBOK 7 (+ Infográfico) + 13. Outros > 01. Serviços Públicos Digitais'
            }
          ]
        },
        {
          id: 'dia-13',
          blockLabel: 'Bloco 13',
          topicTitle: 'Bloco Estendido: Questões Contratações TIC/PMBOK 7 + Revisão Consolidada Fase 1',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (2h30):</strong> 30q Contratações de TIC (14.133/IN 94) + PMBOK 7 + Serviços Públicos Digitais', relatedSyncKey: 'gov-pmbok-digital' },
            { id: 'w2', html: '15q Port. FCC (Interpretação + Reescrita + Conectivos)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Bloco Tarde (2h30):</strong> Revisão Consolidada Fase 1 (Caderno de Erros completo + Infográfico PMBOK 7).' },
            { id: 'h2', html: '15q Mat/RLM FCC (Associações + Sequências + Orientação Espacial/Temporal).' }
          ]
        },
        {
          id: 'dia-14',
          blockLabel: 'Bloco 14',
          topicTitle: 'SIMULADO 2 + ESTUDO DE CASO #2 (Contratação TIC + COBIT/ITIL/PMBOK 7)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO 2 (2h30):</span> 50q reais (15 CG FCC + 35 Redes/SO/Cloud/Governança/Leg. Inst.).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">ESTUDO DE CASO #2 (1h30):</span> Escrever à mão cenário <em>Contratação de TIC (Lei 14.133/21) + PDTI 2025–2026 + COBIT 2019 + ITIL v4 + PMBOK 7</em>.' },
            { id: 'h2', html: '<strong>Correção do Simulado 2 (1h):</strong> anotar erros no <code>erros_do_dia.md</code>.' }
          ]
        }
      ]
    },

    {
      id: 'fase-2',
      title: 'FASE 2 — IA/Dados/BI/Big Data (Drive 02–03) + BD/SGBDs (01/11) + Dev/Eng.SW/DevOps (04/05/07/09)',
      range: 'Blocos 15 a 28',
      workColTitle: 'No Trabalho — Questões QConcursos',
      homeColTitle: 'Em Casa — PDFs "Domine TI" (Drive) & Legislação GO',
      days: [
        {
          id: 'dia-15',
          blockLabel: 'Bloco 15',
          topicTitle: 'Ciência de Dados, IA & Aprendizado de Máquina (Drive 03.01) + RI TCE-GO (pt. 1)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '15q Revisão D+7 (Linux/Comandos + Nuvem)' },
            { id: 'w2', html: '10q Port. FCC (Regência e Crase)' },
            { id: 'w3', html: '15q <em>Fast-Track Dev</em>: Java (básico) e POO (FCC)', relatedSyncKey: 'dev-linguagens' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Ciência de Dados, IA e Aprendizado de Máquina (5q×2):</strong> Supervisionado (classificação/regressão), Não Supervisionado (cluster/associação) e Reforço; algoritmos + <strong>Mineração de Dados</strong>.',
              syncKey: 'ia-ml',
              driveRef: '03. IA/ML > 01. Ciência de Dados, IA e ML + 02. Dados > 05. Mineração de Dados'
            },
            { id: 'h2', html: '<strong>Bloco 2 · Regimento Interno TCE-GO (Res. 22/08) pt. 1</strong> (Pleno, Câmaras, Competências).' }
          ]
        },
        {
          id: 'dia-16',
          blockLabel: 'Bloco 16',
          topicTitle: 'BI, Data Lake, Governança/Pipeline de Dados & Estatística (Drive 02) + RI (pt. 2)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Aprendizado de Máquina & Mineração (TCs 2024–26)', relatedSyncKey: 'ia-ml' },
            { id: 'w2', html: '10q Mat/RLM FCC (Diagramas + Rac. Matemático)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · BI, Data Lake, Pipeline, Governança de Dados & Avaliação de Modelos:</strong> Business Intelligence, Data Lake, Pipeline de Dados, Governança/Qualidade de Dados, Dados Abertos + Métricas ML (overfitting, cross-validation, F1, ROC/AUC).',
              syncKey: 'ia-estatistica-eval',
              driveRef: '02. Dados/BI/Big Data > 02. BI · 03. Data Lake · 06. Governança · 07. Dados Abertos · 09. Pipeline'
            },
            { id: 'h2', html: '<strong>Bloco 2 · Regimento Interno (Res. 22/08) pt. 2</strong> (Processos, Prazos, Recursos).' }
          ]
        },
        {
          id: 'dia-17',
          blockLabel: 'Bloco 17',
          topicTitle: 'NLP, Visão Computacional & Big Data / Avançado (Drive 02.04/08 · 03.02/06) + RA 24/24',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Ciência de Dados / BI / Governança de Dados / Avaliação', relatedSyncKey: 'ia-estatistica-eval' },
            { id: 'w2', html: '10q Port. FCC (Figuras de Linguagem/Discurso)' },
            { id: 'w3', html: '10q Revisão D+7 (COBIT/ITIL/14.133)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · NLP, Visão Computacional & Big Data (Básico + Avançado):</strong> Processamento de Linguagem Natural, Visão Computacional, Deep Learning + <strong>Big Data e Big Data Avançado</strong> (3Vs, Hadoop/Spark, proc. distribuído).',
              syncKey: 'ia-dl-nlp-bigdata',
              driveRef: '03. IA/ML > 02. NLP · 06. Visão Comp. + 02. Dados > 04. Big Data · 08. Big Data Avançado'
            },
            { id: 'h2', html: '<strong>Bloco 2 (Dupla relevância!) ·</strong> Lei seca <strong>RA nº 24/2024 (IA no TCE-GO)</strong> + <strong>RN nº 5/2024 (Dados Pessoais)</strong>.' }
          ]
        },
        {
          id: 'dia-18',
          blockLabel: 'Bloco 18',
          topicTitle: 'Programação (Drive 05: Java, Python, JS, R, NumPy, Pandas, Matplotlib & Git)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q NLP / Visão Comp. / Big Data / Ética', relatedSyncKey: 'ia-dl-nlp-bigdata' },
            { id: 'w2', html: '15q <em>Fast-Track Dev</em>: JS/Node.js + Python/Pandas/NumPy (FCC)' },
            { id: 'w3', html: '10q Mat/RLM FCC (Porcentagem + Proporção)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco único · Programação & Stack Dados (Fast-Track via Drive):</strong> Fechar lacunas de <strong>Java, Python, Javascript, Linguagem R</strong>, bibliotecas de dados (<strong>NumPy, Pandas, Matplotlib/Seaborn</strong>) e <strong>Git</strong>.',
              syncKey: 'dev-linguagens',
              driveRef: '05. Programação > 01. Java · 02. Python · 03. R · 04. JS · 05–07. NumPy/Pandas/Matplot · 08. Git'
            }
          ]
        },
        {
          id: 'dia-19',
          blockLabel: 'Bloco 19',
          topicTitle: 'DESCANSO ESTRATÉGICO · Pausa de Recarga Mental #1',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Tempo livre para família e recarga mental.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves lendo o Caderno de Erros no celular).</em>' }
          ]
        },
        {
          id: 'dia-20',
          blockLabel: 'Bloco 20',
          topicTitle: 'Bloco Estendido: Web Services, Web Scraping & APIs (Drive 07.03/07) + Regime Jurídico GO',
          type: 'weekend',
          workItems: [
            {
              id: 'w1',
              html: '<strong>Bloco Manhã (Fast-Track Dev):</strong> Estudar <strong>Web Services</strong> + <strong>Web Scraping</strong> e resolver 30q Desenvolvimento FCC (APIs RESTful, SOAP, GraphQL, JSON/XML, OpenAPI, <strong>OAuth 2.0, OIDC, JWT</strong>).',
              syncKey: 'dev-apis-ed',
              driveRef: '07. Eng. de Software > 03. Web Services + 07. Web Scraping - Teoria.pdf'
            },
            { id: 'w2', html: '20q Algoritmos/ED FCC (pilha, fila, árvore, hash, ordenação, Big-O, Funcional)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Bloco Tarde · Lacunas Dev:</strong> Fechar só os erros da bateria de Web Services/APIs/ED.' },
            { id: 'h2', html: '<strong>Leg. Inst. · Regime Jurídico GO (Lei nº 20.756/2020):</strong> provimento, vacância, direitos, deveres, proibições, PAD/penalidades.' }
          ]
        },
        {
          id: 'dia-21',
          blockLabel: 'Bloco 21',
          topicTitle: 'SIMULADO 3 + ESTUDO DE CASO #3 (IA Generativa + RAG + Governança de Dados)',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO 3 (2h30):</span> 50q reais (15 CG FCC + 35 IA/Dados/Big Data/Dev/Leg. Inst.).' }
          ],
          homeItems: [
            { id: 'h1', html: '<span class="highlight-amber">ESTUDO DE CASO #3 (1h30):</span> Escrever à mão cenário <em>Assistente IA Generativa + RAG + Governança/Pipeline de Dados no TCE-GO</em> (Ética na IA, LGPD e RA 24/24).' },
            { id: 'h2', html: '<strong>Correção do Simulado 3 (1h):</strong> anotar erros no <code>erros_do_dia.md</code>.' }
          ]
        },
        {
          id: 'dia-22',
          blockLabel: 'Bloco 22',
          topicTitle: 'Banco de Dados: Modelagem, Normalização, SQL & Oracle (Drive 01.01–06/12 · 11.01)',
          type: 'normal',
          workItems: [
            {
              id: 'w1',
              html: '30q <em>Fast-Track BD</em> FCC: <strong>Modelagem Física (SQL) + SQL Avançado</strong> (JOINs, GROUP BY/HAVING, Subqueries, Window Functions, Views, Triggers, Índices).',
              syncKey: 'bd-sql',
              driveRef: '01. Banco de Dados > 06. Modelagem Física (SQL) + 12. SQL Avançado - Teoria.pdf'
            },
            { id: 'w2', html: '10q Port. FCC (Reescrita/Coesão) + 10q D+7 ML' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 (Foco FCC!) · Projeto, Modelagem, Normalização & Oracle (4q×2):</strong> Conceitos Iniciais, Projeto de BD, Modelagem Conceitual e Lógica, <strong>Normalização (1FN–BCNF)</strong> + <strong>Oracle</strong> (e revisão rápida PostgreSQL).',
              syncKey: 'bd-sgbd-modelagem',
              driveRef: '01. BD > 01–05. Conceitos, Projeto, Mod. Conceitual/Lógica, Normalização + 11. SGBDs > 01. Oracle'
            },
            { id: 'h2', html: '<strong>Bloco 2 ·</strong> Revisar erros de SQL do expediente.' }
          ]
        },
        {
          id: 'dia-23',
          blockLabel: 'Bloco 23',
          topicTitle: 'ACID, NoSQL/Teorema CAP & MongoDB (Drive 01.11 · 02.01 · 11.02) + Leg. Inst.',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Oracle, Modelagem e Normalização (FCC)', relatedSyncKey: 'bd-sgbd-modelagem' },
            { id: 'w2', html: '10q Mat/RLM FCC (Aritmética/Associações/Seq.)' },
            { id: 'w3', html: '10q Revisão Erros' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · Transações (ACID), NoSQL + Teorema CAP & MongoDB:</strong> ACID/Concorrência/Isolamento + <strong>NoSQL + Teorema CAP</strong> + <strong>MongoDB</strong> (documentos, agregações, sharding) e Bancos Vetoriais.',
              syncKey: 'bd-acid-nosql',
              driveRef: '01. BD > 11. Transações (ACID) + 02. Dados > 01. NoSQL + CAP + 11. SGBDs > 02. Mongo DB'
            },
            { id: 'h2', html: '<strong>Bloco 2 · Leg. Inst.: Plano de Cargos (Lei 15.122/05) + Código de Ética TCE-GO + CF/88 arts. 37–41</strong>.', syncKey: 'dir-adm-cf' }
          ]
        },
        {
          id: 'dia-24',
          blockLabel: 'Bloco 24',
          topicTitle: 'DevOps, DevSecOps, CI/CD, Docker, Kubernetes & Podman (Drive 09.01–04)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q ACID + NoSQL/CAP + MongoDB (TCs/FCC)', relatedSyncKey: 'bd-acid-nosql' },
            {
              id: 'w2',
              html: '30q <em>Fast-Track DevOps</em>: <strong>DevOps/DevSecOps/CI-CD</strong> + <strong>Docker</strong> + <strong>Kubernetes</strong> (Pods, Deployments, Services, Ingress) + <strong>Podman</strong> + Git.',
              syncKey: 'devops-k8s-cicd',
              driveRef: '09. DevOps > 01. DevOps/DevSecOps/CI-CD · 02. Docker · 03. Kubernetes · 04. Podman'
            }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco 1 · DevOps (4q×2):</strong> Fechar lacunas de Docker/K8s/Podman/CI-CD + <strong>IaC + Observabilidade (Métricas, Logs, Traces, telemetria, alertas)</strong>.',
              syncKey: 'devops-iac-obs',
              driveRef: '09. DevOps > 01. DevOps + DevSecOps + CI-CD (+ resumo IaC/Observabilidade)'
            },
            { id: 'h2', html: '<strong>Bloco 2 ·</strong> 15q Observabilidade + IaC + Containers (TCs 2024–26).', relatedSyncKey: 'devops-iac-obs' }
          ]
        },
        {
          id: 'dia-25',
          blockLabel: 'Bloco 25',
          topicTitle: 'Metodologias Ágeis (Drive 04) + Arquitetura, DDD & Eventos (Drive 07.01/04/05)',
          type: 'normal',
          workItems: [
            {
              id: 'w1',
              html: '30q <em>Fast-Track Ágil</em> FCC: <strong>Scrum, Kanban e Extreme Programming (XP)</strong> + Requisitos (RF/RNF, Histórias, Casos de Uso).',
              syncKey: 'engsw-agil-req',
              driveRef: '04. Metodologias Ágeis > 01. Scrum · 02. Kanban · 03. XP - Teoria.pdf'
            },
            { id: 'w2', html: '10q Port. FCC (Vozes + Concordância + Vírgula)' }
          ],
          homeItems: [
            {
              id: 'h1',
              html: '<strong>Bloco único · Arquitetura de Software, DDD & Eventos:</strong> <strong>Arquitetura de Software</strong> (Camadas/SOA/Microsserviços), <strong>Domain Driven Design (DDD)</strong>, <strong>Arquitetura Orientada a Eventos</strong>, SOLID e Design Patterns GoF.',
              syncKey: 'engsw-arq-gof',
              driveRef: '07. Eng. de Software > 01. Arquitetura · 04. DDD · 05. Arq. Orientada a Eventos'
            }
          ]
        },
        {
          id: 'dia-26',
          blockLabel: 'Bloco 26',
          topicTitle: 'DESCANSO ESTRATÉGICO · Pausa de Recarga Mental #2',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<span class="highlight-green">PAUSA ESTRATÉGICA:</span> Última recarga antes da reta final decisiva.' }
          ],
          homeItems: [
            { id: 'h1', html: '<em>(Opcional: 20 min leves de Caderno de Erros).</em>' }
          ]
        },
        {
          id: 'dia-27',
          blockLabel: 'Bloco 27',
          topicTitle: 'Bloco Estendido: Testes & BPM/BPMN (Drive 07.02/06) + Inglês Técnico & CG',
          type: 'weekend',
          workItems: [
            {
              id: 'w1',
              html: '<strong>Bloco Manhã (Fast-Track):</strong> Estudar <strong>Testes de Software</strong> e <strong>BPM/BPMN</strong> nos PDFs do Drive + 30q Eng. SW FCC (Testes unitário/integração/regressão/carga, Qualidade, Refatoração).',
              syncKey: 'engsw-testes-uml',
              driveRef: '07. Eng. de Software > 02. Testes de Software + 06. BPM e BPMN - Teoria.pdf'
            },
            { id: 'w2', html: '<strong>20q UML e BPM/BPMN FCC</strong>' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Bloco Tarde · Inglês Técnico (2q×2):</strong> 20q cronometradas de leitura técnica.', syncKey: 'ingles-tecnico' },
            { id: 'h2', html: '20q CG FCC (10 Interpretação longa + 10 Mat/RLM).' }
          ]
        },
        {
          id: 'dia-28',
          blockLabel: 'Bloco 28',
          topicTitle: 'SIMULADO 4 COMPLETO + ESTUDO DE CASO #4 + Diagnóstico',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO 4 COMPLETO (4h30min reais!):</span> 70q no peso exato TCE-GO (25 CG + 45 CE) + <strong>ESTUDO DE CASO #4</strong> (<em>Modernização Legado → DDD/Eventos/Web Services + Docker/K8s/CI-CD + Oracle/MongoDB</em>).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Correção e Diagnóstico (1h30):</strong> Calcular nota por disciplina e listar suas <strong>3 piores matérias (&lt;65%)</strong> na aba Simulados para ataque cirúrgico na Fase 3.' }
          ]
        }
      ]
    },

    {
      id: 'fase-3',
      title: 'FASE 3 — Alta Velocidade em Questões FCC/TCs + Ataque às Lacunas',
      range: 'Blocos 29 a 35',
      workColTitle: 'No Trabalho — Baterias Dirigidas QConcursos',
      homeColTitle: 'Em Casa — Revisão Ativa & Lei Seca',
      days: [
        {
          id: 'dia-29',
          blockLabel: 'Bloco 29',
          topicTitle: 'Bateria Programação & Web Services (5q×2) + Revisão IA Generativa & RAG',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>35q Bloco 5q×2 #1 — Programação & Web Services</strong> (FCC 22–26: Java, Python, JS, Git, Web Services/REST, OAuth/JWT, ED)' },
            { id: 'w2', html: '12q Port. FCC (Caderno de Erros)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · IA Generativa, Ética & RAG (4q×2):</strong> revisar destaques dos PDFs 03.03, 03.04 e 03.05 (LLMs, Prompts, RAG, Agentes/MCP, Ética).' },
            { id: 'h2', html: 'Revisão dos erros de Programação.' }
          ]
        },
        {
          id: 'dia-30',
          blockLabel: 'Bloco 30',
          topicTitle: 'Bateria Redes (DNS/VLAN), SO & Nuvem (5q×2) + Revisão Leg. de TI (pt. 1)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>35q Bloco 5q×2 #2 — SO, Redes e Nuvem</strong> (DNS, VLAN, TCP/IP, Comandos Linux, PowerShell/AD, Cloud/Serverless)' },
            { id: 'w2', html: '12q Mat/RLM FCC (Caderno de Erros)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Leg. de TI (4q×2):</strong> reler grifos da <strong>LGPD + Marco Civil + RA 17/2024 (PSI) + RA 14/2025 (DTI)</strong>.' },
            { id: 'h2', html: 'Revisão dos erros de Redes/SO/Cloud.' }
          ]
        },
        {
          id: 'dia-31',
          blockLabel: 'Bloco 31',
          topicTitle: 'Bateria Dados/BI/Big Data & IA/ML (5q×2) + Revisão Leg. de TI (pt. 2)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>35q Bloco 5q×2 #3 — IA, Ciência de Dados, BI & Big Data</strong> (ML, Mineração, NLP, Visão Comp., Data Lake, Pipeline, Governança de Dados)' },
            { id: 'w2', html: '12q Port. FCC (Interpretação + Reescrita + Conectivos)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Leg. de TI (4q×2):</strong> reler <strong>RN 13/2016 (CETI), RA 14/2024 (PGO), PDTI 2025–2026 e LC 205/2025</strong>.' },
            { id: 'h2', html: 'Revisão dos erros de IA/Dados/BI.' }
          ]
        },
        {
          id: 'dia-32',
          blockLabel: 'Bloco 32',
          topicTitle: 'Bateria Segurança (11 PDFs) + BD/Oracle/MongoDB + Revisão Leg. Inst. (pt. 1)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q Segurança da Info</strong> (ISO 27001/02/05, Continuidade, Incidentes, IAM/Zero Trust, Firewall, OWASP, Forense)' },
            { id: 'w2', html: '<strong>20q Banco de Dados</strong> (Modelagem, Normalização, SQL Avançado, ACID, Oracle, NoSQL/CAP, MongoDB) + 12q Mat/RLM FCC' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Leg. Institucional (5q×1): CF/88 (70–75 e 37–41) + CE-GO + Lei Orgânica 16.168/2007</strong> (prazos, competências, quóruns).' },
            { id: 'h2', html: 'Revisão dos erros de Segurança e Banco de Dados.' }
          ]
        },
        {
          id: 'dia-33',
          blockLabel: 'Bloco 33',
          topicTitle: 'Bateria Governança + Eng. SW/Ágil/DevOps + Revisão Leg. Inst. (pt. 2)',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '<strong>25q Governança de TI</strong> (COBIT 2019, ITIL v4, PMBOK 7, Lei 14.133/TIC, Serviços Públicos Digitais)' },
            { id: 'w2', html: '<strong>20q Eng. SW + Ágil + DevOps</strong> (Scrum/Kanban/XP, DDD, Eventos, Testes, BPMN, Docker/K8s/Podman) + 12q Port. FCC' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Ativa · Leg. Institucional: Regimento Interno 22/2008 + Lei 20.756/2020 + RA 24/2024 (IA) + RN 5/2024 (LGPD)</strong>.' },
            { id: 'h2', html: 'Revisão dos erros de Governança, Eng. SW e DevOps.' }
          ]
        },
        {
          id: 'dia-34',
          blockLabel: 'Bloco 34',
          topicTitle: 'Ataque Cirúrgico (3 Piores Matérias) + Esqueleto-Coringa Discursiva',
          type: 'weekend',
          workItems: [
            { id: 'w1', html: '<strong>Bloco Manhã (Ataque Cirúrgico): 60q filtradas EXCLUSIVAMENTE nas suas 3 piores disciplinas do Simulado 4</strong>' },
            { id: 'w2', html: '15q Inglês Técnico (20 min)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Bloco Tarde · Lacunas:</strong> Fechar lacunas das questões do ataque cirúrgico (consultando os PDFs do Drive).' },
            { id: 'h2', html: '<strong>Revisão Discursiva:</strong> Revisar os 4 Estudos de Caso manuscritos montando seu <em>esqueleto-coringa FCC</em> (Introdução direta → Resposta item a item com normas → Fechamento).' }
          ]
        },
        {
          id: 'dia-35',
          blockLabel: 'Bloco 35',
          topicTitle: 'SIMULADO FINAL GERAL + Consolidação do Caderno de Erros',
          type: 'simulado',
          workItems: [
            { id: 'w1', html: '<span class="highlight-amber">SIMULADO FINAL GERAL (4h30min reais!):</span> 70q (25 CG + 45 CE no peso real) + <strong>1 Estudo de Caso inédito</strong> (sem celular, folha de respostas!).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Correção Final (1h30):</strong> Consolidar o <strong>Caderno de Erros definitivo</strong> para a Semana de Ouro.' }
          ]
        }
      ]
    },

    {
      id: 'fase-4',
      title: 'FASE 4 — Semana de Ouro: Memória de Curto Prazo, Lei Seca e Confiança',
      range: 'Blocos 36 a 41 + Prova',
      workColTitle: 'No Trabalho — "Questões que Errei" + CG FCC',
      homeColTitle: 'Em Casa — Revisão Curva A',
      days: [
        {
          id: 'dia-36',
          blockLabel: 'Bloco 36',
          topicTitle: 'Revisão Curva A: Legislação de TI + Legislação Institucional',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (Leg. TI + Leg. Institucional)' },
            { id: 'w2', html: '15q Port. FCC (TCE-GO 22 / TJ-CE 26)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Leg. de TI:</strong> LGPD + Marco Civil + 6 normativos TCE-GO.' },
            { id: 'h2', html: '<strong>Revisão Curva A · Leg. Institucional:</strong> CF 70–75, CE-GO, Lei 16.168/07, RI 22/08, Lei 20.756/20, RA 24/24, RN 5/24.' }
          ]
        },
        {
          id: 'dia-37',
          blockLabel: 'Bloco 37',
          topicTitle: 'Revisão Curva A: Governança de TI + Segurança da Informação',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (Governança + Segurança)' },
            { id: 'w2', html: '15q Mat/RLM FCC (Aritmética/Porcentagem/Lógica)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Governança:</strong> COBIT 2019, ITIL v4, PMBOK 7 (Infográfico), Lei 14.133/TIC, Serviços Públicos Digitais.' },
            { id: 'h2', html: '<strong>Revisão Curva A · Segurança:</strong> ISO 27001/02/05, Continuidade, Incidentes, IAM/Zero Trust, Firewall, OWASP, Forense.' }
          ]
        },
        {
          id: 'dia-38',
          blockLabel: 'Bloco 38',
          topicTitle: 'Revisão Curva A: Dados/BI/Big Data + Ciência de Dados, IA & RAG',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (IA/ML + Dados/BI/Big Data)' },
            { id: 'w2', html: '15q Port. FCC (Verbos, Concordância, Conectivos, Vírgula)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Dados/BI/Big Data:</strong> BI, Data Lake, Big Data, Mineração, Governança, Dados Abertos, Pipeline.' },
            { id: 'h2', html: '<strong>Revisão Curva A · IA/ML:</strong> ML, NLP, Visão Comp., IA Generativa, Ética na IA e RAG.' }
          ]
        },
        {
          id: 'dia-39',
          blockLabel: 'Bloco 39',
          topicTitle: 'Revisão Curva A: Redes/SO/Cloud + Banco de Dados & SGBDs',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '20q Erros (Redes/SO/Cloud + BD/Oracle/MongoDB)' },
            { id: 'w2', html: '15q Mat/RLM FCC (Associações, Sequências, Regra de Três)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Revisão Curva A · Redes/SO/Cloud:</strong> DNS, VLAN, TCP/IP, Linux/AD, Computação em Nuvem.' },
            { id: 'h2', html: '<strong>Revisão Curva A · BD & SGBDs:</strong> Modelagem/Normalização, SQL Avançado, ACID, Oracle, NoSQL/CAP e MongoDB.' }
          ]
        },
        {
          id: 'dia-40',
          blockLabel: 'Bloco 40',
          topicTitle: 'Fechamento Expresso: Programação + Ágil/Eng. SW + DevOps + 30 Erros Críticos',
          type: 'normal',
          workItems: [
            { id: 'w1', html: '25q Erros (Programação + Ágil/Eng. SW + DevOps)' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>Fechamento expresso:</strong> Java/Python/JS/Git, Scrum/Kanban/XP, Arquitetura/DDD/Eventos/Web Services/Testes/BPMN, Docker/K8s/Podman/CI-CD.' },
            { id: 'h2', html: 'Revisar os <strong>30 erros mais críticos</strong> + checklist Discursiva.' }
          ]
        },
        {
          id: 'dia-41',
          blockLabel: 'Bloco 41',
          topicTitle: 'Véspera: Tabelas de Decoreba Curta + Descanso Total',
          type: 'rest',
          workItems: [
            { id: 'w1', html: '<strong>Manhã (máx. 2h leves):</strong> Só tabelas de decoreba curta (prazos Lei 16.168/RI/LGPD/Marco Civil, siglas COBIT/ITIL/PMBOK 7, portas TCP/UDP, comandos Linux, lista OWASP).' }
          ],
          homeItems: [
            { id: 'h1', html: '<strong>DESCANSO TOTAL tarde e noite:</strong> separar documento, caneta preta transparente, checar local de prova em Goiânia, hidratar e dormir 8h.' }
          ]
        },
        {
          id: 'prova',
          blockLabel: '★ PROVA',
          topicTitle: 'Estratégia de Prova — Gestão Exata das 4h30min',
          type: 'exam',
          workItems: [
            { id: 'w1', html: '(1) Ler enunciado do Estudo de Caso <strong>(5 min)</strong>' },
            { id: 'w2', html: '(2) <strong>Conhecimentos Específicos 45q × Peso 2</strong> com mente fresca <strong>(1h45)</strong>' },
            { id: 'w3', html: '(3) <strong>Conhecimentos Gerais 25q × Peso 1 (55 min)</strong>' }
          ],
          homeItems: [
            { id: 'h1', html: '(4) <strong>Estudo de Caso</strong> rascunho + definitivo no limite de linhas <strong>(1h15)</strong>' },
            { id: 'h2', html: '(5) Gabarito com dupla conferência <strong>(30 min)</strong>' }
          ]
        }
      ]
    }
  ]
};
