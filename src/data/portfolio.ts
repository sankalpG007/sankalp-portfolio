// src/data/portfolio.ts
// All portfolio content in one place for easy updates

export const personal = {
  name: 'Sankalp Singh',
  role: ['AI/ML Engineer', 'Data Analyst', 'ML Developer', 'Analytics Engineer', 'AI Enthusiast'],
  tagline: 'Building intelligent systems that turn data into decisions.',
  about: `I'm an aspiring AI/ML Engineer and Data Analyst passionate about building intelligent systems, 
    data analytics dashboards, and machine learning solutions. I specialize in Python, SQL, Power BI, 
    and modern AI tooling — turning raw data into meaningful, decision-driving insights. 
    Currently pursuing my MCA at Ramdeobaba University, Nagpur, while working at SS Infotech as a Data Analyst.`,
  location: 'Nagpur, India',
  email: 'sankalpwork880@gmail.com',
  linkedin: 'https://linkedin.com/in/sankalp-singh-48670b21a/',
  github: 'https://github.com/sankalpg007',
  resumeUrl: '/Sankalp_Singh_Resume.pdf',
};

export const stats = [
  { label: 'Records Processed', value: 50000, suffix: '+' },
  { label: 'Projects Delivered', value: 4, suffix: '+' },
  { label: 'Certifications', value: 8, suffix: '' },
  { label: 'Efficiency Gain', value: 40, suffix: '%' },
];

export const skills = {
  programming: [
    { name: 'Machine Learning', level: 75 },
    { name: 'Data Analysis', level: 65 },
    { name: 'Python', level: 88 },
    { name: 'SQL', level: 85 },
    { name: 'Django', level: 72 },
    { name: 'HTML/CSS/JS', level: 65 },
  ],
  analytics: [
    { name: 'Pandas & NumPy', level: 90 },
    { name: 'Data Visualization', level: 85 },
    { name: 'EDA & Cleaning', level: 88 },
    { name: 'Matplotlib/Seaborn', level: 82 },
  ],
  mlai: [
    { name: 'Machine Learning', level: 80 },
    { name: 'LLM Integration', level: 75 },
    { name: 'Agentic AI', level: 70 },
    { name: 'NLP Basics', level: 68 },
    { name: 'Streamlit', level: 85 },
  ],
  bi: [
    { name: 'Power BI', level: 88 },
    { name: 'DAX & Power Query', level: 82 },
    { name: 'Tableau', level: 75 },
    { name: 'Excel (Advanced)', level: 85 },
  ],
  tools: ['VS Code', 'Jupyter Notebook', 'PyCharm', 'Git & GitHub', 'Google Colab', 'Postman'],
  soft: ['Team Leadership', 'Communication', 'Problem Solving', 'Collaboration', 'Rapport Building'],
};

export const experience = [
  {
    role: 'Data Analyst',
    company: 'SS Infotech',
    period: 'June 2025 – Present',
    type: 'Full-time',
    icon: '📊',
    color: '#6C63FF',
    bullets: [
      'Data cleaning and transformation on 50,000+ record datasets',
      'EDA using Excel, SQL, and Power BI for business insights',
      'Developed interactive KPI monitoring dashboards',
      'SQL query optimization for improved reporting performance',
      'Automated workflows that reduced manual reporting effort by 40%',
    ],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Ramdeobaba University',
    location: 'Nagpur',
    period: 'Aug 2024 – Present',
    icon: '🎓',
    color: '#00D4FF',
    status: 'In Progress',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Dr SC Gulhane Prerna College',
    location: 'Nagpur',
    period: 'Sept 2021 – May 2024',
    icon: '📚',
    color: '#8B5CF6',
    status: 'Completed',
  },
];

export const projects = [
  {
    id: 1,
    title: 'AI Financial Expense Analyzer',
    subtitle: 'Intelligent Financial Analytics Platform',
    description: 'A machine learning-powered expense analysis platform that ingests CSV/Excel financial data, applies predictive modeling, and surfaces intelligent insights through an interactive Streamlit dashboard.',
    longDescription: `Built a full-stack ML application that enables users to upload financial records and receive 
      AI-driven expense predictions, anomaly detection, and data-driven budgeting insights. 
      Implemented feature engineering pipelines that improved model accuracy significantly, 
      and designed an intuitive Streamlit frontend for non-technical stakeholders.`,
    tech: ['Python', 'Machine Learning', 'Streamlit', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    category: 'ml',
    metrics: [
      { label: 'Records Processed', value: '10K+' },
      { label: 'Decision Efficiency', value: '+40%' },
      { label: 'Model Performance', value: '+30%' },
    ],
    features: ['Expense prediction ML model', 'Interactive data visualizations', 'CSV/Excel upload pipeline', 'Financial analytics dashboard', 'Anomaly detection'],
    github: 'https://github.com/sankalpg007',
    demo: null,
    color: '#6C63FF',
    icon: '💰',
    featured: true,
  },
  {
    id: 2,
    title: 'Agentic Memory Assistant',
    subtitle: 'Local LLM-Powered Conversational AI',
    description: 'A privacy-first conversational AI assistant with persistent memory and context tracking, built on local LLMs — zero cloud dependency, 100% cost-free operation.',
    longDescription: `Developed a conversational AI system with memory persistence using local LLMs (Ollama), 
      enabling context-aware multi-turn conversations without cloud API costs. 
      Implemented memory retrieval mechanisms and session-based context tracking, 
      significantly improving response relevance across interactions.`,
    tech: ['Python', 'Streamlit', 'Local LLMs', 'Ollama', 'LangChain', 'Vector DB'],
    category: 'ai',
    metrics: [
      { label: 'Interactions/Session', value: '100+' },
      { label: 'Operational Cost', value: '0%' },
      { label: 'Response Relevance', value: '+35%' },
    ],
    features: ['Memory-persistent conversations', 'Local LLM integration (Ollama)', 'Context tracking engine', 'Chat history management', 'Zero API cost'],
    github: 'https://github.com/sankalpg007',
    demo: null,
    color: '#00D4FF',
    icon: '🤖',
    featured: true,
  },
  {
    id: 3,
    title: 'Financial Risk & Credit Dashboard',
    subtitle: 'Power BI Enterprise Analytics',
    description: 'An enterprise-grade Power BI dashboard analyzing a ₹2.45B+ loan portfolio, with customer segmentation, credit risk modeling, and interactive exposure analysis for financial stakeholders.',
    longDescription: `Designed and developed a comprehensive financial analytics dashboard in Power BI 
      analyzing a large loan portfolio. Built customer segmentation models, credit risk indicators, 
      and portfolio exposure analyses using advanced DAX measures and Power Query transformations, 
      enabling data-driven decisions for financial leadership.`,
    tech: ['Power BI', 'SQL', 'Excel', 'DAX', 'Power Query', 'Data Modeling'],
    category: 'bi',
    metrics: [
      { label: 'Portfolio Analyzed', value: '₹2.45B+' },
      { label: 'Decision Speed', value: '+35%' },
      { label: 'KPIs Tracked', value: '20+' },
    ],
    features: ['Interactive KPI dashboard', 'Customer segmentation', 'Credit risk analysis', 'Portfolio exposure view', 'Executive reporting'],
    github: 'https://github.com/sankalpg007',
    demo: null,
    color: '#10B981',
    icon: '📈',
    featured: false,
  },
  {
    id: 4,
    title: 'BI & Data Automation System',
    subtitle: 'Workflow Automation & Reporting',
    description: 'An automated business intelligence pipeline that eliminates manual reporting, optimizes SQL queries, and delivers real-time interactive dashboards — reducing manual work by 40%.',
    longDescription: `Built an end-to-end data automation system combining SQL pipelines, Power BI reporting, 
      and Excel-based workflows. Designed reusable SQL scripts for data extraction, 
      automated scheduled refresh pipelines, and interactive dashboards for operational KPI monitoring, 
      dramatically reducing manual reporting overhead.`,
    tech: ['SQL', 'Power BI', 'Excel', 'Power Query', 'DAX', 'Automation'],
    category: 'bi',
    metrics: [
      { label: 'Manual Work Reduced', value: '40%' },
      { label: 'Report Speed', value: '5× faster' },
      { label: 'Dashboards Built', value: '5+' },
    ],
    features: ['Automated data pipelines', 'SQL query optimization', 'Scheduled reporting', 'Interactive dashboards', 'Workflow automation'],
    github: 'https://github.com/sankalpg007',
    demo: null,
    color: '#EC4899',
    icon: '⚙️',
    featured: false,
  },
];

export const certifications = [
  { name: 'IBM Data Analyst Professional Certificate', issuer: 'IBM / Coursera', icon: '🏅', color: '#6C63FF' },
  { name: 'IBM Data Engineering Certificate', issuer: 'IBM / Coursera', icon: '⚙️', color: '#00D4FF' },
  { name: 'Python for Data Science, AI & Development', issuer: 'IBM / Coursera', icon: '🐍', color: '#8B5CF6' },
  { name: 'Databases and SQL for Data Science', issuer: 'IBM / Coursera', icon: '🗄️', color: '#10B981' },
  { name: 'SAP Business Analyst', issuer: 'SAP', icon: '💼', color: '#F59E0B' },
  { name: 'Tableau & Data Visualization', issuer: 'Coursera', icon: '📊', color: '#EF4444' },
  { name: 'Machine Learning with Apache Spark', issuer: 'IBM / Coursera', icon: '🔥', color: '#EC4899' },
  { name: 'Excel to Power BI Certificate', issuer: 'Microsoft / Coursera', icon: '📈', color: '#6C63FF' },
];

export const leadership = [
  {
    role: 'Vice President',
    org: 'MCA Department',
    institution: 'Ramdeobaba University',
    icon: '🏛️',
    color: '#6C63FF',
    desc: 'Representing MCA students, organizing departmental events, and facilitating academic initiatives.',
  },
  {
    role: 'Hackathon Team Leader',
    org: 'Multiple Hackathons',
    institution: 'Various Venues',
    icon: '⚡',
    color: '#00D4FF',
    desc: 'Led cross-functional teams in competitive hackathons, driving rapid prototyping and AI solutions.',
  },
  {
    role: 'Volunteer',
    org: 'Rotaract Club',
    institution: 'Nagpur',
    icon: '🌍',
    color: '#10B981',
    desc: 'Active volunteer in community service initiatives and social impact programs.',
  },
  {
    role: 'Participant',
    org: 'Google Developer Student Club',
    institution: 'GDSC Chapter',
    icon: '🔴',
    color: '#F59E0B',
    desc: 'Engaged in developer workshops, tech talks, and Google technology learning sessions.',
  },
];
