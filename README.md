# Mini Text Analyzer (React + FastAPI)

A full-stack web application that analyzes user-provided text and returns character, word, sentence, and paragraph counts via a FastAPI backend.

## Prerequisites
- Python 3.10+
- Node.js 18+ and npm

## 1. Backend Setup
```bash
cd backend
python -m venv venv

# Activate virtual environment
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

pip install -r requirements.txt
uvicorn main:app --reload


## 1. Backend Setup
cd frontend
npm install
npm run dev
