import os
import redis
import hashlib
from sentence_transformers import SentenceTransformer
from pinecone import Pinecone
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Load environment variables
load_dotenv()

PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
PINECONE_ENVIRONMENT = os.getenv("PINECONE_ENVIRONMENT")
INDEX_NAME = "nepal-chatbot"
REDIS_HOST = os.getenv("REDIS_HOST")
REDIS_PORT = os.getenv("REDIS_PORT")
REDIS_PASS = os.getenv("REDIS_PASS")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")


client = genai.Client(api_key=GEMINI_API_KEY)


def classify_prompt(user_input: str):
    sys_instruct = [
        "You are a query classifier.\n\n"
        "System: You are a helpful and polite assistant. Never use or generate any bad words, hateful, violent, or harmful language in your responses. Always respond professionally and respectfully.\n\n"
        "Classify the user query into exactly one of these categories:\n"
        "- 'general': for casual conversation, greetings, or questions about how the assistant works.\n"
        "- 'knowledge': for information possibly related to constitution or laws or information regarding laws\n"
        "- 'irrelavant': anything outside conversational or knowledge is irrelavant\n"
        "Respond ONLY with one word: general or  irrelavant or knowledge\n"
        "Do NOT add any explanation or extra text."
    ]
    gemini_response = client.models.generate_content(
        model="gemini-2.5-flash-lite",
        config=types.GenerateContentConfig(system_instruction=sys_instruct),
        contents=user_input,
    )
    return gemini_response.text


class LegalChatbot:
    def __init__(self):
        print("🤖 Initializing Legal Chatbot...")

        # ---------------- Initialize local embedding model ----------------
        print("🧠 Loading local embedding model...")
        self.embeddings_model = SentenceTransformer("all-mpnet-base-v2")

        # ---------------- Initialize Pinecone ----------------
        print("🌲 Connecting to Pinecone...")
        self.pc = Pinecone(api_key=PINECONE_API_KEY)
        self.index = self.pc.Index(INDEX_NAME)

        # ---------------- Initialize Redis (optional caching) ----------------
        try:
            self.redis_client = redis.Redis(
                host=REDIS_HOST,
                username="default",
                port=REDIS_PORT,
                password=REDIS_PASS,
                decode_responses=True,
            )
            self.redis_client.ping()
            print("📦 Redis connected for caching")
        except Exception as e:
            self.redis_client = None
            print(f"⚠️ Redis not available, running without cache, excepttion {e}")

        print("✅ Chatbot initialized successfully!")

    # ---------------- Redis Cache ----------------
    def get_cached_response(self, query):
        if not self.redis_client:
            return None
        try:
            query_hash = hashlib.md5(query.lower().encode()).hexdigest()
            return self.redis_client.get(f"legal:{query_hash}")
        except:
            return None

    def cache_response(self, query, response):
        if not self.redis_client:
            return
        try:
            query_hash = hashlib.md5(query.lower().encode()).hexdigest()
            self.redis_client.setex(f"legal:{query_hash}", 3600, response)
        except:
            pass

    # ---------------- Pinecone Search ----------------
    def search_similar_content(self, query, top_k=5):
        try:
            query_embedding = self.embeddings_model.encode(query).tolist()
            results = self.index.query(
                vector=query_embedding, top_k=top_k, include_metadata=True
            )
            return results.get("matches", [])
        except Exception as e:
            print(f"Search error: {e}")
            return []

    # ---------------- Generate Response ----------------
    def generate_response(self, user_query):
        print(f"🔄 Processing query: {user_query}")

        # Check cache first
        cached = self.get_cached_response(user_query)
        if cached:
            print("📦 Using cached response")
            return cached

        # ---------------- Simple Query Classification ----------------
        # query_lower = user_query.lower()

        # if any(greet in query_lower for greet in ["hi", "hello", "namaste"]):
        #     response = "नमस्ते! 🙏 I am your Nepal Legal Assistant. I can help you with Nepalese laws, acts, and regulations. How can I assist you today?"
        # elif any(
        #     irrelevant in query_lower
        #     for irrelevant in ["python", "java", "programming", "computer"]
        # ):
        #     response = "Sorry 🙏 I can only provide information about Nepalese laws, acts, and regulations. Please ask legal-related questions."
        classified = classify_prompt(user_query)
        if classified.lower() == 'general':
            response = "नमस्ते! 🙏 I am your Nepal Legal Assistant. I can help you with Nepalese laws, acts, and regulations. How can I assist you today?"
        elif classified.lower() == 'irrelavant':
            response = "Maybe Irrelavent"
        
        else:  # LEGAL query
            similar_chunks = self.search_similar_content(user_query)

            if not similar_chunks:
                response = "Sorry 🔍 I could not find an answer in the available legal documents. Please rephrase your question or try another legal topic."
            else:
                # Prepare context from top 3 matches
                context = "\n\n".join(
                    [
                        f"Source: {match['metadata'].get('source', 'unknown')}\n{match['metadata'].get('text', '')}"
                        for match in similar_chunks[:3]
                    ]
                )

                gemini_response = client.models.generate_content(
                    model="gemini-2.5-flash-lite",
                    config=types.GenerateContentConfig(
                        system_instruction=[
                            "You are a helpful text Summarizer.",
                            "Summarize the info in a clean and consice manner, remove duplicate info, don't generate any new info at any cost, return in plain text, use lsit whereever necessary",
                        ]
                    ),
                    contents=context,
                )

                response = f"Based on the legal documents:\n\n{gemini_response.text}"

        # Cache response
        self.cache_response(user_query, response)
        return response


# ---------------- Interactive Chat ----------------
def run_chatbot():
    chatbot = LegalChatbot()
    print("📝 Type your question (type 'exit' to quit):")
    while True:
        user_input = input("👤 You: ").strip()
        if user_input.lower() == "exit":
            print("👋 Goodbye!")
            break
        reply = chatbot.generate_response(user_input)
        print(f"🤖 Bot: {reply}\n")


if __name__ == "__main__":
    run_chatbot()
