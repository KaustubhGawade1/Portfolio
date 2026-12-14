export const profile = {
  name: 'Kaustubh Gawade',
  role: 'Backend & Cloud Engineer',
  location: 'Pune, India',
  availability: 'Open to Backend & Cloud Engineering Roles',
  email: 'gawadekaustubh67@gmail.com',
  github: 'https://github.com/KaustubhGawade1',
  linkedin: 'https://www.linkedin.com/in/kaustubh-gawade-300004305/',
  resume: '/assets/aistudio/Resume_b8f2b910.pdf',
  intro:
    'Architecting cloud-native backends, Kubernetes microservices, and AI-powered APIs. Specialized in Java, Spring Boot, FastAPI, and AWS infrastructure.',
  focus:
    'Scalable, secure backend services on AWS and Kubernetes, with retrieval-based AI and MCP tooling built in from the start.',
  cgpa: '8.15',
  degree: "B.Tech, CS & Business Systems · JSPM's RSCOE, Pune",
};

export const stackCategories = [
  { id: 'all', label: 'All Skills' },
  { id: 'backend', label: 'Backend & APIs' },
  { id: 'ai', label: 'AI, RAG & MCP' },
  { id: 'cloud', label: 'Cloud & DevOps' },
];

export const stack = [
  { name: 'Java', category: 'backend', usedIn: ['AssetFlow Platform', 'Cloud DMS'] },
  { name: 'Spring Boot', category: 'backend', usedIn: ['AssetFlow Platform', 'Cloud DMS'] },
  { name: 'Python', category: 'backend', usedIn: ['Samadhan Setu'] },
  { name: 'FastAPI', category: 'backend', usedIn: ['Samadhan Setu'] },
  { name: 'PostgreSQL', category: 'backend', usedIn: ['AssetFlow Platform', 'Samadhan Setu', 'Cloud DMS'] },
  { name: 'JWT & RBAC', category: 'backend', usedIn: ['AssetFlow Platform', 'Samadhan Setu', 'Cloud DMS'] },
  { name: 'Microservices', category: 'backend', usedIn: ['AssetFlow Platform'] },
  { name: 'MCP', category: 'ai', usedIn: ['AssetFlow Platform'] },
  { name: 'Spring AI', category: 'ai', usedIn: ['Cloud DMS'] },
  { name: 'Amazon Bedrock', category: 'ai', usedIn: ['Cloud DMS'] },
  { name: 'RAG', category: 'ai', usedIn: ['Cloud DMS'] },
  { name: 'pgvector', category: 'ai', usedIn: ['Cloud DMS'] },
  { name: 'PyTorch', category: 'ai', usedIn: ['Samadhan Setu'] },
  { name: 'LangChain', category: 'ai', usedIn: ['Cloud DMS'] },
  { name: 'Ollama', category: 'ai', usedIn: ['AssetFlow Platform'] },
  { name: 'Kubernetes', category: 'cloud', usedIn: ['AssetFlow Platform'] },
  { name: 'Docker', category: 'cloud', usedIn: ['AssetFlow Platform', 'Samadhan Setu'] },
  { name: 'AWS EC2 / S3 / RDS', category: 'cloud', usedIn: ['Cloud DMS'] },
  { name: 'RabbitMQ', category: 'cloud', usedIn: ['AssetFlow Platform'] },
  { name: 'Redis', category: 'cloud', usedIn: ['Samadhan Setu'] },
];

export const certs = [
  {
    title: 'AI Practitioner',
    issuer: 'AWS Certified · Verify on Credly',
    code: 'AIF-C01',
    url: 'https://www.credly.com/badges/144b1a2c-d74f-4c19-b0ff-e60a6db70905',
  },
  {
    title: 'Cloud Practitioner',
    issuer: 'AWS Certified · Verify on Credly',
    code: 'CLF-C02',
    url: 'https://www.credly.com/badges/daba03ad-0f1b-4143-a4c6-37ce8b1e8cc6',
  },
];

export const journey = [
  {
    id: 'rscoe-lead',
    time: 'Lead',
    title: 'Technical Team Lead',
    role: 'RSCOE Mathematics Club',
    text: "Led the technical work for the college's Mathematics Club.",
    details: [
      'Directed technical initiatives, event platforms, and collaborative student engineering workflows.',
      'Mentored peers on structured problem solving, web tooling, and clean code practices.',
    ],
    tags: ['Leadership', 'Web Tooling', 'Mentorship'],
  },
  {
    id: 'farmdidi-intern',
    time: 'Intern',
    title: 'FarmDidi',
    role: 'Software Internship',
    text: 'Built workflow tools with Zoho Creator and Deluge scripting.',
    details: [
      'Automated internal operational workflows and data entry pipelines using Deluge scripting.',
      'Designed structured forms, validation rules, and reporting views for business operations.',
    ],
    tags: ['Zoho Creator', 'Deluge', 'Workflow Automation'],
  },
  {
    id: 'btech-csbs',
    time: '2023–27',
    title: 'B.Tech, CS & Business Systems',
    role: "JSPM's RSCOE, Pune",
    text: 'Specializing in backend engineering, microservices and cloud. CGPA 8.15.',
    details: [
      'Focusing on distributed systems, cloud-native Java & Python backends, and applied AI.',
      'Earned dual AWS certifications (Cloud Practitioner & AI Practitioner) alongside production-style builds.',
    ],
    tags: ['Distributed Systems', 'Cloud Architecture', 'CGPA 8.15'],
  },
];

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'microservices', label: 'Microservices & MCP' },
  { id: 'ai', label: 'AI & Governance' },
  { id: 'cloud', label: 'Cloud & RAG' },
];

export const projects = [
  {
    id: 'assetflow',
    category: 'microservices',
    kicker: 'Microservices · Kubernetes · MCP',
    title: 'Microservices Asset Management Platform',
    tint: '#fde3da',
    href: 'https://github.com/KaustubhGawade1/Microservices-based-Asset-Management-Platform',
    live: 'https://assetflow-platform-ur2t.onrender.com',
    summary:
      'Distributed asset management platform upgraded from Eureka to Kubernetes with an AI Agent (Ollama) and Spring Boot MCP Server so AI tools can query and read authorized assets.',
    text:
      'Production-oriented microservices architecture comprising Auth, Asset, Admin, Gateway, Config, AI Agent, and MCP services. Migrated service discovery from Eureka to Kubernetes with Ingress, HPA, RabbitMQ, Zipkin tracing, and PostgreSQL, and integrated a dedicated MCP server so the Ollama-powered AI agent can search and inspect asset metadata and readable file content securely.',
    tags: ['Java 21', 'Spring Boot 3.5', 'Kubernetes', 'MCP Server', 'Ollama', 'RabbitMQ'],
    highlights: [
      'Auth (:8081), Asset (:8085), Admin (:8089), AI Agent (:8091), and internal MCP service orchestrated in Kubernetes with Ingress & HPA.',
      'MCP Server exposes 4 structured tools (search_assets, list_assets, list_public_assets, read_asset_content) with JWT propagation for owner-scoped private assets.',
      'Event-driven asset processing via RabbitMQ, distributed tracing with Zipkin, and an interactive React + Vite frontend live on Render.',
    ],
    architecture: [
      {
        id: 'frontend',
        name: 'Asset Manager UI',
        port: 'React + Vite',
        role: 'Web Portal & AI Assistant',
        detail:
          'Provides role-based asset upload, folder organization, admin visibility controls, and a natural-language AI chat panel routed to the AI Agent service.',
        endpoints: ['/api/auth/*', '/api/asset/*', '/api/admin/*', '/api/ai/chat'],
      },
      {
        id: 'gateway',
        name: 'K8s Ingress & Gateway',
        port: 'Cluster Edge',
        role: 'Routing, JWT & Tracing',
        detail:
          'Routes external traffic across microservices while keeping the internal MCP service isolated as a ClusterIP service behind the AI Agent.',
        endpoints: ['Ingress /api/*', 'Zipkin Trace Propagation', 'HPA Autoscaling'],
      },
      {
        id: 'core-services',
        name: 'Auth, Asset & Admin',
        port: ':8081 / :8085 / :8089',
        role: 'Core Domain Services',
        detail:
          'Handles JWT access & refresh token issuance, multipart file uploads with public/private ACLs, folder hierarchies, and ROLE_ADMIN governance.',
        endpoints: ['POST /api/auth/signin', 'POST /api/upload', 'GET /api/asset/accessible', 'PUT /api/admin/users/{username}/roles'],
      },
      {
        id: 'ai-agent',
        name: 'AI Agent Service',
        port: ':8091',
        role: 'Ollama + Tool Orchestrator',
        detail:
          'Connects user prompts to local Ollama (llama3.2:3b), selects appropriate MCP tools, forwards user Authorization headers, and returns grounded answers with source citations.',
        endpoints: ['POST /api/ai/chat', 'RabbitMQ AssetProcessingListener', 'Ollama Keep-Alive 30m'],
      },
      {
        id: 'mcp-service',
        name: 'MCP Service',
        port: 'ClusterIP (Internal)',
        role: 'Model Context Protocol Server',
        detail:
          'Exposes standardized JSON-schema tools over internal cluster networking to query accessible public/private assets and extract readable document text.',
        endpoints: ['search_assets', 'list_assets', 'list_public_assets', 'read_asset_content'],
      },
    ],
    mcpTools: [
      {
        name: 'search_assets',
        description: 'Search accessible public and private asset metadata by filename or content type.',
        sampleArgs: { query: 'quarterly report', scope: 'all' },
        sampleOutput: [
          {
            asset_id: 4,
            filename: 'Q4_Infrastructure_Report.pdf',
            contentType: 'application/pdf',
            size: '1.2 MB',
            isPublic: false,
          },
        ],
      },
      {
        name: 'list_assets',
        description: 'List accessible public and private asset metadata for the authenticated user.',
        sampleArgs: { scope: 'private' },
        sampleOutput: [
          { asset_id: 4, filename: 'Q4_Infrastructure_Report.pdf', isPublic: false },
          { asset_id: 5, filename: 'k8s_runbook.md', isPublic: false },
        ],
      },
      {
        name: 'list_public_assets',
        description: 'List all assets marked as public across the platform.',
        sampleArgs: {},
        sampleOutput: [
          { asset_id: 1, filename: 'Architecture_Overview.png', isPublic: true },
          { asset_id: 2, filename: 'Onboarding_Guide.pdf', isPublic: true },
        ],
      },
      {
        name: 'read_asset_content',
        description: 'Fetch and extract readable text content from an accessible asset by numeric ID.',
        sampleArgs: { asset_id: '5' },
        sampleOutput: {
          asset_id: 5,
          filename: 'k8s_runbook.md',
          extractedText: 'Minikube deployment guide: apply k8s manifests, verify Ollama PVC and MCP ClusterIP service health...',
        },
      },
    ],
  },
  {
    id: 'samadhan-setu',
    category: 'ai',
    kicker: 'AI · Civic Governance · Full-Stack',
    title: 'Samadhan Setu: Civic Grievance & Triage Platform',
    tint: '#e4e8ff',
    href: 'https://github.com/bhagyeshmagar/Samadhan-Setu',
    live: null,
    summary:
      'Enterprise-grade civic grievance ecosystem with async FastAPI, 8-role RBAC, Next.js 16 PWA, native Kotlin Android app, and an explainable trilingual AI triage pipeline.',
    text:
      'Governance-first civic complaint management platform combining an async FastAPI and PostgreSQL 16 backend, Redis JWT revocation, an 8-step state-machine workflow, an installable Next.js 16 PWA, and a native Jetpack Compose Android client. Features DistilBERT zero-shot routing, SBERT duplicate radar, YOLOv8n visual inspection, EXIF/pHash anti-tamper guard, and an explainable 6-factor priority engine in English, Hindi, and Marathi.',
    tags: ['Python', 'FastAPI', 'PostgreSQL 16', 'PyTorch', 'SBERT', 'YOLOv8n', 'Kotlin Compose'],
    highlights: [
      '8-step multi-role governance workflow across 8 RBAC roles (Citizen, Nodal Officer, Inspector, Team Lead, Supervisor, Admin).',
      'Trilingual (EN / HI / MR) AI triage with DistilBERT classification, SBERT duplicate detection, and explainable 6-factor scoring.',
      'Live geotagged camera capture with EXIF stripping, perceptual-hash (pHash) deduplication, and native Android Material 3 client.',
    ],
    architecture: [
      {
        id: 'clients',
        name: 'Web PWA & Native Android',
        port: 'Next.js 16 · Kotlin Compose',
        role: 'Trilingual Citizen & Officer Clients',
        detail:
          'Installable PWA with auto-GPS + geotagged camera canvas watermark, synced 1:1 with a native Android Material 3 app using FusedLocationProviderClient.',
        endpoints: ['RoleBottomBar (8 Roles)', 'EN / HI / MR Switcher', 'Offline & Live GPS Capture'],
      },
      {
        id: 'api',
        name: 'FastAPI Async Core',
        port: 'Python 3.11+ · ASGI',
        role: '8-Step Workflow & RBAC',
        detail:
          'Enforces 8-role RBAC with Argon2 password hashing, Redis sliding-window rate limiting, JWT blocklist revocation, and tamper-evident audit hash chains.',
        endpoints: ['POST /api/complaints/', 'GET /api/complaints/preview-ai', 'POST /api/workflow/nodal/.../assign-inspector'],
      },
      {
        id: 'ai-pipeline',
        name: 'Explainable AI Pipeline',
        port: 'DistilBERT · SBERT · YOLOv8n',
        role: 'Classification, Dedup & Fusion',
        detail:
          'Combines zero-shot text routing, MiniLM semantic duplicate checks, YOLOv8n image validation, and a transparent 6-factor weighted priority score.',
        endpoints: ['DistilBERT Zero-Shot', 'SBERT Similarity Radar', 'YOLOv8n Evidence Guard'],
      },
      {
        id: 'storage',
        name: 'PostgreSQL 16 & Redis 7',
        port: 'SQLAlchemy 2.0 + Alembic',
        role: 'Persistence, SLA & Forensics',
        detail:
          'Stores workflow transitions, ward hotspot clusters, SLA escalation deadlines, pHash perceptual hashes, and DPDP data export/erasure logs.',
        endpoints: ['Autonomous SLA Daemon', 'Ward Hotspot Clustering', 'DPDP Export & Erasure'],
      },
    ],
  },
  {
    id: 'cloud-dms',
    category: 'cloud',
    kicker: 'Cloud · RAG · AWS',
    title: 'Cloud-Based Document Management System with AI Search',
    tint: '#dff5e7',
    href: 'https://github.com/KaustubhGawade1/Notepad',
    live: null,
    summary:
      'Secure document and notes platform with JWT access control and a Spring AI RAG pipeline on Amazon Bedrock and pgvector that cut search latency by 30%.',
    text:
      'Document and notes platform engineered with Spring Boot, JWT authentication, and strict per-user access control. Integrates a Spring AI retrieval-augmented generation pipeline powered by Amazon Bedrock and pgvector to answer natural-language questions over uploaded notes—reducing search latency by 30%—deployed on AWS EC2 inside a custom VPC backed by RDS and S3.',
    tags: ['Java', 'Spring Boot', 'Spring AI', 'Amazon Bedrock', 'pgvector', 'AWS VPC/EC2/S3/RDS'],
    highlights: [
      'Spring AI RAG pipeline embedding uploaded notes into pgvector and synthesizing grounded answers via Amazon Bedrock.',
      'Reduced document search latency by 30% while isolating tenant queries behind JWT per-user authorization.',
      'Deployed inside a custom AWS VPC on EC2 with RDS PostgreSQL and S3 object storage.',
    ],
    architecture: [
      {
        id: 'ingestion',
        name: 'Document Upload & Auth',
        port: 'Spring Boot + JWT',
        role: 'Per-User Access Control',
        detail:
          'Authenticates users via JWT and streams uploaded documents to Amazon S3 while recording ownership metadata in RDS.',
        endpoints: ['JWT Access Filter', 'S3 Object Storage', 'Owner-Scoped ACLs'],
      },
      {
        id: 'indexing',
        name: 'Chunking & pgvector Index',
        port: 'Spring AI Embeddings',
        role: 'Vector Indexing',
        detail:
          'Splits notes and documents into semantic chunks, generates embeddings via Amazon Bedrock, and indexes them in PostgreSQL pgvector.',
        endpoints: ['Semantic Chunker', 'Bedrock Titan Embeddings', 'pgvector Cosine Index'],
      },
      {
        id: 'retrieval',
        name: 'Bedrock RAG Synthesis',
        port: 'Amazon Bedrock LLM',
        role: '-30% Search Latency',
        detail:
          'Retrieves top-k owner-authorized chunks and synthesizes concise, cited answers to natural-language queries.',
        endpoints: ['Owner-Filtered Similarity Search', 'Grounded Prompt Assembly', 'Low-Latency QA'],
      },
    ],
  },
];
