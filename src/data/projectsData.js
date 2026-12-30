export const featuredProjects = [
  {
    slug: "prompt-master",
    title: "Prompt Master",
    category: "AI & Agents",
    oneLiner:
      "LLM engineering toolkit with MCP server, CLI, Agent Skill, and Next.js playground.",
    problem:
      "Prompt quality is often ad-hoc and inconsistent across AI tools, making it hard to lint, validate, evaluate, and test prompts reproducibly.",
    approach:
      "Built a zero-web-dependency Python core engine (promptmaster) powering four interfaces: an official MCP SDK v2 server (stdio + Streamable HTTP), a CLI, a portable Agent Skill, and a FastAPI + Next.js 16 web playground.",
    solution:
      "Delivered deterministic prompt linting, structured Markdown/XML prompt construction, 14 versioned templates, 7 deterministic 100-point rubrics, a source-backed lexical TF-IDF knowledge base, and optional Gemini/OpenAI-compatible optimization and test suites.",
    tech: [
      "Python",
      "FastAPI",
      "MCP",
      "Next.js",
      "React",
      "LangGraph",
      "Gemini API",
      "Supabase",
      "Docker",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "https://prompt-master-sepia.vercel.app",
    repoUrl: "https://github.com/ArnavKarwa07/Prompt-Master",
    outcomes: [
      "Shipped 9 MCP tools, 12 resources, and 6 prompts on the official MCP SDK v2.",
      "Enabled zero-LLM-key deterministic linting, templating, and rubric scoring.",
      "Unified CLI, Agent Skill, MCP server, and web playground on one core engine.",
    ],
    learnings: [
      "Separating deterministic structural checks from model judgment builds developer trust.",
      "Keeping the core engine framework-independent unlocks clean multi-surface reuse.",
    ],
  },
  {
    slug: "attire",
    title: "Attire",
    category: "Computer Vision",
    oneLiner:
      "AI digital wardrobe with garment segmentation, outfit recommendations, and analytics.",
    problem:
      "Managing a physical closet, planning weather-appropriate outfits, and identifying wardrobe gaps is repetitive and relies on guesswork.",
    approach:
      "Built a full-stack React + FastAPI platform combining automated garment segmentation (rembg / U2-Net), Gemini vision categorization, LangGraph recommendation flows, and SQLAlchemy + PostgreSQL storage.",
    solution:
      "Delivered wardrobe digitization with background removal, rule- and weather-based daily outfit recommendations, calendar planning, wear/cost-per-wear analytics, and wardrobe-gap shopping suggestions across major retailers.",
    tech: [
      "React",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "PostgreSQL",
      "Gemini",
      "LangGraph",
      "OpenCV",
      "GCP",
      "Docker",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "https://attire-omega.vercel.app",
    repoUrl: "https://github.com/ArnavKarwa07/Attire",
    outcomes: [
      "Automated garment tagging across category, color, pattern, and formality.",
      "Combined rule-based styling constraints with live weather and wear history.",
      "Deployed production frontend and containerized FastAPI backend with Clerk auth.",
    ],
    learnings: [
      "Clean background removal and consistent taxonomy matter as much as LLM styling logic.",
      "Clear local/prod abstractions (SQLite to Neon PostgreSQL, local to GCS) speed iteration.",
    ],
  },
  {
    slug: "agrotech",
    title: "AgroTech AI",
    category: "AI & Agents",
    oneLiner:
      "Smart farming platform with AI advisory, crop analysis, IoT telemetry, and weather.",
    problem:
      "Farm decision-making is often fragmented across weather forecasts, soil conditions, and manual observations, slowing response and planning.",
    approach:
      "Built a mobile-first React + FastAPI system integrating Groq AI (Llama 3), ML/DL crop & disease models, OpenWeatherMap forecasts, and live ThingSpeak IoT sensor feeds.",
    solution:
      "Delivered a deployable farming platform featuring real-time NPK, moisture, temperature, and pH monitoring, AI farming chat, photo-based disease identification, and weather-aware field recommendations.",
    tech: [
      "Python",
      "React",
      "FastAPI",
      "TensorFlow",
      "Scikit-learn",
      "Groq AI",
      "PostgreSQL",
      "ThingSpeak API",
      "IoT Integration",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "https://agro-tech-roan.vercel.app/login",
    repoUrl: "https://github.com/ArnavKarwa07/Agrotech",
    outcomes: [
      "Unified live IoT soil monitoring, weather intelligence, and AI advisory in one app.",
      "Enabled photo-based crop disease detection with treatment suggestions.",
      "Built a mobile-first PWA experience tailored for practical field workflows.",
    ],
    learnings: [
      "Operational products need low-friction workflows over flashy complexity.",
      "Realtime telemetry is most useful when paired with clear, contextual recommendations.",
    ],
  },
  {
    slug: "radis",
    title: "RADIS",
    category: "AI & Agents",
    oneLiner:
      "Multi-agent research & decision system with evidence validation and adversarial review.",
    problem:
      "Standard chatbots struggle with high-stakes research decisions because they lack structured evidence gathering, prompt safety, fault tolerance, and persistent multi-turn synthesis.",
    approach:
      "Engineered a LangGraph state-machine backend with a rotational Gemini provider failover chain, XML prompt-injection shielding around retrieved snippets, DuckDuckGo search + RAG, and incremental per-node persistence.",
    solution:
      "Shipped a full-stack React + FastAPI decision-support system with live SSE streaming, multi-turn query history restoration, adversarial critique loops, and Mermaid-backed report synthesis.",
    tech: [
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Gemini",
      "React",
      "PostgreSQL",
      "Redis",
      "SSE",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "https://radis-app.vercel.app",
    repoUrl:
      "https://github.com/ArnavKarwa07/Research-And-Decision-Intelligence-System",
    outcomes: [
      "Eliminated single-model outages via rotational Gemini/Gemma failover on 429/503/404 errors.",
      "Hardened external retrieval with XML boundary shielding against prompt injection.",
      "Preserved partial execution plans and evidence chains via incremental node persistence.",
    ],
    learnings: [
      "Resilient agent systems require defensive boundaries around both LLM APIs and retrieved text.",
      "Incremental persistence turns long-running streaming workflows into reliable user experiences.",
    ],
  },
  {
    slug: "personal-control-center",
    title: "PCC — Personal Control Center",
    category: "Full-Stack",
    downloadNote:
      "Distributed as direct downloads — Android APK (Capacitor v6) and desktop installers (Tauri v2) — backed by the serverless FastAPI API. No hosted web frontend demo.",
    oneLiner:
      "Personal OS (Android APK & desktop app) unifying tasks, projects, notes, and AI.",
    problem:
      "Personal productivity tools scatter tasks, projects, notes, schedules, and reminders across disconnected apps with poor offline support.",
    approach:
      "Built a React 18 + TypeScript SPA paired with a FastAPI + SQLAlchemy 2.0 backend, async background worker, and serverless Neon PostgreSQL/SQLite persistence, packaged for both desktop (Tauri v2) and Android (Capacitor v6).",
    solution:
      "Released v1.0.0 as direct downloadable apps—an Android APK (Capacitor v6) and desktop installers for Windows, macOS, and Linux (Tauri v2)—connected to a serverless FastAPI backend, with offline-first mutation queueing (pcc_sync_queue), global Ctrl+K CommandPalette navigation, CI/CD release workflows, and 79 passing pytest unit and integration tests.",
    tech: [
      "React",
      "TypeScript",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "SQLite",
      "Tauri v2",
      "Capacitor v6",
      "Docker",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/PCC_Personal-Control-Center",
    outcomes: [
      "Shipped official v1.0.0 across Web, Desktop (Tauri v2), and Android (Capacitor v6).",
      "Added offline-first sync queue with deduplication and auto-flush on reconnection.",
      "Backed the FastAPI service with automated CI checks and 79 passing tests.",
    ],
    learnings: [
      "Sharing one typed web core across Tauri and Capacitor drastically cuts cross-platform maintenance.",
      "Serverless PostgreSQL requires deliberate pooling (NullPool, pre-ping, recycling) for stability.",
    ],
  },
  {
    slug: "automated-eda",
    title: "Automated EDA",
    category: "AI & Agents",
    oneLiner:
      "AI-assisted EDA platform for guided cleaning, transformation, and Plotly dashboards.",
    problem:
      "Early-stage dataset analysis is repetitive and inconsistent, slowing experimentation and model iteration.",
    approach:
      "Designed a step-by-step CSV pipeline supporting both AI mode (Groq + LangGraph + MCP) and manual control across cleaning, transformation, classification, and visualization.",
    solution:
      "Built and deployed a FastAPI + React 19 application that handles CSV uploads up to 100MB and generates interactive Plotly dashboards, correlation heatmaps, and downloadable diagnostic reports.",
    tech: [
      "FastAPI",
      "React",
      "Pandas",
      "Scikit-learn",
      "Plotly",
      "LangGraph",
      "Groq API",
      "MCP",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "https://auto-eda-pink.vercel.app/",
    repoUrl: "https://github.com/ArnavKarwa07/Automated_EDA",
    outcomes: [
      "Reduced repetitive pre-modeling EDA work with a reusable step-by-step pipeline.",
      "Standardized first-pass data quality checks and visual insight generation.",
      "Paired automated AI parameter selection with full manual override controls.",
    ],
    learnings: [
      "Automation should accelerate analysts, not hide critical data quality checks.",
      "Visualization defaults matter heavily for first-impression insight quality.",
    ],
  },
];

export const additionalProjects = [
  {
    slug: "pattern-recognition-speech",
    title: "Robust AI-Generated Speech Detection",
    category: "Data & ML",
    oneLiner:
      "Comparative study of MFCC+SVM, Log-Mel CNN, and wav2vec 2.0+SVM for deepfake speech detection.",
    problem:
      "Speech deepfake detectors often look strong in-domain yet fail to generalize to unseen TTS generators or degraded real-world audio.",
    approach:
      "Implemented three reproducible pipelines under one evaluation protocol comparing classical features (MFCC + RBF SVM), a compact 2-D CNN on Log-Mel spectrograms, and frozen wav2vec 2.0 embeddings + SVM across ASVspoof 2019 LA, external CD-ADD, and degraded-audio conditions.",
    solution:
      "Built an installable Python CLI (speechdeepfake) with cluster-bootstrap CIs, robustness testing (MP3, narrowband, noise), 34 generated figures, and an automated markdown report.",
    tech: [
      "Python",
      "PyTorch",
      "Transformers",
      "wav2vec 2.0",
      "Scikit-learn",
      "Librosa",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/Pattern_Recognition",
    outcomes: [
      "Pilot ASVspoof 2019 LA eval: wav2vec 2.0 + SVM reached 8.00% EER and 0.978 ROC-AUC.",
      "Benchmarked cross-domain generalization on newer TTS systems in CD-ADD.",
      "Quantified degradation across MP3 compression, narrowband audio, and 20 dB noise.",
    ],
    learnings: [
      "Pretrained speech embeddings dominate in-domain, yet external generalization remains hard.",
      "Standardizing splits, thresholds, and preprocessing enables fair like-for-like model comparison.",
    ],
  },
  {
    slug: "courtos",
    title: "CourtOS",
    category: "Full-Stack",
    oneLiner:
      "NBA-inspired arena operations dashboard with telemetry ingest, incident detection, and play-state overlay gating.",
    problem:
      "High-tech arena LED court projections and telemetry streams need strict safety gating so visual overlays do not distract players during live play.",
    approach:
      "Designed a FastAPI + React/TypeScript operations system with structured telemetry ingestion, canonical arena state management, kinematic threshold incident detection, and SSE live streaming.",
    solution:
      "Built a simulation-ready dashboard displaying game clock, play state, kinematic incidents, state-gated court overlays, and simulated network-policy recommendations.",
    tech: [
      "Python",
      "FastAPI",
      "Pydantic",
      "React",
      "TypeScript",
      "SSE",
      "Docker",
      "Playwright",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/CourtOS",
    outcomes: [
      "Modeled deterministic play-state gating for live arena court overlays.",
      "Streamed canonical arena state updates to the React dashboard over SSE.",
      "Covered domain logic and API contracts with pytest and Playwright tests.",
    ],
    learnings: [
      "Explicit state machines keep safety-critical operational UIs predictable.",
      "Labeling simulated vs real hardware boundaries prevents misleading MVP demos.",
    ],
  },
  {
    slug: "themonitor",
    title: "TheMonitor",
    category: "Computer Vision",
    oneLiner:
      "Local-first, lightweight webcam posture monitoring daemon and GUI powered by MediaPipe Pose.",
    problem:
      "Long desk sessions lead to slouching and eye strain, while cloud-based webcam tools raise privacy and resource-usage concerns.",
    approach:
      "Built a background Python daemon sampling one webcam frame every few seconds via MediaPipe Pose and OpenCV, paired with a Tkinter calibration GUI and pure-function posture scoring rules.",
    solution:
      "Shipped a zero-cloud CLI + desktop utility with sustained bad-posture detection (~45s threshold), 5-minute alert cooldowns, silent Windows toast alerts, optional login startup, and wellness reminders (water, stretch, eye break, stand-up).",
    tech: ["Python", "MediaPipe", "OpenCV", "Tkinter", "YAML", "pytest"],
    previewImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/TheMonitor",
    outcomes: [
      "Processed every frame locally with zero uploads, storage, or continuous video streaming.",
      "Reduced false-positive alerts via sustained posture timers and throttling cooldowns.",
      "Added live green/yellow/red skeleton calibration overlay and Windows Registry startup support.",
    ],
    learnings: [
      "Alert fatigue kills wellness tools faster than missed detections.",
      "Periodic single-frame sampling keeps computer vision daemons practically invisible on CPU.",
    ],
  },
  {
    slug: "stockpilot",
    title: "StockPilot",
    category: "Full-Stack",
    oneLiner:
      "Multi-tenant inventory platform (v2.0) with org-level isolation, four-tier RBAC, and audit trails.",
    problem:
      "Inventory systems often lack strict multi-tenant separation, granular permissions, and traceable stock movement histories.",
    approach:
      "Built an organization-scoped workspace model with JWT access/refresh token rotation, four-tier RBAC (owner, admin, manager, staff), and audit-logged CRUD and transfer workflows.",
    solution:
      "Delivered a Next.js 14 + Tailwind CSS + FastAPI platform with multi-warehouse stock grids, adjustments/transfers, low-stock alerts, order lifecycles, and user invitation flows.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "SQLAlchemy",
      "RBAC",
      "JWT",
      "SQLite",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl:
      "https://github.com/ArnavKarwa07/Customizable_Inventory_Management_System",
    outcomes: [
      "Enforced org-scoped data isolation across every inventory, order, and user query.",
      "Implemented four-tier RBAC with owner/admin/manager/staff permission matrices.",
      "Added full audit trail logging and multi-warehouse transfer history in v2.0.",
    ],
    learnings: [
      "Authorization modeling must be treated as core product architecture from day one.",
      "Multi-tenant UX should expose workspace scope clearly to avoid operator mistakes.",
    ],
  },
  {
    slug: "nyayalens-ai",
    title: "NyayaLens AI",
    category: "AI & Agents",
    oneLiner:
      "RAG-powered Indian legal analysis platform for clause Q&A, conflict checks, and amendment tracking.",
    problem:
      "Indian legal documents are dense, cross-referential, and amendment-heavy, making manual interpretation and comparison slow.",
    approach:
      "Built a legal-document RAG workflow with context-aware chat, citation-backed retrieval, and cross-document reasoning tailored to Indian legislative structures.",
    solution:
      "Delivered an MVP with Next.js + FastAPI supporting structured legal summaries, clause-level querying, cross-act contradiction detection, and version/amendment tracking.",
    tech: [
      "Next.js",
      "FastAPI",
      "RAG",
      "Groq API",
      "Transformers",
      "spaCy",
      "Vector DB",
      "Neo4j",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1521790797524-b2497295b8a0?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/Nyaya-AI",
    outcomes: [
      "Enabled faster legal interpretation with citation-grounded AI answers.",
      "Added cross-act contradiction checks for policy and legal review use cases.",
      "Established a domain-specific RAG architecture for Indian legal text.",
    ],
    learnings: [
      "Legal AI must optimize for traceability, not only response fluency.",
      "Domain-specific structure modeling improves retrieval relevance significantly.",
    ],
  },
  {
    slug: "dynamic-finance-agent",
    title: "Dynamic Personal Finance Agent",
    category: "AI & Agents",
    oneLiner:
      "AI-driven finance assistant for tracking spending, budgeting, and adaptive financial planning.",
    problem:
      "Most personal finance apps are static and fail to adapt recommendations as user behavior changes.",
    approach:
      "Engineered a LangGraph-based workflow combining expense tracking, financial APIs, RAG knowledge, and Groq-powered reasoning across progressive stages.",
    solution:
      "Built a React + FastAPI + PostgreSQL system with JWT auth, Redis caching, and conversational guidance for budgeting and goal planning.",
    tech: [
      "React",
      "FastAPI",
      "LangGraph",
      "Groq API",
      "PostgreSQL",
      "Redis",
      "Pandas",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/Dynamic-Personal-Finance-Agent",
    outcomes: [
      "Built a progressive multi-stage LangGraph workflow from onboarding to planning.",
      "Automated recurring spending analysis and conversational budgeting support.",
      "Demonstrated practical agentic AI with persistent financial state.",
    ],
    learnings: [
      "Financial guidance UX depends on conservative, transparent recommendations.",
      "Workflow state design is critical for reliable multi-step agent behavior.",
    ],
  },
  {
    slug: "uidai-geospatial-equity",
    title: "UIDAI Geospatial Equity Mapping",
    category: "Data & ML",
    oneLiner:
      "Geospatial equity analysis of 3.4M+ Aadhaar enrollment and biometric update records (Hackathon 2026).",
    problem:
      "Service delivery inequities across regions and pincodes are difficult to spot without structured inequality metrics and demand forecasts.",
    approach:
      "Analyzed 3.4M+ records across 36 states/UTs, 700+ districts, and 19,000+ pincodes using Gini coefficients, K-Means clustering, Random Forest / Gradient Boosting forecasting, and a custom Equity Score.",
    solution:
      "Produced end-to-end Jupyter analysis notebooks, interactive geospatial visualizations (Folium/GeoPandas/Plotly), and an automated PDF report with infrastructure recommendations.",
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "GeoPandas",
      "Folium",
      "Plotly",
      "ReportLab",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/UIDAI",
    outcomes: [
      "Analyzed 3.4M+ Aadhaar records covering 36 states/UTs and 700+ districts.",
      "Achieved 84.7% R² with Random Forest demand forecasting.",
      "Proposed a composite Equity Score combining normalized activity and Gini inequality.",
    ],
    learnings: [
      "Composite equity metrics translate complex geospatial disparities into actionable rankings.",
      "Automated PDF report generation bridges exploratory notebooks and stakeholder decisions.",
    ],
  },
  {
    slug: "clausecraft",
    title: "ClauseCraft",
    category: "AI & Agents",
    oneLiner:
      "Generative AI platform for legal document analysis, plain-English clause explanations, and contract drafting.",
    problem:
      "Legal teams spend significant time reviewing dense contracts across disconnected tools with limited plain-language clarity.",
    approach:
      "Built a React + FastAPI platform with PostgreSQL persistence, Groq inference, and LangGraph workflows for document parsing, risk scoring, and drafting assistance.",
    solution:
      "Implemented multi-format uploads (PDF, DOCX, TXT), multi-level clause explanations, risk scoring, a searchable clause library, and a draft editor.",
    tech: [
      "React",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Groq API",
      "LangGraph",
      "Tailwind CSS",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl:
      "https://github.com/ArnavKarwa07/Generative_AI_for_Demystifying_Legal_Documents",
    outcomes: [
      "Delivered multi-level clause explanations (ELI5, technical, legal) and risk scoring.",
      "Unified document repository, clause library, and draft editor in one interface.",
      "Added JWT authentication and responsive dark/light workspace UI.",
    ],
    learnings: [
      "Explainability and structured metadata matter more than raw summarization in legal workflows.",
      "Reusable clause templates reduce friction between analysis and drafting.",
    ],
  },
  {
    slug: "defectfill",
    title: "DefectFill",
    category: "Computer Vision",
    oneLiner:
      "Two-phase real-time anomaly detection pipeline for industrial inspection with synthetic defects and PatchCore scoring.",
    problem:
      "Industrial anomaly detection suffers from scarce defect samples and limited real-time deployable evaluation pipelines.",
    approach:
      "Combined synthetic defect generation with feature-based few-shot anomaly detection and heatmap localization, then exposed outputs in a live dashboard workflow.",
    solution:
      "Delivered a TensorFlow/Keras pipeline for MVTec AD using DINOv2 features, memory-bank nearest-neighbor scoring, and TFLite export hooks.",
    tech: ["TensorFlow", "Keras", "PatchCore", "DINOv2", "FastAPI", "Next.js"],
    previewImage:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/DefectFill",
    outcomes: [
      "Enabled robust anomaly scoring under limited labeled-defect settings.",
      "Improved localization quality through multi-threshold heatmap design.",
      "Created a practical research-to-product anomaly pipeline with live streaming dashboard.",
    ],
    learnings: [
      "Data synthesis quality directly affects downstream anomaly generalization.",
      "Inference optimization should be designed from day one for realtime targets.",
    ],
  },
  {
    slug: "multiplayer-server",
    title: "MultiPlayerServer",
    category: "Full-Stack",
    oneLiner:
      "Server-authoritative multiplayer game demo with Netty WebSockets, Protobuf messaging, and browser client rendering.",
    problem:
      "Realtime multiplayer games require deterministic synchronization and low-latency server authority to prevent state drift.",
    approach:
      "Implemented a Java 21 Netty backend using Protobuf packets and authoritative world snapshots, plus demo bots and a browser client for realtime testing.",
    solution:
      "Built an end-to-end multiplayer demo where lobby/session events and movement updates are synchronized from server state over WebSocket.",
    tech: ["Java 21", "Netty", "WebSocket", "Protocol Buffers", "Maven"],
    previewImage:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/MultiPlayerServer",
    outcomes: [
      "Validated authoritative-state networking architecture.",
      "Integrated bot clients for repeatable gameplay simulations.",
      "Improved understanding of low-latency realtime protocols.",
    ],
    learnings: [
      "Server authority simplifies anti-cheat and state consistency.",
      "Protocol schema discipline is key for fast multiplayer iteration.",
    ],
  },
  {
    slug: "face-recognition-system",
    title: "High Speed Face Recognition System",
    category: "Computer Vision",
    oneLiner:
      "Real-time face detection and identification system with FastAPI services and React-based interface.",
    problem:
      "Realtime biometric systems must balance recognition accuracy, inference speed, and user workflow reliability.",
    approach:
      "Implemented a dual-layer app with FastAPI backend services and React UI for enrollment, recognition, and management of identities.",
    solution:
      "Built a production-style pipeline using dlib/face_recognition and OpenCV, with API docs, webcam upload flows, and Docker Compose orchestration.",
    tech: ["FastAPI", "React", "OpenCV", "dlib", "SQLite", "Docker"],
    previewImage:
      "https://images.unsplash.com/photo-1581091215367-59ab6b9314e1?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/High_Speed_Face_Recognition",
    outcomes: [
      "Delivered high-speed end-to-end recognition workflow.",
      "Supported both image upload and webcam capture paths.",
      "Added Docker Compose setup and pytest test suite.",
    ],
    learnings: [
      "System latency depends on preprocessing and I/O as much as model choice.",
      "Face enrollment quality strongly drives recognition stability.",
    ],
  },
  {
    slug: "stock-market-predictor",
    title: "Stock Market Predictor",
    category: "Data & ML",
    oneLiner:
      "Machine-learning stock trend system using sequence modeling and sentiment-aware features.",
    problem:
      "Stock movements are noisy and non-stationary, making short-horizon forecasting difficult.",
    approach:
      "Built a 7-day prediction workflow using TensorFlow/Keras models with technical indicators, live market data ingestion, and sentiment components.",
    solution:
      "Implemented a Python pipeline with yfinance retrieval, feature engineering, model training artifacts, and interactive prediction scripts.",
    tech: [
      "Python",
      "TensorFlow",
      "Keras",
      "yfinance",
      "Sentiment Analysis",
      "LSTM",
    ],
    previewImage:
      "https://images.unsplash.com/photo-1560221328-12fe60f83ab8?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/Stock-Market-Predictor",
    outcomes: [
      "Built repeatable short-horizon stock prediction experiments.",
      "Integrated sentiment and time-series inputs into one workflow.",
      "Improved understanding of uncertainty in financial ML.",
    ],
    learnings: [
      "Backtesting discipline is essential before trusting headline accuracy.",
      "Financial prediction should communicate confidence, not only direction.",
    ],
  },
  {
    slug: "real-estate-price-predictor",
    title: "Real Estate Price Predictor",
    category: "Data & ML",
    oneLiner:
      "ML workflow for housing price estimation using location and property feature engineering.",
    problem:
      "Property pricing varies heavily by locality and feature interactions, making manual estimation unreliable.",
    approach:
      "Prepared city-focused housing and environmental datasets, then ran preprocessing and model experiments to improve price prediction quality.",
    solution:
      "Built a notebook-driven prediction pipeline with structured preprocessing assets for real-estate valuation experiments.",
    tech: ["Python", "Pandas", "Scikit-learn", "Jupyter", "Data Preprocessing"],
    previewImage:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/RealEstatePredictor",
    outcomes: [
      "Created reusable preprocessing flows for housing datasets.",
      "Improved modeling readiness through cleaned and transformed features.",
      "Strengthened end-to-end applied ML pipeline practice.",
    ],
    learnings: [
      "Data curation quality dominates model quality in tabular ML projects.",
      "Location encodings and outlier handling are critical for price models.",
    ],
  },
  {
    slug: "handwritten-number-identifier",
    title: "Handwritten Number Identifier",
    category: "Computer Vision",
    oneLiner:
      "Digit recognition model for classifying handwritten numbers through an image ML workflow.",
    problem:
      "Reliable handwritten digit classification requires robust preprocessing and model tuning.",
    approach:
      "Built a notebook-based computer vision flow to train and validate handwritten digit recognition.",
    solution:
      "Delivered an image-classification prototype for handwritten number identification and experimentation.",
    tech: ["Python", "Jupyter", "Computer Vision", "Image Classification"],
    previewImage:
      "https://images.unsplash.com/photo-1509099836639-18ba02e2e1ba?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/Handwritten_Number_Identifier",
    outcomes: [
      "Built a complete handwritten digit classification workflow.",
      "Improved preprocessing and model-evaluation fundamentals.",
      "Validated practical CV pipeline assembly from dataset to prediction.",
    ],
    learnings: [
      "Input normalization and consistent preprocessing are critical in CV tasks.",
      "Baseline models are useful for quickly identifying data-quality issues.",
    ],
  },
  {
    slug: "pharmacy-management-system",
    title: "Pharmacy Management System",
    category: "Full-Stack",
    oneLiner:
      "Desktop pharmacy management app for customer, inventory, and order/billing operations.",
    problem:
      "Small pharmacy operations need structured record keeping for products, customers, and orders.",
    approach:
      "Built a Tkinter-based interface connected to MySQL for login, role-aware views, product updates, stock tracking, and order management.",
    solution:
      "Implemented a database-backed management workflow with admin/user access patterns and inventory-focused operations.",
    tech: ["Python", "Tkinter", "MySQL", "SQL"],
    previewImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/Pharmacy-Management-system",
    outcomes: [
      "Centralized pharmacy data and transaction flows in one UI.",
      "Supported stock-level visibility and low-stock reporting.",
      "Improved hands-on database-integrated desktop development skills.",
    ],
    learnings: [
      "Role-specific flows reduce operational mistakes in management systems.",
      "Simple interfaces can be highly effective when data design is clear.",
    ],
  },
  {
    slug: "restaurant-ttmm",
    title: "Restaurant TTMM",
    category: "Full-Stack",
    oneLiner:
      "Restaurant operations website covering menu browsing, ordering flow, and payment handling screens.",
    problem:
      "Restaurant operations often rely on disconnected menu and ordering processes.",
    approach:
      "Developed a multi-page web-based restaurant system with category-driven menus, order scripts, and backend order persistence endpoints.",
    solution:
      "Built a complete restaurant workflow prototype using HTML/CSS/JS with PHP-based order capture and menu/customer flow support.",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "Web UI"],
    previewImage:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/RESTAURANT-TTMM",
    outcomes: [
      "Organized menu and ordering interactions into a cohesive flow.",
      "Implemented backend order-save endpoints for operational continuity.",
      "Strengthened practical full-stack web fundamentals.",
    ],
    learnings: [
      "Clear information architecture is central to menu-heavy products.",
      "Operational systems benefit from explicit user journey design.",
    ],
  },
  {
    slug: "amazon-smartphone-data-analysis",
    title: "Amazon Smartphone Data Analysis",
    category: "Data & ML",
    oneLiner:
      "Dataset analysis of smartphone listings to uncover pricing, ratings, and brand-level patterns.",
    problem:
      "Raw e-commerce product listings hide useful competitive and pricing insights.",
    approach:
      "Analyzed structured smartphone listing data in notebooks to identify trends across price ranges, user ratings, and brand segments.",
    solution:
      "Created a data-analysis workflow that surfaces market behavior and comparison-ready metrics from Amazon smartphone data.",
    tech: ["Python", "Jupyter", "Pandas", "Matplotlib", "Data Analysis"],
    previewImage:
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1400&q=80",
    demoUrl: "",
    repoUrl: "https://github.com/ArnavKarwa07/Amazon_Smartphone_Data_Analysis",
    outcomes: [
      "Identified pricing and rating patterns across smartphone brands.",
      "Built repeatable notebook-based market analysis flow.",
      "Improved storytelling through data-backed trend reporting.",
    ],
    learnings: [
      "Data cleaning quality heavily affects business-facing insight validity.",
      "Simple visuals can communicate market structure effectively.",
    ],
  },
];

export const projectCategories = [
  "AI & Agents",
  "Computer Vision",
  "Full-Stack",
  "Data & ML",
];

export const allProjects = [...featuredProjects, ...additionalProjects];

export function getProjectBySlug(slug) {
  return allProjects.find((project) => project.slug === slug);
}
