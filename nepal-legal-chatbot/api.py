from fastapi import FastAPI
from pydantic import BaseModel
from chatbot import LegalChatbot  # use your chatbot class from chatbot.py

# Step 1: make FastAPI app
app = FastAPI(title="Nepal Legal Chatbot API")

# Step 2: load chatbot only once (so it’s fast later)
chatbot = LegalChatbot()

# Step 3: what input looks like
class QueryRequest(BaseModel):
    query: str

# Step 4: what output looks like
class QueryResponse(BaseModel):
    answer: str
    source: str | None = None

# Step 5: make the /ask endpoint
@app.post("/ask", response_model=QueryResponse)
async def ask_question(request: QueryRequest):
    result = chatbot.chat(request.query)

    return QueryResponse(
        answer=result.get("answer", "No response."),
        source=result.get("source")
    )
