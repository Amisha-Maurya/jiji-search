How to Run

for backend
cd backend
pip install fastapi[all] fastapi uvicorn supabase python-dotenv or pip install -r requirements.txt
uvicorn main:app --reload
Backend runs at: http://localhost:8000
Docs: http://localhost:8000/docs
	

Create .env in same backend folder
SUPABASE_URL=your_project_url
SUPABASE_ANON_KEY=your_publishable_key


for frontend move out from backend 
npm install
npm run dev
Frontend runs at: http://localhost:5173


API Endpoint
Request
{ "query": "Explain RAG" }

Response
{
  "answer": "...",
  "resources": {
    "ppt": [{ "title": "...", "url": "..." }],
    "video": [{ "title": "...", "url": "..." }]
  }
}


how Auth & RLS work?

Authentication is mocked (as allowed).

Row Level Security (RLS) is enabled in Supabase.

Learning resources and answers are publicly readable.

Query logging is implemented but disabled to avoid RLS conflicts without real auth.



One improvement you’d make with more time 
With more time, I would implement full authentication using Supabase Auth and enable secure, user-based query logging tied to authenticated users. This would allow queries to be stored and analyzed per user while fully respecting Row Level Security policies.

Additionally, I have already moved answer content into a dedicated answers table in Supabase instead of hardcoding it in the backend. With more time, this could be extended into an admin-managed content system where answers and learning resources can be updated dynamically without redeploying the backend.