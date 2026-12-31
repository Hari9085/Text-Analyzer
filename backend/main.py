import os
import re
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Mini Text Analyzer API", version="1.0.0")

raw_origins = os.getenv("CORS_ORIGINS", "")
origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    text: str = Field(..., min_length=1, description="The text to analyze")


class AnalyzeResponse(BaseModel):
    characters: int
    words: int
    sentences: int
    paragraphs: int
    space: int 



@app.post("/analyze", response_model=AnalyzeResponse)
def analyze_text(payload: AnalyzeRequest):
    raw_text = payload.text

    # Handle whitespace-only input
    if not raw_text.strip():
        raise HTTPException(
            status_code=400, detail="Input text cannot be empty or whitespace only."
        )

    # 1. Total characters (including spaces and punctuation)
    total_characters = len(raw_text)

    # 2. Total words
    words = raw_text.split()
    total_words = len(words)

    # 3. Total sentences (splits on ., !, ? followed by space or end of string)
    sentences = [s for s in re.split(r"[.!?]+(?:\s+|$)", raw_text.strip()) if s.strip()]
    total_sentences = len(sentences)

    # 4. Number of paragraphs (non-empty blocks separated by newlines)
    paragraphs = [p for p in re.split(r"\n+", raw_text.strip()) if p.strip()]
    total_paragraphs = len(paragraphs)
    # 5. Total spaces
    total_spaces = raw_text.count(" ")

    return AnalyzeResponse(
        characters=total_characters,
        words=total_words,
        sentences=total_sentences,
        paragraphs=total_paragraphs,
        space=total_spaces
    )


@app.get("/health")
def health_check():
    return {"status": "ok"}