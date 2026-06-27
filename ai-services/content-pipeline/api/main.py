from fastapi import FastAPI, BackgroundTasks
from core.pdf_extractor import PdfExtractor
from core.lesson_generator import EmbeddingService, LessonGenerator
from models.schemas import PdfExtractionRequest

app = FastAPI(title="AI Content Pipeline", version="1.0.0")


@app.get("/health")
async def health():
    return {"service": "content-pipeline", "status": "healthy"}


@app.post("/process")
async def process_content(request: PdfExtractionRequest, background_tasks: BackgroundTasks):
    """Start the content processing pipeline: extract -> embed -> generate lesson."""
    background_tasks.add_task(run_pipeline, request)
    return {
        "status": "processing",
        "content_id": str(request.content_id),
        "message": f"Pipeline started for {request.title}"
    }


async def run_pipeline(request: PdfExtractionRequest):
    """Full pipeline: PDF extraction -> chunking -> embeddings -> lesson generation."""
    extractor = PdfExtractor(
        endpoint="https://your-doc-intelligence.cognitiveservices.azure.com/",
        key="placeholder"
    )
    chunks = await extractor.extract(request)
    pass
