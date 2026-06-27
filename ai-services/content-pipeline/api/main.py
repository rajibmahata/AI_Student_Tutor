from fastapi import FastAPI, BackgroundTasks
from .core.pdf_extractor import PdfExtractor
from .core.lesson_generator import EmbeddingService, LessonGenerator
from .models.schemas import PdfExtractionRequest

app = FastAPI(title="AI Content Pipeline", version="1.0.0")


@app.get("/health")
async def health():
    return {"service": "content-pipeline", "status": "healthy"}


@app.post("/process")
async def process_content(request: PdfExtractionRequest, background_tasks: BackgroundTasks):
    """Start the content processing pipeline: extract → embed → generate lesson."""
    background_tasks.add_task(run_pipeline, request)
    return {
        "status": "processing",
        "content_id": str(request.content_id),
        "message": f"Pipeline started for {request.title}"
    }


async def run_pipeline(request: PdfExtractionRequest):
    """Full pipeline: PDF extraction → chunking → embeddings → lesson generation."""
    # Step 1: Extract text from PDF
    extractor = PdfExtractor(
        endpoint="https://your-doc-intelligence.cognitiveservices.azure.com/",
        key="placeholder"
    )
    chunks = await extractor.extract(request)

    # Step 2: Generate embeddings
    # embedding_service = EmbeddingService(client=openai_client)
    # chunks = await embedding_service.generate_embeddings(chunks)

    # Step 3: Store in ChromaDB
    # await chroma_collection.add(embeddings=[...], documents=[...], ids=[...])

    # Step 4: Generate lesson
    # lesson_gen = LessonGenerator(client=openai_client)
    # lesson = await lesson_gen.generate_lesson(...)

    # Step 5: Update Content Module via API callback
    # await update_content_status(request.content_id, "pending_review", lesson)
    pass
