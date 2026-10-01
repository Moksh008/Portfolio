export const myProjects = [
  {
    id: 5,
    title: "Research2Build — Evidence-Grounded Research Planner",
    description:
      "A research analysis and project planning platform that discovers papers, grounds every claim in retrieved evidence, and turns findings into feasible project plans.",
    subDescription: [
      "Built a FastAPI backend with a multi-agent pipeline (analyzer, cross-paper synthesizer, feasibility, QA and deliverables agents) for evidence-grounded research analysis.",
      "Implemented paper discovery over OpenAlex and CORE with semantic retrieval backed by ChromaDB and Azure AI Search vector stores.",
      "Generated paper comparisons, limitations, opportunities and project proposals, developed in a 5-member team on a shared-contract monorepo with Docker deployment.",
    ],
    href: "https://github.com/Moksh008/Research2Build",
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
    title: "SmartHire — AI-Powered ATS Resume Scanner",
    description:
      "An AI recruitment platform with a recruiter dashboard that parses and ranks resumes by ATS score, and a proctored AI interview suite for candidates.",
    subDescription: [
      "Scores resumes against job descriptions using TF-IDF and cosine similarity combined with skill matching (70% similarity + 30% skill match), with matching and missing skills per candidate.",
      "Built a bulk-upload recruiter leaderboard and a candidate mode that returns an ATS score with improvement hints.",
      "Added a voice-enabled AI interview, camera proctoring with MediaPipe and YOLOv8, and a Dockerized code sandbox, powered by local Ollama agents. React + TypeScript frontend, FastAPI backend.",
    ],
    href: "https://smart-hire-8ysf.vercel.app/",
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
    title: "Clintel AI — Pharma Competitive Intelligence",
    description:
      "A competitive intelligence dashboard for pharma teams that surfaces market signals and turns them into AI-generated marketing briefs.",
    subDescription: [
      "Built a React landing experience with an interactive Three.js globe, a live market monitor and an intelligence-engine walkthrough.",
      "Designed strategic-brief views that translate competitor and regulatory signals into recommended actions.",
      "Implemented separate admin and user dashboards with protected routes and smooth-scroll animations.",
    ],
    href: "https://github.com/Moksh008/Clintel_AI",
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
    title: "SentinelAI — Cyber Defense Digital Twin",
    description:
      "An AI-powered cyber defense digital twin that transforms infrastructure data into a Neo4j knowledge graph and runs multi-agent attack path simulations.",
    subDescription: [
      "Transformed infrastructure data into a Neo4j knowledge graph enabling GraphRAG-based reasoning over 10,000+ entities.",
      "Designed a multi-agent AI system (Attacker, Defender, Report Generator) that simulates attack paths.",
      "Prioritized vulnerabilities using MITRE ATT&CK and CVE intelligence to generate explainable remediation reports automatically.",
    ],
    href: "https://github.com/moksh008",
    logo: "",
    image: "/assets/projects/AI.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "FastAPI", path: "/assets/logos/react.png" },
      { id: 3, name: "Neo4j", path: "/assets/logos/firebase.png" },
      { id: 4, name: "GraphRAG", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 2,
    title: "Saarthii — Agentic AI Complaint Routing",
    description:
      "Agentic AI system for automated citizen complaint routing and duplicate detection. National Finalist at Bharat Mandapam.",
    subDescription: [
      "Reduced complaint processing time by 60% using agentic AI routing and ML-based duplicate detection across 5,000+ citizen records.",
      "Cut manual review effort by 70% by building intelligent department-matching pipelines with real-time tracking.",
      "Recognized as National Finalist at Bharat Mandapam.",
    ],
    href: "https://github.com/moksh008",
    logo: "",
    image: "/assets/projects/churn.webp",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/django.png" },
      { id: 2, name: "AI Agents", path: "/assets/logos/react.png" },
      { id: 3, name: "NLP", path: "/assets/logos/html.png" },
      { id: 4, name: "ML Pipelines", path: "/assets/logos/css.png" },
    ],
  },
  {
    id: 3,
    title: "Dermora.AI — Real-Time Conversational AI Assistant",
    description:
      "A real-time AI mental health & wellness assistant delivering sub-2s response latency in production.",
    subDescription: [
      "Delivered sub-2s response latency in production using Deepgram speech-to-text and LLM reasoning.",
      "Integrated a WebSocket-based conversational UI for real-time bi-directional audio/text streaming.",
      "Built skin & wellness intelligence tracking routines for chronic condition monitoring.",
    ],
    href: "https://github.com/moksh008",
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
    title: "AI Interviewer — Interview Preparation Simulator",
    description:
      "An NLP-based interview simulator with embedding-similarity scoring adopted by 100+ students.",
    subDescription: [
      "Achieved 85%+ user satisfaction on feedback quality using NLP-based evaluation.",
      "Implemented embedding-similarity scoring for candidate answer comparison against gold standards.",
      "Adopted by 100+ active student users for tech & behavioral mock interviews.",
    ],
    href: "https://ai-mock-interview-henna.vercel.app/",
    logo: "",
    image: "/assets/projects/AI.webp",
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

export const blogPosts = [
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
    image: "/assets/projects/AI.webp",
    date: "Jul 2026",
    readTime: "7 min read",
    category: "AI & ML",
    author: "Moksh Kulshrestha",
    tags: ["GraphRAG", "Neo4j", "Cybersecurity", "PyTorch", "Graph Neural Networks"],
    featured: false,
    githubUrl: "https://github.com/moksh008",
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



