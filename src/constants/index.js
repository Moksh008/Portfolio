import { buildLogs } from "./buildLogs.js";

export const myProjects = [
  {
    id: 8,
    slug: "satark",
    video: "/assets/projects/satark-demo-720p.mp4",
    poster: "/assets/projects/satark-demo-poster.webp",
    pipeline: [["Live call audio", "3-second speech chunks"], ["Multilingual DistilBERT", "on-device, fine-tuned on ICFD-31k"], ["Scam risk score", "digital arrest · fake authority · emergency"], ["3-tier intervention", "nudge → 60s pause → 1930 evidence pack"], ["Payment stopped", "before the UPI PIN screen"]],
    title: "Satark (सतर्क) — Pre-Payment UPI Scam Shield",
    description:
      "An on-device AI scam shield that steps in before a UPI payment, not after. Top 8 Finalist at RAKSHAM, the National AI Cybersecurity Hackathon run by Amazon, IIT Delhi and I4C (MHA). Invited to showcase at Amazon Smbhav 2026, Bharat Mandapam.",
    subDescription: [
      "Built a real-time call interceptor that scores 3-second speech chunks for 'Digital Arrest', fake-authority, hospital-emergency and screen-sharing scams, using a multilingual DistilBERT fine-tuned on the ICFD-31k dataset.",
      "Designed a 3-tier intervention matrix that stops the payment before the UPI PIN screen: a nudge banner, a 60-second pause with a targeted scam question, and a one-tap 1930 / bank evidence pack with a SHA-256 hashed beneficiary.",
      "Covers all 22 scheduled Indian languages and runs 100% on-device, in line with the DPDP Act 2023. Built with a React + Capacitor Android client, a FastAPI backend and a bank reviewer console. 98 tests passing.",
    ],
    href: "https://iitdelhi-team-winner.vercel.app",
    featured: true,
    badge: "Top 8 · RAKSHAM, IIT Delhi",
    categories: ["AI / ML", "Security"],
    live: "https://iitdelhi-team-winner.vercel.app",
    github: "https://github.com/Moksh008/Iitdelhi-team-Winner",
    year: "2026",
    logo: "",
    image: "/assets/projects/satark.webp",
    tags: [
      { id: 1, name: "PyTorch", path: "/assets/logos/django.png" },
      { id: 2, name: "DistilBERT", path: "/assets/logos/react.png" },
      { id: 3, name: "FastAPI", path: "/assets/logos/azure.svg" },
      { id: 4, name: "React", path: "/assets/logos/react.svg" },
    ],
  },
  {
    id: 9,
    slug: "mini-mcp-gateway",
    pipeline: [["AI agent request", "hashed API key"], ["Policy layer", "glob RBAC · rate limits · schema checks"], ["BM25 tool discovery", "1,740 → 225 tokens per request"], ["Tool registry", "MCP servers + REST via OpenAPI"], ["Audit & metrics", "redacted logs · Prometheus"]],
    title: "Mini MCP Gateway — Secure Front Door for AI Agents",
    description:
      "A single secure gateway between AI agents and an organisation's tools, with a registry, RBAC, rate limits, audit logs and search-based tool discovery that keeps context cost flat as the catalog grows.",
    subDescription: [
      "Built a central registry for native MCP servers (HTTP/stdio) that also bridges existing REST services with zero code from their OpenAPI spec.",
      "Added hashed API keys, glob RBAC (deny wins), per-caller and per-tool rate limits, schema validation, circuit breakers, an SSRF guard, a redacted audit log and Prometheus metrics.",
      "Incremental BM25 tool discovery cut fixed tool-definition overhead by 87% (1,740 → 225 tokens per request) and end-to-end agent tokens by 22% across 10 tasks. Python backend, React + TypeScript console.",
    ],
    href: "https://github.com/Moksh008/Mini-MCP-gateway",
    categories: ["Agents", "Infra"],
    github: "https://github.com/Moksh008/Mini-MCP-gateway",
    year: "2026",
    logo: "",
    image: "/assets/projects/mcp-gateway.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "MCP", path: "/assets/logos/git.svg" },
      { id: 3, name: "TypeScript", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "React", path: "/assets/logos/react.svg" },
    ],
  },
  {
    id: 10,
    slug: "orca-neer",
    pipeline: [["Satellite data", "NOAA chlorophyll & SST fronts"], ["Fishing-zone analysis", "PFZ detection"], ["A* safe routing", "avoids land, borders, bad weather"], ["AI Copilot", "Decision Basis card, fact-checked numbers"], ["Fishermen", "multilingual voice advisory"]],
    title: "ORCA (Neer) — Agentic AI Marine Intelligence",
    description:
      "A Smart India Hackathon 2026 project: real-time multi-agent coastal intelligence, safe route planning and a multilingual voice advisory platform for Indian fishermen.",
    subDescription: [
      "Built an AI Copilot whose answers carry a 'Decision Basis' card: a risk score with a range, location, validity window, the rule that fired, and confidence. Numbers are checked against computed facts before they are shown.",
      "Implemented satellite-based fishing-zone (PFZ) analysis from NOAA chlorophyll and SST fronts, plus A* safe routing that avoids land, foreign waters, protected areas and forecast bad weather.",
      "Shipped ORCA Sea Watch, a Flutter app with a Dart/Serverpod backend on Serverpod Cloud that turns the phone's GPS, mic, camera and motion sensor into safety tools. Web platform built with FastAPI + React.",
    ],
    href: "https://sih-26-tau-ten.vercel.app",
    badge: "Smart India Hackathon 2026",
    categories: ["Agents", "AI / ML"],
    live: "https://sih-26-tau-ten.vercel.app",
    github: "https://github.com/Moksh008/SIH26",
    year: "2026",
    logo: "",
    image: "/assets/projects/orca.webp",
    tags: [
      { id: 1, name: "Multi-Agent", path: "/assets/logos/git.svg" },
      { id: 2, name: "FastAPI", path: "/assets/logos/azure.svg" },
      { id: 3, name: "React", path: "/assets/logos/react.svg" },
      { id: 4, name: "Flutter", path: "/assets/logos/firebase.png" },
    ],
  },
  {
    id: 5,
    slug: "research2build",
    pipeline: [["Paper discovery", "OpenAlex + CORE"], ["Semantic retrieval", "ChromaDB · Azure AI Search"], ["Analyzer agents", "per-paper evidence"], ["Cross-paper synthesis", "feasibility + QA agents"], ["Project plan", "grounded proposals & deliverables"]],
    title: "Research2Build — Evidence-Grounded Research Planner",
    description:
      "A research analysis and project planning platform that discovers papers, grounds every claim in retrieved evidence, and turns findings into feasible project plans.",
    subDescription: [
      "Built a FastAPI backend with a multi-agent pipeline (analyzer, cross-paper synthesizer, feasibility, QA and deliverables agents) for evidence-grounded research analysis.",
      "Implemented paper discovery over OpenAlex and CORE with semantic retrieval backed by ChromaDB and Azure AI Search vector stores.",
      "Generated paper comparisons, limitations, opportunities and project proposals, developed in a 5-member team on a shared-contract monorepo with Docker deployment.",
    ],
    href: "https://github.com/Moksh008/Research2Build",
    categories: ["Agents", "AI / ML"],
    live: "http://icy-pond-06feb7300.4.azurestaticapps.net/",
    github: "https://github.com/Moksh008/Research2Build",
    year: "2026",
    logo: "",
    image: "/assets/projects/research2build.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "FastAPI", path: "/assets/logos/react.png" },
      { id: 3, name: "RAG", path: "/assets/logos/azure.svg" },
      { id: 4, name: "Multi-Agent", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 6,
    slug: "smarthire",
    pipeline: [["Resume + job description", "bulk upload"], ["TF-IDF cosine similarity", "70% weight"], ["Skill matching", "30% weight · missing skills"], ["ATS leaderboard", "ranked candidates"], ["AI interview", "voice + MediaPipe/YOLOv8 proctoring"]],
    title: "SmartHire — AI-Powered ATS Resume Scanner",
    description:
      "An AI recruitment platform with a recruiter dashboard that parses and ranks resumes by ATS score, and a proctored AI interview suite for candidates.",
    subDescription: [
      "Scores resumes against job descriptions using TF-IDF and cosine similarity combined with skill matching (70% similarity + 30% skill match), with matching and missing skills per candidate.",
      "Built a bulk-upload recruiter leaderboard and a candidate mode that returns an ATS score with improvement hints.",
      "Added a voice-enabled AI interview, camera proctoring with MediaPipe and YOLOv8, and a Dockerized code sandbox, powered by local Ollama agents. React + TypeScript frontend, FastAPI backend.",
    ],
    href: "https://smart-hire-8ysf.vercel.app/",
    categories: ["AI / ML", "Full-Stack"],
    live: "https://smart-hire-8ysf.vercel.app/",
    github: "https://github.com/Moksh008/SmartHire",
    year: "2026",
    logo: "",
    image: "/assets/projects/smarthire.webp",
    tags: [
      { id: 1, name: "TypeScript", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "SQLite", path: "/assets/logos/sqlite.svg" },
    ],
  },
  {
    id: 7,
    slug: "clintel-ai",
    title: "Clintel AI — Pharma Competitive Intelligence",
    description:
      "A competitive intelligence dashboard for pharma teams that surfaces market signals and turns them into AI-generated marketing briefs.",
    subDescription: [
      "Built a React landing experience with an interactive Three.js globe, a live market monitor and an intelligence-engine walkthrough.",
      "Designed strategic-brief views that translate competitor and regulatory signals into recommended actions.",
      "Implemented separate admin and user dashboards with protected routes and smooth-scroll animations.",
    ],
    href: "https://github.com/Moksh008/Clintel_AI",
    categories: ["Full-Stack"],
    github: "https://github.com/Moksh008/Clintel_AI",
    year: "2026",
    logo: "",
    image: "/assets/projects/clintel-ai.webp",
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Three.js", path: "/assets/logos/threejs.svg" },
      { id: 3, name: "Vite", path: "/assets/logos/vitejs.svg" },
      { id: 4, name: "JavaScript", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 1,
    slug: "sentinelai",
    pipeline: [["Infrastructure data", "assets, services, CVEs"], ["Neo4j knowledge graph", "10,000+ entities"], ["GraphRAG reasoning", "multi-hop attack paths"], ["Attacker / Defender agents", "simulated kill-chains"], ["Remediation report", "MITRE ATT&CK prioritised"]],
    title: "SentinelAI — Cyber Defense Digital Twin",
    description:
      "An AI-powered cyber defense digital twin that transforms infrastructure data into a Neo4j knowledge graph and runs multi-agent attack path simulations.",
    subDescription: [
      "Transformed infrastructure data into a Neo4j knowledge graph enabling GraphRAG-based reasoning over 10,000+ entities.",
      "Designed a multi-agent AI system (Attacker, Defender, Report Generator) that simulates attack paths.",
      "Prioritized vulnerabilities using MITRE ATT&CK and CVE intelligence to generate explainable remediation reports automatically.",
    ],
    href: "https://project-cyber-nautes.vercel.app",
    categories: ["Security", "Agents"],
    live: "https://project-cyber-nautes.vercel.app",
    github: "https://github.com/Moksh008/SentinelAI",
    year: "2026",
    logo: "",
    image: "/assets/projects/sentinelai.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "FastAPI", path: "/assets/logos/react.png" },
      { id: 3, name: "Neo4j", path: "/assets/logos/firebase.png" },
      { id: 4, name: "GraphRAG", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 11,
    slug: "indopsyche-adapt",
    pipeline: [["Research", "hybrid BM25 + dense retrieval"], ["Adaptation candidates", "IndicTrans2 · 22 languages"], ["Back-translation", "independent MT check"], ["LLM critic + evaluators", "semantic · cultural · psychometric"], ["Ranker", "explainable reward engine"]],
    title: "IndoPsyche Adapt — Agentic Cultural Adaptation of Psych Assessments",
    description:
      "An evidence-grounded, human-validated agentic AI platform that helps researchers culturally adapt and validate psychological assessment instruments for diverse Indian populations. Runs fully free on open-weight models.",
    subDescription: [
      "Built an agent pipeline (research → adaptation candidates → MT baseline → independent back-translation → LLM critic → evaluators → ranker) on local Ollama models such as Gemma 3 and Qwen 3.",
      "Implemented hybrid BM25 + dense cross-lingual retrieval over curated cultural-psychiatry literature, with IndicTrans2 covering 22 Indian languages.",
      "Designed an explainable reward engine scoring semantic, cultural, linguistic and psychometric fit minus risk. The literal MT baseline ranked last on 14 of 15 GAD-7/PHQ-9 items.",
    ],
    href: "https://github.com/Moksh008/Pscyomed",
    categories: ["Agents", "AI / ML"],
    github: "https://github.com/Moksh008/Pscyomed",
    year: "2026",
    logo: "",
    image: "/assets/projects/indopsyche.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "Ollama", path: "/assets/logos/git.svg" },
      { id: 3, name: "RAG", path: "/assets/logos/azure.svg" },
      { id: 4, name: "NLP", path: "/assets/logos/html.png" },
    ],
  },
  {
    id: 2,
    slug: "saarthii",
    title: "Saarthii — Agentic AI Complaint Routing",
    description:
      "Agentic AI system for automated citizen complaint routing and duplicate detection. National Finalist at Bharat Mandapam.",
    subDescription: [
      "Reduced complaint processing time by 60% using agentic AI routing and ML-based duplicate detection across 5,000+ citizen records.",
      "Cut manual review effort by 70% by building intelligent department-matching pipelines with real-time tracking.",
      "Recognized as National Finalist at Bharat Mandapam.",
    ],
    href: "https://saarthii-seven.vercel.app",
    badge: "National Finalist · Bharat Mandapam",
    categories: ["Agents", "AI / ML"],
    live: "https://saarthii-seven.vercel.app",
    github: "https://github.com/Moksh008/Saarthii",
    year: "2026",
    logo: "",
    image: "/assets/projects/saarthii.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "AI Agents", path: "/assets/logos/react.png" },
      { id: 3, name: "NLP", path: "/assets/logos/html.png" },
      { id: 4, name: "ML Pipelines", path: "/assets/logos/css.png" },
    ],
  },
  {
    id: 3,
    slug: "dermora-ai",
    pipeline: [["Voice input", "WebSocket audio stream"], ["Deepgram STT", "real-time transcription"], ["LLM reasoning", "wellness context"], ["Response", "sub-2s end-to-end latency"]],
    title: "Dermora.AI — Real-Time Conversational AI Assistant",
    description:
      "A real-time AI mental health & wellness assistant delivering sub-2s response latency in production.",
    subDescription: [
      "Delivered sub-2s response latency in production using Deepgram speech-to-text and LLM reasoning.",
      "Integrated a WebSocket-based conversational UI for real-time bi-directional audio/text streaming.",
      "Built skin & wellness intelligence tracking routines for chronic condition monitoring.",
    ],
    href: "https://dermora-ai.vercel.app",
    categories: ["AI / ML", "Full-Stack"],
    live: "https://dermora-ai.vercel.app",
    github: "https://github.com/Moksh008/dermora",
    year: "2026",
    logo: "",
    image: "/assets/projects/project-screenshot.webp",
    tags: [
      { id: 1, name: "Generative AI", path: "/assets/logos/react.svg" },
      { id: 2, name: "PyTorch", path: "/assets/logos/django.png" },
      { id: 3, name: "Speech AI", path: "/assets/logos/html.png" },
      { id: 4, name: "WebSockets", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 4,
    slug: "ai-interviewer",
    title: "AI Interviewer — Interview Preparation Simulator",
    description:
      "An NLP-based interview simulator with embedding-similarity scoring adopted by 100+ students.",
    subDescription: [
      "Achieved 85%+ user satisfaction on feedback quality using NLP-based evaluation.",
      "Implemented embedding-similarity scoring for candidate answer comparison against gold standards.",
      "Adopted by 100+ active student users for tech & behavioral mock interviews.",
    ],
    href: "https://ai-mock-interview-henna.vercel.app/",
    categories: ["AI / ML", "Full-Stack"],
    live: "https://ai-mock-interview-henna.vercel.app/",
    github: "https://github.com/Moksh008/ai-mock",
    year: "2025",
    logo: "",
    image: "/assets/projects/ai-interviewer.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "LLMs", path: "/assets/logos/react.png" },
      { id: 3, name: "Embeddings", path: "/assets/logos/firebase.png" },
      { id: 4, name: "Scikit-learn", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
];

export const mySocials = [
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/moksh-k-6ab504231/",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "GitHub",
    href: "https://github.com/moksh008",
    icon: "/assets/logos/github.svg",
  },
];

export const Certificate = [
  {
    title: "Amazon Smbhav 2026 — Bharat Mandapam",
    job: "Invited by Amazon x IIT Delhi to Amazon Smbhav Summit 2026",
    date: "Dec 2026",
    contents: [
      "🎤 Invited by Amazon and IIT Delhi to Amazon Smbhav 2026 at Bharat Mandapam, New Delhi, as a RAKSHAM finalist with Satark, our pre-payment UPI scam shield.",
    ],
  },
  {
    title: "RAKSHAM — IIT Delhi x Amazon x I4C",
    job: "Top 8 Finalist, RAKSHAM National AI Cybersecurity Hackathon",
    date: "Oct 2026",
    contents: [
      "🏆 Top 8 nationally at RAKSHAM (Problem Statement 02), organised by Amazon, IIT Delhi and the Indian Cyber Crime Coordination Centre (I4C, MHA). Built Satark, an on-device AI scam shield, during the 48-hour grand finale at IIT Delhi.",
    ],
  },
  {
    title: "Chitkara University x Evolve AI",
    job: "Winner, V2V SharkTank Finale (2026)",
    date: "Aug 2026",
    contents: [
      "🏆 Issued by Chitkara University x Evolve AI in August 2026 for top innovation pitch and execution.",
    ],
  },
  {
    title: "IIT Bhubaneswar",
    job: "1st Place, GenAI Hackathon — IIT Bhubaneswar (2025)",
    date: "July 2025",
    contents: [
      "🏆 Won Odisha's first-ever GenAI Hackathon among 500+ innovators and 125+ competing teams across India!",
    ],
  },
  {
    title: "HackIndia",
    job: "Regional Winner, HackIndia Spark 7 (Web3 Track)",
    date: "May 2025",
    contents: [
      "🏆 Regional Winner & Advanced as National Finalist in HackIndia Spark 7.",
    ],
  },
  {
    title: "Kalvium",
    job: "National Winner, CampusLeet Coding Competition",
    date: "October 2024",
    contents: [
      "🏆 National Winner in CampusLeet Coding Challenge by Kalvium.",
    ],
  },
];

export const experiences = [
  {
    title: "Software Developer Intern",
    job: "Unsaidtalks (Remote, Part-Time)",
    date: "Aug 2025 – July 2026",
    contents: [
      "Achieved a 90+ Lighthouse score and 25% lower API latency by implementing and optimizing full-stack AI-integrated features (React frontend, NestJS backend) for 500+ users.",
      "Streamlined deployments by implementing Docker containerization and GitHub Actions CI/CD pipelines, resulting in faster and more reliable releases.",
      "Integrated end-to-end Razorpay payment workflow in an Agile/Scrum environment.",
    ],
  },
  {
    title: "Technical Team Member",
    job: "Evolve AI — Chitkara University",
    date: "Mar 2025 – Present",
    contents: [
      "Delivered ML and GenAI hackathon solutions by leading cross-functional project teams, resulting in multiple hackathon podium finishes representing the club.",
      "Conceptualized and executed technical infrastructures, workshops, and campaigns centered around artificial intelligence and emerging tech.",
    ],
  },
];

export const education = [
  {
    degree: "B.E. Computer Science (AI & Software Engineering)",
    institution: "Chitkara University (Rajpura, Punjab)",
    period: "Aug 2024 – Aug 2028",
    grade: "CGPA: 9.11 / 10",
    coursework: "Machine Learning, Data Structures & Algorithms, Database Systems, Operating Systems, Computer Networks, Artificial Intelligence",
  },
  {
    degree: "Associate Degree in AI",
    institution: "Saras AI Institute (Online)",
    period: "Mar 2026 – Present",
    grade: "Specialization",
    coursework: "GenAI, RAG, LangChain, Agentic Workflows, AWS, Databricks",
  },
];

export const certifications = [
  { name: "Microsoft AZ-900 (Azure Fundamentals)", issuer: "Microsoft" },
  { name: "Microsoft DP-900 (Azure Data Fundamentals)", issuer: "Microsoft" },
  { name: "Intro to Generative AI", issuer: "Google Cloud / Coursera" },
  { name: "Deloitte Cyber", issuer: "Deloitte" },
  { name: "Accenture Dev & Technology", issuer: "Accenture" },
];

export const technicalSkills = {
  aiMl: ["Machine Learning", "Deep Learning", "Supervised/Unsupervised Learning", "NLP", "Computer Vision", "Generative AI", "LLMs", "RAG", "Embeddings", "Agentic Workflows", "LangChain", "Structured Outputs"],
  mlFrameworks: ["PyTorch", "TensorFlow", "Scikit-learn", "Hugging Face", "Deepgram"],
  languages: ["Python", "TypeScript", "JavaScript", "SQL", "C++"],
  frameworksTools: ["React", "Next.js", "NestJS", "Docker", "Git", "GitHub Actions", "REST APIs", "WebSockets", "CI/CD"],
  cloudInfra: ["Microsoft Azure (AZ-900, DP-900)", "AWS", "Databricks", "Airflow"],
  coreCs: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
};

const articles = [
  {
    id: "nvidia-object-oriented-agents",
    title: "What if building AI agents could feel more like writing normal Python? 🤯",
    description: "An architectural deep-dive into NVIDIA's Object-Oriented Agents (NOOA) framework — combining OOP abstractions with AI-native behavior.",
    image: "/assets/projects/nooa.webp",
    date: "Aug 2026",
    readTime: "5 min read",
    category: "AI & ML",
    author: "Moksh Kulshrestha",
    tags: ["Agentic AI", "NVIDIA", "Python", "OOP", "LLMs", "Software Engineering"],
    featured: true,
    githubUrl: "https://github.com/NVIDIA-NeMo/labs-OO-Agents",
    paperUrl: "https://arxiv.org/abs/2607.20709",
    linkedinUrl: "https://lnkd.in/p/gWcxzNgE",
    content: `
      ## The Concept: Object-Oriented Agentic Abstractions

      I came across **NVIDIA’s Object-Oriented Agents (NOOA)** framework, and the core paradigm shift immediately caught my attention.

      What if we designed AI agents using the exact same abstractions we already rely on every single day to build software?

      Instead of managing separate prompt files, tool schemas, callbacks, and complex DAG orchestration workflows, NOOA brings these concepts together inside a clean Python class.

      ### Software Abstraction Mapping

      Think about it:
      - **Methods** = Agent Capabilities
      - **Fields** = Agent State
      - **Docstrings** = Prompts & Behavioral Instructions
      - **Type Annotations** = Contracts & Schema Enforcements
      - **Normal Python Methods** = Deterministic Business Logic
      - **\`...\` Methods** = LLM-Driven Autonomous Behavior

      ---

      ## Code Architecture Example

      Here is how clean and intuitive building an agent becomes under NOOA:

      \`\`\`python
      from oo_agents import Agent

      class SupportAgent(Agent):
          order_db: OrderDB

          def is_refund_eligible(self, order: Order) -> bool:
              """Deterministic Python logic for refund validation."""
              return order.delivered and order.days_since_delivery <= 30

          async def triage(self, message: str, order: Order) -> Ticket:
              """Create a typed support ticket based on customer request."""
              ...
      \`\`\`

      The interesting part is that this isn't just a research paper. NVIDIA has released NOOA as an open-source Python framework complete with tutorials, execution tracing, typed interfaces, memory management, and multi-model backend support.

      ---

      ## Why This Philosophy Matters

      AI agents don't necessarily need entirely new, hyper-complex programming paradigms. We already know how to build robust, maintainable software using:

      > **Objects → State → Methods → Interfaces → Contracts**

      As agents become increasingly capable of reasoning, using tools, writing code, maintaining state, and operating autonomously, making them **testable, debuggable, maintainable, and understandable** becomes just as critical as making the underlying base models more powerful.

      Maybe the next step in AI engineering isn't replacing traditional software engineering...  
      **Maybe it's combining software engineering with AI-native behavior. 🚀**
    `,
  },
  {
    id: "sentinel-ai-graphrag-digital-twin",
    title: "SentinelAI: Neo4j GraphRAG Cyber Defense & Autonomous Digital Twin",
    description: "Designing a real-time GraphRAG threat detection system that models multi-agent MITRE ATT&CK kill-chains across enterprise networks.",
    image: "/assets/projects/sentinelai.webp",
    date: "Jul 2026",
    readTime: "7 min read",
    category: "AI & ML",
    author: "Moksh Kulshrestha",
    tags: ["GraphRAG", "Neo4j", "Cybersecurity", "PyTorch", "Graph Neural Networks"],
    featured: false,
    githubUrl: "https://github.com/Moksh008/SentinelAI",
    linkedinUrl: "https://www.linkedin.com/in/moksh-k-6ab504231/",
    content: `
      ## Building Graph-Native Cyber Defense Systems
      Traditional SIEM systems struggle to connect multi-stage lateral movement threats across vast corporate networks. By combining Neo4j graph databases with Retrieval-Augmented Generation (GraphRAG), SentinelAI constructs an active Digital Twin of enterprise infrastructure.

      ## Key Architectural Principles
      1. **Knowledge Graph Vectorization**: Mapping IP endpoints, credentials, and firewall rules into Neo4j graph nodes.
      2. **GraphRAG Reasoning**: Querying 2-hop entity relationships alongside vector similarity embeddings.
      3. **Autonomous Remediation**: Triggering dynamic containment protocols when anomaly confidence exceeds thresholds.
    `,
  },
  {
    id: "decentralized-real-estate-web3",
    title: "Decentralized Real Estate: Merging Web3 & Smart Contracts",
    description: "How blockchain technology and smart contracts are transforming property rentals, fractional ownership, and automated rental intelligence platforms.",
    image: "/assets/projects/opulrent.webp",
    date: "Jul 2026",
    readTime: "5 min read",
    category: "Web3",
    author: "Moksh Kulshrestha",
    tags: ["Web3", "Ethereum", "Smart Contracts", "Solidity"],
    featured: false,
    githubUrl: "https://github.com/moksh008",
    linkedinUrl: "https://www.linkedin.com/in/moksh-k-6ab504231/",
    content: `
      ## The Problem with Traditional Real Estate Rentals
      Traditional real estate transactions suffer from high intermediary fees, slow settlement times, and opaque lease terms. Smart contracts provide a transparent, immutable foundation for rent collection and property investment.

      ## Key Features of OpulRent
      - **Crypto Rent Payments**: Direct tenant-to-landlord transactions in ETH and ERC-20 tokens.
      - **Fractional Tokenization**: Allowing investors to purchase micro-shares of high-yield properties.
      - **Automated Agreements**: Escrow-backed lease enforcement with zero manual friction.
    `,
  },
  {
    id: "optimizing-machine-learning-edge-models",
    title: "Optimizing Machine Learning Models for Real-Time Edge Deployment",
    description: "Key strategies for quantizing, pruning, and deploying computer vision and predictive ML models for high-throughput, low-latency applications.",
    image: "/assets/projects/churn.webp",
    date: "Jun 2026",
    readTime: "6 min read",
    category: "Machine Learning",
    author: "Moksh Kulshrestha",
    tags: ["Machine Learning", "Model Optimization", "Python", "Deep Learning"],
    featured: false,
    content: `
      ## Why Model Optimization Matters
      Deploying large neural networks to edge devices or low-latency servers demands strict resource budgets. Quantization and layer pruning reduce model size by 4x with minimal impact on accuracy.

      ## Optimization Techniques
      1. **Post-Training Quantization (PTQ)**: Converting weights from FP32 to INT8 precision.
      2. **Structured Pruning**: Removing redundant channel weights to speed up matrix multiplications.
      3. **ONNX Runtime Acceleration**: Leveraging TensorRT and ONNX for hardware-tailored inference.
    `,
  },
  {
    id: "dermora-ai-multimodal-health-assistant",
    title: "Dermora.AI: Real-Time Multimodal Health Assistance with Sub-2s Latency",
    description: "Architecting a production-ready conversational AI assistant using Deepgram speech recognition, WebSocket streaming, and PyTorch multimodal vision.",
    image: "/assets/projects/project-screenshot.webp",
    date: "May 2026",
    readTime: "6 min read",
    category: "AI & ML",
    author: "Moksh Kulshrestha",
    tags: ["PyTorch", "Speech AI", "WebSockets", "Generative AI"],
    featured: false,
    content: `
      ## Building Real-Time Conversational Interfaces
      In healthcare and wellness applications, response latency must feel instant. By pairing WebSocket streaming with streaming STT (Deepgram) and quantized LLM inference, we achieved sub-2-second end-to-end voice latency.

      ## System Architecture
      - **Bi-directional WebSockets**: Low-overhead full-duplex audio stream transport.
      - **Vision Analysis**: PyTorch classification pipeline for symptom detection.
    `,
  },
];

// Newest first: project build logs, then the original articles
export const blogPosts = [...buildLogs, ...articles];




// Gallery — to add a photo, put the file in public/assets/gallery/ and add an entry here.
// category: "Events" | "Hackathons" | "Projects" | "Milestones" (any new value automatically gets its own filter tab)
// Keep files under ~300 KB (WebP or JPG, ~1600px on the long edge) so the page stays fast.
export const gallery = [
  {
    src: "/assets/gallery/patent-agent-guardrails.webp",
    title: "Indian Patent Published — AI Agent Guardrails",
    caption: "Published patent application (202611115342) for tool-permission scoring and runtime guardrails in AI agents.",
    category: "Milestones",
    date: "Oct 2026",
  },
  {
    src: "/assets/gallery/raksham-iitd-1.webp",
    title: "RAKSHAM 2026 — IIT Delhi finale",
    caption: "Presenting Satark at the RAKSHAM National AI Cybersecurity Hackathon finale at IIT Delhi.",
    category: "Hackathons",
    date: "Oct 2026",
  },
  {
    src: "/assets/gallery/raksham-iitd-2.webp",
    title: "RAKSHAM 2026 — jury pitch at IIT Delhi",
    caption: "Pitching our edge-first AI scam prevention platform to the Amazon, DevClub IIT Delhi, and MHA I4C jury.",
    category: "Hackathons",
    date: "Oct 2026",
  },
  {
    src: "/assets/gallery/raksham-iitd-3.webp",
    title: "RAKSHAM 2026 — live demo setup",
    caption: "Testing the Satark Android app and multilingual call interception pipeline during the IIT Delhi finals.",
    category: "Hackathons",
    date: "Oct 2026",
  },
  {
    src: "/assets/gallery/raksham-satark-team.webp",
    title: "RAKSHAM 2026 — Team Satark",
    caption: "With teammate Piyush Wahi at IIT Delhi after placing Top 8 among 4,000+ teams.",
    category: "Hackathons",
    date: "Oct 2026",
  },
  {
    src: "/assets/gallery/raksham-iitd-cert.webp",
    title: "RAKSHAM 2026 — Top 8 Grand Finalist",
    caption: "Certificate of Appreciation from Amazon, I4C (MHA), and Learning Links Foundation at IIT Delhi.",
    category: "Milestones",
    date: "Oct 2026",
  },
  {
    src: "/assets/gallery/v2v-sharktank-1.webp",
    title: "V2V SharkTank Finale 2026 — Winner",
    caption: "Winning the Design Thinking with AI to MVP finale at Chitkara University with SentinelAI.",
    category: "Hackathons",
    date: "Aug 2026",
  },
  {
    src: "/assets/gallery/v2v-sharktank-2.webp",
    title: "V2V SharkTank Finale — on stage",
    caption: "With faculty, mentors, and team celebrating our first-place pitch for SentinelAI.",
    category: "Hackathons",
    date: "Aug 2026",
  },
  {
    src: "/assets/gallery/bharat-mandapam-saarthii-2.webp",
    title: "India Innovates 2026 — Bharat Mandapam",
    caption: "Team Saarthii at Bharat Mandapam, New Delhi for the National Civic Tech Hackathon finals.",
    category: "Hackathons",
    date: "May 2026",
  },
  {
    src: "/assets/gallery/bharat-mandapam-saarthii-1.webp",
    title: "Saarthii — multilingual citizen portal",
    caption: "Smart Public Service CRM built on CPGRAMS with regional language support and AI triage.",
    category: "Projects",
    date: "May 2026",
  },
  {
    src: "/assets/gallery/bharat-mandapam-saarthii-3.webp",
    title: "Saarthii — civic grievance heat map",
    caption: "Real-time geospatial grievance clustering dashboard reducing resolution time from 43 to 7 days.",
    category: "Projects",
    date: "May 2026",
  },
  {
    src: "/assets/gallery/india-ai-summit-1.webp",
    title: "India AI Impact Summit 2026",
    caption: "Engaging with industry leaders and live AI demos at Bharat Mandapam with the Evolve AI team.",
    category: "Events",
    date: "Mar 2026",
  },
  {
    src: "/assets/gallery/india-ai-summit-2.webp",
    title: "India AI Impact Summit — Bharat Mandapam",
    caption: "Representing Chitkara University & Evolve AI Club at the India AI Impact Summit 2026 in New Delhi.",
    category: "Events",
    date: "Mar 2026",
  },
  {
    src: "/assets/gallery/india-ai-summit-3.webp",
    title: "India AI Impact Summit — quantum & AI showcase",
    caption: "Exploring frontier AI infrastructure and quantum hardware exhibits from global tech leaders.",
    category: "Events",
    date: "Mar 2026",
  },
  {
    src: "/assets/gallery/hackindia-leela-1.webp",
    title: "HackIndia National Finals — The Leela Palace",
    caption: "Top 10 National Finalists in the Web3 Track representing Punjab at The Leela Palace, New Delhi.",
    category: "Hackathons",
    date: "Sep 2025",
  },
  {
    src: "/assets/gallery/hackindia-leela-2.webp",
    title: "HackIndia National Finals — trophies",
    caption: "Finalist trophies lined up at The Leela Palace, New Delhi for the HackIndia Web3 showdown.",
    category: "Hackathons",
    date: "Sep 2025",
  },
  {
    src: "/assets/gallery/opulrent-copyright.webp",
    title: "OpulRent — Official Copyright Grant",
    caption: "Registered copyright (LD-20250171136) granted by the Registrar of Copyrights, Government of India.",
    category: "Milestones",
    date: "Aug 2025",
  },
  {
    src: "/assets/gallery/iit-bbs-genai-1.webp",
    title: "GenAI Hackathon 2025 — 1st Place at IIT Bhubaneswar",
    caption: "Team Evolve AI winning ₹50,000 first prize at Jazzee Technologies × IIT Bhubaneswar with Dermora.",
    category: "Hackathons",
    date: "Jul 2025",
  },
  {
    src: "/assets/gallery/iit-bbs-genai-2.webp",
    title: "IIT Bhubaneswar — champions on stage",
    caption: "Receiving the GenAI Hackathon 2025 winners trophy and certificates among 125+ competing teams.",
    category: "Hackathons",
    date: "Jul 2025",
  },
  {
    src: "/assets/gallery/iit-bbs-genai-3.webp",
    title: "IIT Bhubaneswar — Dermora final pitch",
    caption: "Presenting Dermora's AI wellness architecture and UI/UX to the IIT Bhubaneswar judging panel.",
    category: "Hackathons",
    date: "Jul 2025",
  },
  {
    src: "/assets/gallery/ai-masterclass-2025.webp",
    title: "AI Masterclass — Chitkara University",
    caption: "Delivering a session during the 3-day AI Masterclass by Dr. Ashok K Chitkara (100/100 exam score).",
    category: "Events",
    date: "Jul 2025",
  },
  {
    src: "/assets/gallery/hackindia-spark7-1.webp",
    title: "HackIndia Spark 7 — Rank 1 Punjab",
    caption: "Trophies and certificates from winning Rank 1 at HackIndia Spark 7 with OpulRent.",
    category: "Hackathons",
    date: "May 2025",
  },
  {
    src: "/assets/gallery/hackindia-spark7-2.webp",
    title: "HackIndia Spark 7 — winners stage",
    caption: "Celebrating our regional Web3 victory at Chitkara University with the HackIndia Spark 7 cohort.",
    category: "Hackathons",
    date: "May 2025",
  },
  {
    src: "/assets/gallery/hackforge-lt-2025.webp",
    title: "L&T EduTech HackForge 2025 — Organizer",
    caption: "Certificate of Appreciation for organizing HackForge: Think. Innovate. Prototype 2025 with Evolve AI.",
    category: "Events",
    date: "Apr 2025",
  },
  {
    src: "/assets/gallery/technova-2025-1.webp",
    title: "Tech Nova 2025 — 1st Runner-Up",
    caption: "2nd Place at Tech Nova: Pathway to Innovation for leading an AI mock interview platform build.",
    category: "Hackathons",
    date: "Feb 2025",
  },
  {
    src: "/assets/gallery/technova-2025-2.webp",
    title: "Tech Nova 2025 — team celebration",
    caption: "With the Tech Nova winning squad holding our runner-up trophies at Chitkara University.",
    category: "Hackathons",
    date: "Feb 2025",
  },
  {
    src: "/assets/gallery/campusleet-2024-1.webp",
    title: "Campusleet Challenge Winner — Kalvium",
    caption: "Winner of the October 2024 Campusleet Challenge hosted by Kalvium & Chitkara University.",
    category: "Milestones",
    date: "Oct 2024",
  },
  {
    src: "/assets/projects/satark.webp",
    title: "Satark — live call interception",
    caption: "Our RAKSHAM finale build at IIT Delhi flagging a 'Digital Arrest' scam call in Hindi, before the UPI payment.",
    category: "Hackathons",
    date: "Oct 2026",
  },
  {
    src: "/assets/projects/mcp-gateway.webp",
    title: "Mini MCP Gateway — token experiment",
    caption: "Full vs incremental tool discovery: 87% less fixed overhead per request.",
    category: "Projects",
    date: "Nov 2026",
  },
  {
    src: "/assets/projects/orca.webp",
    title: "ORCA / Neer — marine intelligence",
    caption: "Smart India Hackathon 2026 platform for Indian fishermen.",
    category: "Hackathons",
    date: "2026",
  },
  {
    src: "/assets/projects/sentinelai.webp",
    title: "SentinelAI — cyber defense twin",
    caption: "Simulate. Defend. Secure. Multi-agent attack-path simulation over a Neo4j knowledge graph.",
    category: "Projects",
    date: "2026",
  },
  {
    src: "/assets/projects/research2build.webp",
    title: "Research2Build",
    caption: "Evidence-grounded research planner built by a 5-member team.",
    category: "Projects",
    date: "2026",
  },
  {
    src: "/assets/projects/saarthii.webp",
    title: "Saarthii — Bharat Mandapam finalist",
    caption: "Agentic complaint routing for citizen grievances. National Finalist at Bharat Mandapam.",
    category: "Hackathons",
    date: "2026",
  },
  {
    src: "/assets/projects/smarthire.webp",
    title: "SmartHire",
    caption: "AI ATS resume scanner with a proctored AI interview suite.",
    category: "Projects",
    date: "2026",
  },
  {
    src: "/assets/projects/opulrent.webp",
    title: "OpulRent — HackIndia Spark 7",
    caption: "Regional winner, Web3 track: crypto rent payments and fractional property ownership.",
    category: "Hackathons",
    date: "May 2025",
  },
  {
    src: "/assets/projects/project-screenshot.webp",
    title: "Dermora.AI",
    caption: "Real-time conversational wellness assistant with sub-2s latency.",
    category: "Projects",
    date: "2026",
  },
  {
    src: "/assets/projects/clintel-ai.webp",
    title: "Clintel AI",
    caption: "Pharma competitive intelligence dashboard with a Three.js globe.",
    category: "Projects",
    date: "2026",
  },
];
