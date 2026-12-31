# Mini Text Analyzer

<<<<<<< HEAD
A full-stack web application that analyzes user-provided text and returns **character, word, sentence, paragraph, and space counts** via a FastAPI backend, styled with React, Vite, and Tailwind CSS.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** FastAPI, Pydantic, Uvicorn

## Project Structure
```text
Text-Analyzer/
├── backend/
│   ├── main.py
│   └── requirement.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```


## 1. Backend Setup

Open a terminal and navigate to the `backend` folder:

```bash
--------------------------------------
cd backend
python -m venv venv
---------------------------------------
# Windows (PowerShell):
.\venv\Scripts\activate
---------------------------------------
# Activate virtual environment
# macOS/Linux:
source venv/bin/activate
-------------------------------------
# Install dependencies
pip install -r requirement.txt
------------------------------------
# Run the FastAPI server
uvicorn main:app --reload
------------------------------------
```

- **Backend URL:** `http://127.0.0.1:8000`
- **Swagger UI Docs:** `http://127.0.0.1:8000/docs`

---

## 2. Frontend Setup

Open a **second terminal** and navigate to the `frontend` folder:

```bash
cd frontend
npm install
npm run dev
```

- **Frontend URL:** `http://localhost:5173`

---
=======
A full-stack web application built with **React (Vite + Tailwind CSS)** and **FastAPI**, fully containerized with **Docker Compose** and configured via environment variables. It computes character, word, sentence, paragraph, and space counts for any pasted or typed text.

---

## Features

- **Real-time text metrics:** Calculates characters, words, sentences, paragraphs, and spaces via a FastAPI backend.
- **Responsive 2-column grid UI:** Spacious, modern layout with a live character counter, one-click **Sample Text** loader, **Clear** button, and **Copy Stats** button.
- **Environment-based configuration:** Zero hardcoded API URLs or CORS origins—everything is driven through `.env` and `compose.yaml`.
- **Production-ready containers:** Multi-stage Nginx build for the frontend (`port 8080`) and a slim, non-root Python 3.13 container for the backend (`port 8000`) with a built-in healthcheck.

---

## Project Structure

```text
Text-Analyzer/
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── .dockerignore
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
├── screenshots/
│   ├── docker-compose-ps.png
│   └── frontend-working.png
├── compose.yaml
├── .env.example
├── .gitignore
└── README.md
```

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Nginx (multi-stage Docker build)
- **Backend:** FastAPI, Uvicorn, Pydantic (Python 3.13-slim)
- **Containerization:** Docker, Docker Compose

---

## Getting Started (Docker Compose)

### 1. Clone the repository
```bash
git clone https://github.com/Hari9085/Text-Analyzer.git
cd Text-Analyzer
```

### 2. Configure environment variables
Copy `.env.example` to `.env` at the project root:

```bash
cp .env.example .env
```

Default `.env` values:
```env
VITE_API_URL=http://localhost:8000
CORS_ORIGINS=http://localhost:8080,[http://127.0.0.1:8080](http://127.0.0.1:8080),http://localhost:5173
```

### 3. Build and start the containers
```bash
docker compose up --build
```

### 4. Access the application
- **Frontend UI:** http://localhost:8080
- **Backend API:** http://localhost:8000
- **Swagger UI Docs:** http://localhost:8000/docs
- **Health Check:** http://localhost:8000/health

### 5. Stop the containers
```bash
docker compose down
```

---

## API Reference

### `GET /health`
Returns service health status.
```json
{
  "status": "ok"
}
```

### `POST /analyze`
Analyzes the submitted text and returns counts.

**Request:**
```json
{
  "text": "Hello world. Second sentence!"
}
```

**Response (`200 OK`):**
```json
{
  "characters": 29,
  "words": 4,
  "sentences": 2,
  "paragraphs": 1,
  "space": 3
}
```

**Validation (`400 Bad Request`):** Empty or whitespace-only input returns:
```json
{
  "detail": "Input text cannot be empty or whitespace only."
}
```

---

## Screenshots

### Docker Compose Status (`healthy`)
![Docker Compose PS](screenshots/docker-compose-ps.png)

### Frontend Working UI
![Frontend Working](screenshots/frontend-working.png)

---

## Key Fixes & Engineering Notes

- Fixed `requirement.txt` → `requirements.txt` naming for Docker layer installation.
- Replaced hardcoded CORS origins in `backend/main.py` with dynamic `CORS_ORIGINS` parsing from environment variables.
- Implemented a multi-stage Docker build to serve the Vite production bundle via Nginx on port `8080`.
- Redesigned the UI into a responsive, edge-buffered 2-column grid with a **Sample Text** button and **Copy Stats** action.
>>>>>>> c759438 (Containerize Mini Text Analyzer with Docker Compose, env-based CORS, spacious grid UI, and README)
