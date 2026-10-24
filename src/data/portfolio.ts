// Portfolio content grounded in Sankalp Singh's supplied AI/ML and Data Analyst resumes.
export const personal = {
  name: 'Sankalp Singh',
  role: ['AI/ML Engineer', 'Full-Stack Python Developer', 'Data Analyst', 'GenAI Builder'],
  tagline: 'Building intelligent systems that turn data into decisions.',
  about: 'I’m an AI/ML Engineer and Full-Stack Python Developer based in Nagpur, India. I build practical AI systems, automated data workflows, and interactive applications—combining Python, SQL, machine learning, APIs, and business intelligence to make complex information useful.',
  location: 'Nagpur, India',
  email: 'sankalpwork880@gmail.com',
  linkedin: 'https://linkedin.com/in/sankalp-singh-48670b21a/',
  github: 'https://github.com/sankalpg007',
  resumeUrl: '/Sankalp_Singh_Resume.pdf',
};

export const stats = [
  { label: 'Records processed', value: 50000, suffix: '+' },
  { label: 'Manual work reduced', value: 40, suffix: '%' },
  { label: 'Query latency reduced', value: 30, suffix: '%' },
  { label: 'Featured projects', value: 3, suffix: '' },
];

export const skills = {
  programming: [
    { name: 'Python', level: 90 }, { name: 'SQL', level: 88 }, { name: 'REST APIs · FastAPI · Flask', level: 82 }, { name: 'JavaScript · HTML · CSS', level: 70 },
  ],
  analytics: [
    { name: 'Pandas & NumPy', level: 90 }, { name: 'EDA & Data Cleaning', level: 90 }, { name: 'Statistical Analysis', level: 78 }, { name: 'Matplotlib & Seaborn', level: 82 },
  ],
  mlai: [
    { name: 'Agentic AI & RAG', level: 82 }, { name: 'LangChain & Prompt Engineering', level: 80 }, { name: 'Scikit-learn', level: 82 }, { name: 'Local LLMs · TinyLlama', level: 78 },
  ],
  bi: [
    { name: 'Power BI · DAX', level: 88 }, { name: 'Power Query & Data Modeling', level: 85 }, { name: 'Tableau', level: 76 }, { name: 'Advanced Excel · VBA', level: 82 },
  ],
  tools: ['PostgreSQL', 'MySQL', 'FAISS', 'ChromaDB', 'MongoDB', 'Streamlit', 'Git & GitHub', 'Docker basics', 'Render', 'AWS/Azure fundamentals', 'Jupyter', 'PyCharm'],
  soft: ['Team Leadership', 'Communication', 'Problem Solving', 'Cross-functional Collaboration'],
};

export const experience = [
  {
    role: 'AI/ML Developer', company: 'ABSynergy', period: 'July 2026 – Present', type: 'Professional Experience', icon: '✳', color: '#7C6CFF',
    bullets: [
      'Architect and implement intelligent AI/ML features, automation workflows, and digital solutions across company platforms.',
      'Build and maintain RESTful APIs, backend services, and SQL/JSON data flows connecting user interfaces.',
      'Engineer reusable Python components and optimize execution logic for platform performance.',
      'Collaborate with technical teams to turn business requirements into production-ready software and documentation.',
    ],
  },
  {
    role: 'Data Analyst / Python Intern', company: 'SS Infotech', period: 'June 2025 – June 2026', type: 'Internship · BI & Analytics', icon: '▥', color: '#12C7F5',
    bullets: [
      'Built Python and SQL workflows to clean, transform, and analyze datasets exceeding 50,000 records.',
      'Reduced manual processing turnaround time by 40% through automated data workflows.',
      'Optimized SQL queries and data access layers, reducing reporting/query latency by 30%.',
      'Supported analytics summaries and BI dashboards with engineering teams and stakeholders.',
    ],
  },
];

export const education = [
  { degree: 'Master of Computer Applications (MCA)', institution: 'Ramdeobaba University', location: 'Nagpur, India', period: 'Aug 2024 – May 2026', icon: '🎓', color: '#12C7F5', status: 'Completed' },
  { degree: 'Bachelor of Computer Applications (BCA)', institution: 'Dr. S.C. Gulhane Prerna College', location: 'Nagpur, India', period: 'Sept 2021 – May 2024', icon: '◈', color: '#7C6CFF', status: 'Completed' },
];

export const projects = [
  {
    id: 1, title: 'Autonomous Agentic Memory Assistant', subtitle: 'Local-first conversational AI',
    description: 'An AI assistant that retains useful context between turns and retrieves semantically relevant memories while running local LLM inference.',
    longDescription: 'Designed an agentic memory workflow with persistent memory and semantic context injection. Integrated TinyLlama local inference with FAISS vector retrieval to avoid external inference API costs. The Streamlit interface supports multi-turn sessions, conversation-history inspection, and dynamic state resets.',
    tech: ['Python', 'LangChain', 'TinyLlama', 'FAISS', 'REST APIs', 'Streamlit'], category: 'ai',
    metrics: [{ label: 'Response relevance', value: '~35% lift' }, { label: 'Latency', value: '~25% lower' }, { label: 'Interactions', value: '100+ / session' }],
    features: ['Persistent conversational memory', 'Semantic vector retrieval with FAISS', 'Local LLM inference', 'Multi-turn session tracking', 'Conversation history and reset controls'],
     github: 'https://github.com/sankalpg007',
demo: 'https://agenticmemoryassistant-aitnbhngopfsirb3jmgekk.streamlit.app/', color: '#7C6CFF', icon: '◉', featured: true, visual: 'memory', number: '01',
  },
  {
    id: 2, title: 'AI Financial Expense Analyzer', subtitle: 'Machine learning + financial insights',
    description: 'A full-stack financial analytics application that ingests multi-format expense data, classifies transactions, and turns raw records into actionable dashboards.',
    longDescription: 'Built an end-to-end pipeline for more than 10,000 multi-format financial records, from ingestion and validation to preprocessing, classification, and interactive reporting. The resume reports approximately 30% improvement in categorization accuracy and a 40% improvement in decision-making speed after deployment.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'REST APIs', 'Streamlit', 'Data Visualization'], category: 'ml',
    metrics: [{ label: 'Records', value: '10K+' }, { label: 'Categorization', value: '~30% better' }, { label: 'Decision speed', value: '~40% faster' }],
    features: ['CSV and spreadsheet ingestion', 'Data validation and preprocessing', 'Expense classification pipeline', 'Trend analysis and visual dashboards', 'Cloud deployment on Render'],
    github: 'https://github.com/sankalpg007',
demo: 'https://aifinancialexpenseanalyzer-mfamxldfiyfgz6npwx7foh.streamlit.app/', color: '#13C7F5', icon: '▥', featured: true, visual: 'finance', number: '02',
  },
  {
    id: 3, title: 'Enterprise BI & Data Automation', subtitle: 'Tech Mahindra collaboration',
    description: 'An analytics and reporting workflow that standardizes operational data and supports reliable self-service dashboards for business stakeholders.',
    longDescription: 'Consolidated and standardized operational data into star-schema models using SQL and Power Query. Developed complex SQL queries and DAX measures for self-service dashboards, and automated data-validation checks to improve reporting consistency and reduce manual interaction time.',
    tech: ['Advanced SQL', 'Power BI', 'DAX', 'Power Query', 'Excel', 'Star Schema'], category: 'bi',
    metrics: [{ label: 'Manual reporting', value: '40% less' }, { label: 'Data model', value: 'Star schema' }, { label: 'Focus', value: 'Self-service BI' }],
    features: ['Data cleaning and standardization', 'SQL and Power Query transformations', 'Custom DAX measures', 'Executive KPI scorecards', 'Automated data validation'],
    github: 'https://github.com/sankalpg007', demo: null, color: '#F4C64E', icon: '▤', featured: true, visual: 'bi', number: '03',
  },
];

export const certifications = [
  { name: 'Python for Data Science, AI & Development', issuer: 'IBM / Coursera', icon: '🐍', color: '#7C6CFF' },
  { name: 'Databases and SQL for Data Science with Python', issuer: 'IBM / Coursera', icon: '⌘', color: '#12C7F5' },
  { name: 'Machine Learning with Apache Spark', issuer: 'IBM / Coursera', icon: '✳', color: '#F4C64E' },
  { name: 'IBM Data Analyst / Data Engineering', issuer: 'IBM', icon: '▥', color: '#12C7F5' },
  { name: 'SAP Business Analyst', issuer: 'SAP', icon: '◇', color: '#7C6CFF' },
];

export const leadership = [
  { role: 'Hackathon Team Lead', org: '6-person project team', institution: 'Functional software prototype', icon: '⚡', color: '#7C6CFF', desc: 'Led a six-person team to plan, coordinate, and build a working software prototype.' },
  { role: 'Vice President', org: 'MCA Department', institution: 'Ramdeobaba University', icon: '◈', color: '#12C7F5', desc: 'Supported student representation, departmental initiatives, and collaborative academic activities.' },
  { role: 'Active Member', org: 'Google Developer Student Club', institution: 'Developer community', icon: '◎', color: '#F4C64E', desc: 'Participated in developer learning, technical activities, and community events.' },
];
