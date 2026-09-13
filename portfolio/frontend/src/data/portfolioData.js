// Single source of truth for portfolio content.
// Edit this file to update copy without touching component code.

export const profile = {
  name: "Nensi Senjaliya",
  role: "AI Engineer",
  tagline: "GenAI · RAG · Agentic AI · AI Automation",
  location: "Ahmedabad, Gujarat, India",
  email: "nensisenjaliya66@gmail.com",
  phone: "+91 9313435177",
  linkedin: "https://linkedin.com/in/nensi-senjaliya-89630b26b",
  github: "https://github.com/NensiSenjaliya109",
  summary:
    "I build retrieval-augmented and agentic AI systems — from vector search and multi-agent orchestration to the FastAPI services that put them in production. My background in data analytics keeps every pipeline grounded in measurable outcomes: latency, cost per request, and accuracy, not just a working demo.",
  resumeFile: "/resume.pdf",
};

// The hero pipeline diagram: a literal reflection of the RAG systems she builds.
export const pipelineStages = ["Query", "Embed", "Retrieve", "Generate", "Respond"];

export const skillGroups = [
  {
    title: "LLM & Generative AI",
    items: [
      "LLMs",
      "Generative AI",
      "OpenAI API",
      "Google Gemini API",
      "Hugging Face Transformers",
      "Prompt Engineering",
      "Context Engineering",
      "Embeddings",
      "Fine-tuning",
      "LoRA / PEFT",
    ],
  },
  {
    title: "🔎 RAG & Vector Search",
    items: [
      "RAG",
      "RAG Pipelines",
      "Vector Embeddings",
      "Pinecone",
      "ChromaDB",
      "FAISS",
      "Semantic Search",
      "Hybrid Search",
      "Document Processing",
      "Retrieval & Reranking",
    ],
  },
  {
    title: "🧠 Machine Learning & NLP",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "CNN",
      "Transfer Learning",
      "NLP",
      "Computer Vision",
    ],
  },
  {
    title: "⚙️ Agentic AI & Automation",
    items: [
      "AI Agents",
      "Agentic AI",
      "LangChain",
      "LangGraph",
      "Multi-Agent Systems",
      "Tool Calling",
      "Function Calling",
      "API Integration",
      "n8n Automation",
      "Workflow Automation",
    ],
  },
  {
    title: "🛠️ Backend & Development",
    items: [
      "Python",
      "FastAPI",
      "REST APIs",
      "Microservices",
      "Git",
      "GitHub",
      "Streamlit",
    ],
  },
  {
    title: "📊 Data & Databases",
    items: [
      "SQL",
      "MySQL",
      "SQLite",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "OpenCV",
      "Power BI",
    ],
  },
];

export const experience = [
  {
    role: "AI Engineer",
    org: "Elision Technologies Pvt. Ltd.",
    location: "India",
    start: "Jan 2026",
    end: "Present",
    points: [
      "Architected end-to-end RAG pipelines and agentic AI workflows using LangChain, LangGraph, and vector store databases, engineering multi-agent systems with structured memory, tool-calling, and autonomous decision-making.",
      "Engineered production-ready LLM solutions spanning model fine-tuning, NLP-based data cleaning, Excel data preprocessing, and API integrations, and built automated chatbots using n8n and OpenClaw.",
      "Built scalable FastAPI microservices and integrated REST APIs for AI applications, enabling deployment, monitoring, and automation of end-to-end agentic workflows.",
      "Optimized semantic search and vector database indexing to improve document retrieval performance for faster, more accurate context-aware RAG responses.",
    ],
  },
  {
    role: "AI/ML Developer Intern",
    org: "Selky Pvt. Ltd.",
    location: "India",
    start: "Apr 2024",
    end: "Sep 2024",
    points: [
      "Developed an LLM-based ATS using the Gemini API, achieving 90%+ resume-JD matching precision with automated skill extraction and gap analysis.",
      "Deployed a Streamlit web app enabling HR teams to score and rank candidates in real time with structured ATS-style feedback.",
      "Implemented data preprocessing, prompt engineering, and evaluation pipelines to improve recommendation quality and reduce false matches.",
    ],
  },
  {
    role: "Data Analytics Intern",
    org: "Deloitte",
    location: "India",
    start: "Jul 2023",
    end: "Sep 2023",
    points: [
      "Analyzed 10+ structured datasets and designed 5+ Power BI dashboards, cutting report turnaround time by 35% and supporting key strategic decisions.",
    ],
  },
];

// Tag taxonomy used for the Projects filter control.
export const projectFilters = ["All", "RAG", "Agentic AI", "Voice AI", "Generative AI"];

export const projects = [
  {
    title: "Audio RAG Architecture for Music Generation",
    tags: ["RAG", "Generative AI"],
    stack: ["Python", "Gemini API", "FAISS", "Meta MusicGen", "PyTorch"],
    description:
      "An Audio RAG pipeline that converts audio into vector embeddings with Gemini Embedding Models, indexes them in FAISS, and retrieves contextually relevant audio for generation.",
    points: [
      "Integrated Meta MusicGen (Audiocraft) to generate new music from text prompts combined with retrieved audio context.",
      "Supports Indian classical, cinematic, and festival music styles with auto-saved WAV output.",
    ],
    link: "https://github.com/NensiSenjaliya109",
    linkLabel: "View on GitHub",
  },
  {
    title: "Multilingual AI Customer Support Voice Agent",
    tags: ["Agentic AI", "Voice AI"],
    stack: ["VAPI", "Python", "REST API", "Prompt Engineering"],
    description:
      "A production-ready multilingual voice AI agent supporting 14 languages with real-time language detection, auto-switching, and Hindi-English code-mixing.",
    points: [
      "End-to-end tool integrations for ticket creation, status retrieval, live human transfer, and call termination.",
      "Structured escalation policy with zero-hallucination guardrails for enterprise-grade reliability.",
    ],
    link: "#",
    linkLabel: "View Demo",
  },
  {
    title: "Autonomous Research Agent with Monitoring Layer",
    tags: ["Agentic AI", "RAG"],
    stack: ["Python", "Google Gemini", "ChromaDB", "FastAPI", "RAG"],
    description:
      "A multi-agent RAG pipeline using Gemini 2.5 Flash and ChromaDB, orchestrating a 3-stage architecture — Research → Summarization → Validation — with grounded answers scored via an LLM-as-Judge pattern.",
    points: [
      "Built an observability layer tracking per-step latency, token consumption, and cost in JSONL logs.",
      "Exposed via a FastAPI REST API with query filtering, health checks, and structured responses averaging $0.00025 per request.",
    ],
    link: "https://github.com/NensiSenjaliya109",
    linkLabel: "View on GitHub",
  },
];

export const education = [
  {
    degree: "B.E. Computer Engineering",
    school: "CVM University, A D Patel Institute of Technology",
    start: "2022",
    end: "2026",
    detail: "CGPA: 8.3 / 10",
  },
];
