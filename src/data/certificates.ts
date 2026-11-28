import { Certificate } from '../types';

export const certificatesData: Certificate[] = [
  // --- ANTHROPIC / CLAUDE ACADEMY TECHNICAL TRACK ---
  {
    id: 'claude-mcp-advanced',
    title: 'Model Context Protocol: Advanced Topics',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 21, 2026',
    pdfFileName: 'claude-academy-badge-model-context-protocol-advanced-topics.pdf',
    verificationUrl: 'https://academy.claude.com/verify/d60fd3affd627083df65fb356ab7a3aa',
    driveProofUrl: 'https://drive.google.com/file/d/1N9rKGZYUgfr9fWb2VwSkmYWLDdJpbL88/view?usp=drivesdk',
    badgeText: 'Advanced MCP Architecture & Distributed Tool Routing',
    skills: ['Model Context Protocol (MCP)', 'Server-Client Topology', 'Resource URIs', 'Tool Orchestration']
  },
  {
    id: 'claude-mcp-intro',
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-introduction-to-model-context-protocol.pdf',
    verificationUrl: 'https://academy.claude.com',
    driveProofUrl: 'https://drive.google.com/file/d/1N9rKGZYUgfr9fWb2VwSkmYWLDdJpbL88/view?usp=drivesdk',
    badgeText: 'Core MCP Primitives & Client Integrations',
    skills: ['MCP Specification', 'JSON-RPC Protocol', 'Tool Schemas', 'Context Isolation']
  },
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in Action',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-claude-code-in-action.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Autonomous CLI Workflows & Multi-File Refactoring',
    skills: ['Claude Code CLI', 'Terminal Automation', 'Agent Workflows', 'Code Refactoring']
  },
  {
    id: 'claude-code-101',
    title: 'Claude Code 101',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-claude-code-101.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Foundational Agentic Coding & Environment Hooks',
    skills: ['Developer Tooling', 'Bash Integration', 'Project Architecture', 'Git Telemetry']
  },
  {
    id: 'claude-platform-101',
    title: 'Claude Platform 101',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-claude-platform-101.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Anthropic Developer Platform & Console Management',
    skills: ['Anthropic API', 'System Prompts', 'Token Economics', 'Rate Limiting']
  },
  {
    id: 'claude-101',
    title: 'Claude 101',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-claude-101.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Core LLM Foundations & Prompt Engineering',
    skills: ['LLM Architecture', 'Chain of Thought', 'Context Windows', 'Structured Output']
  },
  {
    id: 'claude-cowork',
    title: 'Introduction to Claude Cowork',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-introduction-to-claude-cowork.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Human-in-the-Loop Collaboration Paradigms',
    skills: ['Pair Programming', 'Collaborative Intelligence', 'Design Review', 'Iterative Scaffolding']
  },
  {
    id: 'claude-tag',
    title: 'Introduction to Claude Tag',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-introduction-to-claude-tag.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Semantic Tagging & Context Filtering',
    skills: ['Semantic Metadata', 'XML Tagging Protocols', 'Information Retrieval']
  },
  {
    id: 'claude-ai-fluency-students',
    title: 'AI Fluency for Students',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-for-students.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Responsible AI Engineering & Evaluation Rigor',
    skills: ['Academic Integrity', 'Critical Evaluation', 'AI Literacy', 'Hallucination Mitigation']
  },
  {
    id: 'claude-ai-capabilities-limitations',
    title: 'AI Capabilities and Limitations',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 22, 2026',
    pdfFileName: 'claude-academy-badge-ai-capabilities-and-limitations.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Model Boundaries, Reasoning Ceilings & Failure Modes',
    skills: ['Reasoning Benchmarks', 'Edge Cases', 'Adversarial Prompting', 'Safety Filters']
  },
  {
    id: 'claude-ai-fluency-foundations',
    title: 'AI Fluency Framework Foundations',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 22, 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-framework-foundations.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Enterprise AI Strategy & Governance Architecture',
    skills: ['AI Governance', 'Cognitive Ergonomics', 'Operational Alignment']
  },
  {
    id: 'claude-enterprise-deployment',
    title: 'Deploying Claude Enterprise with Confidence',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 22, 2026',
    pdfFileName: 'claude-academy-badge-deploying-claude-enterprise-with-confidence.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Secure Enterprise Scaling, RLS & Zero Data Retention',
    skills: ['Enterprise Security', 'SOC2 / HIPAA Compliance', 'Audit Logging', 'RBAC Scaling']
  },
  {
    id: 'claude-ai-fluency-builders',
    title: 'AI Fluency for Builders',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 23, 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-for-builders.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Hands-on AI Prototyping, Prompt Workflows & Technical Application',
    skills: ['AI Prototyping', 'Prompt Workflows', 'Claude Builder Kit', 'Agentic Workflows']
  },
  {
    id: 'claude-ai-fluency-creative-work',
    title: 'AI Fluency for Creative Work',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 23, 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-for-creative-work.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Creative Generation, Iterative Brainstorming & Multimedia Scaffolding',
    skills: ['Creative Generation', 'Iterative Brainstorming', 'Design Scaffolding', 'Content Workflows']
  },
  {
    id: 'claude-building-human-agent-teams',
    title: 'Building Effective Human-Agent Teams',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 23, 2026',
    pdfFileName: 'claude-academy-badge-building-effective-human-agent-teams.pdf',
    verificationUrl: 'https://academy.claude.com',
    badgeText: 'Collaborative Multi-Agent Paradigms, Oversight Patterns & Team Orchestration',
    skills: ['Human-in-the-Loop', 'Multi-Agent Collaboration', 'Delegation Architecture', 'Team Dynamics']
  },
  {
    id: 'claude-building-with-claude-api',
    title: 'Building with the Claude API',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 24, 2026',
    pdfFileName: 'claude-academy-badge-building-with-the-claude-api.pdf',
    verificationUrl: 'https://academy.claude.com/verify/93931262c12f88ad888758441f67a9ba',
    badgeText: 'API Architecture, Tool Use, Client SDKs & Streaming Responses',
    skills: ['Claude API', 'Tool Calling', 'Streaming API', 'System Prompts', 'Prompt Engineering', 'API Integration']
  },
  {
    id: 'claude-ai-fluency-educators',
    title: 'AI Fluency for Educators',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 24, 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-for-educators.pdf',
    verificationUrl: 'https://academy.claude.com/verify/fd05ad7a41bfd82dd33264c53d680a00',
    badgeText: 'Pedagogical AI Integration, Curriculum Scaffolding & Critical Literacy',
    skills: ['Pedagogical AI', 'Instructional Design', 'Curriculum Scaffolding', 'AI Literacy', 'Responsible AI']
  },
  {
    id: 'claude-ai-fluency-k12-educators',
    title: 'AI Fluency for K-12 Educators',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 24, 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-for-k-12-educators.pdf',
    verificationUrl: 'https://academy.claude.com/verify/bfbfb4107a8ced17cbf41384feacd0d8',
    badgeText: 'Classroom AI Frameworks, Student Guidance & Ethical Safety Standards',
    skills: ['Classroom AI Integration', 'Student Engagement', 'Ethical AI Guidance', 'Digital Literacy']
  },
  {
    id: 'claude-with-amazon-bedrock',
    title: 'Claude with Amazon Bedrock',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 25, 2026',
    pdfFileName: 'claude-academy-badge-claude-with-amazon-bedrock.pdf',
    verificationUrl: 'https://academy.claude.com/verify/e278edbcdf65e035643c2dd429c44702',
    badgeText: 'AWS Bedrock Integration, IAM Security & Cloud Model Deployment',
    skills: ['Amazon Bedrock', 'AWS IAM', 'Cloud AI Deployment', 'Claude API']
  },
  {
    id: 'claude-with-google-cloud-vertex-ai',
    title: 'Claude on Google Cloud (Vertex AI)',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 25, 2026',
    pdfFileName: 'claude-academy-badge-claude-with-google-cloud-s-vertex-ai.pdf',
    verificationUrl: 'https://academy.claude.com/verify/d7af124debba3225c0fa01f07f42d1b3',
    badgeText: 'Google Cloud Vertex AI Integration, Enterprise Scaling & SDKs',
    skills: ['Google Cloud', 'Vertex AI', 'Cloud AI Deployment', 'Claude API']
  },
  {
    id: 'claude-tool-use-messages-api',
    title: 'Tool Use with the Messages API',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 25, 2026',
    pdfFileName: 'claude-academy-badge-tool-use-with-the-messages-api.pdf',
    verificationUrl: 'https://academy.claude.com/verify/d0486cb69d4e753531f6460728c47df0',
    badgeText: 'Structured Tool Calling, Function Schemas & Agentic Execution Loops',
    skills: ['Messages API', 'Tool Calling', 'JSON Schemas', 'Agentic Workflows']
  },
  {
    id: 'claude-introduction-to-evals',
    title: 'Introduction to Evals',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 26, 2026',
    pdfFileName: 'claude-academy-badge-introduction-to-evals.pdf',
    verificationUrl: 'https://academy.claude.com/verify/7fb75831f5aebf2a933ff0b6a6e7ca0b',
    badgeText: 'LLM Evaluation Design, Automated Grading & Benchmark Rubrics',
    skills: ['LLM Evals', 'Benchmarking', 'Automated Grading', 'Quality Assurance']
  },
  {
    id: 'claude-teaching-ai-fluency',
    title: 'Teaching AI Fluency',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 26, 2026',
    pdfFileName: 'claude-academy-badge-teaching-ai-fluency.pdf',
    verificationUrl: 'https://academy.claude.com/verify/b493c8f4f18a8e9227944a18771ea504',
    badgeText: 'AI Pedagogy, Curriculum Facilitation & Applied Fluency Frameworks',
    skills: ['AI Pedagogy', 'Curriculum Design', 'Facilitation', 'AI Literacy']
  },
  {
    id: 'claude-ai-fluency-nonprofits',
    title: 'AI Fluency for Nonprofits',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 26, 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-for-nonprofits.pdf',
    verificationUrl: 'https://academy.claude.com/verify/43ab76b2e74a07de0464517cd719c276',
    badgeText: 'Mission-Driven AI Adoption, Responsible Governance & Impact Workflows',
    skills: ['Nonprofit AI', 'Responsible AI', 'Operational Efficiency', 'AI Strategy']
  },
  {
    id: 'claude-ai-fluency-small-businesses',
    title: 'AI Fluency for Small Businesses',
    issuer: 'Anthropic / Claude Academy',
    issueDate: 'November 27, 2026',
    pdfFileName: 'claude-academy-badge-ai-fluency-for-small-businesses.pdf',
    verificationUrl: 'https://academy.claude.com/verify/7aaf112b2867b7b15ad0adb99ade2cee',
    badgeText: 'SMB Automation, Customer Workflows & Practical AI Integration',
    skills: ['SMB AI Strategy', 'Workflow Automation', 'Applied AI', 'Prompt Engineering']
  },

  // --- SPECIALIZED TECHNICAL ACCREDITATIONS ---
  {
    id: 'infosys-python-ml-bootcamp',
    title: 'Python for Data Science and Machine Learning Bootcamp',
    issuer: 'Infosys Springboard',
    issueDate: 'September 18, 2026',
    pdfFileName: 'python certificate.pdf',
    verificationUrl: 'https://verify.onwingspan.com',
    badgeText: 'Supervised/Unsupervised ML, NumPy, Pandas, Scikit-Learn',
    skills: ['Python', 'Machine Learning', 'Data Science', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib']
  },
  {
    id: 'sap-ai-fundamentals',
    title: 'Introducing AI Fundamentals',
    issuer: 'SAP Learning',
    issueDate: 'April 18, 2026',
    pdfFileName: 'sapcertificate.pdf',
    verificationUrl: 'https://badger.learning.sap.com/verify/xerid-sufov-dutiv-vagyl-syfem',
    badgeText: 'Enterprise AI Systems, Machine Learning & Responsible AI',
    skills: ['Enterprise AI', 'Generative AI Practice', 'Business IT Alignment', 'Data Ethics']
  },
  {
    id: 'mathworks-symbolic-math-matlab',
    title: 'Introduction to Symbolic Math with MATLAB',
    issuer: 'MathWorks',
    issueDate: 'January 27, 2026',
    pdfFileName: 'saisriram certificate.pdf',
    badgeText: '100% Course Completion — Symbolic Equations, Calculus, Linear Algebra',
    skills: ['MATLAB', 'Symbolic Math Toolbox', 'Mathematical Modeling', 'Matrix Computations']
  },
  {
    id: 'mathworks-linear-algebra-matlab',
    title: 'Introduction to Linear Algebra with MATLAB',
    issuer: 'MathWorks',
    issueDate: 'April 18, 2026',
    pdfFileName: 'matlab140.pdf',
    badgeText: '100% Course Completion — Vectors, Matrices, Eigenvalues & Transformations',
    skills: ['MATLAB', 'Linear Algebra', 'Matrix Operations', 'Eigenvalues & Eigenvectors', 'Vector Spaces']
  }
];
