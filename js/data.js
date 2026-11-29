/* data.js: única fonte de conteúdo. Edite aqui; nada de texto fica espalhado no HTML. */
window.PORTFOLIO = {
  profile: {
    name: 'Erick Daniel', role: 'Analista de Dados', email: 'erickd8887@gmail.com',
    linkedin: 'https://www.linkedin.com/in/erickdan/', github: 'https://github.com/erickdan1',
    cv: 'anexos/Curriculo_Erick_Daniel.pdf'
  },
  focuses: [
    { id: 'all', label: 'Visão geral' },
    { id: 'eng', label: 'Engenharia & Escala' },
    { id: 'risk', label: 'Qualidade & Risco' },
    { id: 'ds', label: 'Ciência de Dados' }
  ],
  projects: [
    { id: 'signal', icon: 'chat', title: 'Signal: narrativas de LLMs sobre mercados de predição', meta: 'TCC · CIn/UFPE', tags: ['ds', 'risk'],
      badges: ['Avaliação por rubrica', 'Autorrevisão'], stack: ['Python', 'LLMs'],
      problem: 'Movimentos de probabilidade são difíceis de interpretar, e narrativas de LLMs atribuem causalidade sem respaldo. Decisão: separar o que o dado mostra do que ele não prova, e medir isso.',
      arch: ['Contratos do Polymarket', 'z-score móvel', 'Cascata de 4 LLMs', 'Autorrevisão de causalidade', 'Rubrica de 4 dimensões em 51 eventos'],
      link: 'https://repositorio.ufpe.br/handle/123456789/70357', linkLabel: 'Ler o TCC (repositório da UFPE)' },
    { id: 'norm', icon: 'eng', title: 'Normalização de bases heterogêneas', meta: 'Cenário anonimizado · sem dados reais', tags: ['eng', 'risk'],
      badges: ['Validação de esquema', 'Deduplicação'], stack: ['Python', 'PySpark', 'Databricks', 'KNIME'],
      problem: 'Fontes com layouts e cabeçalhos diferentes por migração de sistema ou por empresa de um mesmo grupo, em vários formatos. Decisão: padronizar na entrada, antes de qualquer análise.',
      arch: ['Ingestão multiformato (Excel, TXT, XML, PDF)', 'Mapeamento de cabeçalhos', 'Validação de esquema', 'Deduplicação', 'Base padronizada'] },
    { id: 'seg', icon: 'ds', title: 'Gastos da Seguridade Social, 2019-2021', meta: 'Python · Dashboard', tags: ['ds'],
      badges: [], stack: ['Python'],
      problem: 'Acompanhar despesas empenhadas, liquidadas e pagas em Assistência Social, Previdência Social e Saúde, por região e período.',
      arch: ['Tratamento das bases de despesa', 'Agregação por região e período', 'Dashboard em Python'],
      link: 'https://github.com/erickdan1/projeto-contabilidade', linkLabel: 'Ver repositório' },
    { id: 'seg', icon: 'ds', title: ' Emissão global de CO2', meta: 'Power BI · Dashboard', tags: ['ds'],
      badges: [], stack: ['Python'],
      problem: 'Propósito de analisar uma série de dados e após trata-los minuciosamente, seleciona-los de maneira que proporcione visualizações e consultas em diferentes niveis que possam auxiliar na tomada de decisões.',
      arch: ['Tratamento das bases', 'Analise Exploratória', 'Dashboard em Power BI'],
      link: 'https://github.com/erickdan1/Impactos_Globais_do_CO2', linkLabel: 'Ver repositório' },
    { id: 'api', icon: 'code', title: 'API de venda de ingressos', meta: 'Backend · API REST', tags: ['eng'],
      badges: [], stack: [],
      problem: 'API REST para um fluxo de venda de ingressos.',
      arch: ['Endpoints REST', 'Versionamento com Gitflow'],
      link: 'https://github.com/erickdan1/api-venda-de-ingresso', linkLabel: 'Ver repositório' },
    { id: 'android', icon: 'code', title: 'App de tracking de treinos', meta: 'Kotlin · Android', tags: ['eng'],
      badges: [], stack: ['Kotlin'],
      problem: 'Aprender desenvolvimento Android na prática, incluindo wearables, construindo um app de monitoramento de musculação.',
      arch: ['Kotlin puro', 'Android Studio', 'Estudo de wearables (smartwatches)'],
      link: 'https://github.com/erickdan1/kotlin-app-p3', linkLabel: 'Ver repositório' },
    { id: 'visao-computacional', icon: 'eye', title: 'App com Visão Computacional', meta: 'Visão computacional · Python', tags: ['ds', 'eng'],
      badges: [], stack: ['Python', 'OpenCV', 'Roboflow'],
      problem: 'Projeto que utiliza visão computacional com Python e modelos de IA da Roboflow para agilizar e otimizar o processo de envio de pacotes, abordando questões de insatisfação dos clientes.',
      arch: ['Python', 'Roboflow', 'OpenCV'],
      link: 'https://github.com/erickdan1/computer-vision-package-detection', linkLabel: 'Ver repositório' } 
  ],
  skills: [
    { title: 'Integração e qualidade de dados', icon: 'eng',
      text: 'Padronizo fontes com layouts diferentes em um modelo comum, valido formato e integridade, isolo as exceções e reconcilio contagem e total contra um controle.',
      note: 'Experiência com bases de centenas de milhões de linhas.',
      tools: ['Python', 'PySpark', 'Databricks', 'KNIME', 'SQL', 'Excel avançado'], proofs: ['norm', 'lab'] },
    { title: 'Análise e dashboards', icon: 'ds',
      text: 'Transformo bases tratadas em painéis e análises regionais e temporais, com métricas definidas e documentadas.',
      tools: ['Power BI', 'Python', 'Tableau'], proofs: ['seg'] },
    { title: 'Ciência de dados e IA aplicada', icon: 'chat',
      text: 'Modelagem com CRISP-DM e scikit-learn, LLMs por API, Hugging Face, agentes e visão computacional, com avaliação de confiabilidade. Também exploro aprendizado de máquina quântico.',
      tools: ['scikit-learn', 'CRISP-DM', 'LLMs', 'Hugging Face', 'Agentes', 'OpenCV', 'Qiskit', 'PennyLane'], proofs: ['signal', 'visao-computacional'] },
    { title: 'Desenvolvimento e backend', icon: 'code',
      text: 'APIs REST, aplicativo Android e versionamento com Gitflow em projetos colaborativos.',
      tools: ['FastAPI', 'Node.js/TypeScript', 'PostgreSQL', 'Kotlin', 'Java', 'HTML/CSS/JS', 'Gitflow'], proofs: ['api', 'android'] }
  ],
  timeline: [
    { when: '2025 - hoje', title: 'Analista de Dados', text: 'Integração, tratamento e validação de dados corporativos de múltiplas fontes, em escala de centenas de milhões de linhas.' },
    { when: '2022 - 2026', title: 'Bacharelado em Sistemas de Informação', text: 'Universidade Federal de Pernambuco (UFPE) - Centro de Informática (CIn)' },
    { when: '2023 - 2024', title: 'Monitor de Lógica para Computação', text: 'Aulas, elaboração e correção de avaliações.' }
  ],
  services: [
    ['Consolidação e normalização de dados', 'Base única e documentada a partir de planilhas e sistemas diferentes, com checagens de consistência.', 'eng'],
    ['Dashboards', 'Painéis em Power BI, Tableau ou Python, com métricas definidas e documentadas.', 'ds'],
    ['Automação de rotinas de dados', 'Fluxos em Python ou KNIME que substituem tarefas manuais e repetitivas.', 'gear'],
    ['APIs e backends de dados', 'APIs REST em FastAPI ou Node/TypeScript, versionadas e documentadas.', 'code'],
    ['Protótipos com LLMs', 'Protótipo com APIs e agentes e relatório de avaliação de confiabilidade.', 'chat']
  ]
};
