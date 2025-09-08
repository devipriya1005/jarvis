# main.py
import os, platform, subprocess, json
from datetime import datetime
import calendar as pycalendar
from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from typing import Optional

app = FastAPI(title="Jarvis Demo")

# Allow local frontend to call APIs (safe for local dev)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static directory at /static (CSS/JS), and serve index at root
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
def index():
    return FileResponse("static/index.html")

# Simple endpoints (examples) ------------------------------------------------
@app.get("/api/joke")
def api_joke():
    return {"joke": "Why don't skeletons fight each other? They don't have the guts."}

@app.get("/api/youtube")
def api_youtube(song: str = Query(...)):
    if not song.strip():
        raise HTTPException(status_code=400, detail="song required")
    # return a YouTube search URL (frontend can open it)
    query = song.strip().replace(" ", "+")
    return {"url": f"https://www.youtube.com/results?search_query={query}"}

@app.get("/api/gpt")
def api_gpt(prompt: str = Query(...)):
    # fallback echo implementation (replace with real OpenAI if you want)
    return {"response": f"(echo) {prompt}"}

@app.get("/api/calc")
def api_calc(expr: str = Query(...)):
    # VERY simple safe eval (use improved parser for production)
    try:
        # safe-ish eval: only digits and math symbols allowed
        allowed = set("0123456789+-*/(). %")
        if any(ch not in allowed for ch in expr):
            raise ValueError("Invalid characters")
        result = eval(expr, {"__builtins__": None}, {})
        return {"expression": expr, "result": result}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/calendar")
def api_calendar(year: Optional[int] = None, month: Optional[int] = None):
    now = datetime.now()
    y = year or now.year
    m = month or now.month
    return {"year": y, "month": m, "calendar": pycalendar.month(y, m)}

@app.get("/api/translate")
def api_translate(text: str = Query(...), dest_lang: str = Query(...)):
    # Dummy fallback translation — returns original with note.
    return {"original": text, "translated": text, "note": "Install googletrans to enable real translation."}

# Simple local note storage file
NOTES_FILE = "notes.json"

@app.post("/api/save_note")
def api_save_note(content: str = Query(...)):
    notes = []
    if os.path.exists(NOTES_FILE):
        with open(NOTES_FILE, "r", encoding="utf-8") as f:
            notes = json.load(f)
    item = {"id": len(notes) + 1, "content": content, "timestamp": datetime.utcnow().isoformat()}
    notes.append(item)
    with open(NOTES_FILE, "w", encoding="utf-8") as f:
        json.dump(notes, f, indent=2)
    return {"status": "saved", "note": item}

@app.get("/api/get_notes")
def api_get_notes():
    if os.path.exists(NOTES_FILE):
        with open(NOTES_FILE, "r", encoding="utf-8") as f:
            return {"notes": json.load(f)}
    return {"notes": []}
