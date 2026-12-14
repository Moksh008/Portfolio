// Build logs: one long-form write-up per project.
// Every number and claim here comes from the project data in ./index.js — keep them in sync.
//
// Extra blocks the blog renderer understands (each block is separated by a blank line):
//   :::pipeline           → the project's "how it works" diagram
//   :::stats              → stat cards, one "value | label" per line
//   :::callout            → highlighted note (rest of the block is the text)
//   :::video              → the project's demo video, if it has one

export const buildLogs = [
  {
    id: "satark-stopping-upi-scams-before-the-pin",
    project: "satark",
    title: "Stopping a UPI Scam Before the PIN Screen: Building Satark",
    description:
      "How Team Satark built an on-device AI shield that listens for scam patterns during a call and steps in before the money moves — and made the Top 8 at RAKSHAM, IIT Delhi.",
    image: "/assets/projects/satark.webp",
    date: "Nov 2026",
    readTime: "7 min read",
    category: "Build Logs",
    author: "Moksh Kulshrestha",
    tags: ["On-device AI", "DistilBERT", "Cybersecurity", "UPI", "FastAPI", "React"],
    featured: true,
    githubUrl: "https://github.com/Moksh008/Iitdelhi-team-Winner",
    liveUrl: "https://iitdelhi-team-winner.vercel.app",
    content: `
## The problem: by the time you report it, the money is gone

Most fraud protection works after the fact. You notice the debit, you call the bank, you file a complaint on 1930, and then you wait. For a UPI scam that is usually too late: the transfer is instant and the money moves on within minutes.

The scams themselves follow a script. A caller claims to be from the police and announces a **"Digital Arrest"**. Someone poses as a bank or government official. A relative is supposedly in hospital and needs money right now. Or the caller talks you into **sharing your screen**. The pressure builds during the call, and the payment happens while the victim is still on the line.

So we asked a different question: what if the protection lived **between the conversation and the payment**, and stepped in before the UPI PIN screen?

:::stats
Top 8 | Nationally at RAKSHAM
22 | Scheduled Indian languages
100% | On-device inference
98 | Tests passing

## How Satark works

Satark listens to the live call, scores it for scam patterns, and escalates its response as the risk climbs. Everything runs on the phone.

:::pipeline

### 1. Scoring speech in 3-second chunks

The call audio is split into **3-second speech chunks**. Each chunk is scored by a **multilingual DistilBERT** model fine-tuned on the **ICFD-31k** dataset, looking for the patterns that show up again and again: Digital Arrest threats, fake authority, hospital emergencies and screen-sharing requests.

Short chunks matter. A scam call builds pressure over minutes, so Satark gets a running risk score as the conversation unfolds instead of one verdict at the end.

### 2. A 3-tier intervention matrix

Blocking every payment that looks a bit risky would make the app useless, so the response scales with the risk:

1. **Nudge banner**: a gentle warning when the call starts to look suspicious.
2. **A 60-second pause**: a short cooling-off period with a targeted question about the scam type Satark detected. Pressure is the scammer's main tool, and a pause breaks it.
3. **One-tap evidence pack**: for high-risk cases, a ready-to-send pack for the 1930 helpline or the bank, with the beneficiary stored as a **SHA-256 hash**.

All three tiers fire **before the UPI PIN screen**, which is the last moment a payment can still be stopped cleanly.

:::callout
The key design decision: intervene at the point of payment, not at the point of complaint. That is the difference between preventing a loss and documenting one.

## Why it runs 100% on-device

A tool that listens to phone calls has to earn trust. Sending call audio to a server would be a privacy problem and would also add delay at the exact moment speed matters. Satark runs **100% on-device**, in line with India's **DPDP Act 2023**, and covers **all 22 scheduled Indian languages**, because scams in India do not only happen in English or Hindi.

## The stack

- **Android client**: React + Capacitor
- **Backend**: FastAPI
- **Bank reviewer console**: for reviewing flagged cases and evidence packs
- **Model**: multilingual DistilBERT, fine-tuned on ICFD-31k
- **Quality**: 98 tests passing

## Watch it in action

:::video

## What came next

Satark made the **Top 8 nationally at RAKSHAM**, the National AI Cybersecurity Hackathon run by Amazon, IIT Delhi and I4C (MHA), and we were invited to showcase it at **Amazon Smbhav 2026** at Bharat Mandapam.

The biggest lesson for me: in safety products, *when* you intervene matters as much as *how accurate* your model is. A perfect classifier that alerts after the payment is worth far less than a good one that alerts before it.
`,
  },
  {
    id: "mini-mcp-gateway-bm25-tool-discovery",
    project: "mini-mcp-gateway",
    title: "Cutting AI Agent Tool Overhead by 87% with BM25 Tool Discovery",
    description:
      "Every tool you give an agent costs tokens on every request. Here's how my Mini MCP Gateway keeps that cost flat as the tool catalog grows, while adding the security a real organisation needs.",
    image: "/assets/projects/mcp-gateway.webp",
    date: "Nov 2026",
    readTime: "8 min read",
    category: "Build Logs",
    author: "Moksh Kulshrestha",
    tags: ["MCP", "AI Agents", "BM25", "Security", "Python", "TypeScript"],
    githubUrl: "https://github.com/Moksh008/Mini-MCP-gateway",
    content: `
## The hidden cost of giving agents more tools

The Model Context Protocol (MCP) makes it easy to plug tools into an AI agent. The catch shows up at scale: the usual approach sends **every tool definition with every model request**. Ten tools is fine. A whole organisation's catalog is not: you pay for those tokens on every single call, and the model has to pick the right tool out of a growing pile.

There is a second problem too. If every agent talks to every tool server directly, nobody can answer basic questions: who called what, with which permissions, and how often?

The Mini MCP Gateway puts **one secure front door** between agents and tools, and fixes both problems at once.

:::stats
87% | Less fixed tool overhead
1,740 → 225 | Tokens per request
22% | Fewer end-to-end agent tokens
10 | Tasks in the benchmark

## Architecture

:::pipeline

### A registry that speaks MCP and REST

The gateway keeps a central registry of **native MCP servers**, over both HTTP and stdio. Most organisations also have plenty of existing REST services, so the gateway **bridges REST APIs with zero code**: it reads their **OpenAPI spec** and exposes each operation as a tool.

### Security that a real deployment needs

Every request passes through a policy layer before it reaches a tool:

- **Hashed API keys**, so a leaked database does not leak credentials
- **Glob-based RBAC** where **deny always wins**, for example allow a whole group of billing tools but deny the one that issues refunds
- **Rate limits** per caller and per tool
- **Schema validation** on tool arguments before they reach the upstream service
- **Circuit breakers** so one failing upstream does not take everything down
- An **SSRF guard**, because a gateway that makes outbound requests is an obvious SSRF target
- A **redacted audit log** and **Prometheus metrics** for observability

## The interesting part: incremental tool discovery

Instead of sending the full tool catalog to the model, the gateway exposes a small set of **meta-tools**. The agent first *searches* for the tools it needs, and only those definitions get loaded into context.

Search uses **BM25**, the classic ranking function behind many search engines. It is fast, needs no GPU or embedding model, and works well on short, keyword-heavy text like tool names and descriptions. Here is a simplified sketch of the idea:

\`\`\`python
# Simplified sketch: rank tools by BM25 over their name + description,
# then load only the best matches into the agent's context.
from rank_bm25 import BM25Okapi

docs = [f"{t.name} {t.description}".lower().split() for t in tools]
index = BM25Okapi(docs)

def discover(query: str, k: int = 5):
    scores = index.get_scores(query.lower().split())
    best = sorted(range(len(tools)), key=lambda i: -scores[i])[:k]
    return [tools[i].definition for i in best]
\`\`\`

## The results

I measured it against the live gateway. The fixed tool-definition overhead dropped from **1,740 to 225 tokens per request**, an **87%** cut. Over **10 end-to-end tasks**, total agent tokens dropped by **22%**, including the extra search calls.

:::callout
The fixed overhead stays flat as the catalog grows. Adding tool number 200 costs nothing on requests that don't need it.

## Stack

- **Backend**: Python
- **Admin console**: React + TypeScript
- **Observability**: Prometheus metrics, redacted audit logs

The lesson I took away: for agent systems, context is a budget. Treating tool definitions like search results instead of a fixed system prompt is a small change that pays off on every request.
`,
  },
  {
    id: "orca-decision-basis-ai-copilot",
    project: "orca-neer",
    title: "An AI Copilot Fishermen Can Trust: Inside ORCA's Decision Basis Cards",
    description:
      "For a Smart India Hackathon 2026 problem, we built multi-agent coastal intelligence where every AI answer shows its working: risk range, validity window, the rule that fired and confidence.",
    image: "/assets/projects/orca.webp",
    date: "Oct 2026",
    readTime: "7 min read",
    category: "Build Logs",
    author: "Moksh Kulshrestha",
    tags: ["Multi-Agent", "Explainable AI", "Geospatial", "FastAPI", "Flutter"],
    githubUrl: "https://github.com/Moksh008/SIH26",
    liveUrl: "https://sih-26-tau-ten.vercel.app",
    content: `
## When a wrong answer means a boat in bad weather

Most chatbot mistakes are an inconvenience. For a fisherman deciding whether to head out, or which route to take, a confident wrong answer is dangerous. That changed how we approached **ORCA (Neer)**, our Smart India Hackathon 2026 project: real-time coastal intelligence, safe route planning and a multilingual voice advisory platform for Indian fishermen.

The rule we set ourselves: **the AI is never allowed to just say something. It has to show where the answer came from.**

## The pipeline

:::pipeline

### Finding the fish: satellite fishing-zone analysis

ORCA finds **Potential Fishing Zones (PFZ)** from satellite data, using **NOAA chlorophyll** readings and **sea-surface temperature (SST) fronts**. Chlorophyll points to plankton, and temperature fronts are where fish tend to gather.

### Getting there safely: A* routing

Knowing where the fish are is only useful if you can get there safely. ORCA plans routes with **A* search** that avoids:

- land
- foreign waters
- protected areas
- forecast bad weather

### The AI Copilot and its Decision Basis card

Fishermen can ask the AI Copilot questions in their own language, by voice. Every answer comes with a **Decision Basis card** that shows:

1. **A risk score with a range**, not a falsely precise single number
2. **The location** the answer applies to
3. **A validity window**, because sea conditions change and an answer has a shelf life
4. **The rule that fired**, so the reasoning can be checked
5. **Confidence**

:::callout
Before any number reaches the user, it is checked against the facts the system actually computed. If the language model's text disagrees with the computed data, the computed data wins.

This is the part I am proudest of. LLMs are good at explaining and terrible at being the source of truth for numbers. ORCA keeps those two jobs separate.

## Sensors in every pocket: ORCA Sea Watch

Not every fishing boat has dedicated safety equipment, but almost every fisherman has a phone. **ORCA Sea Watch** is a **Flutter** app with a **Dart / Serverpod** backend on **Serverpod Cloud** that turns the phone's **GPS, microphone, camera and motion sensor** into safety tools.

## Stack

- **Web platform**: FastAPI + React
- **Mobile**: Flutter, Dart / Serverpod on Serverpod Cloud
- **Data**: NOAA chlorophyll and SST
- **Routing**: A* search with land, border, protected-area and weather constraints

The big takeaway: in high-stakes domains, explainability is not a nice extra. It is the product. A Decision Basis card that says "risk 0.6–0.7, valid until this evening, because of this rule" is worth more than a fluent paragraph.
`,
  },
  {
    id: "indopsyche-why-literal-translation-fails",
    project: "indopsyche-adapt",
    title: "Why Literal Translation Fails Mental Health Questionnaires (and What Agents Can Do)",
    description:
      "GAD-7 and PHQ-9 don't translate word for word. IndoPsyche Adapt uses an agent pipeline, cross-lingual retrieval and an explainable reward engine to suggest culturally adapted items, and the literal translation ranked last on 14 of 15.",
    image: "/assets/projects/indopsyche.webp",
    date: "Oct 2026",
    readTime: "8 min read",
    category: "Build Logs",
    author: "Moksh Kulshrestha",
    tags: ["Agentic AI", "NLP", "Indic Languages", "RAG", "Ollama", "Mental Health"],
    githubUrl: "https://github.com/Moksh008/Pscyomed",
    content: `
## A questionnaire is not just text

Psychological assessments like **GAD-7** (anxiety) and **PHQ-9** (depression) are short questionnaires used around the world. Each item was carefully worded and validated in its original language and culture.

Translate an item word for word and you can keep the words while losing the meaning. Idioms do not carry over, the way people describe distress differs between cultures, and a question that feels neutral in one language can feel stigmatising in another. Adapting these instruments properly is slow, expert work, and India has many languages and very diverse populations.

**IndoPsyche Adapt** is an agentic AI platform that helps researchers with that work. It does not replace them: it is **evidence-grounded** and **human-validated** by design.

:::stats
22 | Indian languages via IndicTrans2
14 / 15 | Items where literal MT ranked last
₹0 | Runs on free open-weight models

## The agent pipeline

:::pipeline

Each stage is a separate agent with one job:

1. **Research**: retrieve what the cultural-psychiatry literature says about how a symptom is expressed in the target population.
2. **Adaptation candidates**: propose several culturally adapted versions of the item.
3. **MT baseline**: a plain machine translation, kept as a reference point.
4. **Independent back-translation**: translate each candidate back to check that the meaning survived.
5. **LLM critic**: point out problems with each candidate.
6. **Evaluators**: score each candidate on separate criteria.
7. **Ranker**: combine the scores into an explainable final ranking.

## Retrieval: hybrid and cross-lingual

The research agent searches a curated library of **cultural-psychiatry literature** with **hybrid retrieval**: **BM25** for exact terms combined with **dense cross-lingual embeddings**, so a query in one language can find evidence written in another. Translation is handled by **IndicTrans2**, which covers **22 Indian languages**.

## An explainable reward engine

The ranker does not just output "best candidate". It scores each one on:

- **Semantic** fit: does it mean the same thing?
- **Cultural** fit: does it match how people in this population talk about this experience?
- **Linguistic** fit: is it natural in the target language?
- **Psychometric** fit: is it likely to measure the same construct?

...**minus a risk penalty**. Every part of the score is visible, so a researcher can see *why* a candidate ranked where it did and disagree with it.

:::callout
The result that convinced me the approach works: the literal machine-translation baseline ranked last on 14 of the 15 GAD-7 / PHQ-9 items.

## Free to run, on purpose

Research groups that need this most often have the least budget. IndoPsyche Adapt runs **fully free on open-weight models** through **Ollama**, such as **Gemma 3** and **Qwen 3**, so it can run locally without API bills and without sending sensitive research data to a third party.

The lesson: agentic pipelines are most useful when every step leaves evidence a human expert can check. The goal is not to automate the researcher out; it is to give them better candidates and a clear reason for each one.
`,
  },
  {
    id: "research2build-evidence-grounded-agents",
    project: "research2build",
    title: "Every Claim Needs a Source: Building an Evidence-Grounded Research Planner",
    description:
      "Research2Build turns a research question into papers, a cross-paper synthesis and a feasible project plan, with a team of specialised agents and every claim grounded in retrieved evidence.",
    image: "/assets/projects/research2build.webp",
    date: "Sep 2026",
    readTime: "6 min read",
    category: "Build Logs",
    author: "Moksh Kulshrestha",
    tags: ["Multi-Agent", "RAG", "FastAPI", "ChromaDB", "Azure AI Search"],
    githubUrl: "https://github.com/Moksh008/Research2Build",
    liveUrl: "http://icy-pond-06feb7300.4.azurestaticapps.net/",
    content: `
## From "read 30 papers" to "here's what we can build"

Turning a research area into a real project usually means finding the right papers, reading them, comparing what they found, spotting the gaps and then working out what is actually feasible. Language models can speed that up, but they also make things up, and an invented citation in a research plan is worse than no plan at all.

**Research2Build** is built around one rule: **every claim must be grounded in retrieved evidence.**

## The pipeline

:::pipeline

### Discovery: OpenAlex and CORE

Papers come from **OpenAlex** and **CORE**, two large open scholarly databases. That gives the system real, citable sources to work from instead of whatever the model remembers.

### Semantic retrieval

Papers are indexed in **ChromaDB** and **Azure AI Search** vector stores, so the agents retrieve passages by meaning, not just keywords. Each agent works from retrieved passages, which is what keeps the output grounded.

### A team of specialised agents

The **FastAPI** backend runs a multi-agent pipeline where each agent has one job:

1. **Analyzer**: extracts findings, methods and limitations from each paper
2. **Cross-paper synthesizer**: compares papers and finds agreements, conflicts and gaps
3. **Feasibility agent**: checks whether a proposed project is realistic
4. **QA agent**: checks outputs against the evidence
5. **Deliverables agent**: produces the final comparisons and proposals

### What comes out

- **Paper comparisons**
- **Limitations** and **opportunities**
- **Project proposals** grounded in the evidence

:::callout
Splitting the work across agents with narrow jobs made each one easier to test, and gave the QA agent something concrete to check against.

## Building it as a team of five

Research2Build was a **5-member team** project. With five people working on one product, we used a **shared-contract monorepo**: the interfaces between the frontend, the backend and each agent were defined up front, so everyone could build their part in parallel without breaking each other's work. Everything ships with **Docker**.

That contract-first approach was the biggest lesson for me. In multi-agent systems the agents are like team members: clear interfaces between them matter as much as how smart each one is.
`,
  },
  {
    id: "smarthire-70-30-resume-scoring",
    project: "smarthire",
    title: "70% Similarity, 30% Skills: How SmartHire Scores and Ranks Resumes",
    description:
      "Inside SmartHire's ATS scoring, the recruiter leaderboard and the proctored AI interview suite, all powered by local Ollama agents.",
    image: "/assets/projects/smarthire.webp",
    date: "Sep 2026",
    readTime: "6 min read",
    category: "Build Logs",
    author: "Moksh Kulshrestha",
    tags: ["NLP", "TF-IDF", "Computer Vision", "YOLOv8", "Ollama", "FastAPI"],
    githubUrl: "https://github.com/Moksh008/SmartHire",
    liveUrl: "https://smart-hire-8ysf.vercel.app/",
    content: `
## Two sides of the same problem

Recruiters get far more resumes than they can read. Candidates send resumes into applicant tracking systems (ATS) and never find out why they were rejected. **SmartHire** serves both sides: a **recruiter dashboard** that ranks candidates, a **candidate mode** that explains your score, and a **proctored AI interview** for the next stage.

## The pipeline

:::pipeline

## The scoring formula

The ATS score combines two signals:

- **Text similarity (70%)**: the resume and the job description are turned into **TF-IDF** vectors and compared with **cosine similarity**. That captures overall relevance.
- **Skill match (30%)**: the share of required skills that actually appear in the resume. That catches resumes that sound relevant but are missing must-have skills.

\`\`\`python
# The idea behind SmartHire's ATS score (simplified)
similarity = cosine_similarity(tfidf(resume), tfidf(job_description))
skill_match = len(required_skills & resume_skills) / len(required_skills)

ats_score = 0.7 * similarity + 0.3 * skill_match
missing_skills = required_skills - resume_skills
\`\`\`

:::callout
The score is never just a number. Each candidate gets their matching skills and missing skills listed, so the result can be explained to both recruiters and candidates.

## Recruiter mode and candidate mode

- **Recruiters** bulk-upload resumes and get a **ranked leaderboard** with matching and missing skills for every candidate.
- **Candidates** upload one resume and get their **ATS score with improvement hints**: which skills to highlight and what is missing.

## The AI interview suite

Shortlisted candidates move to an AI interview:

- **Voice-enabled AI interviewer**, powered by local **Ollama** agents
- **Camera proctoring** with **MediaPipe** and **YOLOv8**
- A **Dockerized code sandbox** for technical questions, so candidate code runs isolated from the server

Running the models locally through Ollama keeps candidate data on the machine instead of sending resumes and interview recordings to an external API.

## Stack

- **Frontend**: React + TypeScript, Tailwind CSS
- **Backend**: FastAPI, SQLite
- **AI**: TF-IDF + cosine similarity, Ollama agents, MediaPipe, YOLOv8

The lesson: a simple, explainable formula usually beats a black-box score in hiring, because both sides need to understand and trust the result.
`,
  },
  {
    id: "saarthii-agentic-complaint-routing",
    project: "saarthii",
    title: "Saarthii: Routing Citizen Complaints with Agentic AI",
    description:
      "How agentic routing and ML duplicate detection cut complaint processing time by 60% and manual review by 70% across 5,000+ citizen records. National Finalist at Bharat Mandapam.",
    image: "/assets/projects/saarthii.webp",
    date: "Aug 2026",
    readTime: "5 min read",
    category: "Build Logs",
    author: "Moksh Kulshrestha",
    tags: ["AI Agents", "NLP", "GovTech", "ML Pipelines", "Python"],
    githubUrl: "https://github.com/Moksh008/Saarthii",
    liveUrl: "https://saarthii-seven.vercel.app",
    content: `
## The bottleneck nobody sees

When a citizen files a complaint about a broken streetlight, a water leak or a pothole, it has to reach the right department before anything gets fixed. Usually that means a person reading each complaint and forwarding it by hand. The same problem is often reported many times by different people, so the same work gets done again and again.

**Saarthii** (a guide, or charioteer) automates that first step.

:::stats
60% | Faster complaint processing
70% | Less manual review
5,000+ | Citizen records tested

## How it works

### Agentic routing

An AI agent reads each complaint, works out what it is about, and matches it to the right department. Because it is an agent rather than a fixed keyword rule, it can handle complaints that are vague, written informally or mention several issues.

### Duplicate detection

An ML model checks each new complaint against existing ones to find **duplicates**, the same issue reported by different people. Grouping them means a department sees one issue with many reports instead of many separate tickets.

### Real-time tracking

Complaints are tracked in **real time**, so it is always clear where each one is and who owns it.

## The results

Across **5,000+ citizen records**:

- complaint processing time dropped by **60%**
- manual review effort dropped by **70%**, thanks to the department-matching pipelines

:::callout
Saarthii was selected as a National Finalist at Bharat Mandapam.

The lesson: some of the most useful AI is not flashy. Getting a complaint to the right desk faster, without duplicates, is a small thing that adds up to a lot of saved time for both governments and citizens.
`,
  },
];
