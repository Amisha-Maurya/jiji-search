from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from supabase import create_client
from dotenv import load_dotenv
import os

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY")

if not SUPABASE_URL or not SUPABASE_ANON_KEY:
    raise Exception("Supabase keys not set")

supabase = create_client(SUPABASE_URL, SUPABASE_ANON_KEY)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class AskRequest(BaseModel):
    query: str

@app.post("/ask-jiji")
def ask_jiji(payload: AskRequest):
    query = payload.query.strip()

    if len(query) < 3:
        raise HTTPException(status_code=400, detail="Query too short")

    query_lower = query.lower()
    topics = ["rag", "embeddings", "llms", "vector"]

    keyword = None
    for topic in topics:
        if topic in query_lower:
            keyword = topic
            break

    if not keyword:
        raise HTTPException(status_code=404, detail="No matching topic found")


    answer_result = (
        supabase
        .table("answers")
        .select("answer")
        .eq("topic", keyword)
        .single()
        .execute()
    )

    answer_text = answer_result.data["answer"]

    result = (
        supabase
        .table("resources")
        .select("title, type, file_url")
        .ilike("topic", f"%{keyword}%")
        .execute()
    )

    ppt_resources = []
    video_resources = []

    for r in result.data or []:
        if r["type"] == "ppt":
            ppt_resources.append({
                "title": r["title"],
                "url": r["file_url"]
            })
        elif r["type"] == "video":
            video_resources.append({
                "title": r["title"],
                "url": r["file_url"]
            })

    return {
        "answer": answer_text,
        "resources": {
            "ppt": ppt_resources,
            "video": video_resources
        }
    }



