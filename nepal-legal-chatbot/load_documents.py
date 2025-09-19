import os
import time
import pdfplumber
from sentence_transformers import SentenceTransformer
from pinecone import Pinecone, ServerlessSpec
from langchain.text_splitter import RecursiveCharacterTextSplitter
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

PINECONE_API_KEY = os.getenv("PINECONE_API_KEY")
INDEX_NAME = "nepal-chatbot"
PDF_FOLDER = "pdfs"  # Change if your PDFs are in a different folder
CHUNK_SIZE = 1000
CHUNK_OVERLAP = 200
EMBEDDING_DIMENSION = 768  # all-mpnet-base-v2

class DocumentLoader:
    def __init__(self):
        print("🔧 Initializing Document Loader...")

        # Load embedding model
        print("📊 Loading local embedding model...")
        self.embedding_model = SentenceTransformer("all-mpnet-base-v2")

        # Initialize Pinecone
        print("🌲 Connecting to Pinecone...")
        self.pc = Pinecone(api_key=PINECONE_API_KEY)
        self.index = None

        # Text splitter
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=CHUNK_SIZE,
            chunk_overlap=CHUNK_OVERLAP,
            separators=["\n\n", "\n", "। ", "।", ".", "!", "?", ",", " "]
        )

        print("✅ Document Loader initialized successfully!")

    def extract_text_from_pdf(self, pdf_path):
        """Extract text from a PDF file"""
        print(f"📄 Extracting text from: {os.path.basename(pdf_path)}")
        try:
            with pdfplumber.open(pdf_path) as pdf:
                text = ""
                for page_num, page in enumerate(pdf.pages, 1):
                    page_text = page.extract_text()
                    if page_text:
                        text += page_text + "\n"
                    if page_num % 10 == 0:
                        print(f"  📖 Processed {page_num} pages...")
                print(f"  ✅ Extracted {len(text)} characters")
                return text.strip()
        except Exception as e:
            print(f"  ❌ Error extracting from {pdf_path}: {str(e)}")
            return ""

    def chunk_text(self, text, document_name):
        """Split text into smaller chunks"""
        print(f"✂️ Chunking text from {document_name}...")
        chunks = self.text_splitter.split_text(text)
        chunk_objects = []
        for i, chunk in enumerate(chunks):
            chunk_objects.append({
                "id": f"{document_name}_chunk_{i}",
                "text": chunk,
                "metadata": {
                    "source": document_name,
                    "chunk_id": i,
                    "total_chunks": len(chunks)
                }
            })
        print(f"  ✅ Created {len(chunk_objects)} chunks")
        return chunk_objects

    def generate_embeddings(self, texts):
        """Generate embeddings for text chunks"""
        print(f"🧠 Generating embeddings for {len(texts)} chunks...")
        try:
            embeddings = self.embedding_model.encode(
                texts,
                convert_to_tensor=False,
                show_progress_bar=True
            )
            print("  ✅ Embeddings generated successfully!")
            return embeddings.tolist()
        except Exception as e:
            print(f"  ❌ Error generating embeddings: {str(e)}")
            return []

    def create_pinecone_index(self):
        """Create Pinecone index if it doesn't exist"""
        print("🔍 Checking Pinecone index...")
        if INDEX_NAME in self.pc.list_indexes().names():
            print(f"🗑️ Deleting old index: {INDEX_NAME}")
            self.pc.delete_index(INDEX_NAME)
            time.sleep(5)

        print(f"🆕 Creating new index: {INDEX_NAME}")
        self.pc.create_index(
            name=INDEX_NAME,
            dimension=EMBEDDING_DIMENSION,
            metric='cosine',
            spec=ServerlessSpec(cloud='aws', region='us-east-1')
        )
        time.sleep(10)  # wait for index to be ready
        self.index = self.pc.Index(INDEX_NAME)
        print(f"✅ Index {INDEX_NAME} ready")
        return self.index

    def upload_to_pinecone(self, chunks, embeddings):
        """Upload chunks and embeddings to Pinecone"""
        print("📤 Uploading to Pinecone...")
        if not self.index:
            self.create_pinecone_index()

        vectors = []
        for chunk, embedding in zip(chunks, embeddings):
            vectors.append({
                "id": chunk["id"],
                "values": embedding,
                "metadata": {
                    "text": chunk["text"],
                    "source": chunk["metadata"]["source"],
                    "chunk_id": chunk["metadata"]["chunk_id"]
                }
            })

        batch_size = 100
        for i in range(0, len(vectors), batch_size):
            batch = vectors[i:i + batch_size]
            self.index.upsert(vectors=batch)
            print(f"  📤 Uploaded batch {i//batch_size + 1}/{(len(vectors)-1)//batch_size + 1}")
        print(f"✅ Successfully uploaded {len(vectors)} vectors!")

    def process_all_pdfs(self):
        """Process all PDFs in the PDF folder"""
        print("🚀 Starting PDF processing...")
        if not os.path.exists(PDF_FOLDER):
            print(f"❌ PDF folder not found: {PDF_FOLDER}")
            return

        pdf_files = [f for f in os.listdir(PDF_FOLDER) if f.endswith('.pdf')]
        if not pdf_files:
            print(f"❌ No PDF files found in {PDF_FOLDER}")
            return

        print(f"📚 Found {len(pdf_files)} PDF files to process")
        for pdf_file in pdf_files:
            print(f"\n{'='*50}")
            print(f"Processing: {pdf_file}")
            print(f"{'='*50}")
            pdf_path = os.path.join(PDF_FOLDER, pdf_file)
            text = self.extract_text_from_pdf(pdf_path)
            if not text:
                continue
            chunks = self.chunk_text(text, pdf_file)
            if not chunks:
                continue
            chunk_texts = [chunk["text"] for chunk in chunks]
            embeddings = self.generate_embeddings(chunk_texts)
            if not embeddings:
                continue
            self.upload_to_pinecone(chunks, embeddings)
            print(f"✅ Completed processing: {pdf_file}")

        print(f"\n🎉 All PDFs processed successfully!")

# ---------------- Main Execution ----------------
if __name__ == "__main__":
    print("🏛️ Nepal Legal Document Loader")
    print("=" * 40)
    if not PINECONE_API_KEY:
        print("❌ Please set your Pinecone API key in the .env file!")
        exit(1)
    loader = DocumentLoader()
    loader.process_all_pdfs()
