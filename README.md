# Mini Text Analyzer (React + FastAPI)

A full-stack web application that analyzes user-provided text and returns **character, word, sentence, paragraph, and space counts** via a FastAPI backend, styled with React, Vite, and Tailwind CSS.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** FastAPI, Pydantic, Uvicorn

## Project Structure
```text
Text-Analyzer/
├── backend/
│   ├── main.py
│   └── requirements.txt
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
pip install -r requirements.txt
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
