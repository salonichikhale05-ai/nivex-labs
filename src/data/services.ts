export type WorkflowStep = { title: string; detail: string };

export type Service = {
  slug: string;
  eyebrow: string;
  title: string;
  headline: string;
  description: string;
  longDescription: string;
  capabilities: string[];
  useCases: { title: string; detail: string }[];
  technologies: string[];
  workflow: WorkflowStep[];
  integrations: string[];
  impact: { metric: string; label: string }[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: 'software-engineering',
    eyebrow: 'Software Engineering',
    title: 'Software Engineering',
    headline: 'Custom software that fits how your business actually runs.',
    description: 'Custom web applications, internal tools and backend systems engineered to last.',
    longDescription:
      'We design and build the software your operation is missing — customer portals, internal tools, APIs and backend services. You get clean architecture, tested code, clear documentation and a team that hands it over properly.',
    capabilities: [
      'Product discovery and technical scoping',
      'Web applications, portals and internal tools',
      'APIs, services and third-party integrations',
      'Automated testing, CI/CD and code reviews',
      'Refactoring and modernising legacy systems',
    ],
    useCases: [
      {
        title: 'Operations hub',
        detail: 'One live view across orders, inventory and support tickets.',
      },
      {
        title: 'Client portal',
        detail: 'Self-service accounts, documents and requests without email back-and-forth.',
      },
      {
        title: 'Legacy modernisation',
        detail: 'A creaking internal system rebuilt in stages, without pausing the business.',
      },
    ],
    technologies: ['TypeScript', 'React', 'Node.js', 'Python', 'PostgreSQL', 'NestJS', 'FastAPI'],
    workflow: [
      { title: 'Scope', detail: 'We map users, workflows and constraints before writing code.' },
      { title: 'Architect', detail: 'We agree the stack, data model and integration points.' },
      { title: 'Build', detail: 'Short iterations with weekly demos against real data.' },
      { title: 'Test', detail: 'Automated tests, code reviews and load checks before launch.' },
      { title: 'Handover', detail: 'Deployment, docs and a walkthrough so your team can own it.' },
    ],
    integrations: ['PostgreSQL', 'REST APIs', 'GraphQL', 'Stripe', 'Auth0', 'GitHub'],
    impact: [
      { metric: 'Custom-fit', label: 'Built around your workflow, not a template' },
      { metric: 'Tested', label: 'Automated checks before every release' },
      { metric: 'Owned', label: 'Code, docs and infrastructure handed over' },
    ],
    icon: 'code',
  },
  {
    slug: 'ai-engineering',
    eyebrow: 'AI Engineering',
    title: 'AI Engineering',
    headline: 'AI features and agents engineered for production, not demos.',
    description: 'LLM features, copilots and multi-step agents built with evals, guardrails and observability.',
    longDescription:
      'We turn AI from a prototype into dependable product capability. Whether it is a copilot inside your app, a multi-step agent or a retrieval system over your knowledge, we engineer the prompts, evals, tools and guardrails that make it trustworthy.',
    capabilities: [
      'AI product discovery and feasibility sprints',
      'LLM features, copilots and multi-step agents',
      'RAG, retrieval pipelines and knowledge systems',
      'Evaluation suites, guardrails and red-teaming',
      'Model selection, observability and cost controls',
    ],
    useCases: [
      {
        title: 'In-product copilot',
        detail: 'Users get contextual assistance right inside your product.',
      },
      {
        title: 'Internal assistant',
        detail: 'Employees ask questions and get cited answers from company knowledge.',
      },
      {
        title: 'Research agent',
        detail: 'Sources are gathered, compared and summarised into a cited brief.',
      },
    ],
    technologies: [
      'OpenAI',
      'Anthropic',
      'Gemini',
      'LangGraph',
      'LlamaIndex',
      'pgvector',
      'Pinecone',
    ],
    workflow: [
      { title: 'Frame', detail: 'We define the task, quality bar and failure modes.' },
      { title: 'Prototype', detail: 'A thin slice proves feasibility against real inputs.' },
      { title: 'Engineer', detail: 'Prompts, retrieval, tools and guardrails are built and versioned.' },
      { title: 'Evaluate', detail: 'An eval suite measures accuracy, safety and cost before launch.' },
      { title: 'Operate', detail: 'Tracing and feedback loops keep quality high as usage grows.' },
    ],
    integrations: ['OpenAI', 'Anthropic', 'Slack', 'MS Teams', 'Pinecone', 'PostgreSQL'],
    impact: [
      { metric: 'Evaluated', label: 'Quality measured against real test cases' },
      { metric: 'Observable', label: 'Traces and costs visible for every run' },
      { metric: 'Model-agnostic', label: 'The right model for each task, swappable' },
    ],
    icon: 'cpu',
  },
  {
    slug: 'ai-automation',
    eyebrow: 'AI Automation',
    title: 'AI Automation',
    headline: "Automations that take repetitive work off your team's plate.",
    description: 'AI agents and event-driven workflows that handle recurring operations end to end.',
    longDescription:
      "We find the repetitive processes eating your team's week — recruitment, invoices, support triage, lead follow-up — and rebuild them as reliable automations. Agents handle judgement, rules handle the rest, and people stay in the loop where it matters.",
    capabilities: [
      'Process mapping and automation design',
      'AI agents with tool calling and approvals',
      'Document extraction and validation pipelines',
      'Voice agents, sales and support automation',
      'Retries, alerting and run logs',
    ],
    useCases: [
      {
        title: 'AI recruitment assistant',
        detail: 'Resumes are extracted, matched and ranked before a recruiter opens the inbox.',
      },
      {
        title: 'Invoice processing flow',
        detail: 'PDFs become posted invoices with PO matching and an audit trail.',
      },
      {
        title: 'Lead qualification engine',
        detail: 'Inbound leads are enriched, scored and routed to a booked meeting.',
      },
    ],
    technologies: ['LangGraph', 'n8n', 'Make', 'OpenAI', 'Anthropic', 'TypeScript', 'Python'],
    workflow: [
      { title: 'Map', detail: 'We walk the current process and quantify the manual effort.' },
      { title: 'Design', detail: 'Steps, decisions, guardrails and human checkpoints are agreed.' },
      { title: 'Build', detail: 'The workflow and agents are built against real examples.' },
      { title: 'Validate', detail: 'Accuracy and exception handling are tested before rollout.' },
      { title: 'Monitor', detail: 'Runs are traced, failures alerted and the flow keeps improving.' },
    ],
    integrations: ['Slack', 'HubSpot', 'Salesforce', 'Zendesk', 'n8n', 'Stripe'],
    impact: [
      { metric: '24/7', label: 'Work moves without waiting for office hours' },
      { metric: 'Traced', label: 'Every run logged with inputs and decisions' },
      { metric: 'Human-approved', label: 'Sensitive actions pause for a person' },
    ],
    icon: 'workflow',
  },
  {
    slug: 'web-product',
    eyebrow: 'Web & Product',
    title: 'Web & Product',
    headline: 'Websites and digital products that are fast, clear and easy to run.',
    description: 'Marketing sites, e-commerce and web apps designed, built and optimised for conversion.',
    longDescription:
      'We design and build websites and web products that make a strong first impression and hold up in production: fast pages, clear content, clean CMS workflows and analytics wired in from day one.',
    capabilities: [
      'Marketing sites, landing pages and content hubs',
      'E-commerce and booking experiences',
      'Web apps, portals and self-service tools',
      'Content management and editorial workflows',
      'Performance, accessibility and SEO foundations',
    ],
    useCases: [
      {
        title: 'Company website',
        detail: 'A clear story, fast pages and a CMS your team can actually use.',
      },
      {
        title: 'E-commerce storefront',
        detail: 'Product discovery and checkout tuned for conversion.',
      },
      {
        title: 'Booking platform',
        detail: 'Availability, payments and reminders in one smooth flow.',
      },
    ],
    technologies: ['React', 'Next.js', 'Vite', 'TypeScript', 'Shopify', 'Contentful', 'Vercel'],
    workflow: [
      { title: 'Discover', detail: 'Audience, goals and success metrics are agreed first.' },
      { title: 'Structure', detail: 'Sitemap, content and user journeys are mapped.' },
      { title: 'Design', detail: 'Key pages and components are designed before build.' },
      { title: 'Build', detail: 'Responsive, accessible pages are built and connected to the CMS.' },
      { title: 'Launch', detail: 'Analytics, SEO checks and a post-launch improvement list.' },
    ],
    integrations: ['Shopify', 'Stripe', 'Contentful', 'Webflow', 'HubSpot', 'Google Analytics'],
    impact: [
      { metric: 'Fast', label: 'Core Web Vitals treated as a requirement' },
      { metric: 'Accessible', label: 'WCAG-minded design and development' },
      { metric: 'Editable', label: 'Your team updates content without a developer' },
    ],
    icon: 'monitor',
  },
  {
    slug: 'ux-ui-design',
    eyebrow: 'UX/UI Design',
    title: 'UX/UI Design',
    headline: 'Interfaces that make complex products feel obvious.',
    description: 'Research, product design and design systems grounded in how people actually work.',
    longDescription:
      'We turn tangled workflows into interfaces people understand quickly. From discovery and wireframes to polished UI and reusable design systems, every design decision is tied to a user task and tested before engineering begins.',
    capabilities: [
      'User research and workflow interviews',
      'Information architecture and user journeys',
      'Wireframes, prototypes and usability testing',
      'UI design, interaction and motion details',
      'Design systems and developer handoff',
    ],
    useCases: [
      {
        title: 'Product redesign',
        detail: 'An existing tool reorganised around the tasks users do every day.',
      },
      {
        title: 'Design system',
        detail: 'Reusable components, tokens and guidelines across web and product.',
      },
      {
        title: 'Onboarding flow',
        detail: 'New users reach first value faster with a guided setup.',
      },
    ],
    technologies: ['Figma', 'FigJam', 'Maze', 'Storybook', 'Design tokens', 'Framer'],
    workflow: [
      { title: 'Research', detail: 'We interview users and observe the current workflow.' },
      { title: 'Define', detail: 'Journeys, priorities and success measures are made explicit.' },
      { title: 'Explore', detail: 'Wireframes and prototypes make ideas testable.' },
      { title: 'Refine', detail: 'Visual design and interaction patterns are polished.' },
      { title: 'Systemise', detail: 'Components and guidance are documented for engineering.' },
    ],
    integrations: ['Figma', 'Storybook', 'Linear', 'Notion', 'Jira', 'Maze'],
    impact: [
      { metric: 'Task-first', label: 'Flows designed around real user jobs' },
      { metric: 'Tested', label: 'Prototypes validated before build' },
      { metric: 'Consistent', label: 'A design system that scales with the product' },
    ],
    icon: 'penTool',
  },
  {
    slug: 'cloud-architecture',
    eyebrow: 'Cloud Architecture',
    title: 'Cloud Architecture',
    headline: 'Cloud infrastructure that is secure, scalable and boring to operate.',
    description: 'Cloud architecture, DevOps and infrastructure engineered for reliability and sensible costs.',
    longDescription:
      'We design and manage cloud foundations that grow with your product. From AWS architecture and infrastructure-as-code to CI/CD, observability and security, you get systems that deploy calmly and fail gracefully.',
    capabilities: [
      'Cloud architecture and migration on AWS',
      'Infrastructure as code with Terraform',
      'CI/CD pipelines and release automation',
      'Monitoring, logging, alerting and incident readiness',
      'Security, access control and cost optimisation',
    ],
    useCases: [
      {
        title: 'Cloud migration',
        detail: 'Legacy workloads moved to managed AWS services in planned stages.',
      },
      {
        title: 'Platform foundation',
        detail: 'Accounts, networking, CI/CD and monitoring set up for growth.',
      },
      {
        title: 'Reliability upgrade',
        detail: 'Uptime, recovery and alerting brought up to production standard.',
      },
    ],
    technologies: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'ECS', 'Lambda', 'GitHub Actions'],
    workflow: [
      { title: 'Assess', detail: 'We review current systems, risks and cost drivers.' },
      { title: 'Design', detail: 'Target architecture, environments and access model are agreed.' },
      { title: 'Implement', detail: 'Infrastructure is codified and reproduced consistently.' },
      { title: 'Automate', detail: 'CI/CD, monitoring and backups are wired in.' },
      { title: 'Operate', detail: 'Runbooks, reviews and cost checks keep things healthy.' },
    ],
    integrations: ['AWS', 'Cloudflare', 'GitHub Actions', 'Datadog', 'Sentry', 'Docker'],
    impact: [
      { metric: 'Reproducible', label: 'Infrastructure defined as versioned code' },
      { metric: 'Resilient', label: 'Backups, alerts and recovery planned upfront' },
      { metric: 'Cost-aware', label: 'Architecture matched to real usage' },
    ],
    icon: 'cloud',
  },
  {
    slug: 'data-engineering',
    eyebrow: 'Data Engineering',
    title: 'Data Engineering',
    headline: 'Clean, connected data your teams and products can rely on.',
    description: 'Data pipelines, warehouses and reporting built for trustworthy decisions.',
    longDescription:
      'We connect scattered sources into one dependable data layer: ingestion pipelines, modelling, warehouse design, dashboards and AI-ready datasets. No more conflicting spreadsheets or reports nobody trusts.',
    capabilities: [
      'Data source mapping and ingestion pipelines',
      'Warehouse and data modelling on Snowflake or BigQuery',
      'ETL/ELT orchestration and data quality checks',
      'BI dashboards and automated reporting',
      'Analytics and AI-ready datasets',
    ],
    useCases: [
      {
        title: 'Unified reporting',
        detail: 'One KPI dashboard built from governed, live data.',
      },
      {
        title: 'Data pipelines',
        detail: 'CRM, billing and product data synced on a reliable schedule.',
      },
      {
        title: 'AI-ready data',
        detail: 'Documents and records prepared for search and automation.',
      },
    ],
    technologies: ['Python', 'SQL', 'dbt', 'Snowflake', 'BigQuery', 'PostgreSQL', 'Airflow'],
    workflow: [
      { title: 'Audit', detail: 'We map sources, owners and the questions the data must answer.' },
      { title: 'Design', detail: 'Warehouse, models and pipelines are planned around those questions.' },
      { title: 'Pipeline', detail: 'Ingestion and transformation are built with tests.' },
      { title: 'Visualise', detail: 'Dashboards and reports are built on agreed metric definitions.' },
      { title: 'Hand over', detail: 'Docs, lineage and monitoring make the data layer maintainable.' },
    ],
    integrations: ['Snowflake', 'BigQuery', 'PostgreSQL', 'dbt', 'Looker', 'Google Sheets'],
    impact: [
      { metric: 'Trusted', label: 'Metric definitions agreed once and reused' },
      { metric: 'Automated', label: 'Pipelines refresh and validate on schedule' },
      { metric: 'Accessible', label: 'Dashboards your team actually opens' },
    ],
    icon: 'database',
  },
];

export const getService = (slug: string): Service | undefined => services.find((s) => s.slug === slug);
