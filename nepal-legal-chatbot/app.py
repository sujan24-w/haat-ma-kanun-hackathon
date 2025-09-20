from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from chatbot import LegalChatbot

# ---------------- Step 1: FastAPI app ----------------
app = FastAPI(title="Nepal Legal Chatbot API")

# ---------------- Step 2: CORS setup ----------------
origins = [
    "http://localhost:5173",     # React dev server
    "http://192.168.5.6:5173",   # frontend via IP
    "*",                         # allow all origins (optional, for testing)
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],    # GET, POST, OPTIONS
    allow_headers=["*"],    # content-type etc.
)

# ---------------- Step 3: Load chatbot ----------------
chatbot = LegalChatbot()

# ---------------- Step 4: Request/Response models ----------------
class QueryRequest(BaseModel):
    query: str

class QueryResponse(BaseModel):
    answer: str
    source: str | None = None

# ---------------- Step 5: /ask endpoint ----------------
@app.post("/ask", response_model=QueryResponse)
async def ask_question(request: QueryRequest):
    result = chatbot.generate_response(request.query)
    return QueryResponse(
        answer=result,
        source=None
    )

# ---------------- Optional: root endpoint ----------------
@app.get("/")
def read_root():
    return {"message": "Nepal Legal Chatbot API is running!"}
