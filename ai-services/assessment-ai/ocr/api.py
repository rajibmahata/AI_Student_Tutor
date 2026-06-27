from fastapi import FastAPI, UploadFile, File, Form
from .ocr.grader import SubjectiveGrader

app = FastAPI(title="AI Subjective Assessment", version="1.0.0")
grader = SubjectiveGrader()


@app.get("/health")
async def health():
    return {"service": "subjective-assessment", "status": "healthy"}


@app.post("/evaluate")
async def evaluate_subjective_answer(
    file: UploadFile = File(None),
    expected_answer: str = Form(""),
    max_score: float = Form(10.0),
    subject: str = Form("Science"),
    language: str = Form("en"),
    diagram_labels: str = Form(""),
    diagram_type: str = Form("")
):
    """Evaluate a handwritten subjective answer with optional diagram analysis."""
    image_data = await file.read() if file else None
    labels = diagram_labels.split(",") if diagram_labels else None

    result = await grader.evaluate_answer(
        image_data=image_data,
        expected_answer=expected_answer,
        max_score=max_score,
        subject=subject,
        language=language,
        diagram_expected_labels=labels,
        diagram_type=diagram_type or None
    )

    return {
        "answer_id": str(result.answer_id),
        "score": result.score,
        "max_score": result.max_score,
        "accuracy_score": result.accuracy_score,
        "completeness_score": result.completeness_score,
        "clarity_score": result.clarity_score,
        "feedback": result.feedback_text,
        "handwriting_text": result.handwriting_text,
        "diagram_analysis": {
            "type": result.diagram_analysis.diagram_type,
            "labels_correct": result.diagram_analysis.labels_correct,
            "labels_total": result.diagram_analysis.labels_total,
            "feedback": result.diagram_analysis.feedback
        } if result.diagram_analysis else None,
        "status": result.status
    }
