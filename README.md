# Nensi Senjaliya — AI Engineer Portfolio

A production-ready, full-stack portfolio site showcasing GenAI, RAG, and Agentic AI systems. Built with a **React 18 (Vite + Tailwind CSS)** frontend deployed on **Vercel** and a **FastAPI (Python)** backend deployed on **Render**.

---

## 🌐 Live URLs & Links

| Service / Resource | Live Link |
| :--- | :--- |
| 🚀 **Live Portfolio Website** | [https://nensi-senjaliya-portfolio.vercel.app](https://nensi-senjaliya-portfolio.vercel.app) |
| ⚙️ **Live Backend API** | [https://portfolio-3pu8.onrender.com](https://portfolio-3pu8.onrender.com) |
| 📖 **Interactive API Documentation** | [https://portfolio-3pu8.onrender.com/docs](https://portfolio-3pu8.onrender.com/docs) |
| 🩺 **Backend Health Status** | [https://portfolio-3pu8.onrender.com/health](https://portfolio-3pu8.onrender.com/health) |
| ✉️ **Direct Email Contact** | [nensisenjaliya66@gmail.com](https://mail.google.com/mail/?view=cm&fs=1&to=nensisenjaliya66@gmail.com) |
| 👔 **LinkedIn Profile** | [nensi-senjaliya-89630b26b](https://linkedin.com/in/nensi-senjaliya-89630b26b) |
| 🐙 **GitHub Repository** | [NensiSenjaliya109/Portfolio](https://github.com/NensiSenjaliya109/Portfolio) |

---

## 🏗 Repository Structure

```
Portfolio/
└── portfolio/
    ├── frontend/        # React 18 + Vite + Tailwind CSS + Framer Motion (Deployed on Vercel)
    └── backend/         # FastAPI (Python) + Pydantic + SlowAPI + SMTP Mailer (Deployed on Render)
```

---

## ✨ Features

- **6 Categorized AI Skill Groups**: Structured breakdown covering LLM & GenAI, RAG & Vector Search, Machine Learning & NLP, Agentic AI & Automation, Backend & Development, and Data & Databases.
- **RAG Pipeline Visualization**: Interactive staircase diagram illustrating end-to-end RAG architecture (Query → Embed → Retrieve → Generate → Respond).
- **Contact Form Delivery**: Submissions are validated, rate-limited per IP (`slowapi`), and delivered directly to Gmail inbox via secure SMTP.
- **Visit Analytics Notification**: Silently notifies the site owner upon browser session arrival with configurable per-IP cooldown windows.
- **Dark / Light Theme Toggle**: Dynamic aesthetic with smooth transitions and curated dark mode palettes.

---

## ⚡ Local Quick Start

### 1. Backend Setup (FastAPI)

```bash
cd portfolio/backend
python -m venv .venv
.venv\Scripts\activate        # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt

cp .env.example .env
# Configure GMAIL_USER, GMAIL_APP_PASSWORD, and OWNER_EMAIL in .env

uvicorn app.main:app --reload --port 8000
```
- API Root: `http://localhost:8000`
- Interactive Swagger Docs: `http://localhost:8000/docs`

### 2. Frontend Setup (React + Vite)

```bash
cd portfolio/frontend
npm install

cp .env.example .env
# VITE_API_URL defaults to http://localhost:8000 for local development

npm run dev
```
- Local Website UI: `http://localhost:5173`

---

## 🔑 Environment Variables

### Backend (`portfolio/backend/.env`)

| Variable | Default / Description |
| :--- | :--- |
| `ENVIRONMENT` | `development` / `production` |
| `PORT` | `8000` |
| `FRONTEND_ORIGINS` | `http://localhost:5173` (comma-separated list of allowed CORS origins) |
| `GMAIL_USER` | Gmail address used for sending emails (e.g. `nensisenjaliya66@gmail.com`) |
| `GMAIL_APP_PASSWORD` | 16-character Google App Password |
| `OWNER_EMAIL` | Destination inbox for contact form messages |
| `CONTACT_RATE_LIMIT` | Rate limit per IP (default: `5/hour`) |
| `VISIT_NOTIFICATIONS_ENABLED` | Master toggle for visit notification emails (`true`/`false`) |
| `VISIT_NOTIFY_COOLDOWN_MINUTES` | Cooldown period between visit emails per visitor IP (`30`) |

### Frontend (`portfolio/frontend/.env`)

| Variable | Default / Description |
| :--- | :--- |
| `VITE_API_URL` | Points to the backend server (`http://localhost:8000` locally or `https://portfolio-3pu8.onrender.com` in production) |

---

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend**: FastAPI, Pydantic v2, SlowAPI, Smtplib (Gmail SMTP)
- **Deployment**: Vercel (Frontend), Render (Backend)

