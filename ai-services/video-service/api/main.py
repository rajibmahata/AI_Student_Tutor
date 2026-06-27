from fastapi import FastAPI, BackgroundTasks
from .core.pipeline import VideoPipeline
from .core.schemas import VideoScript
import os

app = FastAPI(title="AI Video Service", version="1.0.0")
pipeline = VideoPipeline()


@app.get("/health")
async def health():
    return {"service": "video-service", "status": "healthy"}


@app.post("/generate")
async def generate_video(
    lesson_title: str,
    lesson_content: str,
    language: str = "English",
    background_tasks: BackgroundTasks = None
):
    """Generate a lesson video asynchronously."""
    if background_tasks:
        background_tasks.add_task(pipeline.generate_video, lesson_title, lesson_content, language)
        return {"status": "processing", "message": f"Video generation started for '{lesson_title}'"}

    result = await pipeline.generate_video(lesson_title, lesson_content, language)
    return {"status": "completed", **result}
