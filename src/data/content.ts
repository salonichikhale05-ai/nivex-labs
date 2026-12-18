export type TechCategory = { title: string; items: string[]; note: string };

export const techCategories: TechCategory[] = [
  {
    title: 'Frontend & Product',
    note: 'Experience',
    items: ['React', 'Next.js', 'TypeScript', 'Vite', 'Storybook', 'Design tokens'],
  },
  {
    title: 'Backend & APIs',
    note: 'Services',
    items: ['Node.js', 'NestJS', 'Python', 'FastAPI', 'REST', 'GraphQL', 'PostgreSQL'],
  },
  {
    title: 'AI & Agents',
    note: 'Intelligence',
    items: ['OpenAI', 'Anthropic', 'Gemini', 'LangGraph', 'LlamaIndex', 'MCP'],
  },
  {
    title: 'Automation',
    note: 'Operations',
    items: ['n8n', 'Make', 'Webhooks', 'Event-driven flows', 'Human approvals'],
  },
  {
    title: 'Data & Storage',
    note: 'Data layer',
    items: ['Snowflake', 'BigQuery', 'dbt', 'Redis', 'pgvector', 'Pinecone'],
  },
  {
    title: 'Cloud & Infrastructure',
    note: 'Foundation',
    items: ['AWS', 'Terraform', 'Docker', 'ECS', 'Lambda', 'Kubernetes', 'S3'],
  },
  {
    title: 'Design & Research',
    note: 'UX/UI',
    items: ['Figma', 'FigJam', 'Maze', 'Prototyping', 'Usability testing'],
  },
  {
    title: 'Quality & Observability',
    note: 'Reliability',
    items: ['Playwright', 'GitHub Actions', 'OpenTelemetry', 'Datadog', 'Sentry'],
  },
];

export type Agent = {
  name: string;
  role: string;
  description: string;
  inputs: string[];
  tools: string[];
  actions: string[];
  output: string;
  icon: string;
};

export const agents: Agent[] = [
  {
    name: 'Research Agent',
    role: 'Finds & summarizes',
    description: 'Gathers information from internal docs and external sources, then delivers cited summaries.',
    inputs: ['Question', 'Sources'],
    tools: ['Vector search', 'Web fetch', 'Docs API'],
    actions: ['Retrieve', 'Compare', 'Summarize'],
    output: 'Cited briefing',
    icon: 'search',
  },
  {
    name: 'Support Agent',
    role: 'Resolves tickets',
    description: 'Answers customer questions from your knowledge base and executes fixes directly.',
    inputs: ['Ticket', 'Account data'],
    tools: ['Help center', 'CRM', 'Billing API'],
    actions: ['Answer', 'Update', 'Escalate'],
    output: 'Resolved conversation',
    icon: 'headset',
  },
  {
    name: 'Sales Agent',
    role: 'Qualifies pipeline',
    description: 'Enriches leads, scores fit and books meetings while keeping the CRM spotless.',
    inputs: ['Lead', 'ICP rules'],
    tools: ['Enrichment', 'Email', 'CRM'],
    actions: ['Score', 'Outreach', 'Book'],
    output: 'Qualified meeting',
    icon: 'target',
  },
  {
    name: 'Operations Agent',
    role: 'Moves data',
    description: 'Keeps systems in sync — CRM, ERP, sheets and databases updated without copy-paste.',
    inputs: ['Trigger', 'Records'],
    tools: ['REST APIs', 'Webhooks', 'SQL'],
    actions: ['Sync', 'Validate', 'Notify'],
    output: 'Systems reconciled',
    icon: 'workflow',
  },
  {
    name: 'Document Agent',
    role: 'Processes files',
    description: 'Turns PDFs, scans and forms into validated structured records.',
    inputs: ['PDF / scan', 'Schema'],
    tools: ['OCR', 'LLM extract', 'Validator'],
    actions: ['Classify', 'Extract', 'Sync'],
    output: 'Clean database rows',
    icon: 'file',
  },
  {
    name: 'Knowledge Agent',
    role: 'Answers instantly',
    description: 'Internal Q&A over wikis, SOPs and tickets — with sources on every answer.',
    inputs: ['Question', 'Permissions'],
    tools: ['Hybrid search', 'Reranker', 'Chat'],
    actions: ['Retrieve', 'Cite', 'Draft'],
    output: 'Sourced answer',
    icon: 'database',
  },
];

export type Industry = { name: string; icon: string; examples: string[] };

export const industries: Industry[] = [
  {
    name: 'Healthcare',
    icon: 'heart',
    examples: ['Patient intake portals', 'Appointment reminders', 'Claims document processing'],
  },
  {
    name: 'Finance / FinTech',
    icon: 'chart',
    examples: ['Client onboarding flows', 'Reconciliation automation', 'KYC document checks'],
  },
  {
    name: 'E-commerce',
    icon: 'cart',
    examples: ['Storefront & checkout builds', 'Support automation', 'Order & catalog data pipelines'],
  },
  {
    name: 'Real Estate',
    icon: 'home',
    examples: ['Property search platforms', 'Lead qualification', 'Viewing scheduling'],
  },
  {
    name: 'Logistics',
    icon: 'truck',
    examples: ['Shipment tracking portals', 'POD document processing', 'Exception alerts'],
  },
  {
    name: 'Professional Services',
    icon: 'briefcase',
    examples: ['Client portals', 'Proposal & reporting automation', 'Time-entry automation'],
  },
  {
    name: 'SaaS',
    icon: 'cloud',
    examples: ['Product engineering', 'In-product copilots', 'Customer analytics dashboards'],
  },
  {
    name: 'Education',
    icon: 'book',
    examples: ['Student portals', 'Admissions Q&A', 'Grading workflow automation'],
  },
  {
    name: 'Manufacturing',
    icon: 'factory',
    examples: ['Operations dashboards', 'Supplier follow-ups', 'Maintenance scheduling'],
  },
  {
    name: 'Recruitment / HR',
    icon: 'users',
    examples: ['Candidate portals', 'Resume screening', 'Policy Q&A assistant'],
  },
  {
    name: 'Legal',
    icon: 'scale',
    examples: ['Client intake tools', 'Clause extraction', 'Matter reporting'],
  },
  {
    name: 'Insurance',
    icon: 'shield',
    examples: ['Claims intake triage', 'Policy Q&A', 'Broker portals'],
  },
];

export type Solution = { title: string; problem: string; outcome: string; services: string[]; icon: string };

export const solutions: Solution[] = [
  {
    title: 'Build Custom Software',
    problem: 'Off-the-shelf tools almost fit, and spreadsheets fill the gaps.',
    outcome: 'A custom web app or internal tool built around how your team actually works.',
    services: ['Software Engineering', 'UX/UI Design'],
    icon: 'code',
  },
  {
    title: 'Launch a Website or Product',
    problem: 'Your site is slow, hard to update and under-converting.',
    outcome: 'A fast, accessible site or web product your team can edit without a developer.',
    services: ['Web & Product', 'UX/UI Design'],
    icon: 'monitor',
  },
  {
    title: 'Automate Repetitive Work',
    problem: 'Skilled people spend hours on copy-paste, routing and status updates.',
    outcome: 'Event-driven workflows and agents run the process with a clear audit trail.',
    services: ['AI Automation', 'AI Engineering'],
    icon: 'workflow',
  },
  {
    title: 'Add AI to Your Product',
    problem: 'Customers expect useful AI features, not a chat widget bolted on.',
    outcome: 'Copilots, agents and search embedded in your product with evals and guardrails.',
    services: ['AI Engineering', 'Software Engineering'],
    icon: 'cpu',
  },
  {
    title: 'Understand Your Data',
    problem: 'Numbers live in disconnected tools and every team has its own spreadsheet.',
    outcome: 'Trusted pipelines, one warehouse and dashboards built on shared metric definitions.',
    services: ['Data Engineering', 'AI Engineering'],
    icon: 'chart',
  },
  {
    title: 'Make It Usable',
    problem: 'The product works, but users get lost and adoption stalls.',
    outcome: 'Interfaces and user journeys redesigned around the tasks people need to finish.',
    services: ['UX/UI Design', 'Web & Product'],
    icon: 'penTool',
  },
  {
    title: 'Run Reliably in the Cloud',
    problem: 'Deployments are stressful and nobody is sure how the system will handle growth.',
    outcome: 'Secure, observable cloud infrastructure with automated releases and sensible costs.',
    services: ['Cloud Architecture', 'Software Engineering'],
    icon: 'cloud',
  },
  {
    title: 'Process Documents & Knowledge',
    problem: 'Documents and internal knowledge are trapped in inboxes and shared drives.',
    outcome: 'Extraction and search systems that turn unstructured files into usable data.',
    services: ['AI Automation', 'AI Engineering', 'Data Engineering'],
    icon: 'file',
  },
];

export type UseCase = { title: string; input: string; steps: string[]; output: string };

export const useCases: UseCase[] = [
  {
    title: 'AI Recruitment Assistant',
    input: 'Candidate resumes',
    steps: ['AI extraction', 'Skill matching', 'Ranking', 'ATS update'],
    output: 'Recruiter notification with shortlist',
  },
  {
    title: 'Invoice Processing Flow',
    input: 'Vendor invoice PDFs',
    steps: ['OCR + extraction', 'PO matching', 'Approval routing', 'ERP posting'],
    output: 'Posted invoice + audit trail',
  },
  {
    title: 'Support Triage Agent',
    input: 'Inbound tickets',
    steps: ['Intent classification', 'Knowledge retrieval', 'Auto-resolution', 'Escalation with context'],
    output: 'Resolved ticket or enriched handoff',
  },
  {
    title: 'Lead Qualification Engine',
    input: 'New inbound leads',
    steps: ['Enrichment', 'ICP scoring', 'Personalized outreach', 'CRM sync'],
    output: 'Booked meeting for sales',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Discover',
    detail: 'We map goals, users, systems and constraints with the people who own the work.',
  },
  {
    step: '02',
    title: 'Architect',
    detail: 'Scope, solution design, stack and delivery plan — technical risks surfaced early.',
  },
  {
    step: '03',
    title: 'Design',
    detail: 'Flows, interfaces and prototypes shaped around real tasks and tested early.',
  },
  {
    step: '04',
    title: 'Build',
    detail: 'Short, demo-driven sprints with working software in your hands every week.',
  },
  {
    step: '05',
    title: 'Validate',
    detail: 'Automated tests, accessibility checks, evals and security review before launch.',
  },
  {
    step: '06',
    title: 'Launch',
    detail: 'Deployed into your cloud with monitoring, runbooks and a clear rollback path.',
  },
  {
    step: '07',
    title: 'Improve',
    detail: 'Usage, performance and feedback drive the next round of improvements.',
  },
  {
    step: '08',
    title: 'Evolve',
    detail: 'We train your team, tune the system and scale what works across the business.',
  },
];

export const agentPipeline = [
  { title: 'Understand', detail: 'The agent receives the task, goal and constraints.' },
  { title: 'Reason', detail: 'It determines what needs to happen and plans the steps.' },
  { title: 'Retrieve', detail: 'Relevant knowledge is pulled from your systems.' },
  { title: 'Use Tools', detail: 'It calls APIs, databases and business software.' },
  { title: 'Execute', detail: 'The task is performed end to end.' },
  { title: 'Verify', detail: 'Results are validated against rules and confidence checks.' },
  { title: 'Learn / Improve', detail: 'Observability and feedback sharpen every future run.' },
];
